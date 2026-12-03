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

/**
 * An error object
 */
export type APIError = {
  /** Qlik error code (not HTTP response status code) */
  code: string;
  /** Description of the error */
  detail?: string;
  /** Additional details about the error. These may vary by error. */
  meta?: {
    /** The argument */
    argument?: string;
    /** Extra details for what may have caused the error */
    details?: string;
    /** The unique id of the error instance */
    errorId?: string;
    /** The issue code */
    issue?: string;
    /** The resource type that the error occurred on */
    resource?: string;
    /** The resource id that the error occurred on */
    resourceId?: string;
  };
  /** Short summary of error */
  title: string;
};

/**
 * Optional body that selects which model on the deployment to activate
 * or deactivate. Only one identifier is used. If more than one is
 * provided, the order of precedence is `modelId`, `aliasId`, `aliasName`.
 * If none are provided, the model on the deployment's default alias is
 * used. Unrecognized properties are ignored.
 */
export type ActivateDeactivateModelsRequest = {
  /** ID of an alias on this deployment. Its model is used. */
  aliasId?: string;
  /** Name of an alias on this deployment. Its model is used. */
  aliasName?: string;
  /** ID of a model deployed on this deployment. */
  modelId?: string;
};

/**
 * An AutoML alias
 */
export type Alias = {
  /** Timestamp when this was created */
  createdAt: CreatedAt;
  /** ID of the owner/user that created this entity */
  createdBy: string;
  /** ID of a model deployment */
  deploymentId: DeploymentId;
  /** ID of this entity */
  id: EntityId;
  /** The mode of an alias. Default mode means the model assigned to that alias will be used if alias is not specified. Null for a regular alias. */
  mode?: AliasMode;
  models: ModelsInfo;
  /** Name of this entity */
  name: EntityName;
  /** Timestamp when this was updated */
  updatedAt: UpdatedAt;
};

export type AliasFindResponse = {
  data: {
    /** An AutoML alias */
    attributes: Alias;
    /** ID of this entity */
    id: EntityId;
    type: "alias";
  }[];
  /** Resource links included in paginated responses */
  links: ResponseLinks;
  /** Meta for FIND operations */
  meta?: FindResponseMeta;
};

export type AliasGetResponse = {
  data: {
    /** An AutoML alias */
    attributes: Alias;
    /** ID of this entity */
    id: EntityId;
    type: "alias";
  };
};

/**
 * ID of an alias
 */
export type AliasId = string;

/**
 * Input for creating a new alias
 */
export type AliasInput = {
  data: {
    attributes: {
      models: ModelsInfo;
      /** Name of this entity */
      name: EntityName;
    };
    type: "alias";
  };
};

/**
 * The mode of an alias. Default mode means the model assigned to that alias will be used if alias is not specified. Null for a regular alias.
 */
export type AliasMode = "default" | "undefined";

/**
 * @example
 * [
 *   {
 *     op: "replace",
 *     path: "/name"
 *   },
 *   {
 *     op: "replace",
 *     path: "/models"
 *   }
 * ]
 */
export type AliasPatch = AliasPatchItem[];

/**
 * Alias values that can be patched.
 */
export type AliasPatchItem = {
  /** All patch requests use the replace operation */
  op: "replace";
  /** Path for the property you want to update */
  path: "/name" | "/models";
  /** Use for fields that can be `any` type (string, number, etc.) */
  value: AnyType;
};

export type AliasPostResponse = {
  data: {
    /** An AutoML alias */
    attributes: Alias;
    /** ID of this entity */
    id: EntityId;
    type: "alias";
  };
};

/**
 * Use for fields that can be `any` type (string, number, etc.)
 */
export type AnyType = unknown;

/**
 * A batch prediction job configuration
 */
export type BatchPrediction = {
  /** ID of an alias */
  aliasId?: AliasId;
  /** Timestamp when this was created */
  createdAt?: CreatedAt;
  /** ID of the owner/user that ran this prediction batch */
  createdBy?: string;
  /** The Qlik catalog dataset ID */
  dataSetId?: DataSetId;
  /** ID of the dataset with the prediction results */
  datasetId?: string;
  /** ID of a model deployment */
  deploymentId?: DeploymentId;
  /** JSON string of error object */
  errorMessage?: ErrorMessage;
  /** JSON string with list of error objects */
  errors?: Errors;
  /** ID of this entity */
  id?: EntityId;
  /** A optional column name upon which to create an index. Must be unique for
   * every row. If not included, Qlik will create a unique index column. */
  indexColumn?: IndexColumn;
  /** Name of this entity */
  name?: EntityName;
  /** Where to output dataset */
  outputDataset?: string;
  /** ID of owner/user for this entity */
  ownerId?: OwnerId;
  /** Batch prediction job schedule */
  schedule?: BatchPredictionSchedule;
  /** Status of this batch prediction */
  status?: BatchPredictionStatus;
  /** Timestamp when this was updated */
  updatedAt?: UpdatedAt;
  /** Sets which files, file names, and spaces are used to write results of
   * batch predictions (output files) to the catalog.
   *
   * Note that for predictions based on time series models, `dstShapName`
   * and `dstCoordShapName` do not apply and will be ignored if set. */
  writeback?: BatchPredictionWriteback;
};

/**
 * Response for batch prediction predict action that indicates job and status
 */
export type BatchPredictionActionResponse = {
  data: {
    attributes: PredictionJobResponse;
    /** ID of this entity */
    id: EntityId;
    type: "job";
  };
};

export type BatchPredictionFindResponse = {
  data: {
    /** A batch prediction job configuration */
    attributes: BatchPrediction;
    /** ID of this entity */
    id: EntityId;
    type: "batch-prediction";
  }[];
  /** Resource links included in paginated responses */
  links: ResponseLinks;
  /** Meta for FIND operations */
  meta?: FindResponseMeta;
};

export type BatchPredictionGetResponse = {
  data: {
    /** A batch prediction job configuration */
    attributes: BatchPrediction;
    /** ID of this entity */
    id: EntityId;
    type: "batch-prediction";
  };
};

/**
 * Input values for creating a batch prediction configuration
 */
export type BatchPredictionInput = {
  data?: {
    attributes?: {
      /** ID of an alias */
      aliasId?: AliasId;
      /** The Qlik catalog dataset ID */
      dataSetId?: DataSetId;
      /** ID of a model deployment */
      deploymentId?: DeploymentId;
      description?: string;
      /** A optional column name upon which to create an index. Must be unique for
       * every row. If not included, Qlik will create a unique index column. */
      indexColumn?: IndexColumn;
      /** Name of this entity */
      name?: EntityName;
      /** Configuration to schedule a batch prediction */
      schedule?: BatchPredictionScheduleInputAttributes;
      /** Sets which files, file names, and spaces are used to write results of
       * batch predictions (output files) to the catalog.
       *
       * Note that for predictions based on time series models, `dstShapName`
       * and `dstCoordShapName` do not apply and will be ignored if set. */
      writeback?: BatchPredictionWriteback;
    };
    type?: "batch-prediction";
  };
};

export type BatchPredictionPatch = {
  /** All patch requests use the replace operation */
  op: "replace";
  /** Path for the property you want to update */
  path:
    | "/name"
    | "/description"
    | "/dataSetId"
    | "/indexColumn"
    | "/applyDatasetChangeOnly"
    | "/ownerId"
    | "/writeback/spaceId"
    | "/writeback/format"
    | "/writeback/dstName"
    | "/writeback/dstShapName"
    | "/writeback/dstCoordShapName"
    | "/writeback/dstNotPredictedName"
    | "/writeback/dstSourceName";
  /** Use for fields that can be `any` type (string, number, etc.) */
  value: AnyType;
}[];

export type BatchPredictionPostResponse = {
  data: {
    /** A batch prediction job configuration */
    attributes: BatchPrediction;
    /** ID of this entity */
    id: EntityId;
    type: "batch-prediction";
  };
};

/**
 * Batch prediction job schedule
 */
export type BatchPredictionSchedule = {
  /** If true, only run prediction if dataset has changed to avoid
   * duplicates. If set to false, re-runs predictions on unchanged
   * datasets. */
  applyDatasetChangeOnly?: boolean;
  /** The ID of the chronos job */
  chronosJobId?: string;
  /** When the job finished */
  endDateTime?: string;
  /** Number of times a scheduled prediction job has failed */
  failureAttempts?: number;
  /** When the last successful job happened */
  lastSuccessfulDateTime?: string;
  /** Recurrence rules. Maximum is DAILY but you can specify the
   * hour, minute, and second it runs each day.
   * One string per rule. */
  recurrence?: string[];
  /** When the job is scheduled to start */
  startDateTime?: string;
  /** The status of the schedule */
  status?:
    | "pending"
    | "active"
    | "error"
    | "error_scheduler_unreachable"
    | "error_scheduler_callback_error"
    | "licence_advanced_features_required"
    | "failing_schedule_permission";
  /** Timezone used for the date-time fields */
  timezone?: string;
};

export type BatchPredictionScheduleGetResponse = {
  data: {
    /** Batch prediction job schedule */
    attributes: BatchPredictionSchedule;
    /** ID of this entity */
    id: EntityId;
    type: "batch-prediction-schedule";
  };
};

/**
 * Input values for a batch prediction schedule
 */
export type BatchPredictionScheduleInput = {
  data?: {
    /** Configuration to schedule a batch prediction */
    attributes?: BatchPredictionScheduleInputAttributes;
    type?: "batch-prediction-schedule";
  };
};

/**
 * Configuration to schedule a batch prediction
 */
export type BatchPredictionScheduleInputAttributes = {
  /** If true, only run prediction if dataset has changed to avoid
   * duplicates. If set to false, re-runs predictions on unchanged
   * datasets. */
  applyDatasetChangeOnly: boolean;
  /** When the job is scheduled to finish, date needs to be now or in future */
  endDateTime?: string;
  /** Recurrence rules. Maximum is DAILY but you can specify the
   * hour, minute, and second it runs each day.
   * One string per rule. */
  recurrence: string[];
  /** When the job is scheduled to start, date needs to be now or in future */
  startDateTime: string;
  /** Timezone used for the date-time fields */
  timezone: string;
};

export type BatchPredictionSchedulePatch = {
  /** All patch requests use the replace operation */
  op: "replace";
  /** Path for the property you want to update */
  path: "/startDateTime" | "/endDateTime" | "/timezone" | "/recurrence" | "/applyDatasetChangeOnly";
  /** Use for fields that can be `any` type (string, number, etc.) */
  value: AnyType;
}[];

export type BatchPredictionSchedulePutResponse = {
  data: {
    /** Batch prediction job schedule */
    attributes: BatchPredictionSchedule;
    /** ID of this entity */
    id: EntityId;
    type: "batch-prediction-schedule";
  };
};

/**
 * Status of this batch prediction
 */
export type BatchPredictionStatus = "modified" | "ready" | "error" | "cancelled" | "pending";

/**
 * Sets which files, file names, and spaces are used to write results of
 * batch predictions (output files) to the catalog.
 *
 * Note that for predictions based on time series models, `dstShapName`
 * and `dstCoordShapName` do not apply and will be ignored if set.
 */
export type BatchPredictionWriteback = {
  dstCoordShapName?: string;
  dstName: string;
  dstNotPredictedName?: string;
  dstShapName?: string;
  dstSourceName?: string;
  /** File format for write back files (this applies to all) */
  format: "qvd" | "parquet" | "csv";
  /** Space ID where you want to save batch prediction writebacks or
   * empty string ('') save them to your personal space. */
  spaceId: string;
};

/**
 * Bias evaluation results for the sensitive features selected on an experiment version.
 */
export type BiasEvaluation = {
  metricToDisplay?: Record<string, string>;
  /** Per-feature bias metrics. The structure depends on the metric. */
  metrics?: unknown;
  selectedSensitiveFeatures?: string[];
  /** Threshold configuration keyed by metric. */
  threshold?: unknown;
  thresholdRecommendations?: Record<string, string>;
};

export type BinaryImbalanceSampling = {
  sampleClass?: string;
  sampleDirection?: "up" | "down";
  sampleRatio?: number;
};

/**
 * A frequency bin in a field's frequency distribution.
 */
export type BinnedFrequency = {
  binEdge?: number;
  frequency?: number;
};

/**
 * Indicates if you want to change the featureType for this
 * feature within the experiment version
 */
export type ChangeType = "categorical" | "numeric" | "date" | "freetext";

export type ColumnTransform = {
  changeType: string;
  name: string;
};

/**
 * Dataset-bound target variant of the validated use case.
 * @example
 * {
 *   dataSourceId: "665f1e5f0f26b7b48a0c8d40",
 *   entryType: "STATED_GOAL",
 *   predictionGoal: "Predict which customers will place no order in the next 30 days.",
 *   questionPath: [
 *     {
 *       answer: "churned",
 *       questionId: "target-variable"
 *     },
 *     {
 *       answer: "The customer places no order in the next 30 days",
 *       questionId: "target-definition"
 *     },
 *     {
 *       answer: "next 30 days",
 *       questionId: "horizon"
 *     },
 *     {
 *       answer: "Retention team intervention planning.",
 *       questionId: "intended-action"
 *     }
 *   ],
 *   schemaVersion: 1,
 *   targetType: "COLUMN",
 *   validatedAt: "2026-09-04T12:34:56Z",
 *   validationOutcome: "VALIDATED"
 * }
 */
export type ColumnUseCase = ExperimentUseCaseBase & {
  targetType?: "COLUMN";
  validationOutcome?: "VALIDATED" | "WARNING";
};

/**
 * The ID of a correlated resource of corrType
 */
export type CorrId = string;

/**
 * Types names of correlated resources (batch 'prediction' and
 * experiment_version)
 */
export type CorrType = "batch-prediction" | "experiment-version";

export type CostValueProfile = {
  /** Whether Sonar applied the balanced default profile. */
  defaultApplied?: boolean;
  /** User-provided cost or relative weight for false negative outcomes. */
  falseNegativeCost?: string;
  /** User-provided cost or relative weight for false positive outcomes. */
  falsePositiveCost?: string;
  /** Precision level of the captured cost and value preferences. */
  tier?: "QUANTIFIED" | "RELATIVE" | "DIRECTIONAL" | "BALANCED_DEFAULT";
  /** Whether the validation assumed true negatives have no action cost. */
  trueNegativeZeroCostAssumption?: boolean;
};

