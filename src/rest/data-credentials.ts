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

export type ActionFilterOrphanRequest = {
  /** Filtering on datasource ID of credentials */
  datasourceID?: string;
  /** Filtering on separate status of credentials: * 0 - embedded credential * 1 - separated credential */
  qSeparated?: 0 | 1;
  /** Filtering on type of credentials */
  qType?: string;
};

export type ActionFilterOrphanResponse = {
  /** Number of orphan credentials found */
  count: number;
  data: OrphanCredentialResItem[];
};

export type Credential = {
  /** Datetime when the credential was created */
  created?: string;
  /** ID datasource that the credential is created for */
  datasourceID?: string;
  links?: Link;
  /** Number of linked connections */
  qConnCount: number;
  /** UUID of the credential */
  qID: string;
  /** Name of the credential */
  qName: string;
  /** Reference key of credential in redis */
  qReferenceKey?: string;
  /** Type of credential */
  qType: string;
  /** Datetime when the credential was last updated */
  updated?: string;
};

/**
 * Credential
 */
export type CredentialCreate = {
  /** ID of connection that will be associated with the credential */
  connectionId?: string;
  /** ID datasource that the credential is created for */
  datasourceID?: string;
  /** UUID of the credential */
  qID?: string;
  /** Name of the credential */
  qName: string;
  /** Password */
  qPassword: string;
  /** Type of credential (i.e. connector provider of the corresponding connection) */
  qType: string;
  /** User name */
  qUsername: string;
};

export type Error = {
  /** Unique internal error code */
  code?: string;
  /** More concrete details */
  detail?: string;
  /** HTTP status code */
  status?: number;
  /** A summary in english explaining what went wrong */
  title?: string;
};

export type Errors = Error[];

export type Link = {
  /** Link to current query */
  self: {
    /** URL pointing to the resource */
    href: string;
  };
};

/**
 * Orphan credential
 */
export type OrphanCredentialResItem = {
  /** Datetime when the credential was created */
  created: string;
  /** ID datasource that the credential is created for */
  datasourceID?: string;
  /** UUID of the credential */
  qID: string;
  /** Name of the credential */
  qName: string;
  /** Type of credential (i.e. connector provider of the corresponding connection) */
  qType: string;
  /** Tenant ID of the credential's owner */
  tenant?: string;
  /** Datetime when the credential was last updated */
  updated: string;
  /** User ID of the credential's owner */
  user?: string;
};

export type PatchRequest = {
  /** Operation type */
  op: "add" | "replace" | "remove";
  /** Path to the target field to be patched */
  path: string;
  /** Value used for the patch. Required only for `add` or `replace` operations. The value type should match the type of the target field. */
  value?: string | boolean | number | unknown[];
}[];

export type ResponseErrors = {
  errors?: Errors;
};

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * Gets list of orphan data credentials (i.e. credentials that are not associated to any data connection) filtering on properties defined in request body
 *
 * @param body an object with the body content
 * @throws FilterOrphanedDataCredentialsHttpError
 */
export async function filterOrphanedDataCredentials(
  body: ActionFilterOrphanRequest,
  options?: ApiCallOptions,
): Promise<FilterOrphanedDataCredentialsHttpResponse> {
  return invokeFetch("data-credentials", {
    method: "post",
    pathTemplate: "/api/v1/data-credentials/actions/filter-orphan",
    body,
    contentType: "application/json",
    options,
  });
}

export type FilterOrphanedDataCredentialsHttpResponse = {
  data: ActionFilterOrphanResponse;
  headers: Headers;
  status: 200;
};

export type FilterOrphanedDataCredentialsHttpError = {
  data: ResponseErrors;
  headers: Headers;
  status: 400 | 403;
};

/**
 * Deletes the specified credential by ID (or by name when type=credentialname is set in query)
 * @example
 * deleteDataCredential(
 *   "027d2703-e745-43ec-8876-a2e6ac341700",
 *   {
 *     byCredentialName: false
 *   }
 * )
 *
 * @param qID Credential ID
 * @param query an object with query parameters
 * @throws DeleteDataCredentialHttpError
 */
export async function deleteDataCredential(
  qID: string,
  query?: {
    /** If set to true, credentialId in the query will be interpreted as credential's name */
    byCredentialName?: boolean;
  },
  options?: ApiCallOptions,
): Promise<DeleteDataCredentialHttpResponse> {
  return invokeFetch("data-credentials", {
    method: "delete",
    pathTemplate: "/api/v1/data-credentials/{qID}",
    pathVariables: { qID },
    query,
    options,
  });
}

export type DeleteDataCredentialHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteDataCredentialHttpError = {
  data: ResponseErrors;
  headers: Headers;
  status: 404;
};

/**
 * Gets a credential by ID (or by name when bycredentialname=true is set in query)
 * @example
 * getDataCredential(
 *   "027d2703-e745-43ec-8876-a2e6ac341700",
 *   {
 *     byCredentialName: false
 *   }
 * )
 *
 * @param qID Credential ID
 * @param query an object with query parameters
 * @throws GetDataCredentialHttpError
 */
