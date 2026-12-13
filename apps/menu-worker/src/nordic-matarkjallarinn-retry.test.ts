import {describe,it,expect,vi} from "vitest";
import {MenuFetchError} from "./http-client.js";
import {retryMatarkjallarinnNetwork} from "./nordic-matarkjallarinn-retry.js";

describe("Matarkjallarinn bounded same-source transport retry",()=>{
 const network=()=>new MenuFetchError("NETWORK_ERROR","Network request failed");
 it("does not repeat a successful capture",async()=>{
  const fetch=vi.fn(async()=>({rawSha256:"first"})),wait=vi.fn<(ms:number)=>Promise<void>>().mockResolvedValue(undefined);
  expect(await retryMatarkjallarinnNetwork(fetch,wait)).toEqual({rawSha256:"first"});
  expect(fetch).toHaveBeenCalledTimes(1);expect(wait).not.toHaveBeenCalled();
 });
 it("retries once after five seconds and returns only the fresh capture",async()=>{
  const fetch=vi.fn<()=>Promise<{rawSha256:string}>>().mockRejectedValueOnce(network()).mockResolvedValueOnce({rawSha256:"second"});
  const wait=vi.fn<(ms:number)=>Promise<void>>().mockResolvedValue(undefined);
  expect(await retryMatarkjallarinnNetwork(fetch,wait)).toEqual({rawSha256:"second"});
  expect(fetch).toHaveBeenCalledTimes(2);expect(wait).toHaveBeenCalledTimes(1);expect(wait).toHaveBeenCalledWith(5000);
 });
 it("propagates a second failure without further attempts",async()=>{
  const fetch=vi.fn(async()=>{throw network()}),wait=vi.fn<(ms:number)=>Promise<void>>().mockResolvedValue(undefined);
  await expect(retryMatarkjallarinnNetwork(fetch,wait)).rejects.toMatchObject({code:"NETWORK_ERROR"});
  expect(fetch).toHaveBeenCalledTimes(2);expect(wait).toHaveBeenCalledTimes(1);
 });
 it.each([
  new MenuFetchError("ROBOTS_DISALLOWED","denied"),
  new MenuFetchError("ROBOTS_UNAVAILABLE","unavailable",503),
  new MenuFetchError("HTTP_STATUS","limited",429),
  new MenuFetchError("HTTP_STATUS","unavailable",503),
  new MenuFetchError("CROSS_ORIGIN_REDIRECT","blocked"),
  new MenuFetchError("BODY_TOO_LARGE","too large"),
  new MenuFetchError("NETWORK_ERROR","unexpected status",503),
  new Error("changed price")
 ])("does not retry non-transport failure %s",async(error)=>{
  const fetch=vi.fn(async()=>{throw error}),wait=vi.fn<(ms:number)=>Promise<void>>().mockResolvedValue(undefined);
  await expect(retryMatarkjallarinnNetwork(fetch,wait)).rejects.toBe(error);
  expect(fetch).toHaveBeenCalledTimes(1);expect(wait).not.toHaveBeenCalled();
 });
});
