/*
 * ------------------------------------------------------------------------
 * ## THIS FILE WAS GENERATED WITH QMFE-API-GENERATOR                    ##
 * ##                                                                    ##
 * ## AUTHOR: frontend-core-team                                         ##
 * ------------------------------------------------------------------------
 */

import { clearApiCache, invokeFetch, type ApiCallOptions } from "#public/invoke-fetch";

/* -------------------------------------------------------------------------- */
/*                                Public types                                */
/* -------------------------------------------------------------------------- */

/**
 * Hints of any client application secrets
 */
export type ClientSecrets = {
  /** The timestamp for when the client-secret record was created. */
  createdAt?: string;
  /** The identifier for the user that created the client-secret record. */
  createdBy?: string;
  /** Hint of a client application secret */
  hint: string;
}[];

/**
 * Response schema for reading a connection config
 */
export type ConnectionConfigReadResponse = {
  /** Overrides the OAuth client's access token lifetime in seconds for this connection. Only supported for CIMD clients. */
  readonly accessTokenDuration?: number;
  /** Consent method */
  readonly consentMethod: string;
  /** OAuth client has been deleted by owning tenant, only applies for published clients. */
  readonly deletedByOwner?: boolean;
  /** Hash of the CIMD security fields captured when the connection was approved. */
  readonly hashedCIMDSecurityFields?: string;
  /** Overrides the OAuth client's refresh token lifetime in seconds for this connection. Only supported for CIMD clients. */
  readonly refreshTokenDuration?: number;
  /** Status */
  readonly status?: string;
};

export type Error = {
  /** The unique code for the error */
  code: string;
  /** Additional details about the error */
  detail?: string;
  /** A summary of the error */
  title: string;
};

export type ErrorResponse = {
  errors?: Error[];
};

/**
 * JSON Web Key (JWK) for the public key used to verify the signature of a client assertion JWT
 */
export type JWK = {
  /** Algorithm intended for use with the key */
  alg: "RS256" | "RS512" | "ES384";
  /** Curve for EC keys */
  crv?: string;
  /** Exponent for RSA keys */
  e?: string;
  /** Key ID */
  kid: string;
  /** Key type (e.g., RSA, EC) */
  kty: "RSA" | "EC";
  /** Modulus for RSA keys */
  n?: string;
  /** Intended use of the key (typically "sig" for signature) */
  use: "sig";
  /** X coordinate for EC keys */
  x?: string;
  /** Y coordinate for EC keys */
  y?: string;
};

export type Link = {
  /** URL that defines the resource */
  href: string;
};

export type Links = {
  next?: Link;
  prev?: Link;
  self?: Link;
};

/**
 * Schema for a OAuth client when listing as an admin user
 */
export type OAuthClientAdminListItem = {
  /** List of allowed authentication methods for the client */
  allowedAuthMethods?: ("client_secret" | "private_key_jwt")[];
  /** List of allowed origins for client */
  allowedOrigins?: string[];
  /** Client application id */
  readonly clientId: string;
  /** Hints of any client application secrets */
  readonly clientSecrets?: ClientSecrets;
  /** Response schema for reading a connection config */
  connectionConfig?: ConnectionConfigReadResponse;
  /** URI of the JSON Web Key Set (JWKS) for the client */
  jwksUri?: string;
  /** List of public keys for JWT authentication */
  publicKeys?: JWK[];
  /** List of allowed redirect URIs for login */
  redirectUris?: string[];
} & OAuthClientBase;

/**
 * Response schema for listing OAuth clients as an admin user
 */
export type OAuthClientAdminListResponse = {
  data: OAuthClientAdminListItem[];
  links: Links;
  /** Total number of oauth clients, included only if `totalResults` query parameter is set to true. */
  totalResults?: number | null;
};

/**
 * Response schema for reading an OAuth client as an admin user
 */
export type OAuthClientAdminReadResponse = {
  /** List of allowed authentication methods for the client */
  allowedAuthMethods?: ("client_secret" | "private_key_jwt")[];
  /** List of allowed origins for client */
  allowedOrigins?: string[];
  /** Client application id */
  readonly clientId: string;
  /** Hints of any client application secrets */
  readonly clientSecrets?: ClientSecrets;
  /** URI of the JSON Web Key Set (JWKS) for the client */
  jwksUri?: string;
  /** List of public keys for JWT authentication */
  publicKeys?: JWK[];
  /** List of allowed redirect URIs for login */
  redirectUris?: string[];
} & OAuthClientBase;

