/*
 * ------------------------------------------------------------------------
 * ## THIS FILE WAS GENERATED WITH QMFE-API-GENERATOR                    ##
 * ##                                                                    ##
 * ## AUTHOR: frontend-core-team                                         ##
 * ------------------------------------------------------------------------
 */

import { clearApiCache, invokeFetch, type ApiCallOptions, type PageCallOptions } from "#public/invoke-fetch";

/* -------------------------------------------------------------------------- */
/*                                Public types                                */
/* -------------------------------------------------------------------------- */

export type ApiKey = {
  /** When the API key was created. */
  readonly created?: string;
  /** The ID of the user who created the key. */
  createdByUser: string;
  /** A description for the API key. */
  description: string;
  /** When the API key will expire and no longer be a valid authentication token. */
  expiry: string;
  /** The unique ID for the resource. */
  id: string;
  /** When the API key was last updated. */
  readonly lastUpdated?: string;
  /** The status of the API key. */
  status: "active" | "expired" | "revoked";
  /** The ID of the subject for the API key. For SCIM the format is `SCIM\\{{IDP-ID}}`, where `{{IDP-ID}}` is the ID of the IDP in Qlik. For users, use their user ID, e.g. `64ef645a3b7009d55dee5a2b`. */
  sub: string;
  /** Type of the subject. For SCIM, it should be `externalClient`. */
  subType: "user" | "externalClient";
  /** The tenant ID. */
  tenantId: string;
};

export type ApiKeyBody = {
  /** Text that describes the API key. */
  description: string;
  /** The expiry of the API key, in ISO8601 duration format. For example, `P7D` sets expiry after 7 days. If not provided, defaults to the maximum API key or SCIM key expiry configured in the tenant. */
  expiry?: string;
  /** The ID of the subject for the API key. For SCIM the format is `SCIM\\{{IDP-ID}}`, where `{{IDP-ID}}` is the ID of the IDP in Qlik. When creating an API key for a user, this is their user ID, e.g. `64ef645a3b7009d55dee5a2b`, and will default to the requesting user if not provided. User must be assigned the `Developer` role. */
  sub?: string;
  /** Type of the subject. For SCIM, it should be `externalClient`. If not specified, defaults to `user`. */
  subType?: "user" | "externalClient";
};

/**
 * A JSON Patch document as defined in https://datatracker.ietf.org/doc/html/rfc6902.
 */
export type ApiKeyConfigPatch = {
  /** The operation to be performed. */
  op: "replace";
  /** The path for the given resource field to patch. */
  path: "/max_api_key_expiry" | "/max_keys_per_user" | "/scim_externalClient_expiry";
  /** The value to be used for this operation. */
  value: unknown;
};

/**
 * A JSON Patch document as defined in https://datatracker.ietf.org/doc/html/rfc6902.
 */
export type ApiKeyPatch = {
  /** The operation to be performed. */
  op: "replace";
  /** The path for the given resource field to patch. */
  path: "/description";
  /** The value to be used for this operation. */
  value: string;
};

export type ApiKeyWithToken = {
  /** When the API key was created. */
  readonly created?: string;
  /** The id of the user who created the key. */
  createdByUser: string;
  /** A description for the API key. */
  description: string;
  /** When the API key will expire and no longer be a valid authentication token. */
  expiry: string;
  /** The unique ID for the resource. */
  id: string;
  /** When the API key was last updated. */
  readonly lastUpdated?: string;
  /** The status of the API key. */
  status: "active" | "expired" | "revoked";
  /** The ID of the subject for the API key. */
  sub: string;
  /** Type of the subject. */
  subType: "user";
  /** The tenant ID. */
  tenantId: string;
  /** The generated signed JWT. */
  token: string;
};

export type ApiKeysConfig = {
  /** The maximum lifetime, in ISO8601 duration format, for which an API key can be issued for the specified tenant, e.g. `P7D` for 7 days. */
  max_api_key_expiry?: string;
  /** The maximum number of active API keys that any user can create for the specified tenant. */
  max_keys_per_user?: number;
  /** The expiry of the scim `externalClient` token in ISO8601 duration format, e.g. `P365D` for 365 days. Used during the creation of an `externalClient` API key for configuring a SCIM compatible Identity Provider. */
  scim_externalClient_expiry?: string;
};

/**
 * @example
 * [
 *   {
 *     op: "replace",
 *     path: "/max_keys_per_user",
 *     value: 10
 *   }
 * ]
 */
export type ApiKeysConfigPatchSchema = ApiKeyConfigPatch[];

/**
 * @example
 * [
 *   {
 *     op: "replace",
 *     path: "/description",
 *     value: "my new description"
 *   }
 * ]
 */
export type ApiKeysPatchSchema = ApiKeyPatch[];

/**
 * An error object.
 */
