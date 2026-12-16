import { describe, expect, it } from "vitest";
import { Route } from "@/routes/index";
import { SITE_NAME } from "@/lib/site";

describe("home page site name for Google", () => {
  it("has exactly one WebSite block, named after the institution", async () => {
    const head = await (Route.options.head as unknown as () => { scripts: { children: string }[] })();
    const sites = head.scripts.map((s) => JSON.parse(s.children)).filter((d) => d["@type"] === "WebSite");
    expect(sites).toHaveLength(1);
    expect(sites[0].name).toBe(SITE_NAME);
  });
});