/**
 * Base schema for OAuth client requests and responses
 */
export type OAuthClientBase = {
  /** Effective access token lifetime in seconds - the configured value, or the default when not configured. */
  accessTokenDuration?: number;
  /** List of allowed authentication methods for the client */
  allowedAuthMethods?: ("client_secret" | "private_key_jwt")[];
  /** Allowed grant types, only for use with appType: 'web' */
  allowedGrantTypes?: ("client_credentials" | "urn:qlik:oauth:user-impersonation")[];
  /** List of allowed scopes for this client. For a full list of scopes see [qlik.dev/authenticate/oauth/scopes/](https://qlik.dev/authenticate/oauth/scopes/). */
  allowedScopes?: string[];
  /** Application type */
  appType: "web" | "native" | "spa" | "anonymous-embed";
  /** Client application name */
  clientName: string;
  /** Hints of any client application secrets */
  readonly clientSecrets?: {
    /** The timestamp for when the client-secret record was created. */
    createdAt?: string;
    /** The identifier for the user that created the client-secret record. */
    createdBy?: string;
    /** Hint of a client application secret */
    hint: string;
  }[];
  /** URI for homepage of client */
  clientUri?: string;
  /** Optional settings for configuring the client connection. */
  connectionConfig?: {
    /** Specifies the consent method for the connection. */
    consentMethod?: "required" | "trusted";
  };
  /** The timestamp for when the oauth-clients record was created. */
  createdAt: string;
  /** The type of caller that created this client. Possible values are `user`, `service`, and `dcr` for Dynamic Client Registration. */
  readonly createdByType?: string;
  /** The timestamp for when the oauth-clients record was deleted. */
  deletedAt?: string;
  /** Client description */
  description?: string;
  /** Is set if client disabled */
  readonly disableTag?: string;
  /** Hash of CIMD security fields used to identify changes requiring reapproval. */
  readonly hashedCIMDSecurityFields?: string;
  /** URI of the JSON Web Key Set (JWKS) for the client */
  jwksUri?: string;
  /** URI for logo of client */
  logoUri?: string;
  /** List of public keys for JWT authentication */
  publicKeys?: JWK[];
  /** The timestamp which is set, if the client is published. */
  publishedAt?: string;
  /** Effective refresh token lifetime in seconds - the configured value, or the default when not configured. */
  refreshTokenDuration?: number;
  /** The timestamp for when the oauth-clients record was updated. */
  updatedAt?: string;
};

/**
 * Request schema for OAuth client creation
 */
export type OAuthClientCreateRequest = {
  /** Access token lifetime in seconds. Must be a positive integer within the configured minimum and maximum. Requires the configurable token expiration feature; rejected with `400 Bad Request` otherwise. Defaults to the service default when omitted. */
  accessTokenDuration?: number;
  /** List of allowed authentication methods for the client */
  allowedAuthMethods?: ("client_secret" | "private_key_jwt")[];
  /** Allowed grant types, only for use with appType: 'web' */
  allowedGrantTypes?: ("client_credentials" | "urn:qlik:oauth:user-impersonation")[];
  /** List of allowed origins for this client, only available with SPA application type */
  allowedOrigins?: string[];
  /** List of allowed scopes for this client. For a full list of scopes see [qlik.dev/authenticate/oauth/scopes/](https://qlik.dev/authenticate/oauth/scopes/). */
  allowedScopes?: string[];
  /** Application type */
  appType: "web" | "native" | "spa" | "anonymous-embed";
  /** Client application name */
  clientName: string;
  /** URI for homepage of client */
  clientUri?: string;
  /** Optional settings for configuring the client connection. */
  connectionConfig?: {
    /** Specifies the consent method for the connection. The only allowed value is "trusted." */
    consentMethod?: "trusted";
  };
  /** Client description */
  description?: string;
  /** URI of the JSON Web Key Set (JWKS) for the client */
  jwksUri?: string;
  /** URI for logo of client */
  logoUri?: string;
  /** List of public keys for JWT authentication (required when using private_key_jwt) */
  publicKeys?: JWK[];
  /** List of allowed redirect URIs for login */
  redirectUris?: string[];
  /** Refresh token lifetime in seconds. Must be a positive integer within the configured minimum and maximum and greater than the effective access token lifetime. Not supported for MyQlik clients. Requires the configurable token expiration feature; rejected with `400 Bad Request` otherwise. Defaults to the service default when omitted. */
  refreshTokenDuration?: number;
};