/**
 * Timestamp when this was created
 */
export type CreatedAt = string;

/**
 * ID of the owner/user that created this entity.
 */
export type CreatedBy = string;

/**
 * The Qlik catalog dataset ID
 * @example
 * "672e55cfcadfb8a18281523e"
 */
export type DataSetId = string;

/**
 * Full dataset profile from the Profile Service.
 */
export type DataSetProfile = {
  /** Metadata about a dataset profile computation. */
  meta: ProfileMetadata;
  profiles?: TableProfile[];
  samples?: TableSample[];
};

/**
 * The data type of this feature in your dataset
 * @example
 * "STRING"
 */
export type DataType =
  | "DATE"
  | "TIME"
  | "DATETIME"
  | "TIMESTAMP"
  | "STRING"
  | "DOUBLE"
  | "DECIMAL"
  | "INTEGER"
  | "BOOLEAN"
  | "BINARY"
  | "CUSTOM"
  | "FLOAT"
  | "OBJECT";

/**
 * Whether this is a new or other dataset
 */
export type DatasetOrigin = "new" | "changed" | "refreshed" | "same";

/**
 * A optional date column name to index
 */
export type DateIndexes = string[];

/**
 * IDs of all models deployed to the deployment
 */
export type DeployedModelIds = string[];

/**
 * Input values for adding deployed models to a deployment
 */
export type DeployedModelsInput = {
  data: {
    attributes: {
      /** IDs of all models deployed to the deployment */
      deployedModelIds: DeployedModelIds;
    };
    type: "deployed-models";
  };
};

/**
 * A deployed model against which you can run predictions
 */
export type Deployment = {
  /** Timestamp when this was created */
  createdAt: CreatedAt;
  /** ID of the owner/user that created this entity. */
  createdBy: CreatedBy;
  /** IDs of all models deployed to the deployment */
  deployedModelIds?: DeployedModelIds;
  /** Whether this deployment is deprecated */
  deprecated: boolean;
  /** Description of this entity */
  description: EntityDescription;
  /** Whether to allow predictions */
  enablePredictions: boolean;
  /** JSON string of error object */
  errorMessage?: ErrorMessage;
  /** JSON string with list of error objects */
  errors?: Errors;
  /** ID of this entity */
  id: EntityId;
  /** ID of the model currently assigned to the default alias. */
  modelId: string;
  /** Name of this entity */
  name: EntityName;
  /** ID of owner/user for this entity */
  ownerId: OwnerId;
  /** Space ID for this entity (empty string for personal space) */
  spaceId: SpaceId;
  /** Timestamp when this was updated */
  updatedAt: UpdatedAt;
};

export type DeploymentFindResponse = {
  data: {
    /** A deployed model against which you can run predictions */
    attributes: Deployment;
    /** ID of this entity */
    id: EntityId;
    type: "deployment";
  }[];
  /** Resource links included in paginated responses */
  links: ResponseLinks;
  /** Meta for FIND operations */
  meta?: FindResponseMeta;
};

export type DeploymentGetResponse = {
  data: {
    /** A deployed model against which you can run predictions */
    attributes: Deployment;
    /** ID of this entity */
    id: EntityId;
    type: "deployment";
  };
};

/**
 * ID of a model deployment
 */
export type DeploymentId = string;

/**
 * Input for creating a new deployment
 */
export type DeploymentInput = {
  data?: {
    attributes?: {
      /** Whether this deployment is deprecated */
      deprecated?: boolean;
      /** Description of this entity */
      description?: EntityDescription;
      /** Whether to allow real-time predictions */
      enablePredictions?: boolean;
      /** ID of the model */
      modelId: ModelId;
      /** Name of this entity */
      name: EntityName;
      /** Space ID for this entity (empty string for personal space) */
      spaceId: SpaceId;
    };
    type?: "deployment";
  };
};

export type DeploymentPatch = {
  /** All patch requests use the replace operation */
  op: "replace";
  /** Path for the property you want to update */
  path: "/name" | "/description" | "/spaceId";
  /** Use for fields that can be `any` type (string, number, etc.) */
  value: AnyType;
}[];

export type DeploymentPostResponse = {
  data: {
    /** A deployed model against which you can run predictions */
    attributes: Deployment;
    /** ID of this entity */
    id: EntityId;
    type: "deployment";
  };
};

/**
 * Feature dropped during preprocessing
 */
export type DroppedFeature = {
  /** Name of dropped feature in the dataset */
  name?: string;
  /** Reason the feature was dropped */
  reason?: "highly_correlated" | "has_target_leakage" | "is_date_engineered" | "feature_with_low_importance";
};

/**
 * Description of this entity
 */
export type EntityDescription = string;

/**
 * ID of this entity
 */
export type EntityId = string;

/**
 * Name of this entity
 */
export type EntityName = string;

export type EnumSortAliases = "name" | "+name" | "-name";

export type EnumSortBatchPredictions =
  | "createdAt"
  | "+createdAt"
  | "-createdAt"
  | "description"
  | "+description"
  | "-description"
  | "name"
  | "+name"
  | "-name"
  | "updatedAt"
  | "+updatedAt"
  | "-updatedAt";

export type EnumSortDeployments =
  | "createdAt"
  | "+createdAt"
  | "-createdAt"
  | "name"
  | "+name"
  | "-name"
  | "updatedAt"
  | "+updatedAt"
  | "-updatedAt";

export type EnumSortExperimentVersions =
  | "createdAt"
  | "+createdAt"
  | "-createdAt"
  | "description"
  | "+description"
  | "-description"
  | "experimentMode"
  | "+experimentMode"
  | "-experimentMode"
  | "experimentType"
  | "+experimentType"
  | "-experimentType"
  | "name"
  | "+name"
  | "-name"
  | "status"
  | "+status"
  | "-status"
  | "updatedAt"
  | "+updatedAt"
  | "-updatedAt"
  | "versionNumber"
  | "+versionNumber"
  | "-versionNumber";

export type EnumSortExperiments =
  | "createdAt"
  | "+createdAt"
  | "-createdAt"
  | "description"
  | "+description"
  | "-description"
  | "name"
  | "+name"
  | "-name"
  | "updatedAt"
  | "+updatedAt"
  | "-updatedAt";

export type EnumSortModels =
  | "createdAt"
  | "+createdAt"
  | "-createdAt"
  | "description"
  | "+description"
  | "-description"
  | "name"
  | "+name"
  | "-name"
  | "updatedAt"
  | "+updatedAt"
  | "-updatedAt";

/**
 * JSON string of error object
 */
export type ErrorMessage = string;

/**
 * JSON string with list of error objects
 */
export type Errors = APIError[];

/**
 * An AutoML experiment
 */
export type Experiment = {
  /** Timestamp when this was created */
  createdAt: CreatedAt;
  /** Description of this entity */
  description?: EntityDescription;
  /** ID of this entity */
  id: EntityId;
  /** Name of this entity */
  name?: EntityName;
  /** ID of owner/user for this entity */
  ownerId: OwnerId;
  /** Space ID for this entity (empty string for personal space) */
  spaceId: SpaceId;
  /** Tenant ID for this entity */
  tenantId: TenantId;
  /** Timestamp when this was updated */
  updatedAt: UpdatedAt;
  /** Validated use case payload, discriminated on targetType into a dataset-bound COLUMN target or a dataset-free SPECIFICATION target. */
  useCase?: ExperimentUseCase;
};

export type ExperimentFindResponse = {
  data: {
    /** An AutoML experiment */
    attributes: Experiment;
    /** ID of this entity */
    id: EntityId;
    type: "experiment";
  }[];
  /** Resource links included in paginated responses */
  links: ResponseLinks;
  /** Meta for FIND operations */
  meta?: FindResponseMeta;
};

export type ExperimentGetResponse = {
  data: {
    /** An AutoML experiment */
    attributes: Experiment;
    /** ID of this entity */
    id: EntityId;
    type: "experiment";
  };
};

/**
 * ID of the experiment
 */
export type ExperimentId = string;

/**
 * Input for creating this entity
 */
export type ExperimentInput = {
  /** Data container for ExperimentInput */
  data?: {
    /** Experiment input attributes */
    attributes?: {
      /** Description of this entity */
      description?: EntityDescription;
      /** Name of this entity */
      name: EntityName;
      /** Space ID for this entity (empty string for personal space) */
      spaceId: SpaceId;
      /** Validated use case payload, discriminated on targetType into a dataset-bound COLUMN target or a dataset-free SPECIFICATION target. */
      useCase?: ExperimentUseCase;
    };
    type?: "experiment";
  };
};

/**
 * The model training mode for the experiment version
 */
export type ExperimentMode = "intelligent" | "manual" | "manual_hpo";

/**
 * Criteria to determine which pool of models to provide recommendations from
 */
export type ExperimentModelRecommendationFilter = {
  /** The model algorithms to consider */
  algorithms?: ModelAlgorithm[];
  /** Whether to only consider models that are already deployed */
  deployed?: boolean;
  /** Whether to only consider models with 100% sampling */
  fullSampling?: boolean;
  /** The versionNumbers of the experiment versions to consider models from */
  versionNumbers?: number[];
};

export type ExperimentModelRecommendationPostResponse = {
  data: {
    /** Model recommendations */
    attributes: {
      bestModel?: ModelForRecommendations;
      fastestModel?: ModelForRecommendations;
      mostAccurateModel?: ModelForRecommendations;
    };
    type: "model-recommendation";
  };
};

/**
 * @example
 * [
 *   {
 *     op: "replace",
 *     path: "/name"
 *   },
 *   {
 *     op: "replace",
 *     path: "/description"
 *   },
 *   {
 *     op: "replace",
 *     path: "/spaceId"
 *   }
 * ]
 */
export type ExperimentPatch = ExperimentPatchItem[];

/**
 * Experiment fields that can be patched. The following paths all require `value` to be a string: `/name`, `/spaceId`, and `/description`
 */
export type ExperimentPatchItem = {
  /** All patch requests use the replace operation */
  op: "replace";
  /** Path for the property you want to update */
  path: "/name" | "/description" | "/spaceId";
  /** Use for fields that can be `any` type (string, number, etc.) */
  value: AnyType;
};

export type ExperimentPostResponse = {
  data: {
    /** An AutoML experiment */
    attributes: Experiment;
    /** ID of this entity */
    id: EntityId;
    type: "experiment";
  };
};

/**
 * Experiment type
 */
export type ExperimentType = "binary" | "multiclass" | "regression";

/**
 * Validated use case payload, discriminated on targetType into a dataset-bound COLUMN target or a dataset-free SPECIFICATION target.
 */
export type ExperimentUseCase = ColumnUseCase | SpecificationUseCase;

export type ExperimentUseCaseBase = {
  costValueProfile?: CostValueProfile;
  /** Dataset that owns the target column. Required when targetType is COLUMN; omitted when targetType is SPECIFICATION. */
  dataSourceId?: string;
  /** How the use case entered validation. SUGGESTION_ROLE - Suggestion Mode from a role or industry. SUGGESTION_DATASET - Suggestion Mode from a dataset schema. STATED_GOAL - the user stated the goal. REUSED_USE_CASE - the user reused a prior use case. */
  entryType: "SUGGESTION_ROLE" | "SUGGESTION_DATASET" | "STATED_GOAL" | "REUSED_USE_CASE";
  /** Specific prediction question validated by Sonar, synthesized once from the final questionPath answers at validatedAt; not recomputed if the conversation later revisits a prior answer. */
  predictionGoal: string;
  /** Final answer per questionId as of validatedAt (one entry per questionId); does not retain prior answers the user revised during the conversation. It always has a target-definition entry. A COLUMN use case also has a target-variable entry that holds only the column name, and a SPECIFICATION use case has none. */
  questionPath: UseCaseQuestionAnswer[];
  /** Version of the use case payload schema. */
  schemaVersion: number;
  /** Discriminates the confirmed target shape. COLUMN binds the target to a dataset field (dataSourceId set, and a target-variable entry in questionPath). SPECIFICATION is a dataset-free business target (dataSourceId and the target-variable entry omitted). Set whenever a target is confirmed. */
  targetType: "COLUMN" | "SPECIFICATION";
  /** Time when Sonar produced the retained use case. */
  validatedAt: string;
  /** Final validation result, frozen at validatedAt (iteration 1 writes it to the experiment at training start, not at validatedAt). VALIDATED — dataset bound, all checks passed. WARNING — dataset bound, a non-blocking risk was found and the user accepted it; rejecting a warning routes to revise an answer or drop the dataset, and dropping it persists as CONDITIONALLY_VALIDATED, not WARNING. CONDITIONALLY_VALIDATED — no dataset is bound (targetType SPECIFICATION); goal-level checks passed but data-bound checks are deferred to Epic 2. */
  validationOutcome: "VALIDATED" | "WARNING" | "CONDITIONALLY_VALIDATED";
};

/**
 * An AutoML experiment version. This is a configuration for training
 * models within an experiment.
 */
