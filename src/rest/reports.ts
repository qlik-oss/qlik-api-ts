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
 * Error in resource handling
 */
export type AppError = {
  /** app id */
  appId?: string;
  /** The method that is failing. */
  method?: string;
  /** Parameters of method that fails. */
  parameters?: Record<string, string>;
};

/**
 * Errors occurring when dealing with the app.
 */
export type AppErrors = AppError[];

/**
 * The callback to be performed once the report is done.
 */
export type CallBackAction = {
  /** Http callback. The provided uri will be called once the report is done. */
  httpRequest?: HttpRequest;
};

export type ChainableSelection = {
  persistentBookmark?: SensePersistentBookmark;
  selectionFilter?: SelectionFilter;
  selectionType: ChainableSelectionType;
  /** The temporary bookmark to apply. Patches and Variables are ignored if passed to the API, because they already are applied in the backend. */
  temporaryBookmarkV2?: SenseTemporaryBookmarkV2;
};

export type ChainableSelectionType = "selectionFilter" | "persistentBookmark" | "temporaryBookmarkV2";

export type ComposableTemplate = {
  /** Used to export a single visualization as pdf, pptx or png. */
  senseImageTemplate?: SenseImageTemplate;
  /** Used to export a sheet as pdf or pptx. */
  senseSheetTemplate?: SenseSheetTemplate;
  /** Template type and version using semantic versioning. It must have the following name convention, dashed-separated-template-name-MAJOR.MINOR */
  type: "sense-image-1.0" | "sense-sheet-1.0";
};

export type CycleOutput = {
  /** Output to be used to export an excel template. */
  excelOutput?: ExcelOutput;
  /** not needed at initial phase */
  namingPattern?: "fieldValueWithUnderscore";
  /** Output to be used to export a single visualization, a sheet, Sense Excel template as pdf. For Sense Excel template (sense-excel-template-1.0) no properties are needed, any property specified has no effect. */
  pdfOutput?: PdfOutput;
  type: "excel" | "pdf" | "html" | "powerpoint" | "word";
};

/**
 * Definitions of common properties that are shared between templates, e.g. selectionsByState can be the same for all templates within a composition of templates.
 */
export type Definitions = {
  /** It maps an ID to a selectionsByState object. */
  selectionsByState?: Record<string, Record<string, QSelection[]>>;
};

/**
 * Properties of the document. In case of multiple composition, only properties specified in the composition output are taken and the ones specified in each output item are ignored.
 */
export type DocProperties = {
  author?: string;
  subject?: string;
  title?: string;
};

export type Error = {
  /** Errors occured during report generation. */
  errors?: ExportErrors;
};

/**
 * Output to be used to export an excel template.
 */
export type ExcelOutput = {
  /** The output format of the report to be produced. */
  outFormat?: "xlsx";
};

export type ExportDataOptions = {
  /** Show the Selections Applied to the Visualization in the artifact produced */
  showSelections?: boolean;
  /** Show Visualization Title, SubTitle, Footnote in the artifact produced */
  showTitles?: boolean;
  /** Show Visualization Totals in the artifact produced */
  showTotals?: boolean;
};

/**
 * Error occured during report generation.
 */
