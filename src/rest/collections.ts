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

export type CollectionByIdPatch = {
  /** The operation to be performed. */
  op: "replace";
  /** Field of collection to be patched. */
  path: "/name" | "/description" | "/type";
  /** The value to be used within the operations.
   * - name: The name of the collection. Must not be "".
   * - description: The description of the collection. Empty string "" is allowed.
   * - type: The type of the collection. Via this path the collection type can be toggled between "private" and "publicgoverned". */
  value: string;
}[];

export type CollectionTypes = "private" | "public" | "publicgoverned";

export type CollectionsAddCollectionItemRequestBody = {
  /** The item's unique identifier. */
  id: string;
};

export type CollectionsCreateCollectionRequestBody = {
  description?: string;
  /** For `public` collections (tags), if name already exists in the tenant as a `public` collection, this call will fail with a `409` response. */
  name: string;
  type: CollectionTypes;
};

/**
 * ListCollectionItemsResponseBody result type
 */
export type CollectionsListCollectionItemsResponseBody = {
  data: ItemResultResponseBody[];
};

/**
 * ListCollectionsResponseBody result type
 */
export type CollectionsListCollectionsResponseBody = {
  data: CollectionResultResponseBody[];
  links: CollectionsLinksResponseBody;
};

export type CollectionsUpdateCollectionRequestBody = {
  description?: string;
  name?: string;
};

export type ErrorResponseBody = {
  errors?: ServiceError[];
};

export type Link = {
  href?: string;
};

export type ServiceError = {
  /** Code is a unique identifier for this error class. */
  code?: string;
  /** Detail is a human-readable explanation specific to this occurrence of the problem. */
  detail?: string;
  meta?: Meta;
  /** Title is the name of this class of errors. */
  title?: string;
};

export type CollectionLinksResponseBody = {
  items?: Link;
  self?: Link;
};

/**
 * Collection metadata and computed fields.
 */
export type CollectionMetaResponseBody = {
  /** Multiple items. */
  items?: ItemsResultResponseBody;
};

/**
 * A collection.
 */
export type CollectionResultResponseBody = {
  /** The RFC3339 datetime when the collection was created. */
  createdAt: string;
  /** The ID of the user who created the collection. This property is only populated if the JWT contains a userId. */
  creatorId?: string;
  description?: string;
  /** States if a collection has reached its items limit or not */
  full?: boolean;
  /** The collection's unique identifier. */
  id: string;
  /** The number of items that have been added to the collection that the user has access to. */
  itemCount: number;
  links: CollectionLinksResponseBody;
  /** Collection metadata and computed fields. */
  meta?: CollectionMetaResponseBody;
  name: string;
  /** The ID of the tenant that owns the collection. This property is populated by using JWT. */
  tenantId: string;
  type: "private" | "public" | "favorite" | "publicgoverned";
  /** The RFC3339 datetime when the collection was last updated. */
  updatedAt: string;
  /** The ID of the user who last updated the collection. This property is only populated if the JWT contains a userId. */
  updaterId?: string;
};

export type CollectionsLinksResponseBody = {
  item?: Link;
  next?: Link;
  prev?: Link;
  self?: Link;
};

export type ItemLinksResponseBody = {
  collections?: Link;
  open?: Link;
  qvPlugin?: Link;
  self?: Link;
  thumbnail?: Link;
};

/**
 * Item metadata and computed fields.
 */
export type ItemMetaResponseBody = {
  /** The actions that the user can perform on the item. */
  actions: string[];
  /** An array of collections that the item is part of. */
  collections: ItemTagResponseBody[];
  /** The flag that indicates if item is in the user's favorites collection. */
  isFavorited: boolean;
  /** An array of tags that the item is part of. */
  tags: ItemTagResponseBody[];
};

/**
 * The case-sensitive string defining the item's type.
 */