/**
 * Response schema for OAuth client creation
 */
export type OAuthClientCreateResponse = {
  /** List of allowed authentication methods for the client */
  allowedAuthMethods?: ("client_secret" | "private_key_jwt")[];
  /** List of allowed redirect URIs for login */
  allowedOrigins?: string[];
  /** Client application id */
  readonly clientId: string;
  /** Client application secret */
  readonly clientSecret: string;
  /** List of public keys for JWT authentication */
  publicKeys?: JWK[];
  /** List of allowed redirect URIs for login */
  redirectUris?: string[];
} & OAuthClientBase;

/**
 * Response schema for listing OAuth clients
 */
export type OAuthClientListResponse = {
  data: OAuthClientReadResponse[];
  links: Links;
};

/**
 * Response schema for PATCH /oauth-clients when a client secret is generated
 */
export type OAuthClientPatchResponse = {
  /** The generated client application secret */
  readonly clientSecret: string;
};

/**
 * Response schema for successfully publishing an OAuth client
 */
export type OAuthClientPublishResponse = {
  /** The timestamp which is set, if the client is published. */
  publishedAt: string;
};

/**
 * Response schema for reading an OAuth client
 */
export type OAuthClientReadResponse = {
  /** Client application id */
  readonly clientId: string;
} & OAuthClientBase;

/**
 * Response schema for creating an OAuth client application secret
 */
export type OAuthClientSecretResponse = {
  /** Client application id */
  readonly clientId: string;
  /** Client application secret */
  readonly clientSecret: string;
  /** The timestamp for when the client-secret record was created. */
  createdAt?: string;
  /** The identifier for the user that created the client-secret record. */
  createdBy?: string;
  /** Client application hint */
  readonly hint: string;
};

/**
 * A JSON Patch document as defined in http://tools.ietf.org/html/rfc6902
 */
export type OAuthClientUpdate = {
  /** The operation to be performed. The `remove` operation does not apply to the `/accessTokenDuration` and `/refreshTokenDuration` paths. */
  op: "add" | "remove" | "replace";
  /** The path for the given resource field to patch */
  path:
    | "/allowedOrigins"
    | "/clientName"
    | "/clientUri"
    | "/description"
    | "/logoUri"
    | "/redirectUris"
    | "/allowedScopes"
    | "/allowedGrantTypes"
    | "/publicKeys"
    | "/allowedAuthMethods"
    | "/jwksUri"
    | "/accessTokenDuration"
    | "/refreshTokenDuration";
  /** The value to be used for this operation. For `/accessTokenDuration` and `/refreshTokenDuration` it is an integer number of seconds within the configured minimum and maximum, and the effective refresh token duration must be greater than the effective access token duration. */
  value?: string | number | string[];
};

/**
 * A JSON Patch document as defined in http://tools.ietf.org/html/rfc6902
 */
export type OAuthConnectionConfigUpdate =
  | {
      op: "replace";
      path: "/consentMethod";
      value: "required" | "trusted";
    }
  | {
      op: "add" | "replace";
      path: "/accessTokenDuration";
      /** Positive access token lifetime in seconds. */
      value: number;
    }
  | {
      op: "add" | "replace";
      path: "/refreshTokenDuration";
      /** Positive refresh token lifetime in seconds. Must be greater than the access token duration. */
      value: number;
    };

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * Retrieve all OAuth clients.
 * @example
 * getOAuthClients(
 *   {
 *     filter: "appType eq \"spa\" and clientId eq \"b3ee66d6f21d1611efa89a425f656f6f\"",
 *     totalResults: true
 *   }
 * )
 *
 * @param query an object with query parameters
 * @throws GetOAuthClientsHttpError
 */