export type ExportError = {
  /** The unique code for the error
   *
   * - "REP-400000" Bad request. The server could not understand the request due to invalid syntax.
   * - "REP-400008" Selections error.
   * - "REP-400009" Maximum 16384 columns limit exceeded. Download data in a visualization can't generate an .xlsx file due to limitations to the number of columns you can download.
   * - "REP-400010" Maximum 1048566 rows limit exceeded. Download data in a visualization can't generate an .xlsx file due to limitations to the number of rows you can download.
   * - "REP-400011" The size of the downloaded Excel file exceed 100 MB limit. Download data in a visualization can't generate an .xlsx file due to limitations to the amount of data you can download.
   * - "REP-400015" Bad request in enigma request. The patch value has invalid JSON format.
   * - "REP-400017" Static App size exceeded.
   * - "REP-400018" Excel string length exceeded.
   * - "REP-400020" Invalid Issuer.
   * - "REP-400024" Cannot extract claims from JWT.
   * - "REP-400028" Invalid Tags.
   * - "REP-400029" Reload Entitlement Limit Reached.
   * - "REP-400035" Multiple selections detected in a field having OneAndOnlyone attribute.
   * - "REP-400036" No selection detected in a field having OneAndOnlyone attribute.
   * - "REP-400037" Max number of images exceeded in a report.
   * - "REP-400038" Max number of nested levels exceeded in report.
   * - "REP-400039" Max number of objects exceeded in a report.
   * - "REP-400040" Max number of templates exceeded in a report.
   * - "REP-400041" Unsupported dimension type for level tag.
   * - "REP-400050" Error retrieving outputs.
   * - "REP-400052" Report Request Aborted from internal error.
   * - "REP-400054" The number of generated cycle reports exceeds the maximum allowed.
   * - "REP-400055" Export options not allowed for this object.
   * - "REP-400057" The sense object has an empty GenericType.
   * - "REP-400102" Image rendering invalid strategy error on Sense client.
   * - "REP-400110" Image rendering request rejected: the render parameters are not valid.
   * - "REP-400240" Engine Client Global generic closure error
   * - "REP-400260" Engine Client generic closure error.
   * - "REP-400280" Engine Client proxy generic closure error.
   * - "REP-401000" Unauthorized. The client must authenticate itself to get the requested response.
   * - "REP-401001" Unauthorized, bad JWT.
   * - "REP-403000" Forbidden. The client does not have access rights to the content.
   * - "REP-403001" App forbidden, the user does not have read permission on the app.
   * - "REP-403002" Chart type not supported.
   * - "REP-403019" Export is not available for app with enabled directQuery feature.
   * - "REP-403025" No entitlement to perform the operation.
   * - "REP-403026" No entitlement to perform the operation. Export capability is off.
   * - "REP-403027" Object without Hypercube or unsupported object type.
   * - "REP-403048" Forbidden. User does not have permission to export the report (access control usePermission)
   * - "REP-403065" Forbidden. User does not have permission to read or update the report status or outputs (access control)
   * - "REP-404000" Not found. The server can not find the requested resource.
   * - "REP-404001" App not found, the app does not exist or it has been deleted.
   * - "REP-404002" Chart not found, the chart does not exist or it has been deleted.
   * - "REP-404003" Sheet not found, the sheet does not exist or it has been deleted or it is unavailable.
   * - "REP-404004" Story not found, the story does not exist or it has been deleted or it is unavailable.
   * - "REP-409001" App conflict.
   * - "REP-409021" Reload timestamp constraint not met.
   * - "REP-409046" Report aborted due to app reload.
   * - "REP-422030" Apply variables error.
   * - "REP-422051" There is no report to produce due to empty dataset or missing fields (the measure/dimension was removed or omitted in Section Access)
   * - "REP-429000" Too many request. The user has sent too many requests in a given amount of time ("rate limiting").
   * - "REP-429012" Exceeded max session tenant quota. A tenant has opened too many different sessions at the same time.
   * - "REP-429014" The export could not be completed within the requested deadline.
   * - "REP-429016" Exceeded max session tenant quota per day.
   * - "REP-429022" Enigma generic abort.
   * - "REP-400064" Missing Bookmark
   * - "REP-500000" Fail to resolve resource.
   * - "REP-500006" Fail to get report session parameters.
   * - "REP-500014" The app did not open within 10 minutes.
   * - "REP-500023" Validate Report Request Tags failure.
   * - "REP-500045" Failure setting Bookmark timestamp.
   * - "REP-500047" Error setting GroupState.
   * - "REP-500053" Unexpected number of generated cycle reports.
   * - "REP-500059" The App is corrupt.
   * - "REP-500061" Engine Memory limit reached.
   * - "REP-500062" Too many resolution attempts for a task.
   * - "REP-500063" Engine terminated
   * - "REP-500066" qix-sessions rejected the engine session request. The qix-sessions errors (QSS codes) follow in the export errors.
   * - "REP-500100" Image rendering generic error on Sense client.
   * - "REP-500101" Image rendering could not set cookies error on Sense client.
   * - "REP-500103" Image rendering JS timeout error on Sense client.
   * - "REP-500104" Image rendering load URL timeout error on Sense client.
   * - "REP-500105" Image rendering max paint attempts exceeded error on Sense client.
   * - "REP-500106" Image rendering max JS attempts exceeded error on Sense client.
   * - "REP-500107" Image rendering render timeout error on Sense client.
   * - "REP-500108" Image rendering JS failure due to timeout error on Sense client.
   * - "REP-500109" Image rendering generic JS failure error on Sense client.
   * - "REP-500200" Report Generator error.
   * - "REP-500240" Engine Global generic closure error.
   * - "REP-500260" Engine Websocket generic closure error.
   * - "REP-500280" Engine proxy generic closure error.
   * - "REP-503001" Rest Engine Error.
   * - "REP-503005" Engine unavailable, qix-sessions error no engines available.
   * - "REP-503013" Session unavailable. The engine session used to create the report is unavailable.
   * - "REP-503060" Engine Service unavailable. */
  code: string;
  /** Optional. MAY be used to provide more concrete details. */
  detail?: string;
  /** Define the export error metadata. Each property is filled if it is related to the export error type. */
  meta?: MetaExportError;
  /** A summary in english explaining what went wrong. */
  title: string;
};

/**
 * Errors occured during report generation.
 */
export type ExportErrors = ExportError[];

export type Float64 = number;

/**
 * Http callback. The provided uri will be called once the report is done.
 */
export type HttpRequest = {
  /** URI of the request. */
  uri?: string;
};

/**
 * Output to be used to export a single visualization as image.
 */
export type ImageOutput = {
  /** Image resolution in DPI (default 96 DPI). */
  outDpi?: number;
  /** The image format of the report to be produced. */
  outFormat?: "png" | "jsondata";
  /** The scale factor to be applied in image scaling. A zoom greater than 5 will not be applied to the device pixel ratio which will remain fixed at 5. */
  outZoom?: number;
};

export type LinkResponse = {
  href?: string | null;
};