export type ExperimentVersion = {
  /** List of algorithms selected for model training in this version */
  algorithms?: ModelAlgorithm[];
  /** ID of the version this version was derived from. */
  baseVersionId?: string;
  /** Timestamp when this was created */
  createdAt: CreatedAt;
  /** ID of owner/user for this entity */
  createdByUserId: OwnerId;
  /** Bias evaluation results for the sensitive features selected on an experiment version. */
  dataBias?: BiasEvaluation;
  /** The Qlik catalog dataset ID */
  dataSetId: DataSetId;
  /** Whether this is a new or other dataset */
  datasetOrigin?: DatasetOrigin;
  /** A optional date column name to index */
  dateIndexes?: DateIndexes;
  /** JSON string of error object */
  errorMessage?: ErrorMessage;
  /** JSON string with list of error objects */
  errors?: Errors;
  /** ID of the experiment */
  experimentId: ExperimentId;
  /** The model training mode for the experiment version */
  experimentMode?: ExperimentMode;
  /** Experiment type */
  experimentType: ExperimentType;
  /** List of features from your dataset for creating Experiment
   * Versions. This appears in from ProfileInsights response (in the
   * defaultVersionConfig). You can adjust the default settings before
   * using it as input to create or update Experiment Versions. */
  featuresList?: FeaturesList;
  /** ID of this entity */
  id: EntityId;
  /** Number of the last batch */
  lastBatchNum?: number;
  /** Maximum allowed training duration in seconds, not elapsed training time. */
  maxTrainingDuration?: TrainingDuration;
  /** Name of this entity */
  name?: EntityName;
  /** Pipeline metadata including transformations to apply to columns and
   * specific schema configuration data */
  pipeline?: Pipeline;
  /** Preprocessed insights. Like feature insights but with fewer details. */
  preprocessedInsights?: PreprocessedInsightColumn[];
  /** ID of the dataset profile with metadata about source data */
  profileId?: string;
  /** Current status of this entity */
  status: "ready" | "error" | "cancelled" | "pending" | "dataprep_requested" | "datasync_requested" | "datasync_done";
  /** The target field in the dataset */
  target: string;
  /** ID of the top model (based on training scores) in this experiment
   * version */
  topModelId?: string;
  /** @deprecated
   * Maximum allowed training duration in seconds, not elapsed training time.
   * Deprecated. Use maxTrainingDuration instead. */
  trainingDuration?: number;
  /** Timestamp when this was updated */
  updatedAt: UpdatedAt;
  /** 1-based sequential version number within the experiment */
  versionNumber?: number;
};

export type ExperimentVersionFindResponse = {
  data: {
    /** An AutoML experiment version. This is a configuration for training
     * models within an experiment. */
    attributes: ExperimentVersion;
    /** ID of this entity */
    id: EntityId;
    type: "experiment-version";
  }[];
  /** Resource links included in paginated responses */
  links: ResponseLinks;
  /** Meta for FIND operations */
  meta?: FindResponseMeta;
};

export type ExperimentVersionGetResponse = {
  data: {
    /** An AutoML experiment version. This is a configuration for training
     * models within an experiment. */
    attributes: ExperimentVersion;
    /** ID of this entity */
    id: EntityId;
    type: "experiment-version";
  };
};

/**
 * ID of the experiment version
 */
export type ExperimentVersionId = string;

/**
 * Input for creating a new experiment version. Defaults provided in the
 * ProfileInsights response.
 */
export type ExperimentVersionInput = {
  data: {
    attributes: {
      /** Algorithms used for model training in this version. See
       * documentation for valid algorithms for each
       * `experimentType`.
       *
       * If not provided, defaults to all valid algorithms for your
       * experimentType. */
      algorithms?: ModelAlgorithm[];
      /** ID of the version this version was derived from. Must
       * belong to the same experiment. Required when
       * `datasetOrigin` is `same`. */
      baseVersionId?: string;
      /** The Qlik catalog dataset ID */
      dataSetId: DataSetId;
      /** Whether this is a new or other dataset */
      datasetOrigin?: DatasetOrigin;
      /** A optional date column name to index */
      dateIndexes?: DateIndexes;
      /** The model training mode for the experiment version */
      experimentMode: ExperimentMode;
      /** Experiment type */
      experimentType: ExperimentType;
      /** List of features from your dataset for creating Experiment
       * Versions. This appears in from ProfileInsights response (in the
       * defaultVersionConfig). You can adjust the default settings before
       * using it as input to create or update Experiment Versions. */
      featuresList: FeaturesList;
      /** Maximum allowed training duration in seconds, not elapsed training time.
       * maxTrainingDuration takes precedence over the deprecated trainingDuration field.
       * If neither field is provided, the maximum for the experiment type is used.
       * Accepted ranges:
       * - min 900 (15m), max 21600 (6h) */
      maxTrainingDuration?: TrainingDurationInput;
      name: string;
      /** Pipeline metadata including transformations to apply to columns and
       * specific schema configuration data */
      pipeline?: Pipeline;
      /** The target field in the dataset. Set in first experiment
       * version and can't be changed in subsequent versions. */
      target: string;
      /** @deprecated
       * Maximum allowed training duration in seconds, not elapsed training time.
       * Deprecated. Use maxTrainingDuration instead.
       * If both fields are provided, maxTrainingDuration takes precedence. */
      trainingDuration?: number;
    };
    type: "experiment-version";
  };
};

export type ExperimentVersionPatch = {
  /** All patch requests use the replace operation */
  op: "replace";
  /** Path for the properties you can update. */
  path: "/name";
  /** Use for fields that can be `any` type (string, number, etc.) */
  value: AnyType;
}[];

export type ExperimentVersionPostResponse = {
  data: {
    /** An AutoML experiment version. This is a configuration for training
     * models within an experiment. */
    attributes: ExperimentVersion;
    /** ID of this entity */
    id: EntityId;
    type: "experiment-version";
  };
};

export type Failure = {
  errors: APIError[];
  traceId?: string;
};

/**
 * A feature (column) from your dataset
 */
export type Feature = {
  /** Indicates if you want to change the featureType for this
   * feature within the experiment version */
  changeType?: ChangeType;
  /** The data type of this feature in your dataset */
  dataType?: DataType;
  /** The default feature type based on the feature's data type.
   * If you want a value to be interpreted differently (e.g. 0/1
   * as categorical/boolean instead of numeric), use `changeType`. */
  featureType?: FeatureType;
  /** Include this feature in your experiment version? Default
   * here is based on insights for this feature
   * (e.g. willBeDropped). */
  include?: boolean;
  /** Name of the feature column */
  name?: string;
  /** The parent feature name for engineered features. e.g. `OrderDate` may be the parent of its engineered features (features extracted from parent) like `OrderDate.YEAR`, `OrderDate.MONTH`, etc. */
  parentFeature?: string | null;
};

/**
 * Metadata about the features in your dataset, generated when you create
 * ProfileInsights.
 */
export type FeatureInsights = {
  /** Whether a feature cannot be the target field */
  cannotBeTarget: boolean;
  /** The default feature type based on the feature's data type.
   * If you want a value to be interpreted differently (e.g. 0/1
   * as categorical/boolean instead of numeric), use `changeType`. */
  defaultFeatureType?: FeatureType;
  /** Preliminary list of engineered features as strings. If subsequent
   * processing validates them, they'll be converted to EngineeredFeature
   * objects within a NestedColumn, each of which may contain its own
   * FeatureInsights. */
  engineeredFeatures?: string[];
  /** Only applies for time series experiment types. This intial estimate
   * of the combined max forecast window and gap (aka - horizon). It only
   * applies to possible date index columns. After the experiment version
   * is created, we get a more precise number for subsequent versions.
   * When training data is grouped, this estimate may be less accurate. */
  estimatedMaxForecastHorizon?: number;
  /** Experiment types in this feature insight */
  experimentTypes: ExperimentType[];
  /** List of insights about this feature. */
  insights: Insights[];
  /** Name of the feature insight */
  name: string;
  /** Whether this feature will be dropped. Traits like high cardinality
   * make some features less predictive or too costly to merit use. */
  willBeDropped: boolean;
};

/**
 * The default feature type based on the feature's data type.
 * If you want a value to be interpreted differently (e.g. 0/1
 * as categorical/boolean instead of numeric), use `changeType`.
 */
export type FeatureType = "categorical" | "numeric" | "date" | "freetext";

/**
 * List of features from your dataset for creating Experiment
 * Versions. This appears in from ProfileInsights response (in the
 * defaultVersionConfig). You can adjust the default settings before
 * using it as input to create or update Experiment Versions.
 */
export type FeaturesList = Feature[];

/**
 * Profile metadata for a single field/column.
 */
export type FieldProfile = {
  average?: number;
  averageStringLength?: number;
  /** Classification metadata for a field. */
  classification?: ProfileClassification;
  dataType?: string;
  distinctValueCount?: number;
  emptyStringCount?: number;
  firstSortedStringValue?: string;
  fractiles?: number[];
  frequencyDistribution?: BinnedFrequency[];
  index?: number;
  kurtosis?: number;
  lastSortedStringValue?: string;
  maxNumericValue?: number;
  maxStringLength?: number;
  median?: number;
  minNumericValue?: number;
  minStringLength?: number;
  mostFrequentValues?: ProfileFrequency[];
  name?: string;
  negativeValueCount?: number;
  nullValueCount?: number;
  numericValueCount?: number;
  positiveValueCount?: number;
  sampleValues?: string[];
  skewness?: number;
  standardDeviation?: number;
  sumNumericValues?: number;
  sumSquaredNumericValues?: number;
  sumStringLength?: number;
  tags?: string[];
  technicalName?: string;
  textValueCount?: number;
  zeroValueCount?: number;
};

/**
 * Dataset file type
 * @example
 * "qvd, parquet, csv"
 */
export type FileType = string;

/**
 * Meta for FIND operations
 */
export type FindResponseMeta = {
  count: number;
};

/**
 * Fields to include in the response.
 *
 * Currently only supported value is `dataSetProfile`.
 *
 * When `dataSetProfile` is specified, the response includes the full dataset profile.
 * @example
 * "dataSetProfile"
 */
export type IncludeProfileInsightsField = "dataSetProfile";

/**
 * A optional column name upon which to create an index. Must be unique for
 * every row. If not included, Qlik will create a unique index column.
 */
export type IndexColumn = string;

/**
 * Insights about a feature, such as why it's not included in a model
 */
export type Insights =
  | "constant"
  | "high_cardinality"
  | "high_cardinality_integer"
  | "too_many_nulls"
  | "will_be_impact_encoded"
  | "will_be_one_hot_encoded"
  | "possible_free_text_encoded"
  | "valid_index"
  | "underrepresented_class"
  | "invalid_column_name"
  | "will_be_date_engineered";

/**
 * The type for this job
 */
export type JobType = "prediction";

/**
 * A model based on an algorithm within an experiment version.
 */
export type Model = {
  /** Model algorithm name abbreviation */
  algoAbbrv?: ModelAlgorithmAbbreviation;
  /** The algorithm used by this model */
  algorithm?: string;
  anomalyRatio?: number | null;
  /** Batch number indicates the index of the experiment version fold
   * (most relevant when HPO is enabled) */
  batchNum?: number;
  binaryImbalanceSampling?: BinaryImbalanceSampling;
  binningFeatures?: string[] | null;
  /** Dataset columns selected as features */
  columns?: string[];
  /** Timestamp when this was created */
  createdAt?: CreatedAt;
  /** Description of this entity */
  description?: EntityDescription;
  /** Features dropped because they're unsuitable */
  droppedFeatures?: DroppedFeature[];
  /** JSON string of error object */
  errorMessage?: ErrorMessage;
  /** JSON string with list of error objects */
  errors?: Errors;
  /** ID of the experiment version */
  experimentVersionId?: ExperimentVersionId;
  /** Version number of the hyperparameter optimization */
  hpoNum?: number;
  /** ID of this entity */
  id?: EntityId;
  /** Model metrics based on the type of model */
  metrics?: ModelMetrics;
  /** Bias evaluation results for the sensitive features selected on an experiment version. */
  modelBias?: BiasEvaluation;
  /** Model state. These are the state of the model in relation to
   * deployments. */
  modelState?: ModelState;
  /** Name of this entity */
  name?: EntityName;
  powerTransformFeatures?: string[] | null;
  /** Ratio of sample data in relation to the dataset */
  samplingRatio?: number;
  /** Model sequence number within the experiment version */
  seqNum?: number;
  /** Model status. These are the status of the model in relation to
   * experiments (i.e. training status). */
  status?: ModelStatus;
  /** Timestamp when this was updated */
  updatedAt?: UpdatedAt;
};

/**
 * Enumeration of model algorithms.
 *
 * A subset of these may be provided based on your ExperimentType. This is
 * based on your target's featureType. When you select a target feature
 * from your ProfileInsights response (defaultVersionConfig.featuresList),
 * it tells you which algorithms will be available if you choose it as your
 * target.
 */
export type ModelAlgorithm =
  | "catboost_classifier"
  | "catboost_regression"
  | "elasticnet_regression"
  | "gaussian_nb"
  | "kneighbors_classifier"
  | "lasso_regression"
  | "lasso"
  | "lgbm_classifier"
  | "lgbm_regression"
  | "linear_regression"
  | "logistic_regression"
  | "random_forest_classifier"
  | "random_forest_regression"
  | "sgd_regression"
  | "xgb_classifier"
  | "xgb_regression";

/**
 * Model algorithm name abbreviation
 */
export type ModelAlgorithmAbbreviation =
  | "CATBC"
  | "CATBR"
  | "ELNC"
  | "GNBC"
  | "LGBMC"
  | "LGBMR"
  | "LINR"
  | "LOGC"
  | "LSOC"
  | "RAFC"
  | "RAFR"
  | "SGDR"
  | "XGBC"
  | "XGBR";

export type ModelFindResponse = {
  data: {
    /** A model based on an algorithm within an experiment version. */
    attributes: Model;
    /** ID of this entity */
    id: EntityId;
    type: "model";
  }[];
  /** Resource links included in paginated responses */
  links: ResponseLinks;
  /** Meta for FIND operations */
  meta?: FindResponseMeta;
};

export type ModelForRecommendations = Model & {
  metrics?: {
    /** This represents model prediction speed in rows/second */
    predictionSpeed: number | null;
  };
};

export type ModelGetResponse = {
  data: {
    /** A model based on an algorithm within an experiment version. */
    attributes: Model;
    /** ID of this entity */
    id: EntityId;
    type: "model";
  };
};

/**
 * ID of the model
 */
export type ModelId = string;

/**
 * Model information stored on an alias
 */
export type ModelInfo = {
  /** ID of this entity */
  id?: EntityId;
};

/**
 * Model metrics based on the type of model
 */
export type ModelMetrics = {
  /** Binary metrics for categorical values with two options. Details:
   * https://help.qlik.com/en-US/cloud-services/Subsystems/Hub/Content/Sense_Hub/AutoML/scoring-binary-classification.htm */
  binary?: ModelMetricsBinary;
  /** Multiclass metrics for categorical values with 3+ options. Details:
   * https://help.qlik.com/en-US/cloud-services/Subsystems/Hub/Content/Sense_Hub/AutoML/scoring-multiclass-classification.htm */
  multiclass?: ModelMetricsMulticlass;
  /** Model prediction speed in rows/second. Returned by recommend-models, and by the model list/get endpoints when includeSpeed=true. */
  predictionSpeed?: number | null;
  /** Regression metrics for numeric values. Details:
   * https://help.qlik.com/en-US/cloud-services/Subsystems/Hub/Content/Sense_Hub/AutoML/scoring-regression.htm */
  regression?: ModelMetricsRegression;
  /** Timeseries metrics experiments valid for timeseries forecasting. */
  timeseries?: ModelMetricsTimeseries;
};

