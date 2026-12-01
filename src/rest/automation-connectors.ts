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

export type AutomationConnectorsList = {
  data?: AutomationConnectorsListObject[];
  links?: Links;
};

export type AutomationConnectorsListObject = {
  /** Indicates if the connector is billable. */
  billable?: boolean;
  /** The description of the automation connector. */
  description?: string | null;
  /** Indicates if the connector supports webhooks. */
  hasWebhooks?: boolean;
  readonly id?: string;
  /** The URL to the large logo of the connector. */
  logoLarge?: string | null;
  /** The URL to the medium logo of the connector. */
  logoMedium?: string | null;
  /** The URL to the small logo of the connector. */
  logoSmall?: string | null;
  /** The name of an automation connector. */
  name?: string;
};

export type Error = {
  /** The unique code for the error */
  code: string;
  /** May be used to provide additional details */
  detail?: string;
  /** A summary of what went wrong */
  title: string;
};

export type ErrorResponse = {
  errors?: Error[];
  /** A way to trace the source of the error. */
  traceId?: string;
};

export type Links = {
  next?: PaginationLink;
  prev?: PaginationLink;
};

export type PaginationLink = {
  /** The URL to a resource request */
  href?: string | null;
};

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * @deprecated
 *
 * Retrieves a list of automation connectors.
 *
 * @param query an object with query parameters
 * @throws GetAutomationConnectorsHttpError
 */
export async function getAutomationConnectors(
  query?: {
    /** Pagination cursor returned from a previous request. */
    cursor?: string;
    /** Filters the result based on the specified criteria: name. */
    filter?: string;
    /** The number of automation connectors to retrieve. */
    limit?: number;
    /** The field to sort by, with +- prefix indicating sort order. (`?sort=-name` => sort on the `name` field using descending order). */
    sort?: "id" | "-id" | "+id" | "name" | "+name" | "-name";
  },
  options?: ApiCallOptions,
): Promise<GetAutomationConnectorsHttpResponse> {
  return invokeFetch("automation-connectors", {
    method: "get",
    pathTemplate: "/api/v1/automation-connectors",
    query,
    options,
  });
}

export type GetAutomationConnectorsHttpResponse = {
  data: AutomationConnectorsList;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetAutomationConnectorsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetAutomationConnectorsHttpResponse>;
};

export type GetAutomationConnectorsHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 500 | 503;
};

/**
 * Clears the cache for automation-connectors api requests.
 */
export function clearCache() {
  return clearApiCache("automation-connectors");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type AutomationConnectorsAPI = {
  /**
   * @deprecated
   *
   * Retrieves a list of automation connectors.
   *
   * @param query an object with query parameters
   * @throws GetAutomationConnectorsHttpError
   */
  getAutomationConnectors: typeof getAutomationConnectors;
  /**
   * Clears the cache for automation-connectors api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the automation-connectors api
 */
const automationConnectorsExport: AutomationConnectorsAPI = { getAutomationConnectors, clearCache };
export default automationConnectorsExport;