/**
 * @example
 * {
 *   next: {
 *     href: "https://tenant.qlik-cloud.com:443/api/v1/apps/816e23e1-03d2-446b-8721-cdee6b5e59cf/report-filters?filter=&filterTypes=REP&filterTypes=REP&limit=20&page=0&sort=%2Bname"
 *   },
 *   prev: {
 *     href: "https://tenant.qlik-cloud.com:443/api/v1/apps/816e23e1-03d2-446b-8721-cdee6b5e59cf/report-filters?filter=&filterTypes=REP&filterTypes=REP&limit=20&page=0&sort=%2Bname"
 *   },
 *   self: {
 *     href: "https://tenant.qlik-cloud.com:443/api/v1/apps/816e23e1-03d2-446b-8721-cdee6b5e59cf/report-filters?filter=&filterTypes=REP&filterTypes=REP&limit=20&page=0&sort=%2Bname"
 *   }
 * }
 */
export type LinksResponse = {
  next: LinkResponse;
  prev: LinkResponse;
  self: LinkResponse;
};

/**
 * Define the request metadata. It includes priority, deadline and future settings on execution policy of the request.
 */
export type Meta = {
  /** The maximum interval, starting from the time the API request is received, within which a report must be produced, past this interval the report generation fails. The default value is 10 minutes, the maximum allowed value is 4 hours. The recommended value for standard apps and exports (image, data, sheet) is 10 minutes, for larger apps or reports using composition or file based templates (Excel, PixelPerfect, HTML...) it should be set to 1 hour. */
  exportDeadline?: string;
  /** Time to live of the final result artifacts in ISO8601 duration format. After that duration the request and underlying output files will not be guaranteed to be available. Default is 1 hour. */
  outputTtl?: string;
};

/**
 * Define the export error metadata. Each property is filled if it is related to the export error type.
 */
export type MetaExportError = {
  /** Errors occurring when dealing with the app. */
  appErrors?: AppErrors;
  /** Errors occurring in selections. */
  selectionErrors?: SelectionErrors;
};

/**
 * Patches to apply to sense charts. Patches are soft properties meaning that are not persistent and they live within a session.
 */
export type NxPatch = {
  qOp: "add" | "remove" | "replace";
  /** Path to the property to add, remove or replace. */
  qPath: string;
  /** Corresponds to the value of the property to add or to the new value of the property to update. */
  qValue?: string;
};

/**
 * @example
 * {
 *   outputId: "output1",
 *   pdfOutput: {
 *     align: {
 *       horizontal: "center",
 *       vertical: "middle"
 *     },
 *     imageRenderingDpi: 300,
 *     orientation: "P",
 *     resizeData: {
 *       fit: "210mmx287mm"
 *     },
 *     resizeType: "fit",
 *     size: "A4"
 *   },
 *   type: "pdf"
 * }
 */
export type OutputItem = {
  /** The callback to be performed once the report is done. */
  callBackAction?: CallBackAction;
  cycleOutput?: CycleOutput;
  /** Output to be used to export an excel template. */
  excelOutput?: ExcelOutput;
  /** Output to be used to export a single visualization as image. */
  imageOutput?: ImageOutput;
  /** The output identifier which uniquely identifies an output (PDF, image etc.) within the same request. It does not need to be a GUID. No spaces and colons are allowed in the outputId string. */
  outputId: string;
  /** Output to be used to export a composition of templates as pdf. */
  pdfCompositionOutput?: PdfCompositionOutput;
  /** Output to be used to export a single visualization, a sheet, Sense Excel template as pdf. For Sense Excel template (sense-excel-template-1.0) no properties are needed, any property specified has no effect. */
  pdfOutput?: PdfOutput;
  /** Output to be used to export a composition of templates as pptx. */
  pptxCompositionOutput?: PptxCompositionOutput;
  /** Output to be used to export a single visualization or a sheet as PowerPoint presentation. */
  pptxOutput?: PptxOutput;
  /** The generated report type.
   *
   * Each template type supports specific output types:
   *    - composition-1.0 supports only pdfcomposition and pptxcomposition output types
   *    - sense-excel-template-1.0 supports only excel and pdf output type
   *    - sense-pixel-perfect-template-1.0 supports only pdf output type
   *    - sense-html-template-1.0 supports only html output type
   *    - sense-powerpoint-template-1.0 supports powerpoint and pdf output types
   *    - sense-word-template-1.0 supports word and pdf output types
   *    - sense-image-1.0 supports pdf, pptx and image output types
   *    - sense-sheet-1.0 supports pdf and pptx output type
   *    - sense-data-1.0 supports xlsx output type
   *
   * Each output type requires a specific output to be provided:
   *    - excel requires excelOutput to be set
   *    - pdfcomposition requires pdfCompositionOutput to be set
   *    - pptxcomposition requires pptxCompositionOutput to be set
   *    - pdf requires pdfOutput to be set
   *    - pptx requires pptxOutput to be set
   *    - image requires imageOutput to be set
   *    - csv doesn't have csv output
   *    - xlsx requires xlsxOutput to be set */
  type:
    | "image"
    | "pdf"
    | "xlsx"
    | "jsondata"
    | "pdfcomposition"
    | "excel"
    | "pptx"
    | "pptxcomposition"
    | "csv"
    | "cycle"
    | "html"
    | "powerpoint"
    | "word";
};

