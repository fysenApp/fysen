import { HomeSurface } from "../components/home-surface";
import { loadHomeData } from "../lib/home-data";

export default async function HomePage() {
  const data = await loadHomeData();
  return <HomeSurface {...data} />;
}
