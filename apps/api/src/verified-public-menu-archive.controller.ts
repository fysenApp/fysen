import { BadRequestException, Controller, Get, Query, NotFoundException, ServiceUnavailableException } from "@nestjs/common";
import { dishBrowseQuerySchema } from "@fysen/contracts/dish-browse";
import { dishSearchQuerySchema } from "@fysen/contracts";
import {
  archivedPublicBrowse,
  archivedRestaurantMenu,
  archivedPublicSearch,
  getVerifiedPublicArchive,
  type VerifiedPublicArchive,
} from "./verified-public-menu-archive.js";

async function archiveOrUnavailable(): Promise<VerifiedPublicArchive> {
  try {
    return await getVerifiedPublicArchive();
  } catch {
    // The public archive is checksum checked. Fail closed if GitHub, the
    // manifest, the hash or quarantine policy cannot be verified.
    throw new ServiceUnavailableException({
      code: "VERIFIED_MENU_ARCHIVE_UNAVAILABLE",
      message: "The verified menu archive is temporarily unavailable.",
    });
  }
}

@Controller("dishes/archive")
export class VerifiedPublicArchiveController {
  @Get("status")
  async status() {
    const archive = await archiveOrUnavailable();
    return {
      source: "verified-menu-archive" as const,
      realtime: false as const,
      archiveDate: archive.archiveDate,
      lastRefreshAt: archive.lastRefreshAt,
      restaurants: archive.restaurants.length,
      menuSources: archive.sources.length,
      menuItems: archive.items.length,
      identityQuarantines: archive.quarantinedSlugs.size,
    };
  }

  @Get("browse")
  async browse(@Query() query: unknown) {
    const raw = query && typeof query === "object" ? query as Record<string, unknown> : {};
    const { offset: offsetValue, ...browseQuery } = raw;
    const offset = offsetValue === undefined ? undefined :
      typeof offsetValue === "string" && /^\d{1,6}$/u.test(offsetValue) ? Number(offsetValue) : NaN;
    if (offset !== undefined && (!Number.isSafeInteger(offset) || offset < 0)) {
      throw new BadRequestException("Invalid archive browse offset");
    }
    const parsed = dishBrowseQuerySchema.safeParse(browseQuery);
    if (!parsed.success) {
      throw new BadRequestException({
        code: "INVALID_ARCHIVED_DISH_BROWSE_QUERY",
        message: "Invalid archived dish browse query.",
      });
    }
    const archive = await archiveOrUnavailable();
    return archivedPublicBrowse(archive, parsed.data.city, offset);
  }

  @Get("search")
  async search(@Query() query: unknown) {
    const raw = query && typeof query === "object" ? query as Record<string, unknown> : {};
    const { offset: offsetValue, ...searchQuery } = raw;
    const offset = offsetValue === undefined ? undefined :
      typeof offsetValue === "string" && /^\d{1,6}$/u.test(offsetValue) ? Number(offsetValue) : NaN;
    if (offset !== undefined && (!Number.isSafeInteger(offset) || offset < 0)) {
      throw new BadRequestException("Invalid archive search offset");
    }
    const parsed = dishSearchQuerySchema.safeParse(searchQuery);
    if (!parsed.success || parsed.data.sort !== "relevance" ||
        parsed.data.lat !== undefined || parsed.data.lon !== undefined) {
      throw new BadRequestException({
        code: "INVALID_ARCHIVED_DISH_SEARCH_QUERY",
        message: "Verified archive search supports dish relevance, not live distance or availability.",
      });
    }
    const archive = await archiveOrUnavailable();
    return archivedPublicSearch(archive, parsed.data.q, parsed.data.city, parsed.data.limit, offset);
  }
  @Get("restaurant")
  async restaurant(@Query() query: unknown) {
    const raw = query && typeof query === "object" ? query as Record<string, unknown> : {};
    const { slug, city, offset: offsetValue } = raw;
    if (typeof slug !== "string" || !/^[a-z0-9][a-z0-9_-]{0,199}$/u.test(slug) ||
        typeof city !== "string" || !["Oslo", "København", "Stockholm", "Helsinki", "Reykjavík"].includes(city)) {
      throw new BadRequestException("Invalid archived restaurant identity");
    }
    const offset = offsetValue === undefined ? 0 :
      typeof offsetValue === "string" && /^\d{1,6}$/u.test(offsetValue) ? Number(offsetValue) : NaN;
    if (!Number.isSafeInteger(offset) || offset < 0) throw new BadRequestException("Invalid restaurant menu offset");
    const menu = archivedRestaurantMenu(await archiveOrUnavailable(), city, slug, offset);
    if (!menu) throw new NotFoundException("No verified restaurant menu for this identity");
    return menu;
  }

}
