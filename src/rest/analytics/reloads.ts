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

export type Error = {
  /** The error code is in form of 'RELOADS-xxx'. ranges from 'RELOADS-001' to 'RELOADS-013'.  */
  code: string;
  /** A detailed description of the error */
  detail?: string;
  /** A short description of the error */
  title: string;
};

/**
 * @example
 * {
 *   errors: [
 *     {
 *       code: "RELOADS-001",
 *       detail: "detailed error message",
 *       title: "short error message"
 *     }
 *   ]
 * }
 */
export type Errors = {
  errors?: Error[];
};

/**
 * @example
 * {
 *   href: "http://example.com"
 * }
 */
export type Href = {
  href?: string;
};

export type PageLink = {
  next?: Href;
  prev?: Href;
  self?: Href;
};

/**
 * The boolean value used to present the reload is partial or not.
 * @example
 * false
 */
export type Partial = boolean;

export type Reload = {
  /** The ID of the app. */
  appId: string;
  /** The time the reload job was created. */
  creationTime: string;
  /** The time the reload job finished. */
  endTime?: string;
  /** The timestamp returned from the Sense engine upon successful reload. */
  engineTime?: string;
  /** The error code when the status is FAILED. */
  errorCode?: string;
  /** The error message when the status is FAILED. Plain text without markup or control characters; a longer message is truncated and ends with "…". */
  errorMessage?: string;
  /** The ID of the reload. */
  id: string;
  links?: SelfLink;
  /** The log describing the result of the latest reload execution from the request. */
  log?: string;
  /** The boolean value used to present the reload is partial or not. */
  partial?: Partial;
  /** The String field identifying the specific resource ID within that service */
  resourceId?: ResourceId;
  /** The String field identifying the service type that triggered the reload, e.g. "api" */
  resourceType?: ResourceType;
  /** The time the reload job was consumed from the queue. */
  startTime?: string;
  /** The status of the reload. There are seven statuses. `QUEUED`, `RELOADING`, `CANCELING` are the active statuses. `SUCCEEDED`, `FAILED`, `CANCELED`, `EXCEEDED_LIMIT` are the end statuses. */
  status: Status;
  /** The ID of the tenant who owns the reload. */
  tenantId: string;
  /** What initiated the reload: hub = one-time reload manually triggered in hub, chronos = time based scheduled reload triggered by chronos, external = reload triggered via external API request, automations = reload triggered in automation, data-refresh = reload triggered by refresh of data, choreographer = reload triggered by choreographer. */
  type: Type;
  /** The ID of the user who created the reload. */
  userId: string;
  /** The weight of the reload for the same tenant. The higher the weight, the sooner the reload will be scheduled relative to other reloads for the same tenant. The personal app will be always set as 1. */
  weight?: Weight;
};

export type ReloadRequest = {
  /** The ID of the app to be reloaded. */
  appId: string;
  /** The boolean value used to present the reload is partial or not */
  partial?: boolean;
  /** The String field identifying the specific resource ID within that service */
  resourceId?: ResourceId;
  /** The String field identifying the service type that triggered the reload, e.g. "api" */
  resourceType?: ResourceType;
  /** The variables to be used in the load script. Maximum of 20 variables allowed. Both names and values are limited to 256 bytes (UTF-8 encoded) each; longer names or values are rejected with 400. Note that `maxLength` counts characters, so values containing multi-byte characters may be rejected before reaching 256 characters. */
  variables?: Record<string, string>;
  /** The weight of the reload for the same tenant. The higher the weight, the sooner the reload will be scheduled relative to other reloads for the same tenant. The personal app will be always set as 1. */
  weight?: Weight;
};

export type ReloadStatus = {
  /** The status of the reload. */
  status?: "QUEUED" | "RELOADING" | "CANCELING" | "SUCCEEDED" | "FAILED" | "CANCELED" | "EXCEEDED_LIMIT";
};

export type Reloads = {
  data: Reload[];
  links: PageLink;
};

/**
 * The String field identifying the specific resource ID within that service
 * @example
 * "5be59decca62aa00097268a4"
 */
export type ResourceId = string;