export type ItemResourceTypeEnum =
  | "app"
  | "qlikview"
  | "qvapp"
  | "genericlink"
  | "sharingservicetask"
  | "note"
  | "dataasset"
  | "dataset"
  | "automation"
  | "automl-experiment"
  | "automl-deployment"
  | "assistant"
  | "dataproduct"
  | "dataqualityrule"
  | "glossary"
  | "knowledgebase"
  | "script"
  | "semantictype"
  | "page";

/**
 * An item.
 */
export type ItemResultResponseBody = {
  /** The actions that the user can perform on the item. */
  actions: string[];
  /** The ID of the collections that the item has been added to. */
  collectionIds: string[];
  /** The RFC3339 datetime when the item was created. */
  createdAt: string;
  /** The ID of the user who created the item. This is only populated if the JWT contains a userId. */
  creatorId?: string;
  description?: string;
  /** The item's unique identifier. */
  id: string;
  /** The flag that indicates if item is in the user's favorites collection. */
  isFavorited: boolean;
  itemViews?: ItemViewsResponseBody;
  links: ItemLinksResponseBody;
  /** Item metadata and computed fields. */
  meta: ItemMetaResponseBody;
  name: string;
  /** The ID of the user who owns the item. */
  ownerId?: string;
  resourceAttributes: unknown;
  /** The RFC3339 datetime when the resource that the item references was created. */
  resourceCreatedAt: string;
  resourceCustomAttributes: unknown;
  /** The case-sensitive string used to search for an item by resourceId. If resourceId is provided, then resourceType must be provided. Provide either the resourceId or resourceLink, but not both. */
  resourceId?: string;
  /** The case-sensitive string used to search for an item by resourceLink. If resourceLink is provided, then resourceType must be provided. Provide either the resourceId or resourceLink, but not both. */
  resourceLink?: string;
  /** The RFC3339 datetime when the resource last reload ended. */
  resourceReloadEndTime?: string;
  /** If the resource last reload was successful or not. */
  resourceReloadStatus?: string;
  resourceSize?: ItemsResourceSizeResponseBody;
  /** Optional field defining the item's subtype, if any. */
  resourceSubType?: string;
  /** The case-sensitive string defining the item's type. */
  resourceType: ItemResourceTypeEnum;
  /** The RFC3339 datetime when the resource that the item references was last updated. */
  resourceUpdatedAt: string;
  /** The space's unique identifier. */
  spaceId?: string;
  /** The ID of the tenant that owns the item. This is populated using the JWT. */
  tenantId: string;
  /** The item thumbnail's unique identifier. This is optional for internal resources. */
  thumbnailId?: string;
  /** The RFC3339 datetime when the item was last updated. */
  updatedAt: string;
  /** ID of the user who last updated the item. This is only populated if the JWT contains a userId. */
  updaterId?: string;
};

/**
 * Holds basic information about a tag or collection.
 */
export type ItemTagResponseBody = {
  /** The ID of the tag/collection. */
  id: string;
  /** The name of the tag/collection. */
  name: string;
};

export type ItemViewsResponseBody = {
  /** Total number of views the resource got during the last 28 days. */
  total?: number;
  /** Trend in views over the last 4 weeks. The trend value is a float number representing a linear regression slope (the x-coefficient) calculated from the weekly unique users views in the preceding 4 weeks. */
  trend?: number;
  /** Number of unique users who viewed the resource during the last 28 days. */
  unique?: number;
  /** Number of apps this dataset is used in (datasets only). */
  usedBy?: number;
  week?: ItemViewsWeeksResponseBody[];
};

export type ItemViewsWeeksResponseBody = {
  /** The RFC3339 datetime representing the start of the referenced week. */
  start?: string;
  /** Total number of views the resource got during the referenced week. */
  total?: number;
  /** Number of unique users who viewed the resource during the referenced week. */
  unique?: number;
};

export type ItemsLinksResponseBody = {
  collection?: Link;
  next?: Link;
  prev?: Link;
  self?: Link;
};