export type OutputList = {
  /** a list of outputs containing all the report outputs */
  data: OutputListItem[];
  links: LinksResponse;
};

export type OutputListItem = {
  cycleSelections?: QSelection[];
  /** Errors occured during report generation. */
  exportErrors?: ExportErrors;
  /** Location to download the generated report file. */
  location?: string;
  /** The output ID */
  readonly outputId?: string;
  /** output size in bytes */
  sizeBytes?: number;
  /** Status of the requested report. */
  status?: "queued" | "processing" | "done" | "failed" | "aborted" | "aborting";
  traceId?: string;
};

/**
 * Output to be used to export a composition of templates as pdf.
 */
export type PdfCompositionOutput = {
  /** The ordered list of PDF outputs, the number must match the composable templates. */
  pdfOutputs?: PdfOutput[];
  /** Properties of the document. In case of multiple composition, only properties specified in the composition output are taken and the ones specified in each output item are ignored. */
  properties?: DocProperties;
};

/**
 * Output to be used to export a single visualization, a sheet, Sense Excel template as pdf. For Sense Excel template (sense-excel-template-1.0) no properties are needed, any property specified has no effect.
 */
export type PdfOutput = {
  /** Content alignment. */
  align?: {
    horizontal?: "left" | "center" | "right";
    vertical?: "top" | "middle" | "bottom";
  };
  /** This value is used for rendered images only, set to a default of 300 dpi. */
  imageRenderingDpi?: number;
  /** P for portrait, L for landscape and A for auto-detect. Auto-detect sets the orientation depending on the content width and height proportions: if content width > height the orientation is automatically set to landscape, portrait otherwise. */
  orientation?: "P" | "L" | "A";
  /** Properties of the document. In case of multiple composition, only properties specified in the composition output are taken and the ones specified in each output item are ignored. */
  properties?: DocProperties;
  /** The area where the object (eg. sheet, chart) is printed. Required in case of "fit" resizeType. */
  resizeData?: {
    /** The size of the area in the following format "{width}{cm|mm}x{height}{cm|mm}" (e.g. "297mmx210mm"). Please remember that PDF page orientation (landscape or portrait) should match the width and height set for this field (eg. A4 landscape is "297mmx210mm", A4 portrait is "210mmx287mm"). Note that the minimum printable area is 1.5cmx1.5cm (corresponding to 0.6x0.6 inches at 96 DPI). */
    fit?: string;
  };
  /** The type of resize to be performed:
   *   - none is used to export a visualization, sheet or story as is (e.g. normal size), regardless of its size. This may result in cropping.
   *   - autofit automatically fits the visualization, sheet or story into the output size (i.e. A4, A3 etc.). Any provided resizeData parameter will be ignored for this configuration.
   *   - fit fits the visualization, sheet or story into the area specified in resizeData. The content will be rescaled to fit in that area. */
  resizeType?: "none" | "autofit" | "fit";
  /** Size of the pdf page. */
  size?: "A1" | "A2" | "A3" | "A4" | "A5" | "A6" | "Letter" | "Legal" | "Tabloid";
};

export type PostReportsResponse = {
  /** A message indicating the status of the request. */
  message?: string;
  /** The absolute URL to get the outputs of the report request. */
  outputsUrl?: string;
  /** The report request ID */
  readonly requestId?: string;
};

/**
 * Output to be used to export a composition of templates as pptx.
 */
export type PptxCompositionOutput = {
  /** Output to be used to export a single visualization or a sheet as PowerPoint presentation. */
  pptxOutput?: PptxOutput;
};

/**
 * Output to be used to export a single visualization or a sheet as PowerPoint presentation.
 */
export type PptxOutput = {
  /** This value is used for rendered images only, set to a default of 300 dpi. */
  imageRenderingDpi?: number;
  /** L for landscape, P for portrait and A for auto-detect. Auto-detect sets landscape, the default PowerPoint orientation. */
  orientation?: "L" | "P" | "A";
  /** Properties of the document. In case of multiple composition, only properties specified in the composition output are taken and the ones specified in each output item are ignored. */
  properties?: DocProperties;
  /** The type of resize to be performed. Autofit automatically fits the visualization, sheet or story into the output size (i.e. Widescreen, OnScreen etc.). */
  resizeType?: "autofit";
  /** Size of the PowerPoint slide:
   *   - Widescreen: 960x540
   *   - OnScreen: 720x540
   *   - OnScreen16x9: 720x405
   *   - OnScreen16x10: 720x450 */
  size?: "Widescreen" | "OnScreen" | "OnScreen16x9" | "OnScreen16x10";
};

/**
 * In order to apply a selection just one of text/number needs to be set, this must be associated with the correct isNumeric bool. In some scenarios both text and number may be set.
 */
export type QFieldValue = {
  /** IsNumeric tells whether the field value is text or number. Default value is equal to defaultIsNumeric property in QSelection. */
  isNumeric?: boolean;
  number?: Float64;
  /** String value of the field value. */
  text?: string;
};

export type QSelection = {
  /** Default value that QFieldValue isNumeric property takes if missing. */
  defaultIsNumeric: boolean;
  /** The name of the field to be selected. */
  fieldName: string;
  /** The values of the field to be selected. */
  values: QFieldValue[];
};

