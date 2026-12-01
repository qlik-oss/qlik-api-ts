/*
 * ------------------------------------------------------------------------
 * ## THIS FILE WAS GENERATED WITH QMFE-API-GENERATOR                    ##
 * ##                                                                    ##
 * ## AUTHOR: frontend-core-team                                         ##
 * ------------------------------------------------------------------------
 */

import {
  clearApiCache,
  invokeFetch,
  type ApiCallOptions,
  type DownloadableBlob,
  type PageCallOptions,
} from "#public/invoke-fetch";

/* -------------------------------------------------------------------------- */
/*                                Public types                                */
/* -------------------------------------------------------------------------- */

export type ArchiveItem = {
  /** The type that content is encoded in, always "application/json". */
  contentType?: string;
  /** Additional information about the event's details. The structure depends on the type and version of the event. */
  data?: unknown;
  /** The event's unique identifier. */
  eventId?: string;
  /** The RFC3339 datetime when the event happened. */
  eventTime?: string;
  /** The type of event that describes committed action. */
  eventType?: string;
  /** The version of the event type. */
  eventTypeVersion?: string;
  /** The availability of the properties depends on the event and the context it was triggered in. */
  extensions?: EventExtensions;
  /** The source of the event message, usually the producing service. */
  source?: string;
  /** The ID of the tenant that owns the item. This is populated using the JWT. */
  tenantId?: string;
  /** The ID of the user who performed the action that triggered the event. */
  userId?: string;
};

export type ErrorResponse = {
  errors?: {
    code?: string;
    detail?: string;
    title?: string;
  }[];
  traceId?: string;
};

/**
 * The availability of the properties depends on the event and the context it was triggered in.
 */
export type EventExtensions = {
  /** Specifies the entity performing the action on behalf of another party listed as triggering the action. */
  actor?: {
    /** Opaque value identifying impersonating entity. */
    sub?: string;
    /** The type of the impersonating entity. */
    subType?: string;
  };
  /** Id of the owner of the resource affected by the eventContext. */
  ownerId?: string;
  /** Id of the space related to the action performed on the eventContext. */
  spaceId?: string;
  /** If the event originated from a sub resource the topLevelResourceId contains the id of the top level resource associated with the sub resource. */
  topLevelResourceId?: string;
  /** Might be present if the action is of type "updated" and should contain information about the changes made to the resource. */
  updates?: unknown;
};

export type GetArchiveResult = {
  /** List of archived events. The structure of the events depend on their type and version. */
  data?: ArchiveItem[];
};

export type GetByIDResult = {
  /** The type that content is encoded in, always "application/json". */
  contentType?: string;
  /** Additional information about the event's details. The structure depends on the type and version of the event. */
  data?: unknown;
  /** The event's unique identifier. */
  eventId?: string;
  /** The RFC3339 datetime when the event happened. */
  eventTime?: string;
  /** The type of event that describes committed action. */
  eventType?: string;
  /** The version of the event type. */
  eventTypeVersion?: string;
  /** The availability of the properties depends on the event and the context it was triggered in. */
  extensions?: EventExtensions;
  /** The resource item's unique identifier. */
  id?: string;
  links?: GetLinks;
  /** The source of the event message, usually the producing service. */
  source?: string;
  /** The ID of the tenant that owns the item. This is populated using the JWT. */
  tenantId?: string;
  /** The ID of the user who performed the action that triggered the event. */
  userId?: string;
};

export type GetLinks = {
  self?: Href;
};

export type GetObjectsResult = {
  /** List of requested resources. */
  data?: string[];
  links?: ListLinks;
};

export type GetResult = {
  /** List of audit items. */
  data?: GetByIDResult[];
  links?: ListLinks;
};

export type GetSettingsResult = {
  /** Server configuration options. */
  data?: {
    /** Is Long Term Storage archiving enabled?. */
    ArchiveEnabled?: boolean;
    /** The events TTL in seconds. */
    EventTTL?: number;
  };
};

export type ListLinks = {
  next?: Href;
  prev?: Href;
  self?: Href;
};