export type ItemsResourceSizeResponseBody = {
  /** Size of the app on disk in bytes. */
  appFile?: number;
  /** Size of the app in memory in bytes. */
  appMemory?: number;
};

/**
 * Multiple items.
 */
export type ItemsResultResponseBody = {
  data: ItemResultResponseBody[];
  links: ItemsLinksResponseBody;
};

export type Meta = {
  /** Further explanation of the error */
  explain?: unknown;
  /** Is the error a server-side fault? */
  fault?: boolean;
  /** Is the error temporary? */
  temporary?: boolean;
  /** Is the error a timeout? */
  timeout?: boolean;
};

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * Retrieves the collections that the user has access to. This endpoint does not return the user's favorites collection, which can be retrieved with `/v1/collections/favorites`.
 *
 * @param query an object with query parameters
 * @throws GetCollectionsHttpError
 */
export async function getCollections(
  query?: {
    /** The case-sensitive string used to search for a resource by creatorId. */
    creatorId?: string;
    /** The collection's unique identifier. */
    id?: string;
    /** Includes the list of items belonging to the collections. Supported parameters are 'limit', 'sort' and 'resourceType'. Supported formats are json formatted string or deep object style using square brackets. */
    includeItems?: string;
    /** The maximum number of resources to return for a request. The limit must be an integer between 1 and 100 (inclusive). */
    limit?: number;
    /** The case-sensitive string used to search for a collection by name. */
    name?: string;
    /** The cursor to the next page of resources. Provide either the
     * next or prev cursor, but not both. */
    next?: string;
    /** The cursor to the previous page of resources. Provide either the next or prev cursor, but not both. */
    prev?: string;
    /** The case-insensitive string used to search for a resource by name or description. */
    query?: string;
    /** The property of a resource to sort on (default sort is +createdAt).
     * The supported properties are createdAt, updatedAt, and name. A property
     * must be prefixed by + or - to indicate ascending or descending sort order
     * respectively. */
    sort?: "+createdAt" | "-createdAt" | "+name" | "-name" | "+updatedAt" | "-updatedAt";
    /** The case-sensitive string used to filter for a collection by type. Retrieve private collections with `private`, public collections with `publicgoverned`, and tags with `public`. */
    type?: CollectionTypes;
    /** A comma-separated case-sensitive string used to filter by multiple types. */
    types?: CollectionTypes[];
  },
  options?: ApiCallOptions,
): Promise<GetCollectionsHttpResponse> {
  return invokeFetch("collections", {
    method: "get",
    pathTemplate: "/api/v1/collections",
    query,
    options,
  });
}

export type GetCollectionsHttpResponse = {
  data: CollectionsListCollectionsResponseBody;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetCollectionsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetCollectionsHttpResponse>;
};

export type GetCollectionsHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 500;
};

/**
 * Creates and returns a new collection. Collections of type `public` (shown as tags in the user interface) must have unique names. Other collection types can reuse names.
 *
 * @param body an object with the body content
 * @throws CreateCollectionHttpError
 */
export async function createCollection(
  body: CollectionsCreateCollectionRequestBody,
  options?: ApiCallOptions,
): Promise<CreateCollectionHttpResponse> {
  return invokeFetch("collections", {
    method: "post",
    pathTemplate: "/api/v1/collections",
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateCollectionHttpResponse = {
  data: CollectionResultResponseBody;
  headers: Headers;
  status: 201;
};

export type CreateCollectionHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 403 | 409 | 500;
};

/**
 * Lists the user's favorites collection.
 *
 * @throws GetFavoritesCollectionHttpError
 */
export async function getFavoritesCollection(options?: ApiCallOptions): Promise<GetFavoritesCollectionHttpResponse> {
  return invokeFetch("collections", {
    method: "get",
    pathTemplate: "/api/v1/collections/favorites",
    options,
  });
}

export type GetFavoritesCollectionHttpResponse = {
  data: CollectionResultResponseBody;
  headers: Headers;
  status: 200;
};

export type GetFavoritesCollectionHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 401 | 404 | 500;
};

/**
 * Deletes a collection and removes all items from the collection.
 *
 * @param collectionId The collection's unique identifier.
 * @throws DeleteCollectionHttpError
 */
export async function deleteCollection(
  collectionId: string,
  options?: ApiCallOptions,
): Promise<DeleteCollectionHttpResponse> {
  return invokeFetch("collections", {
    method: "delete",
    pathTemplate: "/api/v1/collections/{collectionId}",
    pathVariables: { collectionId },
    options,
  });
}

export type DeleteCollectionHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteCollectionHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 401 | 404 | 500;
};