/**
 * Binary metrics for categorical values with two options. Details:
 * https://help.qlik.com/en-US/cloud-services/Subsystems/Hub/Content/Sense_Hub/AutoML/scoring-binary-classification.htm
 */
export type ModelMetricsBinary = {
  /** Average measure of how often the model made correct predictions
   * (training data) */
  accuracy?: number;
  /** Average measure of how often the model made correct predictions
   * (test data) */
  accuracyTest?: number;
  /** Area under curve (training data) */
  auc?: number;
  /** Area under curve (test data) */
  aucTest?: number;
  /** The harmonic mean of precision and recall for training data */
  f1?: number;
  /** The harmonic mean of precision and recall for test data */
  f1Test?: number;
  /** The false positive rate (training data) */
  fallout?: number;
  /** The false positive rate (test data) */
  falloutTest?: number;
  /** Actual true values incorrectly predicted as false (training data) */
  falseNegative?: number;
  /** Actual true values incorrectly predicted as false (test data) */
  falseNegativeTest?: number;
  /** Actual false values incorrectly predicted as true (training data) */
  falsePositive?: number;
  /** Actual false values incorrectly predicted as true (test data) */
  falsePositiveTest?: number;
  /** Measures accuracy in logistic regression (training data) */
  logLoss?: number;
  /** Measures accuracy in logistic regression (test data) */
  logLossTest?: number;
  /** Matthews correlation coefficient (training data) */
  mcc?: number;
  /** Matthews correlation coefficient (test data) */
  mccTest?: number;
  /** The false negative rate (training data) */
  missRate?: number;
  /** The false negative rate (test data) */
  missRateTest?: number;
  /** Negative predictive value (training data) */
  npv?: number;
  /** Negative predictive value (test data) */
  npvTest?: number;
  /** Positive predictive value. Probability that the model was correct
   * when it predicted something was true. (training data) */
  precision?: number;
  /** Positive predictive value. Probability that the model was correct
   * when it predicted something was true. (test data) */
  precisionTest?: number;
  /** The true positive rate (training data) */
  recall?: number;
  /** The true positive rate (test data) */
  recallTest?: number;
  /** The true negative rate (training data) */
  specificity?: number;
  /** The true negative rate (test data) */
  specificityTest?: number;
  /** Probability that a prediction is true (training data) */
  threshold?: number;
  /** Probability that a prediction is true (test data) */
  thresholdTest?: number;
  /** Actual false values correctly predicted as false (training data) */
  trueNegative?: number;
  /** Actual false values correctly predicted as false (test data) */
  trueNegativeTest?: number;
  /** Actual true values correctly predicted as true (training data) */
  truePositive?: number;
  /** Actual true values correctly predicted as true (test data) */
  truePositiveTest?: number;
};

/**
 * Multiclass metrics for categorical values with 3+ options. Details:
 * https://help.qlik.com/en-US/cloud-services/Subsystems/Hub/Content/Sense_Hub/AutoML/scoring-multiclass-classification.htm
 */
export type ModelMetricsMulticlass = {
  /** Average of how often the model made a correct prediction (training
   * data) */
  accuracy?: number;
  /** Average of how often the model made a correct prediction (test data) */
  accuracyTest?: number;
  /** A matrix summary of the accuracy of predictions in a classification
   * model (training data) */
  confusionMatrix?: string;
  /** A matrix summary of the accuracy of predictions in a classification
   * model (training data) */
  confusionMatrixTest?: string;
  /** Macro F1 is the averaged F1 value for each class without weighting
   * (training data) */
  f1Macro?: number;
  /** Macro F1 is the averaged F1 value for each class without weighting
   * (test data) */
  f1MacroTest?: number;
  /** Micro F1 is the F1 value calculated across the entire confusion
   * matrix (training data) */
  f1Micro?: number;
  /** Micro F1 is the F1 value calculated across the entire confusion
   * matrix (test data) */
  f1MicroTest?: number;
  /** Weighted F1 (training data) */
  f1Weighted?: number;
  /** Weighted F1 (test data) */
  f1WeightedTest?: number;
};

/**
 * Regression metrics for numeric values. Details:
 * https://help.qlik.com/en-US/cloud-services/Subsystems/Hub/Content/Sense_Hub/AutoML/scoring-regression.htm
 */
export type ModelMetricsRegression = {
  /** Mean absolute error (training data) */
  mae?: number;
  /** Mean absolute error (test data) */
  maeTest?: number;
  /** Mean squared error (training data) */
  mse?: number;
  /** Mean squared error (test data) */
  mseTest?: number;
  /** R squared (training data) */
  r2?: number;
  /** R squared (test data) */
  r2Test?: number;
  /** Root mean squared error (training data) */
  rmse?: number;
  /** Root mean squared error (test data) */
  rmseTest?: number;
};

/**
 * Timeseries metrics experiments valid for timeseries forecasting.
 */
export type ModelMetricsTimeseries = {
  /** Mean absolute error (training data) */
  mae?: number;
  /** Mean absolute error (test data) */
  maeTest?: number;
  /** Mean absolute percentage error (training data) */
  mape?: number;
  /** Mean absolute percentage error (test data) */
  mapeTest?: number;
  /** Mean absolute scaled error (training data) */
  mase?: number;
  /** Mean absolute scaled error (test data) */
  maseTest?: number;
  /** Median absolute percentage error (training data) */
  mdape?: number;
  /** Median absolute percentage error (test data) */
  mdapeTest?: number;
  /** Median root mean squared error (training data) */
  mdnrmse?: number;
  /** Median root mean squared error (test data) */
  mdnrmseTest?: number;
  /** Mean root mean squared error (training data) */
  mnrmse?: number;
  /** Mean root mean squared error (test data) */
  mnrmseTest?: number;
  /** Root mean squared error (training data) */
  rmse?: number;
  /** Root mean squared error (test data) */
  rmseTest?: number;
  /** Symmetric mean absolute percentage error (training data) */
  smape?: number;
  /** Symmetric mean absolute percentage error (test data) */
  smapeTest?: number;
  /** Weighted mean absolute percentage error (training data) */
  wmape?: number;
  /** Weighted mean absolute percentage error (test data) */
  wmapeTest?: number;
};

/**
 * Model state. These are the state of the model in relation to
 * deployments.
 */
export type ModelState = "pending" | "enabled" | "disabled" | "inactive";

/**
 * Model status. These are the status of the model in relation to
 * experiments (i.e. training status).
 */
export type ModelStatus = "pending" | "training_requested" | "training_done" | "ready" | "error";

export type ModelsInfo = ModelInfo[];

export type OutputFile = {
  fileName: string;
  /** Dataset file type */
  fileType: FileType;
  key: string;
  path: string;
  /** Space ID for this entity (empty string for personal space) */
  spaceId: SpaceId;
};

/**
 * ID of owner/user for this entity
 */
export type OwnerId = string;

/**
 * ID of the current job's parent
 */
export type ParentJobId = string;

/**
 * Pipeline metadata including transformations to apply to columns and
 * specific schema configuration data
 */
export type Pipeline = {
  transforms?: Transform[];
};

export type PredictionJobResponse = {
  /** The ID of a correlated resource of corrType */
  corrId: CorrId;
  /** Types names of correlated resources (batch 'prediction' and
   * experiment_version) */
  corrType: CorrType;
  /** Timestamp when this was created */
  createdAt: CreatedAt;
  /** ID of the owner/user that created this entity */
  createdBy: string;
  /** Timestamp when this is deleted */
  deletedAt: string | null;
  /** ID of a model deployment */
  deploymentId: DeploymentId;
  details: {
    /** @deprecated
     * Whether the prediction job was scheduled. Deprecated. Use scheduled instead. */
    isScheduled: boolean;
    lineageSchemaUpdated?: boolean;
    outputFiles: OutputFile[];
    /** Whether the prediction job was scheduled. */
    scheduled: boolean;
  };
  experimentVersionNumber?: string;
  /** ID of this entity */
  id: EntityId;
  /** The type for this job */
  jobType: JobType;
  /** ID of the model */
  modelId: ModelId;
  name: string;
  /** ID of the current job's parent */
  parentJobId?: ParentJobId;
  parentName: string;
  rowsPredicted?: number;
  /** Status of this job */
  status: "pending" | "completed" | "cancelled" | "error" | "deleted_resource";
  success: boolean | null;
  /** Tenant ID for this entity */
  tenantId: TenantId;
  trigger: string;
  /** Timestamp when this was updated */
  updatedAt: UpdatedAt;
};

/**
 * Metadata about features/columns from dataset after preprocessing
 */
export type PreprocessedInsightColumn = {
  /** Preliminary list of column/feature insights available after
   * preprocessing but before feature insights are available */
  insights: (
    | "is_free_text"
    | "cannot_be_processed_as_free_text"
    | "is_date_engineered"
    | "has_target_leakage"
    | "feature_type_change_invalid"
    | "feature_type_change_failed"
    | "feature_type_change_successful"
    | "data_bias_detected"
    | "representation_bias_detected"
  )[];
  /** Name of the preprocessed insight column */
  name: string;
  /** Whether this feature insight will be dropped due to free text or
   * high cardinality that makes it less useful */
  willBeDropped: boolean;
};

/**
 * Classification metadata for a field.
 */
export type ProfileClassification = {
  obfuscation?: string;
  pii?: boolean;
  sensitive?: boolean;
  tags?: ProfileClassificationTag[];
};

/**
 * A classification tag with a confidence score.
 */
export type ProfileClassificationTag = {
  score?: number;
  tag?: string;
};

/**
 * A value and its frequency count.
 */
export type ProfileFrequency = {
  frequency?: number;
  value?: string;
};

/**
 * Insights (metadata) about an experiment dataset
 */
export type ProfileInsights = {
  /** List of algorithms available for the selected experiment type */
  algorithms?: ModelAlgorithm[];
  /** Full dataset profile from the Profile Service. */
  dataSetProfile?: DataSetProfile;
  /** Default configuration for creating an experiment version from this
   * dataset. Not returned when `experimentVersionId` is provided. */
  defaultVersionConfig?: {
    /** The Qlik catalog dataset ID */
    dataSetId: DataSetId;
    /** Whether this is a new or other dataset */
    datasetOrigin: DatasetOrigin;
    /** The model training mode for the experiment version */
    experimentMode: ExperimentMode;
    /** List of features from your dataset for creating Experiment
     * Versions. This appears in from ProfileInsights response (in the
     * defaultVersionConfig). You can adjust the default settings before
     * using it as input to create or update Experiment Versions. */
    featuresList?: FeaturesList;
    name: string;
  };
  /** Optional experiment version ID. When included, it indicates that
   * this dataset profile is a snapshot from a previous version. */
  experimentVersionId?: string;
  /** List of feature insights object, one per feature in the dataset */
  insights?: FeatureInsights[];
  /** @deprecated
   * Is this a CSV dataset > 1GB? Deprecated. Use largeCsv instead. */
  isLargeCsv?: boolean;
  /** Whether this is a CSV dataset > 1GB. */
  largeCsv?: boolean;
  /** Number of rows in the dataset.
   *
   * When isLargeCsv is true, this is an estimate since their metadata is
   * based on a sample rather than the full dataset.
   *
   * For datasets over 1GB, multiply `rows` (this) by `columns` (features
   * included in experiment version) to calculate total `cells` to
   * ensure it stays under your license limit. Large CSVs have a hard
   * 100M cell limit. */
  numberOfRows?: number;
  /** ID of owner/user for this entity */
  ownerId: OwnerId;
  /** Size of the profiled dataset in bytes. */
  sizeInBytes?: number;
  /** Status of profile insights. Not available until `ready`. */
  status: "pending" | "error" | "ready";
  /** Tenant ID for this entity */
  tenantId: TenantId;
};

export type ProfileInsightsGetResponse = {
  data: {
    /** Insights (metadata) about an experiment dataset */
    attributes: ProfileInsights;
    /** ID of this entity */
    id: EntityId;
    type: "profile-insights";
  };
};

/**
 * Input to get dataset and feature metadata needed to create
 * experiment versions
 */
export type ProfileInsightsInput = {
  /** Data wrapper for request input */
  data?: {
    /** The request body for this resource */
    attributes?: {
      /** The Qlik catalog dataset ID */
      dataSetId?: DataSetId;
      /** Experiment type */
      experimentType?: ExperimentType;
      /** Fields to include in the response.
       *
       * Currently only supported value is `dataSetProfile`.
       *
       * When `dataSetProfile` is specified, the response includes the full dataset profile. */
      include?: IncludeProfileInsightsField;
      /** Whether the server should or client should manage polling/waiting */
      shouldWait?: boolean;
      /** Optional selected target provided on subsequent requests */
      target?: string;
    };
    type?: "profile-insights";
  };
};

/**
 * Metadata about a dataset profile computation.
 */
export type ProfileMetadata = {
  computationEndTime?: string;
  computationStartTime?: string;
  connectionId?: string;
  /** The Qlik catalog dataset ID */
  dataSetId: DataSetId;
  lastLoadTime?: string;
  maxSizeBytes?: number;
  messages?: string[];
  resultType?: "NORMAL" | "BASIC" | "BASIC_TOO_LARGE";
  status: "FINISHED" | "PARTIAL" | "QUEUED" | "RUNNING" | "STALE" | "CANCELLED" | "FAILED" | "INCOMPLETE" | "DEFERRED";
};

export type RealTimePredictionInputSchema = {
  /** The name of a feature in the dataset */
  name?: string;
};

export type RealTimePredictionSchema = {
  /** The name of a feature in the dataset */
  name?: string;
};

/**
 * Input values for creating realtime predictions
 */
export type RealtimePrediction = {
  data?: {
    attributes?: {
      /** Rows of the dataset from which to produce predictions */
      rows?: string[][];
      /** List of features in the dataset */
      schema?: RealTimePredictionSchema[];
    };
    type?: "realtime-prediction";
  };
};