export type Href = {
  href?: string;
};

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * Retrieves list of events for subscribed services for your tenant. Stores events for 90 days, after which they can be accessed via `/v1/audits/archive`.
 *
 * @param query an object with query parameters
 * @throws GetAuditsHttpError
 */
export async function getAudits(
  query?: {
    /** The start/end time interval formatted in ISO 8601 to search by eventTime. For example, "?eventTime=2021-07-14T18:41:15.00Z/2021-07-14T18:41:15.99Z". */
    eventTime?: string;
    /** The case-sensitive string used to search by eventType. Retrieve a list of possible eventTypes with `/v1/audits/types`. */
    eventType?: string;
    /** The comma separated list of audit unique identifiers. */
    id?: string;
    /** The maximum number of resources to return for a request. */
    limit?: number;
    /** The cursor to the next page of resources. Provide either the next or prev cursor, but not both. */
    next?: string;
    /** The cursor to the previous page of resources. Provide either the next or prev cursor, but not both. */
    prev?: string;
    /** The property of a resource to sort on (default sort is -eventTime). The supported properties are source, eventType, and eventTime. A property must be prefixed by + or - to indicate ascending or descending sort order respectively. */
    sort?: string;
    /** The case-sensitive string used to search by source. Retrieve a list of possible sources with `/v1/audits/sources`. */
    source?: string;
    /** The case-sensitive string used to search by userId. */
    userId?: string;
  },
  options?: ApiCallOptions,
): Promise<GetAuditsHttpResponse> {
  return invokeFetch("audits", {
    method: "get",
    pathTemplate: "/api/v1/audits",
    query,
    options,
  });
}

export type GetAuditsHttpResponse = {
  data: GetResult;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetAuditsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetAuditsHttpResponse>;
};

export type GetAuditsHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 500;
};

/**
 * Returns a Qlik Sense application (QVF file) containing usage data for the tenant's subscription. Requesting user must be assigned the `TenantAdmin` role. Available only for Capacity subscriptions. Consumption report is updated once per day.
 *
 * @throws FetchConsumptionAppAuditsHttpError
 */
export async function fetchConsumptionAppAudits(
  options?: ApiCallOptions,
): Promise<FetchConsumptionAppAuditsHttpResponse> {
  return invokeFetch("audits", {
    method: "post",
    pathTemplate: "/api/v1/audits/actions/fetch-consumption-app",
    options,
  });
}

export type FetchConsumptionAppAuditsHttpResponse = {
  data: DownloadableBlob;
  headers: Headers;
  status: 200;
};

export type FetchConsumptionAppAuditsHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500;
};

/**
 * Retrieves audit events from long-term storage. Returns all archived audit events for the specified date and tenant, formatted as a JSON array.
 * Archived events are retained for the full lifetime of the tenant, and are not removed or size-limited.
 *
 * @param query an object with query parameters
 * @throws GetArchivedAuditsHttpError
 */
export async function getArchivedAudits(
  query: {
    /** Date to be used as filter and criteria during extraction. */
    date: string;
  },
  options?: ApiCallOptions,
): Promise<GetArchivedAuditsHttpResponse> {
  return invokeFetch("audits", {
    method: "get",
    pathTemplate: "/api/v1/audits/archive",
    query,
    options,
  });
}

export type GetArchivedAuditsHttpResponse = {
  data: GetArchiveResult;
  headers: Headers;
  status: 200;
};

export type GetArchivedAuditsHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 404 | 500;
};

/**
 * Returns the server configuration options. It includes options that represent the server configuration state and parameters that were used to run the server with certain functionality.
 *
 * @throws GetAuditsSettingsHttpError
 */
export async function getAuditsSettings(options?: ApiCallOptions): Promise<GetAuditsSettingsHttpResponse> {
  return invokeFetch("audits", {
    method: "get",
    pathTemplate: "/api/v1/audits/settings",
    options,
  });
}

export type GetAuditsSettingsHttpResponse = {
  data: GetSettingsResult;
  headers: Headers;
  status: 200;
};

export type GetAuditsSettingsHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 401 | 500;
};