export type Error = {
  /** The error code. */
  code: string;
  /** A human-readable explanation specific to this occurrence of the problem. */
  detail?: string;
  /** Additional properties relating to the error. */
  meta?: unknown;
  /** References to the source of the error. */
  source?: {
    /** The URI query parameter that caused the error. */
    parameter?: string;
    /** A JSON Pointer to the property that caused the error. */
    pointer?: string;
  };
  /** The HTTP status code. */
  status?: number;
  /** Summary of the problem. */
  title: string;
};

export type Errors = {
  /** List of errors and their properties. */
  errors?: Error[];
};

export type Link = {
  /** The URL for the link. */
  href: string;
};

export type RetryAfterHeader = {
  /** The amount of seconds to wait before retrying the request. */
  "retry-after"?: number;
};

export type ApiKeyPage = {
  /** Properties of API keys in a given tenant. */
  data: ApiKey[];
  /** Navigation links to page results. */
  links: {
    next?: Link;
    prev?: Link;
    self: Link;
  };
};

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * Lists API keys for the tenant. To list API keys owned by other users, requesting user must be assigned the `TenantAdmin` role.
 *
 * @param query an object with query parameters
 * @throws GetApiKeysHttpError
 */
export async function getApiKeys(
  query?: {
    /** The user ID that created the API key. */
    createdByUser?: string;
    /** Get resources with IDs that are lower than the target resource ID. Cannot be used in conjunction with startingAfter. */
    endingBefore?: string;
    /** Maximum number of API keys to retrieve. */
    limit?: number;
    /** The field to sort by, with +/- prefix indicating sort order */
    sort?:
      | "createdByUser"
      | "+createdByUser"
      | "-createdByUser"
      | "sub"
      | "+sub"
      | "-sub"
      | "status"
      | "+status"
      | "-status"
      | "description"
      | "+description"
      | "-description"
      | "created"
      | "+created"
      | "-created";
    /** Get resources with IDs that are higher than the target resource ID. Cannot be used in conjunction with endingBefore. */
    startingAfter?: string;
    /** The status of the API key. */
    status?: "active" | "expired" | "revoked";
    /** The ID of the subject. For SCIM the format is `SCIM\\{{IDP-ID}}`, where `{{IDP-ID}}` is the ID of the IDP in Qlik. For users, use their user ID, e.g. `64ef645a3b7009d55dee5a2b`. */
    sub?: string;
  },
  options?: ApiCallOptions,
): Promise<GetApiKeysHttpResponse> {
  return invokeFetch("api-keys", {
    method: "get",
    pathTemplate: "/api/v1/api-keys",
    query,
    options,
  });
}

export type GetApiKeysHttpResponse = {
  data: ApiKeyPage;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetApiKeysHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetApiKeysHttpResponse>;
};

export type GetApiKeysHttpError = {
  data: Errors;
  headers: Headers;
  status: 400 | 403 | 429;
};

/**
 * Creates an API key, either for a user, or for configuring SCIM for a compatible Identity Provider.
 * Sending `sub` and `subType` is required only for creating SCIM keys.
 *
 * @param body an object with the body content
 * @throws CreateApiKeyHttpError
 */