export async function getOAuthClients(
  query?: {
    /** The filter query that should be used to filter the list of oauth clients.  The filter syntax is defined in RFC 7644. Valid attributes for filtering are `clientId`, `clientName`, `appType`, `tenantId`, and `createdByType`. */
    filter?: string;
    /** The number of OAuth client entries to retrieve. */
    limit?: number;
    /** The next page cursor. An invalid cursor returns `400 Bad Request`. */
    next?: string;
    /** The previous page cursor. An invalid cursor returns `400 Bad Request`. */
    prev?: string;
    /** The attribute to sort by, beginning with + for ascending and - for descending. Valid attributes for sorting are clientId, clientName, appType, tenantId, createdAt, updatedAt. */
    sort?:
      | "+clientId"
      | "-clientId"
      | "+clientName"
      | "-clientName"
      | "+appType"
      | "-appType"
      | "+tenantId"
      | "-tenantId"
      | "+createdAt"
      | "-createdAt"
      | "+updatedAt"
      | "-updatedAt";
    /** Boolean query parameter that determines if the total count of results should be included in the response. If true, the response includes the total number of results in the `totalResults` field. If false or not included in the query, `totalResults` will be excluded from the response. */
    totalResults?: boolean;
  },
  options?: ApiCallOptions,
): Promise<GetOAuthClientsHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "get",
    pathTemplate: "/api/v1/oauth-clients",
    query,
    options,
  });
}

export type GetOAuthClientsHttpResponse = {
  data: OAuthClientAdminListResponse | OAuthClientListResponse;
  headers: Headers;
  status: 200;
};

export type GetOAuthClientsHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 500 | 503;
};

/**
 * Create a new OAuth client. Requires `TenantAdmin` role when created in-tenant. `appType` cannot be changed after creation. Consent method and published state can be changed after creation. For supported `appType`, use `PATCH /oauth-clients/{id}/connection-configs/me` to change consent method, and `POST /oauth-clients/{id}/actions/publish` to change the client to published after creation.
 *
 * @param body an object with the body content
 * @throws CreateOAuthClientHttpError
 */
export async function createOAuthClient(
  body: OAuthClientCreateRequest,
  options?: ApiCallOptions,
): Promise<CreateOAuthClientHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "post",
    pathTemplate: "/api/v1/oauth-clients",
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateOAuthClientHttpResponse = {
  data: OAuthClientCreateResponse;
  headers: Headers;
  status: 201;
};

export type CreateOAuthClientHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 500 | 503;
};

/**
 * Delete the specified OAuth client.
 *
 * @param id The unique identifier for the OAuth client
 * @throws DeleteOAuthClientHttpError
 */
export async function deleteOAuthClient(id: string, options?: ApiCallOptions): Promise<DeleteOAuthClientHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "delete",
    pathTemplate: "/api/v1/oauth-clients/{id}",
    pathVariables: { id },
    options,
  });
}

export type DeleteOAuthClientHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteOAuthClientHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Retrieves the specified OAuth client.
 *
 * @param id The unique identifier for the OAuth client
 * @throws GetOAuthClientHttpError
 */
export async function getOAuthClient(id: string, options?: ApiCallOptions): Promise<GetOAuthClientHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "get",
    pathTemplate: "/api/v1/oauth-clients/{id}",
    pathVariables: { id },
    options,
  });
}

export type GetOAuthClientHttpResponse = {
  data: OAuthClientAdminReadResponse | OAuthClientReadResponse;
  headers: Headers;
  status: 200;
};

export type GetOAuthClientHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Updates the specified OAuth client. Returns 202 Accepted with a client secret in the response body if a client secret is generated during the update (e.g., when adding client_secret to allowedAuthMethods). Otherwise returns 204 No Content. The `remove` operation is not supported for `/accessTokenDuration` or `/refreshTokenDuration`. Requests to update either duration using an access token issued by the OAuth client being patched are rejected with `403 Forbidden`.
 *
 * @param id The unique identifier for the OAuth client
 * @param body an object with the body content
 * @throws PatchOAuthClientHttpError
 */
export async function patchOAuthClient(
  id: string,
  body: OAuthClientUpdate[],
  options?: ApiCallOptions,
): Promise<PatchOAuthClientHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "patch",
    pathTemplate: "/api/v1/oauth-clients/{id}",
    pathVariables: { id },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchOAuthClientHttpResponse = PatchOAuthClient202HttpResponse | PatchOAuthClient204HttpResponse;

export type PatchOAuthClient202HttpResponse = {
  data: OAuthClientPatchResponse;
  headers: Headers;
  status: 202;
};

export type PatchOAuthClient204HttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchOAuthClientHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Publishes the specified OAuth client. By default, OAuth clients are bound to the tenant that created it. Publishing shares the client and makes it available to all other tenants within a region. Third-party applications connecting to Qlik Cloud can then have the same client ID for all Qlik Cloud tenants.
 *
 * @param id The unique identifier for the OAuth client
 * @throws PublishOAuthClientHttpError
 */