export async function getDataCredential(
  qID: string,
  query?: {
    /** If set to true, credentialId in the query will be interpreted as credential's name */
    byCredentialName?: boolean;
  },
  options?: ApiCallOptions,
): Promise<GetDataCredentialHttpResponse> {
  return invokeFetch("data-credentials", {
    method: "get",
    pathTemplate: "/api/v1/data-credentials/{qID}",
    pathVariables: { qID },
    query,
    options,
  });
}

export type GetDataCredentialHttpResponse = {
  data: Credential;
  headers: Headers;
  status: 200;
};

export type GetDataCredentialHttpError = {
  data: ResponseErrors;
  headers: Headers;
  status: 400 | 404;
};

/**
 * Patches a credential specified by ID (or by name when bycredentialname=true is set in query)
 *
 * @param qID Credential ID
 * @param query an object with query parameters
 * @param body an object with the body content
 * @throws PatchDataCredentialHttpError
 */
export async function patchDataCredential(
  qID: string,
  query: {
    /** If set to true, credentialId in the query will be interpreted as credential's name */
    byCredentialName?: boolean;
  },
  body: PatchRequest,
  options?: ApiCallOptions,
): Promise<PatchDataCredentialHttpResponse> {
  return invokeFetch("data-credentials", {
    method: "patch",
    pathTemplate: "/api/v1/data-credentials/{qID}",
    pathVariables: { qID },
    query,
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchDataCredentialHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchDataCredentialHttpError = {
  data: ResponseErrors;
  headers: Headers;
  status: 400 | 404 | 409;
};

/**
 * Updates a credential specified by ID (or by name when bycredentialname=true is set in query)
 *
 * @param qID Credential ID
 * @param query an object with query parameters
 * @param body an object with the body content
 * @throws UpdateDataCredentialHttpError
 */
export async function updateDataCredential(
  qID: string,
  query: {
    /** If set to true, credentialId in the query will be interpreted as credential's name */
    byCredentialName?: boolean;
  },
  body: CredentialCreate,
  options?: ApiCallOptions,
): Promise<UpdateDataCredentialHttpResponse> {
  return invokeFetch("data-credentials", {
    method: "put",
    pathTemplate: "/api/v1/data-credentials/{qID}",
    pathVariables: { qID },
    query,
    body,
    contentType: "application/json",
    options,
  });
}

export type UpdateDataCredentialHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type UpdateDataCredentialHttpError = {
  data: ResponseErrors;
  headers: Headers;
  status: 400 | 404 | 409;
};

/**
 * Clears the cache for data-credentials api requests.
 */
export function clearCache() {
  return clearApiCache("data-credentials");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type DataCredentialsAPI = {
  /**
   * Gets list of orphan data credentials (i.e. credentials that are not associated to any data connection) filtering on properties defined in request body
   *
   * @param body an object with the body content
   * @throws FilterOrphanedDataCredentialsHttpError
   */
  filterOrphanedDataCredentials: typeof filterOrphanedDataCredentials;
  /**
   * Deletes the specified credential by ID (or by name when type=credentialname is set in query)
   * @example
   * deleteDataCredential(
   *   "027d2703-e745-43ec-8876-a2e6ac341700",
   *   {
   *     byCredentialName: false
   *   }
   * )
   *
   * @param qID Credential ID
   * @param query an object with query parameters
   * @throws DeleteDataCredentialHttpError
   */
  deleteDataCredential: typeof deleteDataCredential;
  /**
   * Gets a credential by ID (or by name when bycredentialname=true is set in query)
   * @example
   * getDataCredential(
   *   "027d2703-e745-43ec-8876-a2e6ac341700",
   *   {
   *     byCredentialName: false
   *   }
   * )
   *
   * @param qID Credential ID
   * @param query an object with query parameters
   * @throws GetDataCredentialHttpError
   */
  getDataCredential: typeof getDataCredential;
  /**
   * Patches a credential specified by ID (or by name when bycredentialname=true is set in query)
   *
   * @param qID Credential ID
   * @param query an object with query parameters
   * @param body an object with the body content
   * @throws PatchDataCredentialHttpError
   */
  patchDataCredential: typeof patchDataCredential;
  /**
   * Updates a credential specified by ID (or by name when bycredentialname=true is set in query)
   *
   * @param qID Credential ID
   * @param query an object with query parameters
   * @param body an object with the body content
   * @throws UpdateDataCredentialHttpError
   */
  updateDataCredential: typeof updateDataCredential;
  /**
   * Clears the cache for data-credentials api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the data-credentials api
 */
const dataCredentialsExport: DataCredentialsAPI = {
  filterOrphanedDataCredentials,
  deleteDataCredential,
  getDataCredential,
  patchDataCredential,
  updateDataCredential,
  clearCache,
};
export default dataCredentialsExport;