export type Reason = {
  /** Errors occured during report generation. */
  exportErrors?: ExportErrors;
  /** The output identifier which uniquely identifies an output (PDF, image etc.) within the same request. */
  outputId?: string;
  traceId?: string;
};

/**
 * @example
 * {
 *   compositionTemplates: [
 *     {
 *       senseSheetTemplate: {
 *         appId: "2451e58e-a1b9-4047-abf6-315e91d8a610",
 *         selectionsByStateDef: "sel1",
 *         sheet: {
 *           id: "5ffe3801-1b6d-439d-a849-84d0748358f1"
 *         }
 *       },
 *       type: "sense-sheet-1.0"
 *     },
 *     {
 *       senseSheetTemplate: {
 *         appId: "2451e58e-a1b9-4047-abf6-315e91d8a610",
 *         selectionsByStateDef: "sel1",
 *         sheet: {
 *           id: "ffrxJyA"
 *         }
 *       },
 *       type: "sense-sheet-1.0"
 *     }
 *   ],
 *   definitions: {
 *     selectionsByState: {
 *       "sel1": {
 *         "$": [
 *           {
 *             defaultIsNumeric: false,
 *             fieldName: "Region",
 *             values: [
 *               {
 *                 isNumeric: false,
 *                 text: "Arizona"
 *               }
 *             ]
 *           }
 *         ]
 *       }
 *     }
 *   },
 *   output: {
 *     outputId: "composition1",
 *     pdfCompositionOutput: {
 *       pdfOutputs: [
 *         {
 *           align: {
 *             horizontal: "center",
 *             vertical: "middle"
 *           },
 *           orientation: "A",
 *           resizeType: "autofit",
 *           size: "A4"
 *         },
 *         {
 *           align: {
 *             horizontal: "center",
 *             vertical: "middle"
 *           },
 *           orientation: "A",
 *           resizeType: "autofit",
 *           size: "A4"
 *         }
 *       ]
 *     },
 *     type: "pdfcomposition"
 *   },
 *   type: "composition-1.0"
 * }
 */
export type ReportRequest = {
  /** Composition of senseSheetTemplate and/or senseImageTemplate templates. */
  compositionTemplates?: ComposableTemplate[];
  /** Definitions of common properties that are shared between templates, e.g. selectionsByState can be the same for all templates within a composition of templates. */
  definitions?: Definitions;
  /** Define the request metadata. It includes priority, deadline and future settings on execution policy of the request. */
  meta?: Meta;
  output: OutputItem;
  /** The callback to be performed once the report is done. */
  requestCallBackAction?: CallBackAction;
  senseDataTemplate?: SenseDataTemplate;
  /** Used to produce reports from a template file. */
  senseExcelTemplate?: SenseFileTemplate;
  /** Used to produce reports from a template file. */
  senseHtmlTemplate?: SenseFileTemplate;
  /** Used to export a single visualization as pdf, pptx or png. */
  senseImageTemplate?: SenseImageTemplate;
  /** Used to produce reports from a template file. */
  sensePixelPerfectTemplate?: SenseFileTemplate;
  /** Used to produce reports from a template file. */
  sensePowerPointTemplate?: SenseFileTemplate;
  /** Used to export a sheet as pdf or pptx. */
  senseSheetTemplate?: SenseSheetTemplate;
  /** Used to produce reports from a template file. */
  senseWordTemplate?: SenseFileTemplate;
  /** Template type and version using semantic versioning. It must have the following name convention: dashed-separated-template-name-MAJOR.MINOR.
   * Please note that sense-powerpoint-template-1.0, sense-word-template-1.0, sense-story-x.0 and qv-data-x.0 are only for internal use.
   *
   * Each type requires a specific template to be provided:
   *   - composition-1.0 requires compositionTemplates to be set
   *   - sense-excel-template-1.0 requires senseExcelTemplate to be set
   *   - sense-image-1.0 requires senseImageTemplate to be set
   *   - sense-sheet-1.0 requires senseSheetTemplate to be set
   *   - sense-data-1.0 requires senseDataTemplate to be set
   *   - sense-pixel-perfect-template-1.0 requires sensePixelPerfectTemplate to be set
   *   - sense-html-template-1.0 requires senseHtmlTemplate to be set
   *   - sense-powerpoint-template-1.0 requires sensePowerPointTemplate to be set
   *   - sense-word-template-1.0 requires senseWordTemplate to be set
   *
   * Each template type supports specific output types:
   *   - composition-1.0 supports pdfcomposition and pptxcomposition output type
   *   - sense-excel-template-1.0 supports excel and pdf output type
   *   - sense-image-1.0 supports pdf, pptx and png output types
   *   - sense-sheet-1.0 supports pdf, pptx output type
   *   - sense-data-1.0 supports xlsx output type
   *   - sense-pixel-perfect-template-1.0 supports pdf output types
   *   - sense-html-template-1.0 supports html output types
   *   - sense-powerpoint-template-1.0 supports powerpoint and pdf output types
   *   - sense-word-template-1.0 supports word and pdf output types
   *
   * Each output type requires a specific output to be provided:
   *   - pdfcomposition requires pdfCompositionOutput to be set
   *   - pptxcomposition requires pptxCompositionOutput to be set
   *   - pdf requires pdfOutput to be set
   *   - pptx requires pptxOutput to be set
   *   - image requires imageOutput to be set
   *   - xlsx requires xlsxOutput to be set */
  type:
    | "composition-1.0"
    | "sense-image-1.0"
    | "sense-data-1.0"
    | "sense-sheet-1.0"
    | "sense-story-1.0"
    | "qv-data-1.0"
    | "qv-data-2.0"
    | "sense-excel-template-1.0"
    | "sense-pixel-perfect-template-1.0"
    | "sense-html-template-1.0"
    | "sense-powerpoint-template-1.0"
    | "sense-word-template-1.0";
};