export async function publishOAuthClient(
  id: string,
  options?: ApiCallOptions,
): Promise<PublishOAuthClientHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "post",
    pathTemplate: "/api/v1/oauth-clients/{id}/actions/publish",
    pathVariables: { id },
    options,
  });
}

export type PublishOAuthClientHttpResponse = {
  data: OAuthClientPublishResponse;
  headers: Headers;
  status: 201;
};

export type PublishOAuthClientHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Create a new client secret for the specified OAuth client. An OAuth client can have a maximum of 5 client secrets at one time.
 *
 * @param id The unique identifier for the OAuth client
 * @throws CreateOAuthClientSecretHttpError
 */
export async function createOAuthClientSecret(
  id: string,
  options?: ApiCallOptions,
): Promise<CreateOAuthClientSecretHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "post",
    pathTemplate: "/api/v1/oauth-clients/{id}/client-secrets",
    pathVariables: { id },
    options,
  });
}

export type CreateOAuthClientSecretHttpResponse = {
  data: OAuthClientSecretResponse;
  headers: Headers;
  status: 201;
};

export type CreateOAuthClientSecretHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 409 | 500 | 503;
};

/**
 * Deletes a specific client secret for an OAuth client.
 *
 * @param id The unique identifier for the OAuth client
 * @param hint The unique identifier for the OAuth secret
 * @throws DeleteOAuthClientSecretHttpError
 */
export async function deleteOAuthClientSecret(
  id: string,
  hint: string,
  options?: ApiCallOptions,
): Promise<DeleteOAuthClientSecretHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "delete",
    pathTemplate: "/api/v1/oauth-clients/{id}/client-secrets/{hint}",
    pathVariables: { id, hint },
    options,
  });
}

export type DeleteOAuthClientSecretHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteOAuthClientSecretHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Deletes the connection config for the calling tenant, related to the supplied client id.
 *
 * @param id The unique identifier for the OAuth client
 * @throws DeleteOAuthClientConnectionConfigHttpError
 */
export async function deleteOAuthClientConnectionConfig(
  id: string,
  options?: ApiCallOptions,
): Promise<DeleteOAuthClientConnectionConfigHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "delete",
    pathTemplate: "/api/v1/oauth-clients/{id}/connection-configs/me",
    pathVariables: { id },
    options,
  });
}

export type DeleteOAuthClientConnectionConfigHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteOAuthClientConnectionConfigHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Retrieves the consent method and connection status for the OAuth client. For CIMD clients, also retrieves the token duration overrides.
 *
 * @param id The unique identifier for an OAuth client
 * @throws GetOAuthClientConnectionConfigHttpError
 */
export async function getOAuthClientConnectionConfig(
  id: string,
  options?: ApiCallOptions,
): Promise<GetOAuthClientConnectionConfigHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "get",
    pathTemplate: "/api/v1/oauth-clients/{id}/connection-configs/me",
    pathVariables: { id },
    options,
  });
}

export type GetOAuthClientConnectionConfigHttpResponse = {
  data: ConnectionConfigReadResponse;
  headers: Headers;
  status: 200;
};

export type GetOAuthClientConnectionConfigHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Updates the consent method for the specified OAuth client. For CIMD clients, also supports updating access and refresh token duration overrides. Requests to update either duration using an access token issued by the OAuth client whose connection config is being patched are rejected with `403 Forbidden`.
 *
 * @param id The unique identifier for the OAuth client
 * @param body an object with the body content
 * @throws PatchOAuthClientConnectionConfigHttpError
 */