/**
 * The String field identifying the service type that triggered the reload, e.g. "api"
 * @example
 * "api"
 */
export type ResourceType = "api" | "reload-tasks" | "tasks" | "automate";

export type SelfLink = {
  self?: Href;
};

/**
 * The status of the reload. There are seven statuses. `QUEUED`, `RELOADING`, `CANCELING` are the active statuses. `SUCCEEDED`, `FAILED`, `CANCELED`, `EXCEEDED_LIMIT` are the end statuses.
 * @example
 * "FAILED"
 */
export type Status = "QUEUED" | "RELOADING" | "CANCELING" | "SUCCEEDED" | "FAILED" | "CANCELED" | "EXCEEDED_LIMIT";

/**
 * What initiated the reload: hub = one-time reload manually triggered in hub, chronos = time based scheduled reload triggered by chronos, external = reload triggered via external API request, automations = reload triggered in automation, data-refresh = reload triggered by refresh of data, choreographer = reload triggered by choreographer.
 * @example
 * "chronos"
 */
export type Type = "hub" | "external" | "chronos" | "automations" | "data-refresh" | "choreographer";

/**
 * The weight of the reload for the same tenant. The higher the weight, the sooner the reload will be scheduled relative to other reloads for the same tenant. The personal app will be always set as 1.
 */
export type Weight = number;

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * Finds and returns the reloads that the user has access to. Without `appId`, `admin.reload:list` is required. With `appId`, either `admin.reload:list` or reload permission on the app is required; `app:reload` for apps in shared or managed spaces, `app.private:reload` for apps in a personal space.
 * @example
 * getReloads(
 *   {
 *     filter: "(status eq \"FAILED\" or status eq \"EXCEEDED_LIMIT\") and partial eq \"false\" and type eq \"chronos\"
 *     "
 *   }
 * )
 *
 * @param query an object with query parameters
 * @throws GetReloadsHttpError
 */
export async function getReloads(
  query?: {
    /** The UUID formatted string used to search for an app's reload history entries. Required unless the caller is a TenantAdmin, who may omit it to list all reload history in the tenant. */
    appId?: string;
    /** SCIM filter expression used to search for reloads.
     * The filter syntax is defined in RFC 7644 section 3.4.2.2
     *
     * Supported attributes:
     * - status: see #schemas/Status
     * - partial: see #schemas/Partial
     * - type: see #schemas/Type
     *
     * Supported operators:
     * - eq */
    filter?: string;
    /** The maximum number of resources to return for a request. The limit must be an integer between 1 and 100 (inclusive). */
    limit?: number;
    /** The boolean value used to include the log field or not, set log=true to include the log field. */
    log?: boolean;
    /** The cursor to the next page of resources. Provide either the next or prev cursor, but not both. */
    next?: string;
    /** The boolean value used to search for a reload is partial or not. */
    partial?: boolean;
    /** The cursor to the previous page of resources. Provide either the next or prev cursor, but not both. */
    prev?: string;
    /** The field to sort by, with +/- prefix indicating sort order */
    sort?:
      | "creationTime"
      | "+creationTime"
      | "-creationTime"
      | "status"
      | "+status"
      | "-status"
      | "startTime"
      | "+startTime"
      | "-startTime"
      | "endTime"
      | "+endTime"
      | "-endTime";
  },
  options?: ApiCallOptions,
): Promise<GetReloadsHttpResponse> {
  return invokeFetch("analytics/reloads", {
    method: "get",
    pathTemplate: "/api/analytics/reloads",
    query,
    options,
  });
}

export type GetReloadsHttpResponse = {
  data: Reloads;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetReloadsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetReloadsHttpResponse>;
};