/**
 * Input values for creating realtime predictions
 */
export type RealtimePredictionInput = {
  /** Rows of the dataset from which to produce predictions.
   * Date features must be in ISO 8601 format. */
  rows?: string[][];
  /** List of features in the dataset. */
  schema?: RealTimePredictionInputSchema[];
};

/**
 * Resource links included in paginated responses
 */
export type ResponseLinks = {
  first: {
    /** Link to the first set of responses from `offset` 0 to count `limit`` */
    href?: string;
  };
  last: {
    /** Link to the last set of responses from `limit` minus `offset` to
     * `limit` */
    href?: string;
  };
  next: {
    /** Link to the next set of responses */
    href?: string;
  };
  prev: {
    /** Link to the previous set of responses */
    href?: string;
  };
  self: {
    /** Link to the current set of responses */
    href?: string;
  };
};

/**
 * Space ID for this entity (empty string for personal space)
 */
export type SpaceId = string;

/**
 * Dataset-free target variant of the validated use case.
 * @example
 * {
 *   entryType: "SUGGESTION_ROLE",
 *   predictionGoal: "Predict which customers will place no order in the next 30 days.",
 *   questionPath: [
 *     {
 *       answer: "Customer success",
 *       questionId: "industry-domain"
 *     },
 *     {
 *       answer: "Predict customer churn",
 *       questionId: "candidate-use-case"
 *     },
 *     {
 *       answer: "Customers who place no order within 30 days",
 *       questionId: "target-definition"
 *     },
 *     {
 *       answer: "next 30 days",
 *       questionId: "horizon"
 *     },
 *     {
 *       answer: "Retention team intervention planning.",
 *       questionId: "intended-action"
 *     }
 *   ],
 *   schemaVersion: 1,
 *   targetType: "SPECIFICATION",
 *   validatedAt: "2026-09-04T12:34:56Z",
 *   validationOutcome: "CONDITIONALLY_VALIDATED"
 * }
 */
export type SpecificationUseCase = ExperimentUseCaseBase & {
  targetType?: "SPECIFICATION";
  validationOutcome?: "CONDITIONALLY_VALIDATED";
};

/**
 * Profile metadata for a single table/dataset.
 */
export type TableProfile = {
  fieldProfiles: FieldProfile[];
  name: string;
  numberOfRows: number;
  sizeInBytes?: number;
};

/**
 * A single record of sample values.
 */
export type TableRecord = {
  values?: string[];
};

/**
 * Sample values from a table/dataset.
 */
export type TableSample = {
  fieldNames?: string[];
  name?: string;
  records?: TableRecord[];
};

/**
 * Tenant ID for this entity
 */
export type TenantId = string;

/**
 * Maximum allowed training duration in seconds, not elapsed training time.
 */
export type TrainingDuration = number;

/**
 * Maximum allowed training duration in seconds, not elapsed training time.
 * maxTrainingDuration takes precedence over the deprecated trainingDuration field.
 * If neither field is provided, the maximum for the experiment type is used.
 * Accepted ranges:
 * - min 900 (15m), max 21600 (6h)
 */
export type TrainingDurationInput = number;

export type Transform = {
  column?: ColumnTransform;
};

/**
 * Timestamp when this was updated
 */
export type UpdatedAt = string;

export type UseCaseQuestionAnswer = {
  /** User answer captured for the validation prompt. */
  answer: string;
  /** Stable identifier for the validation prompt. */
  questionId: string;
};

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * List deployments
 * @example
 * getMlDeployments(
 *   {
 *     filter: "`filter=spaceId eq \"UUID\" and predictionEnabled eq \"true\" and nameContains co \"abc\"`",
 *     limit: 10,
 *     offset: 32
 *   }
 * )
 *
 * @param query an object with query parameters
 * @throws GetMlDeploymentsHttpError
 */
export async function getMlDeployments(
  query?: {
    /** Deployment fields by which you can filter responses.<br><br>
     * - `spaceId` ID string (or empty string for personal space) - ID of space in which deployment(s) exist
     * - `modelId` UUID string - By model ID
     * - `createdBy` ID string
     * - `ownerId` ID string
     * - `experimentId` UUID string - ID of experiment in which model(s) exist
     * - `experimentVersionId` UUID string - ID of experiment version in which model(s) exist
     * - `predictionId` UUID string - ID of prediction which exists on deployment
     * - `predictionEnabled` boolean - Are predictions enabled
     * - `exactName` string - Deployments with this exact, case-sensitive name. `eq` only (`exactName eq "x"`). Names may not be unique
     * - `nameContains` string - Deployments where name includes this case-insensitive string. `co` only (`nameContains co "x"`)
     * - If both `exactName` and `nameContains` are provided, only `exactName` is applied
     * - `experimentType` string - Deployments that have models of the experiment type */
    filter?: string;
    /** Number of results per page. Default is 32. */
    limit?: number;
    /** Number of rows to skip before getting page[size] */
    offset?: number;
    /** Field(s) by which to sort response */
    sort?: EnumSortDeployments;
  },
  options?: ApiCallOptions,
): Promise<GetMlDeploymentsHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/deployments",
    query,
    options,
  });
}

export type GetMlDeploymentsHttpResponse = {
  data: DeploymentFindResponse;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetMlDeploymentsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetMlDeploymentsHttpResponse>;
};

export type GetMlDeploymentsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Create a deployment
 *
 * @param body an object with the body content
 * @throws CreateMlDeploymentHttpError
 */
export async function createMlDeployment(
  body: DeploymentInput,
  options?: ApiCallOptions,
): Promise<CreateMlDeploymentHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments",
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateMlDeploymentHttpResponse = {
  data: DeploymentPostResponse;
  headers: Headers;
  status: 201;
};

export type CreateMlDeploymentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Delete a deployment
 *
 * @param deploymentId ID of the deployment
 * @throws DeleteMlDeploymentHttpError
 */
export async function deleteMlDeployment(
  deploymentId: string,
  options?: ApiCallOptions,
): Promise<DeleteMlDeploymentHttpResponse> {
  return invokeFetch("ml", {
    method: "delete",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}",
    pathVariables: { deploymentId },
    options,
  });
}

export type DeleteMlDeploymentHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteMlDeploymentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Get a deployment
 *
 * @param deploymentId ID of the deployment
 * @throws GetMlDeploymentHttpError
 */
export async function getMlDeployment(
  deploymentId: string,
  options?: ApiCallOptions,
): Promise<GetMlDeploymentHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}",
    pathVariables: { deploymentId },
    options,
  });
}

export type GetMlDeploymentHttpResponse = {
  data: DeploymentGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlDeploymentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Update a deployment
 *
 * @param deploymentId ID of the deployment
 * @param body an object with the body content
 * @throws PatchMlDeploymentHttpError
 */
export async function patchMlDeployment(
  deploymentId: string,
  body: DeploymentPatch,
  options?: ApiCallOptions,
): Promise<PatchMlDeploymentHttpResponse> {
  return invokeFetch("ml", {
    method: "patch",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}",
    pathVariables: { deploymentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchMlDeploymentHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchMlDeploymentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Activates the deployed model on this deployment. By default this is the model on the
 * default alias; optionally pass `modelId`, `aliasId` or `aliasName` in the
 * request body to target another model (precedence in that order, only one
 * is used). The
 * response reports which model was targeted and whether its state
 * actually changed via the `qlik-model-id` and `qlik-state-change`
 * response headers. If the model was already active, the request still
 * succeeds but `qlik-state-change` is `NO_CHANGE`.
 *
 * @param deploymentId ID of the deployment
 * @param body an object with the body content
 * @throws ActivateModelsMlDeploymentWithBodyHttpError
 */
export async function activateModelsMlDeploymentWithBody(
  deploymentId: string,
  body: ActivateDeactivateModelsRequest,
  options?: ApiCallOptions,
): Promise<ActivateModelsMlDeploymentWithBodyHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/actions/activate-models",
    pathVariables: { deploymentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type ActivateModelsMlDeploymentWithBodyHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type ActivateModelsMlDeploymentWithBodyHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Activates the deployed model on this deployment. By default this is the model on the
 * default alias; optionally pass `modelId`, `aliasId` or `aliasName` in the
 * request body to target another model (precedence in that order, only one
 * is used). The
 * response reports which model was targeted and whether its state
 * actually changed via the `qlik-model-id` and `qlik-state-change`
 * response headers. If the model was already active, the request still
 * succeeds but `qlik-state-change` is `NO_CHANGE`.
 *
 * @param deploymentId ID of the deployment
 * @throws ActivateModelsMlDeploymentHttpError
 */
export async function activateModelsMlDeployment(
  deploymentId: string,
  options?: ApiCallOptions,
): Promise<ActivateModelsMlDeploymentHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/actions/activate-models",
    pathVariables: { deploymentId },
    options,
  });
}

export type ActivateModelsMlDeploymentHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type ActivateModelsMlDeploymentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Deactivates the deployed model on this deployment. By default this is the model on the
 * default alias; optionally pass `modelId`, `aliasId` or `aliasName` in the
 * request body to target another model (precedence in that order, only one
 * is used).
 * The response reports which model was targeted and whether its state
 * actually changed via the `qlik-model-id` and `qlik-state-change`
 * response headers. If the model was already inactive, the request
 * still succeeds but `qlik-state-change` is `NO_CHANGE`.
 *
 * @param deploymentId ID of the deployment
 * @param body an object with the body content
 * @throws DeactivateModelsMlDeploymentWithBodyHttpError
 */
export async function deactivateModelsMlDeploymentWithBody(
  deploymentId: string,
  body: ActivateDeactivateModelsRequest,
  options?: ApiCallOptions,
): Promise<DeactivateModelsMlDeploymentWithBodyHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/actions/deactivate-models",
    pathVariables: { deploymentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type DeactivateModelsMlDeploymentWithBodyHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeactivateModelsMlDeploymentWithBodyHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Deactivates the deployed model on this deployment. By default this is the model on the
 * default alias; optionally pass `modelId`, `aliasId` or `aliasName` in the
 * request body to target another model (precedence in that order, only one
 * is used).
 * The response reports which model was targeted and whether its state
 * actually changed via the `qlik-model-id` and `qlik-state-change`
 * response headers. If the model was already inactive, the request
 * still succeeds but `qlik-state-change` is `NO_CHANGE`.
 *
 * @param deploymentId ID of the deployment
 * @throws DeactivateModelsMlDeploymentHttpError
 */
export async function deactivateModelsMlDeployment(
  deploymentId: string,
  options?: ApiCallOptions,
): Promise<DeactivateModelsMlDeploymentHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/actions/deactivate-models",
    pathVariables: { deploymentId },
    options,
  });
}

export type DeactivateModelsMlDeploymentHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeactivateModelsMlDeploymentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Retrieves a list of aliases based on filter parameters for a deployment.
 *
 * @param deploymentId ID of the deployment
 * @param query an object with query parameters
 * @throws GetMlDeploymentAliasesHttpError
 */
export async function getMlDeploymentAliases(
  deploymentId: string,
  query?: {
    /** Alias fields by which you can filter responses
     * - `name` string - Aliases with exact name
     * - `modelId` UUID string - By model ID
     * - `mode` enum string - Mode by which alias is set to */
    filter?: string;
    /** Number of results per page. Default is 32. */
    limit?: number;
    /** Number of rows to skip before getting page[size] */
    offset?: number;
    /** Field(s) by which to sort response */
    sort?: EnumSortAliases;
  },
  options?: ApiCallOptions,
): Promise<GetMlDeploymentAliasesHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/aliases",
    pathVariables: { deploymentId },
    query,
    options,
  });
}

export type GetMlDeploymentAliasesHttpResponse = {
  data: AliasFindResponse;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetMlDeploymentAliasesHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetMlDeploymentAliasesHttpResponse>;
};

export type GetMlDeploymentAliasesHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Creates an alias for a deployment.
 *
 * @param deploymentId ID of the deployment
 * @param body an object with the body content
 * @throws CreateMlDeploymentAliaseHttpError
 */
export async function createMlDeploymentAliase(
  deploymentId: string,
  body: AliasInput,
  options?: ApiCallOptions,
): Promise<CreateMlDeploymentAliaseHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/aliases",
    pathVariables: { deploymentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateMlDeploymentAliaseHttpResponse = {
  data: AliasPostResponse;
  headers: Headers;
  status: 201;
};

export type CreateMlDeploymentAliaseHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Delete an alias from a deployment.
 *
 * @param deploymentId ID of the deployment
 * @param aliasId ID of the alias
 * @throws DeleteMlDeploymentAliaseHttpError
 */
export async function deleteMlDeploymentAliase(
  deploymentId: string,
  aliasId: string,
  options?: ApiCallOptions,
): Promise<DeleteMlDeploymentAliaseHttpResponse> {
  return invokeFetch("ml", {
    method: "delete",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/aliases/{aliasId}",
    pathVariables: { deploymentId, aliasId },
    options,
  });
}

export type DeleteMlDeploymentAliaseHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteMlDeploymentAliaseHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Retrieves an alias that exists on the deployment.
 *
 * @param deploymentId ID of the deployment
 * @param aliasId ID of the alias
 * @throws GetMlDeploymentAliaseHttpError
 */
export async function getMlDeploymentAliase(
  deploymentId: string,
  aliasId: string,
  options?: ApiCallOptions,
): Promise<GetMlDeploymentAliaseHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/aliases/{aliasId}",
    pathVariables: { deploymentId, aliasId },
    options,
  });
}

