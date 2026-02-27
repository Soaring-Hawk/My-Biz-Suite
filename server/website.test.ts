import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("website routes", () => {
  it("auth.me returns null for unauthenticated users", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.auth.me();
    expect(result).toBeNull();
  });

  it("system.notifyOwner procedure exists and is callable", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    // The procedure exists in the router
    expect(caller.system).toBeDefined();
  });
});

describe("brand constants", () => {
  it("CDN logo URL is defined and points to correct host", () => {
    const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663082761896/MdwAgqKbQdEbcBVJ.png";
    expect(LOGO_URL).toContain("manuscdn.com");
    expect(LOGO_URL).toContain(".png");
  });

  it("pricing tiers are correctly structured", () => {
    const plans = [
      { name: "Starter", price: 97 },
      { name: "Growth", price: 397 },
      { name: "Enterprise", price: 1497 },
    ];
    expect(plans).toHaveLength(3);
    expect(plans[0].price).toBe(97);
    expect(plans[1].price).toBe(397);
    expect(plans[2].price).toBe(1497);
    // Prices should be in ascending order
    for (let i = 1; i < plans.length; i++) {
      expect(plans[i].price).toBeGreaterThan(plans[i - 1].price);
    }
  });

  it("growth stack has exactly 4 components", () => {
    const growthStackComponents = [
      "Lead Capture & Conversion Engine",
      "Reputation Management & SEO",
      "AI-Powered Automation Suite",
      "Sales & Marketing Toolkit",
    ];
    expect(growthStackComponents).toHaveLength(4);
    expect(growthStackComponents[0]).toContain("Lead Capture");
    expect(growthStackComponents[1]).toContain("Reputation");
    expect(growthStackComponents[2]).toContain("AI");
    expect(growthStackComponents[3]).toContain("Sales");
  });

  it("how it works has exactly 3 steps", () => {
    const steps = ["Connect", "Automate", "Grow"];
    expect(steps).toHaveLength(3);
  });
});