export type GetReloadsHttpError = {
  data: Errors;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Reloads an app specified by an app ID. The reload is queued and executed asynchronously; poll the returned reload for its status. `partial` defaults to `false`.
 *
 * @param body an object with the body content
 * @throws CreateReloadHttpError
 */
export async function createReload(body: ReloadRequest, options?: ApiCallOptions): Promise<CreateReloadHttpResponse> {
  return invokeFetch("analytics/reloads", {
    method: "post",
    pathTemplate: "/api/analytics/reloads",
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateReloadHttpResponse = {
  data: Reload;
  headers: Headers;
  status: 201;
};

export type CreateReloadHttpError = {
  data: Errors;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 409 | 500 | 503;
};

/**
 * Finds and returns a reload record. Requires `admin.reload:list`, or reload permission on the reload's app (`app:reload` for shared or managed spaces, `app.private:reload` for a personal space).
 *
 * @param reloadId The unique identifier of the reload.
 * @throws GetReloadHttpError
 */
export async function getReload(reloadId: string, options?: ApiCallOptions): Promise<GetReloadHttpResponse> {
  return invokeFetch("analytics/reloads", {
    method: "get",
    pathTemplate: "/api/analytics/reloads/{reloadId}",
    pathVariables: { reloadId },
    options,
  });
}

export type GetReloadHttpResponse = {
  data: Reload;
  headers: Headers;
  status: 200;
};

export type GetReloadHttpError = {
  data: Errors;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Cancels a reload that is in progress or has been queued. Returns 202 while the cancellation is in progress and 204 once the reload is cancelled. Repeating the request on a reload that is being cancelled returns 202 again, and on a cancelled reload returns 204 again. A reload that has already succeeded or failed returns 409.
 *
 * @param reloadId The unique identifier of the reload.
 * @throws CancelReloadHttpError
 */
export async function cancelReload(reloadId: string, options?: ApiCallOptions): Promise<CancelReloadHttpResponse> {
  return invokeFetch("analytics/reloads", {
    method: "post",
    pathTemplate: "/api/analytics/reloads/{reloadId}/actions/cancel",
    pathVariables: { reloadId },
    options,
  });
}

export type CancelReloadHttpResponse = CancelReload202HttpResponse | CancelReload204HttpResponse;

export type CancelReload202HttpResponse = {
  data: ReloadStatus;
  headers: Headers;
  status: 202;
};

export type CancelReload204HttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type CancelReloadHttpError = {
  data: Errors;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 409 | 500 | 503;
};

/**
 * Clears the cache for analytics/reloads api requests.
 */
export function clearCache() {
  return clearApiCache("analytics/reloads");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type ReloadsAPI = {
  /**
   * Finds and returns the reloads that the user has access to. Without `appId`, `admin.reload:list` is required. With `appId`, either `admin.reload:list` or reload permission on the app is required; `app:reload` for apps in shared or managed spaces, `app.private:reload` for apps in a personal space.
   * @example
   * getReloads(
   *   {
   *     filter: "(status eq \"FAILED\" or status eq \"EXCEEDED_LIMIT\") and partial eq \"false\" and type eq \"chronos\"
   *     "
   *   }
   * )
   *
   * @param query an object with query parameters
   * @throws GetReloadsHttpError
   */
  getReloads: typeof getReloads;
  /**
   * Reloads an app specified by an app ID. The reload is queued and executed asynchronously; poll the returned reload for its status. `partial` defaults to `false`.
   *
   * @param body an object with the body content
   * @throws CreateReloadHttpError
   */
  createReload: typeof createReload;
  /**
   * Finds and returns a reload record. Requires `admin.reload:list`, or reload permission on the reload's app (`app:reload` for shared or managed spaces, `app.private:reload` for a personal space).
   *
   * @param reloadId The unique identifier of the reload.
   * @throws GetReloadHttpError
   */
  getReload: typeof getReload;
  /**
   * Cancels a reload that is in progress or has been queued. Returns 202 while the cancellation is in progress and 204 once the reload is cancelled. Repeating the request on a reload that is being cancelled returns 202 again, and on a cancelled reload returns 204 again. A reload that has already succeeded or failed returns 409.
   *
   * @param reloadId The unique identifier of the reload.
   * @throws CancelReloadHttpError
   */
  cancelReload: typeof cancelReload;
  /**
   * Clears the cache for reloads api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the reloads api
 */
const reloadsExport: ReloadsAPI = { getReloads, createReload, getReload, cancelReload, clearCache };
export default reloadsExport;