export type GetMlDeploymentAliaseHttpResponse = {
  data: AliasGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlDeploymentAliaseHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Updates an alias for a deployment.
 *
 * @param deploymentId ID of the deployment
 * @param aliasId ID of the alias
 * @param body an object with the body content
 * @throws PatchMlDeploymentAliaseHttpError
 */
export async function patchMlDeploymentAliase(
  deploymentId: string,
  aliasId: string,
  body: AliasPatch,
  options?: ApiCallOptions,
): Promise<PatchMlDeploymentAliaseHttpResponse> {
  return invokeFetch("ml", {
    method: "patch",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/aliases/{aliasId}",
    pathVariables: { deploymentId, aliasId },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchMlDeploymentAliaseHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchMlDeploymentAliaseHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Generate predictions in a synchronous request/response
 *
 * @param deploymentId ID of the deployment
 * @param aliasName The name of the ML Deployment Alias that will be used to determine which model should be used to produce predictions
 * @param query an object with query parameters
 * @param body an object with the body content
 * @throws RunMlDeploymentAliaseRealtimePredictionsHttpError
 */
export async function runMlDeploymentAliaseRealtimePredictions(
  deploymentId: string,
  aliasName: string,
  query: {
    /** If true, reason why a prediction was not produced included response */
    includeNotPredictedReason?: boolean;
    /** If true, shap values included in response */
    includeShap?: boolean;
    /** If true, source data included in response */
    includeSource?: boolean;
    /** The name of the feature in the source data to use as an index in the
     * response data. The column will be included with its original name
     * and values. This is intended to allow the caller to join results
     * with source data. */
    index?: string;
  },
  body: RealtimePredictionInput,
  options?: ApiCallOptions,
): Promise<RunMlDeploymentAliaseRealtimePredictionsHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/aliases/{aliasName}/realtime-predictions/actions/run",
    pathVariables: { deploymentId, aliasName },
    query,
    body,
    contentType: "application/json",
    options,
  });
}

export type RunMlDeploymentAliaseRealtimePredictionsHttpResponse = {
  data: RealtimePrediction;
  headers: Headers;
  status: 200;
};

export type RunMlDeploymentAliaseRealtimePredictionsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * List batch prediction configurations
 *
 * @param deploymentId ID of the deployment
 * @param query an object with query parameters
 * @throws GetMlDeploymentBatchPredictionsHttpError
 */
export async function getMlDeploymentBatchPredictions(
  deploymentId: string,
  query?: {
    /** Batch prediction fields by which you can filter responses.<br><br>
     * - `aliasId` UUID string - ID of an alias within the batch prediction
     * - `createdBy` ID string
     * - `deploymentId` UUID string - ID of a deployment of a model associated with the experiment
     * - `experimentId` UUID string - ID of experiment in which model(s) exist
     * - `experimentVersionId` UUID string - ID of experiment version in which model(s) exist
     * - `modelId` UUID string - By model ID
     * - `ownerId` ID string of batch prediction owner */
    filter?: string;
    /** Number of results per page. Default is 32. */
    limit?: number;
    /** Number of rows to skip before getting page[size] */
    offset?: number;
    /** Field(s) by which to sort response */
    sort?: EnumSortBatchPredictions;
  },
  options?: ApiCallOptions,
): Promise<GetMlDeploymentBatchPredictionsHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions",
    pathVariables: { deploymentId },
    query,
    options,
  });
}

export type GetMlDeploymentBatchPredictionsHttpResponse = {
  data: BatchPredictionFindResponse;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetMlDeploymentBatchPredictionsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetMlDeploymentBatchPredictionsHttpResponse>;
};

export type GetMlDeploymentBatchPredictionsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Create a prediction configuration
 *
 * @param deploymentId ID of the deployment
 * @param body an object with the body content
 * @throws CreateMlDeploymentBatchPredictionHttpError
 */
export async function createMlDeploymentBatchPrediction(
  deploymentId: string,
  body: BatchPredictionInput,
  options?: ApiCallOptions,
): Promise<CreateMlDeploymentBatchPredictionHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions",
    pathVariables: { deploymentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateMlDeploymentBatchPredictionHttpResponse = {
  data: BatchPredictionPostResponse;
  headers: Headers;
  status: 201;
};

export type CreateMlDeploymentBatchPredictionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Delete a batch prediction
 *
 * @param deploymentId ID of the deployment
 * @param batchPredictionId ID of the batch prediction
 * @throws DeleteMlDeploymentBatchPredictionHttpError
 */
export async function deleteMlDeploymentBatchPrediction(
  deploymentId: string,
  batchPredictionId: string,
  options?: ApiCallOptions,
): Promise<DeleteMlDeploymentBatchPredictionHttpResponse> {
  return invokeFetch("ml", {
    method: "delete",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions/{batchPredictionId}",
    pathVariables: { deploymentId, batchPredictionId },
    options,
  });
}

export type DeleteMlDeploymentBatchPredictionHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteMlDeploymentBatchPredictionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Retrieve a batch prediction
 *
 * @param deploymentId ID of the deployment
 * @param batchPredictionId ID of the batch prediction
 * @throws GetMlDeploymentBatchPredictionHttpError
 */
export async function getMlDeploymentBatchPrediction(
  deploymentId: string,
  batchPredictionId: string,
  options?: ApiCallOptions,
): Promise<GetMlDeploymentBatchPredictionHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions/{batchPredictionId}",
    pathVariables: { deploymentId, batchPredictionId },
    options,
  });
}

export type GetMlDeploymentBatchPredictionHttpResponse = {
  data: BatchPredictionGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlDeploymentBatchPredictionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Updates a batch prediction
 *
 * @param deploymentId ID of the deployment
 * @param batchPredictionId ID of the batch prediction
 * @param body an object with the body content
 * @throws PatchMlDeploymentBatchPredictionHttpError
 */
export async function patchMlDeploymentBatchPrediction(
  deploymentId: string,
  batchPredictionId: string,
  body: BatchPredictionPatch,
  options?: ApiCallOptions,
): Promise<PatchMlDeploymentBatchPredictionHttpResponse> {
  return invokeFetch("ml", {
    method: "patch",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions/{batchPredictionId}",
    pathVariables: { deploymentId, batchPredictionId },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchMlDeploymentBatchPredictionHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchMlDeploymentBatchPredictionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Run a batch prediction
 *
 * @param deploymentId ID of the deployment
 * @param batchPredictionId ID of the batch prediction
 * @throws PredictMlDeploymentBatchPredictionHttpError
 */
export async function predictMlDeploymentBatchPrediction(
  deploymentId: string,
  batchPredictionId: string,
  options?: ApiCallOptions,
): Promise<PredictMlDeploymentBatchPredictionHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions/{batchPredictionId}/actions/predict",
    pathVariables: { deploymentId, batchPredictionId },
    options,
  });
}

export type PredictMlDeploymentBatchPredictionHttpResponse = {
  data: BatchPredictionActionResponse;
  headers: Headers;
  status: 202;
};

export type PredictMlDeploymentBatchPredictionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Deletes the schedule from a batch prediction.
 *
 * @param deploymentId ID of the deployment
 * @param batchPredictionId ID of the batch prediction
 * @throws DeleteMlDeploymentBatchPredictionScheduleHttpError
 */
export async function deleteMlDeploymentBatchPredictionSchedule(
  deploymentId: string,
  batchPredictionId: string,
  options?: ApiCallOptions,
): Promise<DeleteMlDeploymentBatchPredictionScheduleHttpResponse> {
  return invokeFetch("ml", {
    method: "delete",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions/{batchPredictionId}/schedule",
    pathVariables: { deploymentId, batchPredictionId },
    options,
  });
}

export type DeleteMlDeploymentBatchPredictionScheduleHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteMlDeploymentBatchPredictionScheduleHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Retrieves the schedule for a batch prediction.
 *
 * @param deploymentId ID of the deployment
 * @param batchPredictionId ID of the batch prediction
 * @throws GetMlDeploymentBatchPredictionScheduleHttpError
 */
export async function getMlDeploymentBatchPredictionSchedule(
  deploymentId: string,
  batchPredictionId: string,
  options?: ApiCallOptions,
): Promise<GetMlDeploymentBatchPredictionScheduleHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions/{batchPredictionId}/schedule",
    pathVariables: { deploymentId, batchPredictionId },
    options,
  });
}

export type GetMlDeploymentBatchPredictionScheduleHttpResponse = {
  data: BatchPredictionScheduleGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlDeploymentBatchPredictionScheduleHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Updates the schedule for a batch prediction.
 *
 * @param deploymentId ID of the deployment
 * @param batchPredictionId ID of the batch prediction
 * @param body an object with the body content
 * @throws UpdateMlDeploymentBatchPredictionScheduleHttpError
 */
export async function updateMlDeploymentBatchPredictionSchedule(
  deploymentId: string,
  batchPredictionId: string,
  body: BatchPredictionSchedulePatch,
  options?: ApiCallOptions,
): Promise<UpdateMlDeploymentBatchPredictionScheduleHttpResponse> {
  return invokeFetch("ml", {
    method: "patch",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions/{batchPredictionId}/schedule",
    pathVariables: { deploymentId, batchPredictionId },
    body,
    contentType: "application/json",
    options,
  });
}

export type UpdateMlDeploymentBatchPredictionScheduleHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type UpdateMlDeploymentBatchPredictionScheduleHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Adds a schedule to a batch prediction.
 *
 * @param deploymentId ID of the deployment
 * @param batchPredictionId ID of the batch prediction
 * @param body an object with the body content
 * @throws SetMlDeploymentBatchPredictionScheduleHttpError
 */
export async function setMlDeploymentBatchPredictionSchedule(
  deploymentId: string,
  batchPredictionId: string,
  body: BatchPredictionScheduleInput,
  options?: ApiCallOptions,
): Promise<SetMlDeploymentBatchPredictionScheduleHttpResponse> {
  return invokeFetch("ml", {
    method: "put",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/batch-predictions/{batchPredictionId}/schedule",
    pathVariables: { deploymentId, batchPredictionId },
    body,
    contentType: "application/json",
    options,
  });
}

export type SetMlDeploymentBatchPredictionScheduleHttpResponse = {
  data: BatchPredictionSchedulePutResponse;
  headers: Headers;
  status: 201;
};

export type SetMlDeploymentBatchPredictionScheduleHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Add deployed models for this deployment
 *
 * @param deploymentId ID of the deployment
 * @param body an object with the body content
 * @throws AddMlDeploymentModelsHttpError
 */
export async function addMlDeploymentModels(
  deploymentId: string,
  body: DeployedModelsInput,
  options?: ApiCallOptions,
): Promise<AddMlDeploymentModelsHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/models/actions/add",
    pathVariables: { deploymentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type AddMlDeploymentModelsHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type AddMlDeploymentModelsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Remove deployed models from this deployment
 *
 * @param deploymentId ID of the deployment
 * @param body an object with the body content
 * @throws RemoveMlDeploymentModelsHttpError
 */
export async function removeMlDeploymentModels(
  deploymentId: string,
  body: DeployedModelsInput,
  options?: ApiCallOptions,
): Promise<RemoveMlDeploymentModelsHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/models/actions/remove",
    pathVariables: { deploymentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type RemoveMlDeploymentModelsHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type RemoveMlDeploymentModelsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Generate predictions in a synchronous request/response
 *
 * @param deploymentId ID of the deployment
 * @param query an object with query parameters
 * @param body an object with the body content
 * @throws RunMlDeploymentRealtimePredictionsHttpError
 */
export async function runMlDeploymentRealtimePredictions(
  deploymentId: string,
  query: {
    /** If true, reason why a prediction was not produced included response */
    includeNotPredictedReason?: boolean;
    /** If true, shapley values included in response */
    includeShap?: boolean;
    /** If true, source data included in response */
    includeSource?: boolean;
    /** The name of the feature in the source data to use as an index in the
     * response data. The column will be included with its original name
     * and values. This is intended to allow the caller to join results
     * with source data. */
    index?: string;
  },
  body: RealtimePredictionInput,
  options?: ApiCallOptions,
): Promise<RunMlDeploymentRealtimePredictionsHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/deployments/{deploymentId}/realtime-predictions/actions/run",
    pathVariables: { deploymentId },
    query,
    body,
    contentType: "application/json",
    options,
  });
}

export type RunMlDeploymentRealtimePredictionsHttpResponse = {
  data: RealtimePrediction;
  headers: Headers;
  status: 200;
};

export type RunMlDeploymentRealtimePredictionsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Retrieves a list of experiments based on provided filter and sort
 * parameters.
 * Use `filter=useCase pr` to return only experiments that have a use
 * case (experimental).
 * @example
 * getMlExperiments(
 *   {
 *     filter: "`filter=ownerId eq UUID and experimentVersionId eq UUID`",
 *     limit: 10,
 *     offset: 32
 *   }
 * )
 *
 * @param query an object with query parameters
 * @throws GetMlExperimentsHttpError
 */
export async function getMlExperiments(
  query?: {
    /** Experiment fields by which you can filter responses within this tenant
     * - `ownerId` ID string - ID of the owner/user that created the experiment
     * - `spaceId` ID string (or empty string for personal space) - ID of the space where the experiment is saved.
     * - `experimentVersionId` UUID string - ID of an experiment version in the experiment
     * - `modelId` UUID string - ID of a model associated with the experiment
     * - `deploymentId` UUID string - ID of a deployment of a model associated with the experiment */
    filter?: string;
    /** Number of results per page. Default is 32. */
    limit?: number;
    /** Number of rows to skip before getting page[size] */
    offset?: number;
    /** Field(s) by which to sort response */
    sort?: EnumSortExperiments;
  },
  options?: ApiCallOptions,
): Promise<GetMlExperimentsHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/experiments",
    query,
    options,
  });
}

export type GetMlExperimentsHttpResponse = {
  data: ExperimentFindResponse;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetMlExperimentsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetMlExperimentsHttpResponse>;
};

export type GetMlExperimentsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Create an experiment
 *
 * @param body an object with the body content
 * @throws CreateMlExperimentHttpError
 */
export async function createMlExperiment(
  body: ExperimentInput,
  options?: ApiCallOptions,
): Promise<CreateMlExperimentHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/experiments",
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateMlExperimentHttpResponse = {
  data: ExperimentPostResponse;
  headers: Headers;
  status: 201;
};

export type CreateMlExperimentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Delete an experiment
 *
 * @param experimentId ID of the experiment
 * @throws DeleteMlExperimentHttpError
 */
export async function deleteMlExperiment(
  experimentId: string,
  options?: ApiCallOptions,
): Promise<DeleteMlExperimentHttpResponse> {
  return invokeFetch("ml", {
    method: "delete",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}",
    pathVariables: { experimentId },
    options,
  });
}

export type DeleteMlExperimentHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteMlExperimentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Get an experiment
 *
 * @param experimentId ID of the experiment
 * @throws GetMlExperimentHttpError
 */
