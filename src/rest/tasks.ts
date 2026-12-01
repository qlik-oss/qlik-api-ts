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

export type ErrorResponse = {
  errors?: HttpResult[];
  /** A way to trace the source of the error. */
  traceId?: string;
};

/**
 * Workflow CloudEvent definitions. Defines CloudEvents that can be consumed or produced
 */
export type Events = Eventdef[];

export type HttpResult = {
  code?: number;
  context?: string;
  inner?: HttpResult;
  result?: unknown;
  timestamp?: string;
  title?: string;
};

export type Link = {
  /** URL to a resource request */
  href: string;
};

export type OrchMeta = {
  attrs?: Record<string, string>;
  /** The ID of the orchestration associated with the task in the choreographer */
  id: string;
  /** orchestration system type */
  type: 0 | 1 | 2 | 3;
};

export type OrchRun = {
  /** The ID of the action */
  actionId: string;
  /** The UTC timestamp when the task run ended */
  readonly endedAt?: string;
  /** user ID of on behalf of whom the Task was executed. */
  executedAs?: string;
  /** The ID of the task run */
  id: string;
  /** log info of the run */
  log?: string;
  /** The ID of the resource */
  resourceId: string;
  /** The UTC timestamp when the task run started */
  readonly startedAt?: string;
  /** task run status */
  status: "RUNNING" | "SUCCEEDED" | "FAILED";
  /** The ID of the task */
  taskId: string;
  taskMeta: TaskMetadata;
  /** task name */
  taskName: string;
  /** Information about who or what triggered the task run. */
  triggeredBy: string;
  /** The ID of the worker who is carrying out the real job. e.g. App.Reload job is carried out by Reload Engine, in this case, workerId will be reloadId from reload engine. Or, if we are using Automation, workerId will be Automation runId. */
  workerId: string;
  /** worker type or target system */
  workerType: string;
};

export type OrchRunList = {
  data?: OrchRun[];
  links?: {
    next?: Link;
    prev?: Link;
    self?: Link;
  };
};

export type Task = {
  /** List of helpful terms describing the workflows intended purpose, subject areas, or other important qualities */
  annotations?: string[];
  /** Workflow description */
  description?: string;
  /** Indicates whether the task is enabled or not */
  enabled?: boolean;
  /** Workflow CloudEvent definitions. Defines CloudEvents that can be consumed or produced */
  events?: Events;
  /** The choreographer's unique identifier */
  readonly id?: string;
  /** If 'true', workflow instances is not terminated when there are no active execution paths. Instance can be terminated via 'terminate end definition' or reaching defined 'workflowExecTimeout' */
  keepActive?: boolean;
  /** Optional expression that will be used to generate a domain-specific workflow instance identifier */
  key?: string;
  metadata?: TaskMetadata;
  /** The name that identifies the workflow definition, and which, when combined with its version, forms a unique identifier. */
  name: string;
  /** The resource ID of the task. The `Task.resourceId` value from user input is ignored and will be calculated automatically from `Task.states`. */
  resourceId?: string;
  /** Serverless Workflow schema version */
  specVersion: string;
  start?: Startdef;
  /** State definitions */
  states?: Eventstate[];
  /** Workflow version */
  version?: string;
};

export type TaskList = {
  data?: Task[];
  links?: {
    next?: Link;
    prev?: Link;
    self?: Link;
  };
};

export type TriggerMeta = {
  /** The ID of the Trigger associated with the task in the choreographer */
  id: string;
  /** trigger type */
  type: 0 | 1 | 2 | 3;
};

export type Action = {
  /** Expression, if defined, must evaluate to true for this action to be performed. If false, action is disregarded */
  condition?: string;
  functionRef?: Functionref;
  /** Unique action definition name */
  name?: string;
  /** List of unique references to defined workflow errors for which the action should not be retried. Used only when `autoRetries` is set to `true` */
  nonRetryableErrors?: string[];
  /** References a defined workflow retry definition. If not defined the default retry policy is assumed */
  retryRef?: string;
  /** List of unique references to defined workflow errors for which the action should be retried. Used only when `autoRetries` is set to `false` */
  retryableErrors?: string[];
} & unknown;