/**
 * Finds and returns the list of possible event sources for this tenant.
 *
 * @throws GetAuditSourcesHttpError
 */
export async function getAuditSources(options?: ApiCallOptions): Promise<GetAuditSourcesHttpResponse> {
  return invokeFetch("audits", {
    method: "get",
    pathTemplate: "/api/v1/audits/sources",
    options,
  });
}

export type GetAuditSourcesHttpResponse = {
  data: GetObjectsResult;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetAuditSourcesHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetAuditSourcesHttpResponse>;
};

export type GetAuditSourcesHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 401 | 500;
};

/**
 * Finds and returns the list of possible event types for this tenant.
 *
 * @throws GetAuditTypesHttpError
 */
export async function getAuditTypes(options?: ApiCallOptions): Promise<GetAuditTypesHttpResponse> {
  return invokeFetch("audits", {
    method: "get",
    pathTemplate: "/api/v1/audits/types",
    options,
  });
}

export type GetAuditTypesHttpResponse = {
  data: GetObjectsResult;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetAuditTypesHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetAuditTypesHttpResponse>;
};

export type GetAuditTypesHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 401 | 500;
};

/**
 * Finds and returns a specific audit events for the given event ID.
 *
 * @param id The audit item's unique identifier.
 * @throws GetAuditHttpError
 */
export async function getAudit(id: string, options?: ApiCallOptions): Promise<GetAuditHttpResponse> {
  return invokeFetch("audits", {
    method: "get",
    pathTemplate: "/api/v1/audits/{id}",
    pathVariables: { id },
    options,
  });
}

export type GetAuditHttpResponse = {
  data: GetByIDResult;
  headers: Headers;
  status: 200;
};

export type GetAuditHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 404 | 500;
};

/**
 * Clears the cache for audits api requests.
 */
export function clearCache() {
  return clearApiCache("audits");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type AuditsAPI = {
  /**
   * Retrieves list of events for subscribed services for your tenant. Stores events for 90 days, after which they can be accessed via `/v1/audits/archive`.
   *
   * @param query an object with query parameters
   * @throws GetAuditsHttpError
   */
  getAudits: typeof getAudits;
  /**
   * Returns a Qlik Sense application (QVF file) containing usage data for the tenant's subscription. Requesting user must be assigned the `TenantAdmin` role. Available only for Capacity subscriptions. Consumption report is updated once per day.
   *
   * @throws FetchConsumptionAppAuditsHttpError
   */
  fetchConsumptionAppAudits: typeof fetchConsumptionAppAudits;
  /**
   * Retrieves audit events from long-term storage. Returns all archived audit events for the specified date and tenant, formatted as a JSON array.
   * Archived events are retained for the full lifetime of the tenant, and are not removed or size-limited.
   *
   * @param query an object with query parameters
   * @throws GetArchivedAuditsHttpError
   */
  getArchivedAudits: typeof getArchivedAudits;
  /**
   * Returns the server configuration options. It includes options that represent the server configuration state and parameters that were used to run the server with certain functionality.
   *
   * @throws GetAuditsSettingsHttpError
   */
  getAuditsSettings: typeof getAuditsSettings;
  /**
   * Finds and returns the list of possible event sources for this tenant.
   *
   * @throws GetAuditSourcesHttpError
   */
  getAuditSources: typeof getAuditSources;
  /**
   * Finds and returns the list of possible event types for this tenant.
   *
   * @throws GetAuditTypesHttpError
   */
  getAuditTypes: typeof getAuditTypes;
  /**
   * Finds and returns a specific audit events for the given event ID.
   *
   * @param id The audit item's unique identifier.
   * @throws GetAuditHttpError
   */
  getAudit: typeof getAudit;
  /**
   * Clears the cache for audits api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the audits api
 */
const auditsExport: AuditsAPI = {
  getAudits,
  fetchConsumptionAppAudits,
  getArchivedAudits,
  getAuditsSettings,
  getAuditSources,
  getAuditTypes,
  getAudit,
  clearCache,
};
export default auditsExport;