export async function createApiKey(body: ApiKeyBody, options?: ApiCallOptions): Promise<CreateApiKeyHttpResponse> {
  return invokeFetch("api-keys", {
    method: "post",
    pathTemplate: "/api/v1/api-keys",
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateApiKeyHttpResponse = {
  data: ApiKeyWithToken;
  headers: Headers;
  status: 201;
};

export type CreateApiKeyHttpError = {
  data: Errors;
  headers: Headers;
  status: number;
};

/**
 * Retrieves the API key configuration for a tenant.
 *
 * @param tenantId The tenant ID from which you wish to retrieve the API key configuration.
 * @throws GetApiKeysConfigHttpError
 */
export async function getApiKeysConfig(
  tenantId: string,
  options?: ApiCallOptions,
): Promise<GetApiKeysConfigHttpResponse> {
  return invokeFetch("api-keys", {
    method: "get",
    pathTemplate: "/api/v1/api-keys/configs/{tenantId}",
    pathVariables: { tenantId },
    options,
  });
}

export type GetApiKeysConfigHttpResponse = {
  data: ApiKeysConfig;
  headers: Headers;
  status: 200;
};

export type GetApiKeysConfigHttpError = {
  data: Errors;
  headers: Headers;
  status: number;
};

/**
 * Updates the API keys configuration for a given tenant ID.
 *
 * @param tenantId The tenant ID of the API keys configuration to be retrieved.
 * @param body an object with the body content
 * @throws PatchApiKeysConfigHttpError
 */
export async function patchApiKeysConfig(
  tenantId: string,
  body: ApiKeysConfigPatchSchema,
  options?: ApiCallOptions,
): Promise<PatchApiKeysConfigHttpResponse> {
  return invokeFetch("api-keys", {
    method: "patch",
    pathTemplate: "/api/v1/api-keys/configs/{tenantId}",
    pathVariables: { tenantId },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchApiKeysConfigHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchApiKeysConfigHttpError = {
  data: Errors;
  headers: Headers;
  status: 400 | 403 | 404 | 429;
};

/**
 * Deletes or revokes an API key for a given API key ID. When the owner of the API key sends the request, the key will be deleted and removed from the tenant. When a user assigned the `TenantAdmin` role sends the request, the key will be disabled and marked as revoked.
 *
 * @param id The ID of the API key to be retrieved.
 * @throws DeleteApiKeyHttpError
 */
export async function deleteApiKey(id: string, options?: ApiCallOptions): Promise<DeleteApiKeyHttpResponse> {
  return invokeFetch("api-keys", {
    method: "delete",
    pathTemplate: "/api/v1/api-keys/{id}",
    pathVariables: { id },
    options,
  });
}

export type DeleteApiKeyHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteApiKeyHttpError = {
  data: Errors;
  headers: Headers;
  status: 403 | 404 | 429;
};

/**
 * Returns the API key for a given API key ID.
 *
 * @param id The ID of the API key to be retrieved.
 * @throws GetApiKeyHttpError
 */
export async function getApiKey(id: string, options?: ApiCallOptions): Promise<GetApiKeyHttpResponse> {
  return invokeFetch("api-keys", {
    method: "get",
    pathTemplate: "/api/v1/api-keys/{id}",
    pathVariables: { id },
    options,
  });
}

export type GetApiKeyHttpResponse = {
  data: ApiKey;
  headers: Headers;
  status: 200;
};

export type GetApiKeyHttpError = {
  data: Errors;
  headers: Headers;
  status: number;
};

/**
 * Updates an API key description for a given API key ID.
 *
 * @param id The ID of the API key resource to be updated.
 * @param body an object with the body content
 * @throws PatchApiKeyHttpError
 */
export async function patchApiKey(
  id: string,
  body: ApiKeysPatchSchema,
  options?: ApiCallOptions,
): Promise<PatchApiKeyHttpResponse> {
  return invokeFetch("api-keys", {
    method: "patch",
    pathTemplate: "/api/v1/api-keys/{id}",
    pathVariables: { id },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchApiKeyHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchApiKeyHttpError = {
  data: Errors;
  headers: Headers;
  status: 400 | 403 | 404 | 429;
};

/**
 * Clears the cache for api-keys api requests.
 */
export function clearCache() {
  return clearApiCache("api-keys");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type ApiKeysAPI = {
  /**
   * Lists API keys for the tenant. To list API keys owned by other users, requesting user must be assigned the `TenantAdmin` role.
   *
   * @param query an object with query parameters
   * @throws GetApiKeysHttpError
   */
  getApiKeys: typeof getApiKeys;
  /**
   * Creates an API key, either for a user, or for configuring SCIM for a compatible Identity Provider.
   * Sending `sub` and `subType` is required only for creating SCIM keys.
   *
   * @param body an object with the body content
   * @throws CreateApiKeyHttpError
   */
  createApiKey: typeof createApiKey;
  /**
   * Retrieves the API key configuration for a tenant.
   *
   * @param tenantId The tenant ID from which you wish to retrieve the API key configuration.
   * @throws GetApiKeysConfigHttpError
   */
  getApiKeysConfig: typeof getApiKeysConfig;
  /**
   * Updates the API keys configuration for a given tenant ID.
   *
   * @param tenantId The tenant ID of the API keys configuration to be retrieved.
   * @param body an object with the body content
   * @throws PatchApiKeysConfigHttpError
   */
  patchApiKeysConfig: typeof patchApiKeysConfig;
  /**
   * Deletes or revokes an API key for a given API key ID. When the owner of the API key sends the request, the key will be deleted and removed from the tenant. When a user assigned the `TenantAdmin` role sends the request, the key will be disabled and marked as revoked.
   *
   * @param id The ID of the API key to be retrieved.
   * @throws DeleteApiKeyHttpError
   */
  deleteApiKey: typeof deleteApiKey;
  /**
   * Returns the API key for a given API key ID.
   *
   * @param id The ID of the API key to be retrieved.
   * @throws GetApiKeyHttpError
   */
  getApiKey: typeof getApiKey;
  /**
   * Updates an API key description for a given API key ID.
   *
   * @param id The ID of the API key resource to be updated.
   * @param body an object with the body content
   * @throws PatchApiKeyHttpError
   */
  patchApiKey: typeof patchApiKey;
  /**
   * Clears the cache for api-keys api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the api-keys api
 */
const apiKeysExport: ApiKeysAPI = {
  getApiKeys,
  createApiKey,
  getApiKeysConfig,
  patchApiKeysConfig,
  deleteApiKey,
  getApiKey,
  patchApiKey,
  clearCache,
};
export default apiKeysExport;