/**
 * Action execution timeout duration (literal ISO 8601 duration format or expression which evaluation results in an ISO 8601 duration)
 */
export type ActionExecTimeout = string;

/**
 * CloudEvent correlation definition
 */
export type CorrelationDef = {
  /** CloudEvent Extension Context Attribute name */
  contextAttributeName: "id" | "status";
  /** CloudEvent Extension Context Attribute value */
  contextAttributeValue?: string;
};

export type Crondef =
  | string
  | {
      /** Repeating interval (cron expression) describing when the workflow instance should be created */
      expression: string;
      /** Specific date and time (ISO 8601 format) when the cron expression invocation is no longer valid */
      validUntil?: string;
    };

/**
 * State end definition
 */
export type End = boolean;

/**
 * Timeout duration to wait for consuming defined events (literal ISO 8601 duration format or expression which evaluation results in an ISO 8601 duration)
 */
export type EventTimeout = string;

export type Eventdef = {
  /** CloudEvent correlation definitions */
  correlation?: CorrelationDef[];
  /** If `true`, only the Event payload is accessible to consuming Workflow states. If `false`, both event payload and context attributes should be accessible */
  dataOnly?: boolean;
  /** Unique event name */
  name?: string;
  /** CloudEvent source */
  source?: "system-events.task";
  /** CloudEvent type */
  type?: "com.qlik.v1.task.run.finished";
};

/**
 * This state is used to wait for events from event sources, then consumes them and invoke one or more actions to run in sequence or parallel
 */
export type Eventstate = {
  /** Unique Name of a workflow state which is responsible for compensation of this state */
  compensatedBy?: string;
  /** State end definition */
  end?: End;
  /** If true consuming one of the defined events causes its associated actions to be performed. If false all of the defined events must be consumed in order for actions to be performed */
  exclusive?: boolean;
  /** State name */
  name?: string;
  /** Define the events to be consumed and optional actions to be performed */
  onEvents?: Onevents[];
  /** State specific timeouts */
  timeouts?: {
    /** Action execution timeout duration (literal ISO 8601 duration format or expression which evaluation results in an ISO 8601 duration) */
    actionExecTimeout?: ActionExecTimeout;
    /** Timeout duration to wait for consuming defined events (literal ISO 8601 duration format or expression which evaluation results in an ISO 8601 duration) */
    eventTimeout?: EventTimeout;
    /** Workflow state execution timeout duration (literal ISO 8601 duration format or expression which evaluation results in an ISO 8601 duration) */
    stateExecTimeout?: StateExecTimeout;
  };
  /** State type */
  type?: "EVENT";
} & unknown;

export type Functionref =
  | string
  | {
      /** Function arguments/inputs */
      arguments?: unknown;
      /** Specifies if the function should be invoked sync or async */
      invoke?: "SYNC" | "ASYNC";
      /** Name of the referenced function */
      refName: "app.reload";
      /** Only used if function type is 'graphql'. A string containing a valid GraphQL selection set */
      selectionSet?: string;
    };

export type Onevents = {
  /** Specifies how actions are to be performed (in sequence or in parallel) */
  actionMode?: "SEQUENTIAL" | "PARALLEL";
  /** Actions to be performed if expression matches */
  actions?: Action[];
  /** References one or more unique event names in the defined workflow events */
  eventRefs: string[];
};

export type Schedule =
  | string
  | ({
      cron?: Crondef;
      /** Specific date and time (ISO 8601 format) when the workflow instance should be terminated */
      endDateTime?: string;
      /** Time interval (must be repeating interval) described with ISO 8601 format. Declares when workflow instances will be automatically created. */
      interval?: string;
      /** The RRULE recurrence string for chronos job */
      recurrence?: string;
      /** Specific date and time (ISO 8601 format) when the workflow instance should be created */
      startDateTime?: string;
      /** Timezone name used to evaluate the interval & cron-expression. (default: UTC) */
      timezone?: string;
    } & unknown);