/**
 * @example
 * {
 *   resolutionAttempts: 1,
 *   results: [
 *     {
 *       location: "https://qlikcloud.com:443/api/v1/temp-contents/619baab68023910001efcb86?inline=1",
 *       outputId: "output1"
 *     }
 *   ],
 *   status: "done",
 *   statusLocation: "/reports/01562a37-23e3-4b43-865d-84c26122276c/status"
 * }
 */
export type ReportStatus = {
  /** @deprecated
   * Present when status is failed. Deprecated. Use /reports/{id}/outputs instead. */
  reasons?: Reason[];
  /** Errors occured during report generation. */
  requestErrors?: ExportErrors;
  /** Count how many times the resolution of this report was attempted. */
  resolutionAttempts?: number;
  /** @deprecated
   * Present when the status is "done". Deprecated. Use /reports/{id}/outputs instead. */
  results?: Result[];
  /** Status of the requested report. */
  status: "queued" | "processing" | "done" | "failed" | "aborted" | "visiting" | "aborting";
  /** Relative path to status location. */
  statusLocation?: string;
};

/**
 * Result and info about the generated report.
 */
export type Result = {
  /** Errors occured during report generation. */
  exportErrors?: ExportErrors;
  /** Location to download the generated report. */
  location: string;
  /** The output identifier which uniquely identifies an output (PDF, image etc.) within the same request. */
  outputId: string;
};

/**
 * Array of ChainableSelection
 */
export type SelectionChain = ChainableSelection[];

/**
 * Selection error related to a fieldName. The field name is missing or some of his selection values are missing or a state is missing
 */
export type SelectionError = {
  /** Details about the field selection error. */
  detail?: string;
  errorType?:
    | "fieldMissing"
    | "fieldValuesMissing"
    | "stateMissing"
    | "groupStateGroupMissing"
    | "groupStateGroupNotApplicable"
    | "groupStateFieldDefMissing";
  /** The field name that is missing. */
  fieldName?: string;
  /** @deprecated
   * Deprecated, use errorType instead. True if the fieldName is missing. The missingValues array is empty in this case */
  isFieldNameMissing?: boolean;
  missingValues?: QFieldValue[];
  /** The state name that is missing. */
  stateName?: string;
};

/**
 * Errors occurring in selections.
 */
export type SelectionErrors = SelectionError[];

export type SelectionFilter = {
  /** A map for applying soft properties, aka patches, to specific visualization IDs within the sheet. */
  patchesById?: Record<string, NxPatch[]>;
  /** Map of selections to apply by state. Maximum number of states allowed is 125. Maximum number of fields allowed is 125 and Maximum number of overall field values allowed is 150000. */
  selectionsByState?: Record<string, QSelection[]>;
  variables?: unknown[];
};

export type SelectionStrategy = "failOnErrors" | "ignoreErrorsReturnDetails" | "ignoreErrorsNoDetails";

export type SenseDataTemplate = {
  /** The app ID. Allowed characters are letters, digits, '.', '_' and '-' (1-128 characters); the values '.' and '..' are rejected. */
  appId: string;
  exportOptions?: ExportDataOptions;
  /** Sense visualization id. Visualizations created "on the fly" are not supported. */
  id: string;
  patches?: NxPatch[];
  persistentBookmark?: SensePersistentBookmark;
  /** Choose the reloadTimestamp constraint to apply. An empty value leads to the default noCheck. */
  reloadTimestampMatchType?: ReloadTimestampMatchType;
  selectionStrategy?: SelectionStrategy;
  selectionType?: SenseSelectionType;
  /** Map of selections to apply by state. Maximum number of states allowed is 125. Maximum number of fields allowed is 125 and maximum number of overall field values allowed is 150000. */
  selectionsByState?: Record<string, QSelection[]>;
  /** The temporary bookmark to apply. Patches and Variables are ignored if passed to the API, because they already are applied in the backend. */
  temporaryBookmarkV2?: SenseTemporaryBookmarkV2;
  variables?: unknown[];
};

/**
 * Used to produce reports from a template file.
 */