/**
 * Finds and returns a collection.
 *
 * @param collectionId The collection's unique identifier.
 * @throws GetCollectionHttpError
 */
export async function getCollection(
  collectionId: string,
  options?: ApiCallOptions,
): Promise<GetCollectionHttpResponse> {
  return invokeFetch("collections", {
    method: "get",
    pathTemplate: "/api/v1/collections/{collectionId}",
    pathVariables: { collectionId },
    options,
  });
}

export type GetCollectionHttpResponse = {
  data: CollectionResultResponseBody;
  headers: Headers;
  status: 200;
};

export type GetCollectionHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 404 | 500;
};

/**
 * Updates the name, description, or type fields provided in the patch body. Can be used to publish a `private` collection as a `publicgoverned` collection by patching `/type` with `publicgoverned` once the collection contains at least 1 item. Can also be used to return a `publicgoverned` collection to `private`. Cannot be used to change between `public` (tag) and `private / publicgoverned` (collection).
 *
 * @param collectionId The collection's unique identifier.
 * @param body an object with the body content
 * @throws PatchCollectionHttpError
 */
export async function patchCollection(
  collectionId: string,
  body: CollectionByIdPatch,
  options?: ApiCallOptions,
): Promise<PatchCollectionHttpResponse> {
  return invokeFetch("collections", {
    method: "patch",
    pathTemplate: "/api/v1/collections/{collectionId}",
    pathVariables: { collectionId },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchCollectionHttpResponse = {
  data: CollectionResultResponseBody;
  headers: Headers;
  status: 200;
};

export type PatchCollectionHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 404 | 409 | 500;
};

/**
 * Updates a collection's name and description and returns the updated collection. Omitted and unsupported fields are ignored. To unset a field, provide the field's zero value.
 *
 * @param collectionId The collection's unique identifier.
 * @param body an object with the body content
 * @throws UpdateCollectionHttpError
 */
export async function updateCollection(
  collectionId: string,
  body: CollectionsUpdateCollectionRequestBody,
  options?: ApiCallOptions,
): Promise<UpdateCollectionHttpResponse> {
  return invokeFetch("collections", {
    method: "put",
    pathTemplate: "/api/v1/collections/{collectionId}",
    pathVariables: { collectionId },
    body,
    contentType: "application/json",
    options,
  });
}

export type UpdateCollectionHttpResponse = {
  data: CollectionResultResponseBody;
  headers: Headers;
  status: 200;
};

export type UpdateCollectionHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 404 | 409 | 500;
};

/**
 * Retrieves items from a collection that the user has access to.
 *
 * @param collectionId The collection's unique identifier. (This query also supports 'favorites' as the collectionID).
 * @param query an object with query parameters
 * @throws GetCollectionItemsHttpError
 */
export async function getCollectionItems(
  collectionId: string,
  query?: {
    /** The maximum number of resources to return for a request. The limit must be an integer between 1 and 100 (inclusive). */
    limit?: number;
    /** The case-insensitive string used to search for a resource by name. */
    name?: string;
    /** The cursor to the next page of resources. Provide either the next or prev cursor, but not both. */
    next?: string;
    /** If set to true, the user's available actions for each item will not be evaluated meaning the actions-array will be omitted from the response (reduces response time). */
    noActions?: boolean;
    /** The cursor to the previous page of resources. Provide either the next or prev cursor, but not both. */
    prev?: string;
    /** The case-insensitive string used to search for a resource by name or description. */
    query?: string;
    /** The case-sensitive string used to search for an item by resourceId. If resourceId is provided, then resourceType must be provided. Provide either the resourceId or resourceLink, but not both. */
    resourceId?: string;
    /** The case-sensitive string used to search for an item by resourceLink. If resourceLink is provided, then resourceType must be provided. Provide either the resourceId or resourceLink, but not both. */
    resourceLink?: string;
    /** The case-sensitive string used to search for an item by resourceType. */
    resourceType?: ItemResourceTypeEnum;
    /** @deprecated
     * Whether or not to return items in a shared space. */
    shared?: boolean;
    /** The property of a resource to sort on (default sort is +createdAt). The supported properties are createdAt, updatedAt, and name. A property must be prefixed by + or   - to indicate ascending or descending sort order respectively. */
    sort?: "+createdAt" | "-createdAt" | "+name" | "-name" | "+updatedAt" | "-updatedAt";
    /** The space's unique identifier (supports \'personal\' as spaceId). */
    spaceId?: string;
  },
  options?: ApiCallOptions,
): Promise<GetCollectionItemsHttpResponse> {
  return invokeFetch("collections", {
    method: "get",
    pathTemplate: "/api/v1/collections/{collectionId}/items",
    pathVariables: { collectionId },
    query,
    options,
  });
}

export type GetCollectionItemsHttpResponse = {
  data: CollectionsListCollectionItemsResponseBody;
  headers: Headers;
  status: 200;
};

export type GetCollectionItemsHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 404 | 500;
};

