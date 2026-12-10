import { beforeEach, describe, expect, it, vi } from "vitest";
// oxlint-disable-next-line @qmfe-api/no-main-entry-imports -- a browser gets this entry's default export as the auth runtime module
import runtimeAuth from "#internal/auth/auth";
import { registerAuthModule } from "#internal/auth/auth-functions";
import publicAuth, { getAccessToken, logout } from "../auth";

declare global {
  interface QlikAuthModules {
    "public-bearer": { config: object };
  }
}

const mocks = vi.hoisted(() => ({
  getAuthRuntimeModule: vi.fn(),
  logout: vi.fn(),
}));

vi.mock("../public-runtime-modules", () => ({
  getAuthRuntimeModule: mocks.getAuthRuntimeModule,
}));

describe("public logout", () => {
  beforeEach(() => {
    mocks.getAuthRuntimeModule.mockReset().mockResolvedValue({ logout: mocks.logout });
    mocks.logout.mockReset().mockResolvedValue(undefined);
  });

  it("passes logout options to the runtime and returns its completion", async () => {
    const hostConfig = { host: "tenant.example", clientId: "client" };
    const options = { hostConfig, endTenantSession: true };

    await logout(options);

    expect(mocks.getAuthRuntimeModule).toHaveBeenCalledWith(hostConfig);
    expect(mocks.logout).toHaveBeenCalledWith(options);
  });
});

// In a browser the auth runtime module is the default export of the runtime auth module, not its
// named exports, so every function the public module delegates to must be on that object.
describe("public auth against the auth runtime module", () => {
  beforeEach(() => {
    mocks.getAuthRuntimeModule.mockReset().mockResolvedValue(runtimeAuth);
  });

  it.each([...Object.keys(publicAuth), "logout"])("finds %s on the runtime module", (name) => {
    expect(runtimeAuth).toHaveProperty(name, expect.any(Function));
  });

  it("returns the bearer token of the auth module", async () => {
    registerAuthModule("public-bearer", {
      getRestCallAuthParams: async () => ({
        headers: { Authorization: "Bearer the-token" },
        queryParams: {},
        credentials: "omit",
      }),
      getWebSocketAuthParams: async () => ({ queryParams: {} }),
      handleAuthenticationError: async () => ({}),
    });

    const token = await getAccessToken({ hostConfig: { authType: "public-bearer", host: "tenant.example" } });

    expect(token).toBe("the-token");
  });
});