export type SenseFileTemplate = {
  /** The values of the field to be selected. */
  cycleFields?: string[];
  /** A JSON object that is passed as-is to the mashup page while rendering, this will be applied to all charts within the sheet. It includes properties of the whole sheet such as theme, gradient etc. Currently only the "theme" and "language" properties are supported. */
  jsOpts?: unknown;
  /** Choose the reloadTimestamp constraint to apply. An empty value leads to the default noCheck. */
  reloadTimestampMatchType?: ReloadTimestampMatchType;
  /** Array of ChainableSelection */
  selectionChain?: SelectionChain;
  /** The location of the report template. Currently it can be an absolute or relative URL to a persisted report template, or to a template file saved as temporary content, as in the following examples: - https://qlikcloud.com:443/api/v1/report-templates/223940f7-3170-46b7-91ea-e0c81230adf7 - https://qlikcloud.com:443/api/v1/temp-contents/653bb4acae966r0730da15fc */
  templateLocation: TemplateLocation;
};

/**
 * Used to export a single visualization as pdf, pptx or png.
 */
export type SenseImageTemplate = {
  /** The app ID. Allowed characters are letters, digits, '.', '_' and '-' (1-128 characters); the values '.' and '..' are rejected. */
  appId: string;
  persistentBookmark?: SensePersistentBookmark;
  /** Choose the reloadTimestamp constraint to apply. An empty value leads to the default noCheck. */
  reloadTimestampMatchType?: ReloadTimestampMatchType;
  /** Array of ChainableSelection */
  selectionChain?: SelectionChain;
  selectionStrategy?: SelectionStrategy;
  selectionType?: SenseSelectionType;
  /** Map of selections to apply by state. Maximum number of states allowed is 125. Maximum number of fields allowed is 125 and maximum number of overall field values allowed is 150000. */
  selectionsByState?: Record<string, QSelection[]>;
  /** The definition ID referring to a selectionsByState definition declared in definitions. */
  selectionsByStateDef?: string;
  /** The temporary bookmark to apply. Patches and Variables are ignored if passed to the API, because they already are applied in the backend. */
  temporaryBookmarkV2?: SenseTemporaryBookmarkV2;
  visualization: Visualization;
};

export type SensePersistentBookmark = {
  /** Sense Persistence Bookmark id. */
  id: string;
};

export type SenseSelectionType =
  | "selectionsByState"
  | "temporaryBookmark"
  | "persistentBookmark"
  | "temporaryBookmarkV2";

/**
 * Used to export a sheet as pdf or pptx.
 */
export type SenseSheetTemplate = {
  /** The app ID. Allowed characters are letters, digits, '.', '_' and '-' (1-128 characters); the values '.' and '..' are rejected. */
  appId: string;
  persistentBookmark?: SensePersistentBookmark;
  /** Choose the reloadTimestamp constraint to apply. An empty value leads to the default noCheck. */
  reloadTimestampMatchType?: ReloadTimestampMatchType;
  selectionStrategy?: SelectionStrategy;
  selectionType?: SenseSelectionType;
  /** Map of selections to apply by state. Maximum number of states allowed is 125. Maximum number of fields allowed is 125 and maximum number of overall field values allowed is 150000. */
  selectionsByState?: Record<string, QSelection[]>;
  /** The definition ID referring to a selectionsByState definition declared in definitions. */
  selectionsByStateDef?: string;
  /** It refers to the Sense Sheet to be exported. Note that if widthPx and heightPx are not specified, default values will be applied depending on the actual size and layout properties of the Sense Sheet object. */
  sheet: Sheet;
  /** The temporary bookmark to apply. Patches and Variables are ignored if passed to the API, because they already are applied in the backend. */
  temporaryBookmarkV2?: SenseTemporaryBookmarkV2;
};

/**
 * The temporary bookmark to apply. Patches and Variables are ignored if passed to the API, because they already are applied in the backend.
 */
export type SenseTemporaryBookmarkV2 = {
  /** Sense Temporary Bookmark id. */
  id: string;
};

/**
 * It refers to the Sense Sheet to be exported. Note that if widthPx and heightPx are not specified, default values will be applied depending on the actual size and layout properties of the Sense Sheet object.
 */
export type Sheet = {
  /** The height of the sheet in pixels. Default value is: - 1120 pixels for responsive sheet - 1680 pixels for extended sheet - same height set in sheet properties for custom sheet */
  heightPx?: number;
  /** The id of the sheet. */
  id: string;
  /** A JSON object that is passed as-is to the mashup page while rendering, this will be applied to all charts within the sheet. It includes properties of the whole sheet such as theme, gradient etc. */
  jsOpts?: unknown;
  /** A map for applying jsOpts to specific visualization IDs within the sheet. */
  jsOptsById?: Record<string, unknown>;
  /** A map for applying soft properties, aka patches, to specific visualization IDs within the sheet. */
  patchesById?: Record<string, NxPatch[]>;
  /** The width of the sheet in pixels. Default value is: - 1680 pixels for responsive sheet - 1120 pixels for extended sheet - same width set in sheet properties for custom sheet */
  widthPx?: number;
};

/**
 * The location of the report template. Currently it can be an absolute or relative URL to a persisted report template, or to a template file saved as temporary content, as in the following examples: - https://qlikcloud.com:443/api/v1/report-templates/223940f7-3170-46b7-91ea-e0c81230adf7 - https://qlikcloud.com:443/api/v1/temp-contents/653bb4acae966r0730da15fc
 */
export type TemplateLocation = {
  format?: "url";
  /** The report template location path. */
  path: string;
};