/**
 * Adds an item to a collection and returns the item.
 *
 * @param collectionId The collection's unique identifier.
 * @param body an object with the body content
 * @throws AddCollectionItemHttpError
 */
export async function addCollectionItem(
  collectionId: string,
  body: CollectionsAddCollectionItemRequestBody,
  options?: ApiCallOptions,
): Promise<AddCollectionItemHttpResponse> {
  return invokeFetch("collections", {
    method: "post",
    pathTemplate: "/api/v1/collections/{collectionId}/items",
    pathVariables: { collectionId },
    body,
    contentType: "application/json",
    options,
  });
}

export type AddCollectionItemHttpResponse = {
  data: ItemResultResponseBody;
  headers: Headers;
  status: 201;
};

export type AddCollectionItemHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 409 | 500;
};

/**
 * Removes an item from a collection.
 *
 * @param collectionId The collection's unique identifier.
 * @param itemId The item's unique identifier.
 * @throws DeleteCollectionItemHttpError
 */
export async function deleteCollectionItem(
  collectionId: string,
  itemId: string,
  options?: ApiCallOptions,
): Promise<DeleteCollectionItemHttpResponse> {
  return invokeFetch("collections", {
    method: "delete",
    pathTemplate: "/api/v1/collections/{collectionId}/items/{itemId}",
    pathVariables: { collectionId, itemId },
    options,
  });
}

export type DeleteCollectionItemHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteCollectionItemHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 404 | 500;
};

/**
 * Finds and returns an item in a specific collection. See GET `/items/{id}`.
 *
 * @param collectionId The collection's unique identifier.
 * @param itemId The item's unique identifier.
 * @throws GetCollectionItemHttpError
 */
export async function getCollectionItem(
  collectionId: string,
  itemId: string,
  options?: ApiCallOptions,
): Promise<GetCollectionItemHttpResponse> {
  return invokeFetch("collections", {
    method: "get",
    pathTemplate: "/api/v1/collections/{collectionId}/items/{itemId}",
    pathVariables: { collectionId, itemId },
    options,
  });
}