export async function patchOAuthClientConnectionConfig(
  id: string,
  body: OAuthConnectionConfigUpdate[],
  options?: ApiCallOptions,
): Promise<PatchOAuthClientConnectionConfigHttpResponse> {
  return invokeFetch("oauth-clients", {
    method: "patch",
    pathTemplate: "/api/v1/oauth-clients/{id}/connection-configs/me",
    pathVariables: { id },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchOAuthClientConnectionConfigHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchOAuthClientConnectionConfigHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Clears the cache for oauth-clients api requests.
 */
export function clearCache() {
  return clearApiCache("oauth-clients");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type OauthClientsAPI = {
  /**
   * Retrieve all OAuth clients.
   * @example
   * getOAuthClients(
   *   {
   *     filter: "appType eq \"spa\" and clientId eq \"b3ee66d6f21d1611efa89a425f656f6f\"",
   *     totalResults: true
   *   }
   * )
   *
   * @param query an object with query parameters
   * @throws GetOAuthClientsHttpError
   */
  getOAuthClients: typeof getOAuthClients;
  /**
   * Create a new OAuth client. Requires `TenantAdmin` role when created in-tenant. `appType` cannot be changed after creation. Consent method and published state can be changed after creation. For supported `appType`, use `PATCH /oauth-clients/{id}/connection-configs/me` to change consent method, and `POST /oauth-clients/{id}/actions/publish` to change the client to published after creation.
   *
   * @param body an object with the body content
   * @throws CreateOAuthClientHttpError
   */
  createOAuthClient: typeof createOAuthClient;
  /**
   * Delete the specified OAuth client.
   *
   * @param id The unique identifier for the OAuth client
   * @throws DeleteOAuthClientHttpError
   */
  deleteOAuthClient: typeof deleteOAuthClient;
  /**
   * Retrieves the specified OAuth client.
   *
   * @param id The unique identifier for the OAuth client
   * @throws GetOAuthClientHttpError
   */
  getOAuthClient: typeof getOAuthClient;
  /**
   * Updates the specified OAuth client. Returns 202 Accepted with a client secret in the response body if a client secret is generated during the update (e.g., when adding client_secret to allowedAuthMethods). Otherwise returns 204 No Content. The `remove` operation is not supported for `/accessTokenDuration` or `/refreshTokenDuration`. Requests to update either duration using an access token issued by the OAuth client being patched are rejected with `403 Forbidden`.
   *
   * @param id The unique identifier for the OAuth client
   * @param body an object with the body content
   * @throws PatchOAuthClientHttpError
   */
  patchOAuthClient: typeof patchOAuthClient;
  /**
   * Publishes the specified OAuth client. By default, OAuth clients are bound to the tenant that created it. Publishing shares the client and makes it available to all other tenants within a region. Third-party applications connecting to Qlik Cloud can then have the same client ID for all Qlik Cloud tenants.
   *
   * @param id The unique identifier for the OAuth client
   * @throws PublishOAuthClientHttpError
   */
  publishOAuthClient: typeof publishOAuthClient;
  /**
   * Create a new client secret for the specified OAuth client. An OAuth client can have a maximum of 5 client secrets at one time.
   *
   * @param id The unique identifier for the OAuth client
   * @throws CreateOAuthClientSecretHttpError
   */
  createOAuthClientSecret: typeof createOAuthClientSecret;
  /**
   * Deletes a specific client secret for an OAuth client.
   *
   * @param id The unique identifier for the OAuth client
   * @param hint The unique identifier for the OAuth secret
   * @throws DeleteOAuthClientSecretHttpError
   */
  deleteOAuthClientSecret: typeof deleteOAuthClientSecret;
  /**
   * Deletes the connection config for the calling tenant, related to the supplied client id.
   *
   * @param id The unique identifier for the OAuth client
   * @throws DeleteOAuthClientConnectionConfigHttpError
   */
  deleteOAuthClientConnectionConfig: typeof deleteOAuthClientConnectionConfig;
  /**
   * Retrieves the consent method and connection status for the OAuth client. For CIMD clients, also retrieves the token duration overrides.
   *
   * @param id The unique identifier for an OAuth client
   * @throws GetOAuthClientConnectionConfigHttpError
   */
  getOAuthClientConnectionConfig: typeof getOAuthClientConnectionConfig;
  /**
   * Updates the consent method for the specified OAuth client. For CIMD clients, also supports updating access and refresh token duration overrides. Requests to update either duration using an access token issued by the OAuth client whose connection config is being patched are rejected with `403 Forbidden`.
   *
   * @param id The unique identifier for the OAuth client
   * @param body an object with the body content
   * @throws PatchOAuthClientConnectionConfigHttpError
   */
  patchOAuthClientConnectionConfig: typeof patchOAuthClientConnectionConfig;
  /**
   * Clears the cache for oauth-clients api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the oauth-clients api
 */
const oauthClientsExport: OauthClientsAPI = {
  getOAuthClients,
  createOAuthClient,
  deleteOAuthClient,
  getOAuthClient,
  patchOAuthClient,
  publishOAuthClient,
  createOAuthClientSecret,
  deleteOAuthClientSecret,
  deleteOAuthClientConnectionConfig,
  getOAuthClientConnectionConfig,
  patchOAuthClientConnectionConfig,
  clearCache,
};
export default oauthClientsExport;