export type Startdef = {
  schedule: Schedule;
  /** Name of the starting workflow state */
  stateName?: string;
};

/**
 * Workflow state execution timeout duration (literal ISO 8601 duration format or expression which evaluation results in an ISO 8601 duration)
 */
export type StateExecTimeout = string;

export type TaskMetadata = {
  /** The UTC timestamp when the task was created */
  readonly createdAt?: string;
  /** The user ID of the user that created the task */
  createdBy?: string;
  /** The UTC timestamp when the task was deleted */
  readonly deletedAt?: string;
  /** why the Task is disabled */
  disabledCode?: "MANUALLY" | "CONSECUTIVE-FAILURES" | "APP-SCRIPT-UPDATED" | "OWNER-DELETED" | "OWNER-DISABLED";
  /** The ID of the reload-task this one was migrated from (if applicable) */
  migratedFrom?: string;
  orchestration?: OrchMeta;
  /** The user ID of the owner of the task */
  ownerId?: string;
  /** The space ID that the Task will operate in */
  spaceId?: string;
  /** The tenant ID that the Task will operate in */
  tenantId?: string;
  trigger?: TriggerMeta;
  /** The UTC timestamp when the task was last updated */
  updatedAt?: string;
  /** resource usage. Normally it means in which product domain the resource is used. if this field is not presented, it has default of `ANALYTICS` */
  usage?: "ANALYTICS" | "DATA_PREPARATION" | "DATAFLOW_PREP" | "SINGLE_TABLE_PREP";
};

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * Retrieves a list of the tasks that the requesting user has access to.
 *
 * @param query an object with query parameters
 * @throws GetTasksHttpError
 */
export async function getTasks(
  query?: {
    /** The maximum number of resources to return for a request. */
    limit?: number;
    /** The page cursor. */
    page?: string;
    /** Filter tasks by its target resource ID. */
    resourceId?: string;
    /** The property of a resource to sort on (default sort is
     * -updatedAt). A property must be prefixed by + or - to
     * indicate ascending or descending sort order respectively. */
    sort?: "+createdAt" | "-createdAt" | "+updatedAt" | "-updatedAt";
  },
  options?: ApiCallOptions,
): Promise<GetTasksHttpResponse> {
  return invokeFetch("tasks", {
    method: "get",
    pathTemplate: "/api/v1/tasks",
    query,
    options,
  });
}

export type GetTasksHttpResponse = {
  data: TaskList;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetTasksHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetTasksHttpResponse>;
};

export type GetTasksHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Creates a new task.
 *
 * @param query an object with query parameters
 * @param body an object with the body content
 * @throws CreateTaskHttpError
 */