export async function getMlExperiment(
  experimentId: string,
  options?: ApiCallOptions,
): Promise<GetMlExperimentHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}",
    pathVariables: { experimentId },
    options,
  });
}

export type GetMlExperimentHttpResponse = {
  data: ExperimentGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlExperimentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Update an experiment
 *
 * @param experimentId ID of the experiment
 * @param body an object with the body content
 * @throws PatchMlExperimentHttpError
 */
export async function patchMlExperiment(
  experimentId: string,
  body: ExperimentPatch,
  options?: ApiCallOptions,
): Promise<PatchMlExperimentHttpResponse> {
  return invokeFetch("ml", {
    method: "patch",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}",
    pathVariables: { experimentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchMlExperimentHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchMlExperimentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Returns model recommendations for a specified experiment, including the best-performing, fastest, and most accurate models based on evaluation metrics.
 *
 * @param experimentId ID of the experiment
 * @param body an object with the body content
 * @throws RecommendModelsMlExperimentHttpError
 */
export async function recommendModelsMlExperiment(
  experimentId: string,
  body: ExperimentModelRecommendationFilter,
  options?: ApiCallOptions,
): Promise<RecommendModelsMlExperimentHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}/actions/recommend-models",
    pathVariables: { experimentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type RecommendModelsMlExperimentHttpResponse = {
  data: ExperimentModelRecommendationPostResponse;
  headers: Headers;
  status: 200;
};

export type RecommendModelsMlExperimentHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * List models
 *
 * @param experimentId ID of the experiment
 * @param query an object with query parameters
 * @throws GetMlExperimentModelsHttpError
 */
export async function getMlExperimentModels(
  experimentId: string,
  query?: {
    /** Model fields you can filter by:<br><br>
     *
     * - `experimentVersionId` UUID string - Find by experiment version ID
     * - `batchNum` UUID string - Search by batch number
     * - `isHpo` boolean - Is hyperparameter optimization used?
     * - `isMetrics` boolean - Are metrics for regression, binary, or multiclass are used?
     * - `id` UUID string - Find by model ID
     * - `algorithm` enum string - Find by algorithm<br><br>
     *
     *   - Valid algorithms: catboost_classifier, catboost_regression,
     *     elasticnet_regression, gaussian_nb, kneighbors_classifier,
     *     lasso_regression, lasso, lgbm_classifier, lgbm_regression,
     *     linear_regression, logistic_regression, random_forest_classifier,
     *     random_forest_regression, sgd_regression, xgb_classifier,
     *     xgb_regression<br><br>
     *
     * - `status` enum string - find by status<br><br>
     *   - Valid statuses: pending, training_requested, training_done, ready, error<br><br>
     * - `hasDeployment` boolean - Models that are part of a deployment
     * - `exactName` string - Models with this exact, case-sensitive name. `eq` only (`exactName eq "x"`). Model names may not be unique
     * - `nameContains` string - Models where name includes this case-insensitive string. `co` only (`nameContains co "x"`)
     * - `name` string - With `eq`, same as `exactName` (case-sensitive). With `co`, same as `nameContains` (case-insensitive)
     * - If both an exact name and a contains name filter are provided, only the exact name filter is applied
     * - `samplingRatio` number - Find models by sampling ratio
     * - `modelState` enum string - State by which to find models<br><br>
     *   - Valid states: `pending, enabled, disabled, inactive` */
    filter?: string;
    /** Number of results per page. Default is 32. */
    limit?: number;
    /** Number of rows to skip before getting page[size] */
    offset?: number;
    /** Field(s) by which to sort response */
    sort?: EnumSortModels;
  },
  options?: ApiCallOptions,
): Promise<GetMlExperimentModelsHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}/models",
    pathVariables: { experimentId },
    query,
    options,
  });
}

export type GetMlExperimentModelsHttpResponse = {
  data: ModelFindResponse;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetMlExperimentModelsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetMlExperimentModelsHttpResponse>;
};

export type GetMlExperimentModelsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Get a model
 *
 * @param experimentId ID of the experiment
 * @param modelId ID of the model
 * @throws GetMlExperimentModelHttpError
 */
export async function getMlExperimentModel(
  experimentId: string,
  modelId: string,
  options?: ApiCallOptions,
): Promise<GetMlExperimentModelHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}/models/{modelId}",
    pathVariables: { experimentId, modelId },
    options,
  });
}

export type GetMlExperimentModelHttpResponse = {
  data: ModelGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlExperimentModelHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * List experiment versions
 *
 * @param experimentId ID of the experiment
 * @param query an object with query parameters
 * @throws GetMlExperimentVersionsHttpError
 */
export async function getMlExperimentVersions(
  experimentId: string,
  query?: {
    /** Experiment version filter options
     * - `isRunning` boolean - Is the experiment version running (training models)?
     * - `isSettled` boolean - Is the experiment version settled?
     * - `status` enum string - Status to filter by. Omit to get models of any status.
     *   - Valid statuses: pending, ready, error, cancelled
     * - `modelId` UUID string - ID of a model associated with the experiment */
    filter?: string;
    /** Number of results per page. Default is 32. */
    limit?: number;
    /** Number of rows to skip before getting page[size] */
    offset?: number;
    /** Field(s) by which to sort response */
    sort?: EnumSortExperimentVersions;
  },
  options?: ApiCallOptions,
): Promise<GetMlExperimentVersionsHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}/versions",
    pathVariables: { experimentId },
    query,
    options,
  });
}

export type GetMlExperimentVersionsHttpResponse = {
  data: ExperimentVersionFindResponse;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetMlExperimentVersionsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetMlExperimentVersionsHttpResponse>;
};

export type GetMlExperimentVersionsHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Creates an experiment version.
 * Poll this version and check its `status` field to determine when models
 * are finished training.
 *
 * @param experimentId ID of the experiment
 * @param body an object with the body content
 * @throws CreateMlExperimentVersionHttpError
 */
export async function createMlExperimentVersion(
  experimentId: string,
  body: ExperimentVersionInput,
  options?: ApiCallOptions,
): Promise<CreateMlExperimentVersionHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}/versions",
    pathVariables: { experimentId },
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateMlExperimentVersionHttpResponse = {
  data: ExperimentVersionPostResponse;
  headers: Headers;
  status: 201;
};

export type CreateMlExperimentVersionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Delete an experiment version
 *
 * @param experimentId ID of the experiment
 * @param experimentVersionId ID of the experiment version
 * @throws DeleteMlExperimentVersionHttpError
 */
export async function deleteMlExperimentVersion(
  experimentId: string,
  experimentVersionId: string,
  options?: ApiCallOptions,
): Promise<DeleteMlExperimentVersionHttpResponse> {
  return invokeFetch("ml", {
    method: "delete",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}/versions/{experimentVersionId}",
    pathVariables: { experimentId, experimentVersionId },
    options,
  });
}

export type DeleteMlExperimentVersionHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type DeleteMlExperimentVersionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Get an experiment version
 *
 * @param experimentId ID of the experiment
 * @param experimentVersionId ID of the experiment version
 * @throws GetMlExperimentVersionHttpError
 */
export async function getMlExperimentVersion(
  experimentId: string,
  experimentVersionId: string,
  options?: ApiCallOptions,
): Promise<GetMlExperimentVersionHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}/versions/{experimentVersionId}",
    pathVariables: { experimentId, experimentVersionId },
    options,
  });
}

export type GetMlExperimentVersionHttpResponse = {
  data: ExperimentVersionGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlExperimentVersionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Update an experiment version
 *
 * @param experimentId ID of the experiment
 * @param experimentVersionId ID of the experiment version
 * @param body an object with the body content
 * @throws PatchMlExperimentVersionHttpError
 */
export async function patchMlExperimentVersion(
  experimentId: string,
  experimentVersionId: string,
  body: ExperimentVersionPatch,
  options?: ApiCallOptions,
): Promise<PatchMlExperimentVersionHttpResponse> {
  return invokeFetch("ml", {
    method: "patch",
    pathTemplate: "/api/v1/ml/experiments/{experimentId}/versions/{experimentVersionId}",
    pathVariables: { experimentId, experimentVersionId },
    body,
    contentType: "application/json",
    options,
  });
}

export type PatchMlExperimentVersionHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type PatchMlExperimentVersionHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Cancels jobs for an experiment version or batch prediction.
 *
 * @param corrType The type of a resource paired with a corrId
 * @param corrId The ID of a correlated resource of corrType
 * @throws CancelMlJobHttpError
 */
export async function cancelMlJob(
  corrType: string,
  corrId: string,
  options?: ApiCallOptions,
): Promise<CancelMlJobHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/jobs/{corrType}/{corrId}/actions/cancel",
    pathVariables: { corrType, corrId },
    options,
  });
}

export type CancelMlJobHttpResponse = {
  data: void;
  headers: Headers;
  status: 204;
};

export type CancelMlJobHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Starts creating profile insights for an experiment dataset.
 * This is an asynchronous operation. A `202 Accepted` response indicates
 * that the process has started successfully. Use the link in the response
 * to check the status.
 *
 * @param body an object with the body content
 * @throws CreateMlProfileInsightHttpError
 */
export async function createMlProfileInsight(
  body: ProfileInsightsInput,
  options?: ApiCallOptions,
): Promise<CreateMlProfileInsightHttpResponse> {
  return invokeFetch("ml", {
    method: "post",
    pathTemplate: "/api/v1/ml/profile-insights",
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateMlProfileInsightHttpResponse = {
  data: ProfileInsightsGetResponse;
  headers: Headers;
  status: 200 | 202;
};

export type CreateMlProfileInsightHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Retrieves profile insights for the specified dataset. If you received a
 * `202 Accepted` response from `POST /ml/profile-insights`, poll this
 * endpoint until a `200 OK` response with `ready` status is returned.
 *
 * @param dataSetId The Qlik catalog dataset ID
 * @param query an object with query parameters
 * @throws GetMlProfileInsightWithQueryHttpError
 */
export async function getMlProfileInsightWithQuery(
  dataSetId: string,
  query?: {
    /** The optional experiment type for profile-insights GET requests after
     * this is known. */
    experimentType?: ExperimentType;
    /** The optional experimentVersionId query parameter for profile-insights
     * GET requests. When provided after a version has been trained, it gets
     * the profile insights snapshot used in previous versions rather than
     * new results. */
    experimentVersionId?: string;
    /** The optional target feature for profile-insights GET requests after this
     * is known. */
    target?: string;
  },
  options?: ApiCallOptions,
): Promise<GetMlProfileInsightWithQueryHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/profile-insights/{dataSetId}",
    pathVariables: { dataSetId },
    query,
    options,
  });
}