export type GetCollectionItemHttpResponse = {
  data: ItemResultResponseBody;
  headers: Headers;
  status: 200;
};

export type GetCollectionItemHttpError = {
  data: ErrorResponseBody;
  headers: Headers;
  status: 400 | 401 | 404 | 500;
};

/**
 * Clears the cache for collections api requests.
 */
export function clearCache() {
  return clearApiCache("collections");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type CollectionsAPI = {
  /**
   * Retrieves the collections that the user has access to. This endpoint does not return the user's favorites collection, which can be retrieved with `/v1/collections/favorites`.
   *
   * @param query an object with query parameters
   * @throws GetCollectionsHttpError
   */
  getCollections: typeof getCollections;
  /**
   * Creates and returns a new collection. Collections of type `public` (shown as tags in the user interface) must have unique names. Other collection types can reuse names.
   *
   * @param body an object with the body content
   * @throws CreateCollectionHttpError
   */
  createCollection: typeof createCollection;
  /**
   * Lists the user's favorites collection.
   *
   * @throws GetFavoritesCollectionHttpError
   */
  getFavoritesCollection: typeof getFavoritesCollection;
  /**
   * Deletes a collection and removes all items from the collection.
   *
   * @param collectionId The collection's unique identifier.
   * @throws DeleteCollectionHttpError
   */
  deleteCollection: typeof deleteCollection;
  /**
   * Finds and returns a collection.
   *
   * @param collectionId The collection's unique identifier.
   * @throws GetCollectionHttpError
   */
  getCollection: typeof getCollection;
  /**
   * Updates the name, description, or type fields provided in the patch body. Can be used to publish a `private` collection as a `publicgoverned` collection by patching `/type` with `publicgoverned` once the collection contains at least 1 item. Can also be used to return a `publicgoverned` collection to `private`. Cannot be used to change between `public` (tag) and `private / publicgoverned` (collection).
   *
   * @param collectionId The collection's unique identifier.
   * @param body an object with the body content
   * @throws PatchCollectionHttpError
   */
  patchCollection: typeof patchCollection;
  /**
   * Updates a collection's name and description and returns the updated collection. Omitted and unsupported fields are ignored. To unset a field, provide the field's zero value.
   *
   * @param collectionId The collection's unique identifier.
   * @param body an object with the body content
   * @throws UpdateCollectionHttpError
   */
  updateCollection: typeof updateCollection;
  /**
   * Retrieves items from a collection that the user has access to.
   *
   * @param collectionId The collection's unique identifier. (This query also supports 'favorites' as the collectionID).
   * @param query an object with query parameters
   * @throws GetCollectionItemsHttpError
   */
  getCollectionItems: typeof getCollectionItems;
  /**
   * Adds an item to a collection and returns the item.
   *
   * @param collectionId The collection's unique identifier.
   * @param body an object with the body content
   * @throws AddCollectionItemHttpError
   */
  addCollectionItem: typeof addCollectionItem;
  /**
   * Removes an item from a collection.
   *
   * @param collectionId The collection's unique identifier.
   * @param itemId The item's unique identifier.
   * @throws DeleteCollectionItemHttpError
   */
  deleteCollectionItem: typeof deleteCollectionItem;
  /**
   * Finds and returns an item in a specific collection. See GET `/items/{id}`.
   *
   * @param collectionId The collection's unique identifier.
   * @param itemId The item's unique identifier.
   * @throws GetCollectionItemHttpError
   */
  getCollectionItem: typeof getCollectionItem;
  /**
   * Clears the cache for collections api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the collections api
 */
const collectionsExport: CollectionsAPI = {
  getCollections,
  createCollection,
  getFavoritesCollection,
  deleteCollection,
  getCollection,
  patchCollection,
  updateCollection,
  getCollectionItems,
  addCollectionItem,
  deleteCollectionItem,
  getCollectionItem,
  clearCache,
};
export default collectionsExport;