export async function createTask(
  query: {
    /** ID of the reload-task to migrate from the old system (optional). */
    migrateFrom?: string;
  },
  body: Task,
  options?: ApiCallOptions,
): Promise<CreateTaskHttpResponse> {
  return invokeFetch("tasks", {
    method: "post",
    pathTemplate: "/api/v1/tasks",
    query,
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateTaskHttpResponse = {
  data: Task;
  headers: Headers;
  status: 201;
};

export type CreateTaskHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Returns a list of task runs for a specified `resourceId`.
 *
 * @param id Filter tasks by its target resource ID
 * @param query an object with query parameters
 * @throws GetTasksResourceRunsHttpError
 */
export async function getTasksResourceRuns(
  id: string,
  query?: {
    /** The maximum number of task runs to return for a request. */
    limit?: number;
    /** The page cursor. */
    page?: string;
    /** The property of a resource to sort on (default sort is -startedAt).
     * A property must be prefixed by + or - to indicate ascending or descending sort order respectively. */
    sort?:
      | "+startedAt"
      | "-startedAt"
      | "+endedAt"
      | "-endedAt"
      | "+status"
      | "-status"
      | "+taskId"
      | "-taskId"
      | "+actionId"
      | "-actionId";
  },
  options?: ApiCallOptions,
): Promise<GetTasksResourceRunsHttpResponse> {
  return invokeFetch("tasks", {
    method: "get",
    pathTemplate: "/api/v1/tasks/resources/{id}/runs",
    pathVariables: { id },
    query,
    options,
  });
}

export type GetTasksResourceRunsHttpResponse = {
  data: OrchRunList;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetTasksResourceRunsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetTasksResourceRunsHttpResponse>;
};

export type GetTasksResourceRunsHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Deletes a specific task.
 *
 * @param id The task's unique identifier.
 * @throws DeleteTaskHttpError
 */
export async function deleteTask(id: string, options?: ApiCallOptions): Promise<DeleteTaskHttpResponse> {
  return invokeFetch("tasks", {
    method: "delete",
    pathTemplate: "/api/v1/tasks/{id}",
    pathVariables: { id },
    options,
  });
}

export type DeleteTaskHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteTaskHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Retrieves details for a specific task.
 *
 * @param id The task's unique identifier.
 * @throws GetTaskHttpError
 */
export async function getTask(id: string, options?: ApiCallOptions): Promise<GetTaskHttpResponse> {
  return invokeFetch("tasks", {
    method: "get",
    pathTemplate: "/api/v1/tasks/{id}",
    pathVariables: { id },
    options,
  });
}

export type GetTaskHttpResponse = {
  data: Task;
  headers: Headers;
  status: 200;
};

export type GetTaskHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Updates a specific task. If the task is owned by another user, ownership will be transferred to the requesting user.
 *
 * @param id The task's unique identifier.
 * @param body an object with the body content
 * @throws UpdateTaskHttpError
 */
export async function updateTask(id: string, body: Task, options?: ApiCallOptions): Promise<UpdateTaskHttpResponse> {
  return invokeFetch("tasks", {
    method: "put",
    pathTemplate: "/api/v1/tasks/{id}",
    pathVariables: { id },
    body,
    contentType: "application/json",
    options,
  });
}

export type UpdateTaskHttpResponse = {
  data: Task;
  headers: Headers;
  status: 200;
};

export type UpdateTaskHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Starts the specified task.
 *
 * @param id The task's unique identifier.
 * @param query an object with query parameters
 * @throws StartTaskHttpError
 */
export async function startTask(
  id: string,
  query?: {
    /** Indicates the origin of the trigger. If not provided, defaults to 'manual'. For event-triggered tasks, this can be the name of the triggering task. */
    source?: string;
  },
  options?: ApiCallOptions,
): Promise<StartTaskHttpResponse> {
  return invokeFetch("tasks", {
    method: "post",
    pathTemplate: "/api/v1/tasks/{id}/actions/start",
    pathVariables: { id },
    query,
    options,
  });
}

export type StartTaskHttpResponse = {
  data: {
    message?: string;
  };
  headers: Headers;
  status: 200;
};

export type StartTaskHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Returns runs for the specified task.
 *
 * @param id The task's unique identifier.
 * @param query an object with query parameters
 * @throws GetTaskRunsHttpError
 */
export async function getTaskRuns(
  id: string,
  query?: {
    /** The maximum number of task runs to return for a request. */
    limit?: number;
    /** The page cursor. */
    page?: string;
    /** The property of a resource to sort on (default sort is -startedAt).
     * A property must be prefixed by + or - to indicate ascending or descending sort order respectively. */
    sort?:
      | "+startedAt"
      | "-startedAt"
      | "+endedAt"
      | "-endedAt"
      | "+status"
      | "-status"
      | "+taskId"
      | "-taskId"
      | "+actionId"
      | "-actionId";
  },
  options?: ApiCallOptions,
): Promise<GetTaskRunsHttpResponse> {
  return invokeFetch("tasks", {
    method: "get",
    pathTemplate: "/api/v1/tasks/{id}/runs",
    pathVariables: { id },
    query,
    options,
  });
}

export type GetTaskRunsHttpResponse = {
  data: OrchRunList;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetTaskRunsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetTaskRunsHttpResponse>;
};

export type GetTaskRunsHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Returns the last run of a specific task.
 *
 * @param id The task's unique identifier.
 * @throws GetLastTaskRunHttpError
 */
export async function getLastTaskRun(id: string, options?: ApiCallOptions): Promise<GetLastTaskRunHttpResponse> {
  return invokeFetch("tasks", {
    method: "get",
    pathTemplate: "/api/v1/tasks/{id}/runs/last",
    pathVariables: { id },
    options,
  });
}

export type GetLastTaskRunHttpResponse = {
  data: OrchRun;
  headers: Headers;
  status: 200;
};

export type GetLastTaskRunHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Get specific run log of a task.
 *
 * @param id The task's unique identifier.
 * @param runId The run's unique identifier.
 * @throws GetTaskRunLogHttpError
 */
export async function getTaskRunLog(
  id: string,
  runId: string,
  options?: ApiCallOptions,
): Promise<GetTaskRunLogHttpResponse> {
  return invokeFetch("tasks", {
    method: "get",
    pathTemplate: "/api/v1/tasks/{id}/runs/{runId}/log",
    pathVariables: { id, runId },
    options,
  });
}

export type GetTaskRunLogHttpResponse = {
  data: {
    /** Log content in plain text format */
    logContent?: string;
  };
  headers: Headers;
  status: 200;
};

export type GetTaskRunLogHttpError = {
  data: ErrorResponse;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Clears the cache for tasks api requests.
 */
export function clearCache() {
  return clearApiCache("tasks");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type TasksAPI = {
  /**
   * Retrieves a list of the tasks that the requesting user has access to.
   *
   * @param query an object with query parameters
   * @throws GetTasksHttpError
   */
  getTasks: typeof getTasks;
  /**
   * Creates a new task.
   *
   * @param query an object with query parameters
   * @param body an object with the body content
   * @throws CreateTaskHttpError
   */
  createTask: typeof createTask;
  /**
   * Returns a list of task runs for a specified `resourceId`.
   *
   * @param id Filter tasks by its target resource ID
   * @param query an object with query parameters
   * @throws GetTasksResourceRunsHttpError
   */
  getTasksResourceRuns: typeof getTasksResourceRuns;
  /**
   * Deletes a specific task.
   *
   * @param id The task's unique identifier.
   * @throws DeleteTaskHttpError
   */
  deleteTask: typeof deleteTask;
  /**
   * Retrieves details for a specific task.
   *
   * @param id The task's unique identifier.
   * @throws GetTaskHttpError
   */
  getTask: typeof getTask;
  /**
   * Updates a specific task. If the task is owned by another user, ownership will be transferred to the requesting user.
   *
   * @param id The task's unique identifier.
   * @param body an object with the body content
   * @throws UpdateTaskHttpError
   */
  updateTask: typeof updateTask;
  /**
   * Starts the specified task.
   *
   * @param id The task's unique identifier.
   * @param query an object with query parameters
   * @throws StartTaskHttpError
   */
  startTask: typeof startTask;
  /**
   * Returns runs for the specified task.
   *
   * @param id The task's unique identifier.
   * @param query an object with query parameters
   * @throws GetTaskRunsHttpError
   */
  getTaskRuns: typeof getTaskRuns;
  /**
   * Returns the last run of a specific task.
   *
   * @param id The task's unique identifier.
   * @throws GetLastTaskRunHttpError
   */
  getLastTaskRun: typeof getLastTaskRun;
  /**
   * Get specific run log of a task.
   *
   * @param id The task's unique identifier.
   * @param runId The run's unique identifier.
   * @throws GetTaskRunLogHttpError
   */
  getTaskRunLog: typeof getTaskRunLog;
  /**
   * Clears the cache for tasks api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the tasks api
 */
const tasksExport: TasksAPI = {
  getTasks,
  createTask,
  getTasksResourceRuns,
  deleteTask,
  getTask,
  updateTask,
  startTask,
  getTaskRuns,
  getLastTaskRun,
  getTaskRunLog,
  clearCache,
};
export default tasksExport;