export type GetMlProfileInsightWithQueryHttpResponse = {
  data: ProfileInsightsGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlProfileInsightWithQueryHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Retrieves profile insights for the specified dataset. If you received a
 * `202 Accepted` response from `POST /ml/profile-insights`, poll this
 * endpoint until a `200 OK` response with `ready` status is returned.
 *
 * @param dataSetId The Qlik catalog dataset ID
 * @throws GetMlProfileInsightHttpError
 */
export async function getMlProfileInsight(
  dataSetId: string,
  options?: ApiCallOptions,
): Promise<GetMlProfileInsightHttpResponse> {
  return invokeFetch("ml", {
    method: "get",
    pathTemplate: "/api/v1/ml/profile-insights/{dataSetId}",
    pathVariables: { dataSetId },
    options,
  });
}

export type GetMlProfileInsightHttpResponse = {
  data: ProfileInsightsGetResponse;
  headers: Headers;
  status: 200;
};

export type GetMlProfileInsightHttpError = {
  data: Failure;
  headers: Headers;
  status: number;
};

/**
 * Clears the cache for ml api requests.
 */
export function clearCache() {
  return clearApiCache("ml");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type MlAPI = {
  /**
   * List deployments
   * @example
   * getMlDeployments(
   *   {
   *     filter: "`filter=spaceId eq \"UUID\" and predictionEnabled eq \"true\" and nameContains co \"abc\"`",
   *     limit: 10,
   *     offset: 32
   *   }
   * )
   *
   * @param query an object with query parameters
   * @throws GetMlDeploymentsHttpError
   */
  getMlDeployments: typeof getMlDeployments;
  /**
   * Create a deployment
   *
   * @param body an object with the body content
   * @throws CreateMlDeploymentHttpError
   */
  createMlDeployment: typeof createMlDeployment;
  /**
   * Delete a deployment
   *
   * @param deploymentId ID of the deployment
   * @throws DeleteMlDeploymentHttpError
   */
  deleteMlDeployment: typeof deleteMlDeployment;
  /**
   * Get a deployment
   *
   * @param deploymentId ID of the deployment
   * @throws GetMlDeploymentHttpError
   */
  getMlDeployment: typeof getMlDeployment;
  /**
   * Update a deployment
   *
   * @param deploymentId ID of the deployment
   * @param body an object with the body content
   * @throws PatchMlDeploymentHttpError
   */
  patchMlDeployment: typeof patchMlDeployment;
  /**
   * Activates the deployed model on this deployment. By default this is the model on the
   * default alias; optionally pass `modelId`, `aliasId` or `aliasName` in the
   * request body to target another model (precedence in that order, only one
   * is used). The
   * response reports which model was targeted and whether its state
   * actually changed via the `qlik-model-id` and `qlik-state-change`
   * response headers. If the model was already active, the request still
   * succeeds but `qlik-state-change` is `NO_CHANGE`.
   *
   * @param deploymentId ID of the deployment
   * @param body an object with the body content
   * @throws ActivateModelsMlDeploymentWithBodyHttpError
   */
  activateModelsMlDeploymentWithBody: typeof activateModelsMlDeploymentWithBody;
  /**
   * Activates the deployed model on this deployment. By default this is the model on the
   * default alias; optionally pass `modelId`, `aliasId` or `aliasName` in the
   * request body to target another model (precedence in that order, only one
   * is used). The
   * response reports which model was targeted and whether its state
   * actually changed via the `qlik-model-id` and `qlik-state-change`
   * response headers. If the model was already active, the request still
   * succeeds but `qlik-state-change` is `NO_CHANGE`.
   *
   * @param deploymentId ID of the deployment
   * @throws ActivateModelsMlDeploymentHttpError
   */
  activateModelsMlDeployment: typeof activateModelsMlDeployment;
  /**
   * Deactivates the deployed model on this deployment. By default this is the model on the
   * default alias; optionally pass `modelId`, `aliasId` or `aliasName` in the
   * request body to target another model (precedence in that order, only one
   * is used).
   * The response reports which model was targeted and whether its state
   * actually changed via the `qlik-model-id` and `qlik-state-change`
   * response headers. If the model was already inactive, the request
   * still succeeds but `qlik-state-change` is `NO_CHANGE`.
   *
   * @param deploymentId ID of the deployment
   * @param body an object with the body content
   * @throws DeactivateModelsMlDeploymentWithBodyHttpError
   */
  deactivateModelsMlDeploymentWithBody: typeof deactivateModelsMlDeploymentWithBody;
  /**
   * Deactivates the deployed model on this deployment. By default this is the model on the
   * default alias; optionally pass `modelId`, `aliasId` or `aliasName` in the
   * request body to target another model (precedence in that order, only one
   * is used).
   * The response reports which model was targeted and whether its state
   * actually changed via the `qlik-model-id` and `qlik-state-change`
   * response headers. If the model was already inactive, the request
   * still succeeds but `qlik-state-change` is `NO_CHANGE`.
   *
   * @param deploymentId ID of the deployment
   * @throws DeactivateModelsMlDeploymentHttpError
   */
  deactivateModelsMlDeployment: typeof deactivateModelsMlDeployment;
  /**
   * Retrieves a list of aliases based on filter parameters for a deployment.
   *
   * @param deploymentId ID of the deployment
   * @param query an object with query parameters
   * @throws GetMlDeploymentAliasesHttpError
   */
  getMlDeploymentAliases: typeof getMlDeploymentAliases;
  /**
   * Creates an alias for a deployment.
   *
   * @param deploymentId ID of the deployment
   * @param body an object with the body content
   * @throws CreateMlDeploymentAliaseHttpError
   */
  createMlDeploymentAliase: typeof createMlDeploymentAliase;
  /**
   * Delete an alias from a deployment.
   *
   * @param deploymentId ID of the deployment
   * @param aliasId ID of the alias
   * @throws DeleteMlDeploymentAliaseHttpError
   */
  deleteMlDeploymentAliase: typeof deleteMlDeploymentAliase;
  /**
   * Retrieves an alias that exists on the deployment.
   *
   * @param deploymentId ID of the deployment
   * @param aliasId ID of the alias
   * @throws GetMlDeploymentAliaseHttpError
   */
  getMlDeploymentAliase: typeof getMlDeploymentAliase;
  /**
   * Updates an alias for a deployment.
   *
   * @param deploymentId ID of the deployment
   * @param aliasId ID of the alias
   * @param body an object with the body content
   * @throws PatchMlDeploymentAliaseHttpError
   */
  patchMlDeploymentAliase: typeof patchMlDeploymentAliase;
  /**
   * Generate predictions in a synchronous request/response
   *
   * @param deploymentId ID of the deployment
   * @param aliasName The name of the ML Deployment Alias that will be used to determine which model should be used to produce predictions
   * @param query an object with query parameters
   * @param body an object with the body content
   * @throws RunMlDeploymentAliaseRealtimePredictionsHttpError
   */
  runMlDeploymentAliaseRealtimePredictions: typeof runMlDeploymentAliaseRealtimePredictions;
  /**
   * List batch prediction configurations
   *
   * @param deploymentId ID of the deployment
   * @param query an object with query parameters
   * @throws GetMlDeploymentBatchPredictionsHttpError
   */
  getMlDeploymentBatchPredictions: typeof getMlDeploymentBatchPredictions;
  /**
   * Create a prediction configuration
   *
   * @param deploymentId ID of the deployment
   * @param body an object with the body content
   * @throws CreateMlDeploymentBatchPredictionHttpError
   */
  createMlDeploymentBatchPrediction: typeof createMlDeploymentBatchPrediction;
  /**
   * Delete a batch prediction
   *
   * @param deploymentId ID of the deployment
   * @param batchPredictionId ID of the batch prediction
   * @throws DeleteMlDeploymentBatchPredictionHttpError
   */
  deleteMlDeploymentBatchPrediction: typeof deleteMlDeploymentBatchPrediction;
  /**
   * Retrieve a batch prediction
   *
   * @param deploymentId ID of the deployment
   * @param batchPredictionId ID of the batch prediction
   * @throws GetMlDeploymentBatchPredictionHttpError
   */
  getMlDeploymentBatchPrediction: typeof getMlDeploymentBatchPrediction;
  /**
   * Updates a batch prediction
   *
   * @param deploymentId ID of the deployment
   * @param batchPredictionId ID of the batch prediction
   * @param body an object with the body content
   * @throws PatchMlDeploymentBatchPredictionHttpError
   */
  patchMlDeploymentBatchPrediction: typeof patchMlDeploymentBatchPrediction;
  /**
   * Run a batch prediction
   *
   * @param deploymentId ID of the deployment
   * @param batchPredictionId ID of the batch prediction
   * @throws PredictMlDeploymentBatchPredictionHttpError
   */
  predictMlDeploymentBatchPrediction: typeof predictMlDeploymentBatchPrediction;
  /**
   * Deletes the schedule from a batch prediction.
   *
   * @param deploymentId ID of the deployment
   * @param batchPredictionId ID of the batch prediction
   * @throws DeleteMlDeploymentBatchPredictionScheduleHttpError
   */
  deleteMlDeploymentBatchPredictionSchedule: typeof deleteMlDeploymentBatchPredictionSchedule;
  /**
   * Retrieves the schedule for a batch prediction.
   *
   * @param deploymentId ID of the deployment
   * @param batchPredictionId ID of the batch prediction
   * @throws GetMlDeploymentBatchPredictionScheduleHttpError
   */
  getMlDeploymentBatchPredictionSchedule: typeof getMlDeploymentBatchPredictionSchedule;
  /**
   * Updates the schedule for a batch prediction.
   *
   * @param deploymentId ID of the deployment
   * @param batchPredictionId ID of the batch prediction
   * @param body an object with the body content
   * @throws UpdateMlDeploymentBatchPredictionScheduleHttpError
   */
  updateMlDeploymentBatchPredictionSchedule: typeof updateMlDeploymentBatchPredictionSchedule;
  /**
   * Adds a schedule to a batch prediction.
   *
   * @param deploymentId ID of the deployment
   * @param batchPredictionId ID of the batch prediction
   * @param body an object with the body content
   * @throws SetMlDeploymentBatchPredictionScheduleHttpError
   */
  setMlDeploymentBatchPredictionSchedule: typeof setMlDeploymentBatchPredictionSchedule;
  /**
   * Add deployed models for this deployment
   *
   * @param deploymentId ID of the deployment
   * @param body an object with the body content
   * @throws AddMlDeploymentModelsHttpError
   */
  addMlDeploymentModels: typeof addMlDeploymentModels;
  /**
   * Remove deployed models from this deployment
   *
   * @param deploymentId ID of the deployment
   * @param body an object with the body content
   * @throws RemoveMlDeploymentModelsHttpError
   */
  removeMlDeploymentModels: typeof removeMlDeploymentModels;
  /**
   * Generate predictions in a synchronous request/response
   *
   * @param deploymentId ID of the deployment
   * @param query an object with query parameters
   * @param body an object with the body content
   * @throws RunMlDeploymentRealtimePredictionsHttpError
   */
  runMlDeploymentRealtimePredictions: typeof runMlDeploymentRealtimePredictions;
  /**
   * Retrieves a list of experiments based on provided filter and sort
   * parameters.
   * Use `filter=useCase pr` to return only experiments that have a use
   * case (experimental).
   * @example
   * getMlExperiments(
   *   {
   *     filter: "`filter=ownerId eq UUID and experimentVersionId eq UUID`",
   *     limit: 10,
   *     offset: 32
   *   }
   * )
   *
   * @param query an object with query parameters
   * @throws GetMlExperimentsHttpError
   */
  getMlExperiments: typeof getMlExperiments;
  /**
   * Create an experiment
   *
   * @param body an object with the body content
   * @throws CreateMlExperimentHttpError
   */
  createMlExperiment: typeof createMlExperiment;
  /**
   * Delete an experiment
   *
   * @param experimentId ID of the experiment
   * @throws DeleteMlExperimentHttpError
   */
  deleteMlExperiment: typeof deleteMlExperiment;
  /**
   * Get an experiment
   *
   * @param experimentId ID of the experiment
   * @throws GetMlExperimentHttpError
   */
  getMlExperiment: typeof getMlExperiment;
  /**
   * Update an experiment
   *
   * @param experimentId ID of the experiment
   * @param body an object with the body content
   * @throws PatchMlExperimentHttpError
   */
  patchMlExperiment: typeof patchMlExperiment;
  /**
   * Returns model recommendations for a specified experiment, including the best-performing, fastest, and most accurate models based on evaluation metrics.
   *
   * @param experimentId ID of the experiment
   * @param body an object with the body content
   * @throws RecommendModelsMlExperimentHttpError
   */
  recommendModelsMlExperiment: typeof recommendModelsMlExperiment;
  /**
   * List models
   *
   * @param experimentId ID of the experiment
   * @param query an object with query parameters
   * @throws GetMlExperimentModelsHttpError
   */
  getMlExperimentModels: typeof getMlExperimentModels;
  /**
   * Get a model
   *
   * @param experimentId ID of the experiment
   * @param modelId ID of the model
   * @throws GetMlExperimentModelHttpError
   */
  getMlExperimentModel: typeof getMlExperimentModel;
  /**
   * List experiment versions
   *
   * @param experimentId ID of the experiment
   * @param query an object with query parameters
   * @throws GetMlExperimentVersionsHttpError
   */
  getMlExperimentVersions: typeof getMlExperimentVersions;
  /**
   * Creates an experiment version.
   * Poll this version and check its `status` field to determine when models
   * are finished training.
   *
   * @param experimentId ID of the experiment
   * @param body an object with the body content
   * @throws CreateMlExperimentVersionHttpError
   */
  createMlExperimentVersion: typeof createMlExperimentVersion;
  /**
   * Delete an experiment version
   *
   * @param experimentId ID of the experiment
   * @param experimentVersionId ID of the experiment version
   * @throws DeleteMlExperimentVersionHttpError
   */
  deleteMlExperimentVersion: typeof deleteMlExperimentVersion;
  /**
   * Get an experiment version
   *
   * @param experimentId ID of the experiment
   * @param experimentVersionId ID of the experiment version
   * @throws GetMlExperimentVersionHttpError
   */
  getMlExperimentVersion: typeof getMlExperimentVersion;
  /**
   * Update an experiment version
   *
   * @param experimentId ID of the experiment
   * @param experimentVersionId ID of the experiment version
   * @param body an object with the body content
   * @throws PatchMlExperimentVersionHttpError
   */
  patchMlExperimentVersion: typeof patchMlExperimentVersion;
  /**
   * Cancels jobs for an experiment version or batch prediction.
   *
   * @param corrType The type of a resource paired with a corrId
   * @param corrId The ID of a correlated resource of corrType
   * @throws CancelMlJobHttpError
   */
  cancelMlJob: typeof cancelMlJob;
  /**
   * Starts creating profile insights for an experiment dataset.
   * This is an asynchronous operation. A `202 Accepted` response indicates
   * that the process has started successfully. Use the link in the response
   * to check the status.
   *
   * @param body an object with the body content
   * @throws CreateMlProfileInsightHttpError
   */
  createMlProfileInsight: typeof createMlProfileInsight;
  /**
   * Retrieves profile insights for the specified dataset. If you received a
   * `202 Accepted` response from `POST /ml/profile-insights`, poll this
   * endpoint until a `200 OK` response with `ready` status is returned.
   *
   * @param dataSetId The Qlik catalog dataset ID
   * @param query an object with query parameters
   * @throws GetMlProfileInsightWithQueryHttpError
   */
  getMlProfileInsightWithQuery: typeof getMlProfileInsightWithQuery;
  /**
   * Retrieves profile insights for the specified dataset. If you received a
   * `202 Accepted` response from `POST /ml/profile-insights`, poll this
   * endpoint until a `200 OK` response with `ready` status is returned.
   *
   * @param dataSetId The Qlik catalog dataset ID
   * @throws GetMlProfileInsightHttpError
   */
  getMlProfileInsight: typeof getMlProfileInsight;
  /**
   * Clears the cache for ml api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the ml api
 */
const mlExport: MlAPI = {
  getMlDeployments,
  createMlDeployment,
  deleteMlDeployment,
  getMlDeployment,
  patchMlDeployment,
  activateModelsMlDeploymentWithBody,
  activateModelsMlDeployment,
  deactivateModelsMlDeploymentWithBody,
  deactivateModelsMlDeployment,
  getMlDeploymentAliases,
  createMlDeploymentAliase,
  deleteMlDeploymentAliase,
  getMlDeploymentAliase,
  patchMlDeploymentAliase,
  runMlDeploymentAliaseRealtimePredictions,
  getMlDeploymentBatchPredictions,
  createMlDeploymentBatchPrediction,
  deleteMlDeploymentBatchPrediction,
  getMlDeploymentBatchPrediction,
  patchMlDeploymentBatchPrediction,
  predictMlDeploymentBatchPrediction,
  deleteMlDeploymentBatchPredictionSchedule,
  getMlDeploymentBatchPredictionSchedule,
  updateMlDeploymentBatchPredictionSchedule,
  setMlDeploymentBatchPredictionSchedule,
  addMlDeploymentModels,
  removeMlDeploymentModels,
  runMlDeploymentRealtimePredictions,
  getMlExperiments,
  createMlExperiment,
  deleteMlExperiment,
  getMlExperiment,
  patchMlExperiment,
  recommendModelsMlExperiment,
  getMlExperimentModels,
  getMlExperimentModel,
  getMlExperimentVersions,
  createMlExperimentVersion,
  deleteMlExperimentVersion,
  getMlExperimentVersion,
  patchMlExperimentVersion,
  cancelMlJob,
  createMlProfileInsight,
  getMlProfileInsightWithQuery,
  getMlProfileInsight,
  clearCache,
};
export default mlExport;