export type Visualization = {
  /** Height in pixels. */
  heightPx: number;
  /** The sense visualization id or json definition. */
  id: string;
  /** A JSON object that is passed as-is to the mashup page while rendering. */
  jsOpts?: unknown;
  /** Soft properties, aka patches, to be applied to the visualization. */
  patches?: NxPatch[];
  /** Choose visualization to export an image of a sense chart, sessionobject for a visualization to be created on-the-fly, sheet to export a sheet as a whole image. An empty value leads to the type being inferred by its id. */
  type?: "visualization" | "sessionobject" | "sheet";
  /** Width in pixels. */
  widthPx: number;
};

/**
 * Choose the reloadTimestamp constraint to apply. An empty value leads to the default noCheck.
 * @example
 * "noCheck"
 */
export type ReloadTimestampMatchType = "noCheck" | "requestTimeExact";

/* -------------------------------------------------------------------------- */
/*                              Public functions                              */
/* -------------------------------------------------------------------------- */

/**
 * Queue a new report request generation.
 *
 * @param body an object with the body content
 * @throws CreateReportHttpError
 */
export async function createReport(body: ReportRequest, options?: ApiCallOptions): Promise<CreateReportHttpResponse> {
  return invokeFetch("reports", {
    method: "post",
    pathTemplate: "/api/v1/reports",
    body,
    contentType: "application/json",
    options,
  });
}

export type CreateReportHttpResponse = {
  data: PostReportsResponse;
  headers: Headers;
  status: 202;
};

export type CreateReportHttpError = {
  data: Error;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 409 | 429 | 500;
};

/**
 * Get the list of the outputs produced so far for the given report request. The outputs are generated asynchronously
 * and are complete only when the status of the report request is 'done' or 'failed' or 'aborted'.
 *
 * @param id Identifier of the request.
 * @param query an object with query parameters
 * @throws GetReportOutputsHttpError
 */
export async function getReportOutputs(
  id: string,
  query?: {
    /** The advanced filtering to use for the query. Refer to [RFC 7644](https://datatracker.ietf.org/doc/rfc7644/) for the syntax. Cannot be combined with any of the fields marked as deprecated. All conditional statements within this query parameter are case insensitive.
     * The following fields support the `eq` (equals) operator: `outputId`
     * Example:
     * outputId eq "123" or outputId eq "321" */
    filter?: string;
    /** Limit the returned result set */
    limit?: number;
    /** If present, the cursor that starts the page of data that is returned. */
    page?: string | null;
    /** Sorting parameters */
    sort?: ("+outputId" | "-outputId" | "+sizeBytes" | "-sizeBytes")[];
  },
  options?: ApiCallOptions,
): Promise<GetReportOutputsHttpResponse> {
  return invokeFetch("reports", {
    method: "get",
    pathTemplate: "/api/v1/reports/{id}/outputs",
    pathVariables: { id },
    query,
    options,
  });
}

export type GetReportOutputsHttpResponse = {
  data: OutputList;
  headers: Headers;
  status: 200;
  prev?: (options?: PageCallOptions) => Promise<GetReportOutputsHttpResponse>;
  next?: (options?: PageCallOptions) => Promise<GetReportOutputsHttpResponse>;
};

export type GetReportOutputsHttpError = {
  data: Error;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 409 | 429 | 500;
};

/**
 * Get report request processing status.
 *
 * @param id Identifier of the request.
 * @throws GetReportStatusHttpError
 */
export async function getReportStatus(id: string, options?: ApiCallOptions): Promise<GetReportStatusHttpResponse> {
  return invokeFetch("reports", {
    method: "get",
    pathTemplate: "/api/v1/reports/{id}/status",
    pathVariables: { id },
    options,
  });
}

export type GetReportStatusHttpResponse = {
  data: ReportStatus;
  headers: Headers;
  status: 200;
};

export type GetReportStatusHttpError = {
  data: Error;
  headers: Headers;
  status: 400 | 401 | 403 | 404 | 409 | 429 | 500;
};

/**
 * Clears the cache for reports api requests.
 */
export function clearCache() {
  return clearApiCache("reports");
}

/* -------------------------------------------------------------------------- */
/*                             Default export api                             */
/* -------------------------------------------------------------------------- */

export type ReportsAPI = {
  /**
   * Queue a new report request generation.
   *
   * @param body an object with the body content
   * @throws CreateReportHttpError
   */
  createReport: typeof createReport;
  /**
   * Get the list of the outputs produced so far for the given report request. The outputs are generated asynchronously
   * and are complete only when the status of the report request is 'done' or 'failed' or 'aborted'.
   *
   * @param id Identifier of the request.
   * @param query an object with query parameters
   * @throws GetReportOutputsHttpError
   */
  getReportOutputs: typeof getReportOutputs;
  /**
   * Get report request processing status.
   *
   * @param id Identifier of the request.
   * @throws GetReportStatusHttpError
   */
  getReportStatus: typeof getReportStatus;
  /**
   * Clears the cache for reports api requests.
   */
  clearCache: typeof clearCache;
};

/**
 * Functions for the reports api
 */
const reportsExport: ReportsAPI = { createReport, getReportOutputs, getReportStatus, clearCache };
export default reportsExport;
