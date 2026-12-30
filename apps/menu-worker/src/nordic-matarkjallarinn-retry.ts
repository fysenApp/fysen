import {MenuFetchError} from "./http-client.js";

// One delayed, same-source retry after the ordinary HttpMenuClient has
// exhausted transport retries. Never retry a robots decision, HTTP error,
// policy violation, invalid response, or changed menu interpretation.
export async function retryMatarkjallarinnNetwork<T>(
  fetchSource: () => Promise<T>,
  wait: (ms: number) => Promise<void> = ms => new Promise(resolve => setTimeout(resolve, ms)),
): Promise<T> {
  try {
    return await fetchSource();
  } catch (error) {
    if (!(error instanceof MenuFetchError) || error.code !== "NETWORK_ERROR" || error.httpStatus !== null) throw error;
    await wait(5000);
    return await fetchSource();
  }
}
