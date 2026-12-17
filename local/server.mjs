var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// local/server.ts
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { createHash as createHash2, randomBytes as randomBytes2, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync as readFileSync2, existsSync as existsSync2, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path2 from "node:path";

// ../../../../opt/npm-tools/node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// ../../../../opt/npm-tools/node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// ../../../../opt/npm-tools/node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// ../../../../opt/npm-tools/node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;

// ../../../../opt/npm-tools/node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// ../../../../opt/npm-tools/node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path: path3, errorMaps, issueData } = params;
  const fullPath = [...path3, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// ../../../../opt/npm-tools/node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));

// ../../../../opt/npm-tools/node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path3, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path3;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue, ctx) => {
          const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base2 = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base2))
          return INVALID;
        const result = effect.transform(base2.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base2) => {
          if (!isValid(base2))
            return INVALID;
          return Promise.resolve(effect.transform(base2.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = /* @__PURE__ */ Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: ((arg) => ZodString.create({ ...arg, coerce: true })),
  number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
  boolean: ((arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  })),
  bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
  date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
};
var NEVER = INVALID;

// lib/model.json
var model_default = { version: "automia-2.0", algorithm: "TF-IDF karakter 2-5 gram (sublinear tf) + Logistic Regression multinomial (scikit-learn), C=3", synthetic: false, data_source: "template-generator v2 + challenge set + kalimat responden survei", training_count: 1820, dataset_count: 1620, threshold: 0.75, C: 3, classes: ["calendar", "edit_template", "email", "html_invitation", "multiple_actions"], blocks: [{ type: "char_wb", ngram: [2, 5], vocabulary: { " c": 134, co: 1559, ob: 3643, ba: 1353, "a ": 895, " co": 147, cob: 1560, oba: 3644, "ba ": 1354, " cob": 148, coba: 1561, "oba ": 3645, " coba": 149, "coba ": 1562, " b": 63, bu: 1496, ua: 4725, at: 1293, "t ": 4502, " bu": 122, bua: 1498, uat: 4751, "at ": 1294, " bua": 124, buat: 1501, "uat ": 4752, " buat": 125, "buat ": 1502, " e": 225, em: 1913, ma: 3189, ai: 996, il: 2576, "l ": 3017, " em": 234, ema: 1914, mai: 3201, ail: 1004, "il ": 2577, " ema": 235, emai: 1916, mail: 3203, "ail ": 1005, " emai": 236, email: 1917, "mail ": 3204, " u": 816, un: 4865, nt: 3581, tu: 4692, uk: 4800, "k ": 2824, " un": 831, unt: 4887, ntu: 3613, tuk: 4705, "uk ": 4801, " unt": 836, untu: 4890, ntuk: 3617, "tuk ": 4706, " untu": 837, untuk: 4891, "ntuk ": 3618, " s": 659, su: 4455, ub: 4757, bj: 1468, je: 2790, ek: 1850, " su": 734, sub: 4459, ubj: 4762, bje: 1469, jek: 2794, "ek ": 1851, " sub": 735, subj: 4460, ubje: 4763, bjek: 1470, "jek ": 2795, " subj": 736, subje: 4461, ubjek: 4764, "bjek ": 1471, se: 4296, eb: 1778, be: 1407, el: 1875, lu: 3157, um: 4841, "m ": 3188, " se": 677, seb: 4298, ebe: 1783, bel: 1411, elu: 1903, lum: 3169, "um ": 4842, " seb": 678, sebe: 4301, ebel: 1784, belu: 1413, elum: 1906, "lum ": 3170, " sebe": 680, sebel: 4302, ebelu: 1785, belum: 1414, "elum ": 1907, si: 4370, ia: 2478, an: 1141, ng: 3473, "g ": 2240, " si": 713, sia: 4372, ian: 2485, ang: 1158, "ng ": 3474, " sia": 714, sian: 4373, iang: 2487, "ang ": 1159, " sian": 715, siang: 4374, "iang ": 2488, " a": 4, ak: 1031, ku: 2995, "u ": 4724, " ak": 24, aku: 1059, "ku ": 2996, " aku": 31, "aku ": 1060, " aku ": 32, " m": 467, au: 1333, " ma": 468, mau: 3236, "au ": 1334, " mau": 482, "mau ": 3237, " mau ": 483, " t": 751, te: 4562, en: 1949, ta: 4503, " te": 765, ten: 4582, ent: 2009, nta: 3583, tan: 4539, " ten": 771, tent: 4583, enta: 2011, ntan: 3591, tang: 4543, " tent": 772, tenta: 4584, entan: 2012, ntang: 3592, "tang ": 4544, " y": 875, ya: 5031, " ya": 876, "ya ": 5032, " ya ": 877, " k": 361, ke: 2881, "e ": 1764, " ke": 381, "ke ": 2882, " ke ": 382, " d": 157, da: 1585, "n ": 3384, " da": 158, dan: 1604, "an ": 1142, " dan": 161, "dan ": 1605, " dan ": 162, eg: 1831, ge: 2279, er: 2033, ra: 3984, seg: 4314, ege: 1835, ger: 2292, era: 2035, "ra ": 3985, " seg": 687, sege: 4315, eger: 1838, gera: 2293, "era ": 2036, " sege": 688, seger: 4316, egera: 1839, "gera ": 2294, sa: 4250, ay: 1346, " sa": 660, say: 4286, aya: 1348, " say": 672, saya: 4287, "aya ": 1349, " saya": 673, "saya ": 4288, " i": 314, in: 2627, gi: 2319, " in": 318, ing: 2646, ngi: 3507, gin: 2329, "in ": 2628, " ing": 321, ingi: 2656, ngin: 3508, "gin ": 2330, " ingi": 324, ingin: 2657, "ngin ": 3509, de: 1627, ga: 2241, " de": 169, den: 1632, eng: 1976, nga: 3475, gan: 2257, " den": 172, deng: 1633, enga: 1978, ngan: 3481, "gan ": 2258, " deng": 173, denga: 1634, engan: 1980, "ngan ": 3482, do: 1724, on: 3715, " do": 213, don: 1728, ong: 3727, " don": 216, dong: 1729, "ong ": 3728, " dong": 217, "dong ": 1730, " ba": 65, ban: 1381, ant: 1183, "tu ": 4693, " ban": 76, bant: 1386, antu: 1190, "ntu ": 3614, " bant": 77, bantu: 1387, "antu ": 1191, ul: 4818, li: 3095, is: 2712, "s ": 4249, " tu": 806, tul: 4707, uli: 4829, lis: 3115, "is ": 2713, " tul": 811, tuli: 4708, ulis: 4832, "lis ": 3116, " tuli": 812, tulis: 4709, "ulis ": 4833, to: 4658, ow: 3811, wn: 5016, " to": 794, tow: 4677, own: 3813, "wn ": 5017, " tow": 803, town: 4678, "own ": 3814, " town": 804, "town ": 4679, " h": 279, ha: 2392, al: 1063, ll: 3123, " ha": 280, hal: 2398, all: 1096, "ll ": 3124, " hal": 285, hall: 2401, "all ": 1097, " hall": 287, "hall ": 2402, " r": 621, re: 4041, ev: 2182, vi: 4970, ie: 2517, ew: 2194, "w ": 4988, " re": 633, rev: 4072, evi: 2189, vie: 4973, iew: 2523, "ew ": 2195, " rev": 644, revi: 4073, evie: 2190, view: 4974, "iew ": 2524, " revi": 645, revie: 4074, eview: 2191, "view ": 4975, es: 2121, des: 1646, esa: 2123, sai: 4255, ain: 1012, " des": 176, desa: 1647, esai: 2124, sain: 4256, "ain ": 1013, " desa": 177, desai: 1648, esain: 2125, "sain ": 4257, ka: 2825, ar: 1220, sek: 4320, eka: 1852, kar: 2864, ara: 1222, ran: 4003, " sek": 691, seka: 4321, ekar: 1857, kara: 2865, aran: 1224, rang: 4007, " seka": 692, sekar: 4323, ekara: 1858, karan: 2866, arang: 1226, "rang ": 4008, ep: 2023, pa: 3820, ad: 927, kep: 2904, epa: 2024, pad: 3822, ada: 928, "da ": 1586, " kep": 396, kepa: 2905, epad: 2025, pada: 3823, "ada ": 929, " kepa": 397, kepad: 2906, epada: 2026, "pada ": 3824, di: 1656, sk: 4408, us: 4917, "i ": 2477, " di": 182, dis: 1707, isk: 2724, sku: 4416, kus: 3012, usi: 4923, "si ": 4371, " dis": 206, disk: 1708, isku: 2727, skus: 4417, kusi: 3013, "usi ": 4924, " disk": 207, disku: 1709, iskus: 2728, skusi: 4418, "kusi ": 3014, lo: 3132, om: 3699, mp: 3342, po: 3938, ok: 3683, kel: 2892, elo: 1900, lom: 3141, omp: 3712, mpo: 3357, pok: 3943, "ok ": 3684, " kel": 389, kelo: 2895, elom: 1901, lomp: 3144, ompo: 3713, mpok: 3358, "pok ": 3944, " kelo": 391, kelom: 2896, elomp: 1902, lompo: 3145, ompok: 3714, "mpok ": 3359, " o": 540, bo: 1477, oa: 3640, rd: 4033, " on": 541, ard: 1230, rdi: 4038, din: 1695, rdin: 4039, ding: 1698, "ing ": 2647, "ding ": 1699, aw: 1342, wa: 4989, " ka": 362, awa: 1343, " kar": 376, ru: 4217, bar: 1391, aru: 1256, "ru ": 4218, " bar": 80, baru: 1398, "aru ": 1257, " baru": 82, "baru ": 1399, ec: 1796, ce: 1542, tn: 4654, ny: 3634, sec: 4306, ece: 1800, cep: 1545, pat: 3851, atn: 1326, tny: 4655, nya: 3635, " sec": 682, sece: 4309, ecep: 1801, cepa: 1546, epat: 2031, patn: 3853, atny: 1327, tnya: 4656, "nya ": 3636, " sece": 684, secep: 4310, ecepa: 1802, cepat: 1547, epatn: 2032, patny: 3854, atnya: 1328, "tnya ": 4657, " g": 260, th: 4608, he: 2425, ri: 4084, " ga": 261, gat: 2270, ath: 1312, the: 4612, her: 2432, eri: 2057, rin: 4102, " gat": 264, gath: 2272, athe: 1313, ther: 4613, heri: 2433, erin: 2063, ring: 4106, " gath": 265, gathe: 2273, ather: 1314, theri: 4614, herin: 2434, ering: 2064, "ring ": 4107, ti: 4615, im: 2596, " ti": 789, tim: 4634, "im ": 2597, " tim": 792, "tim ": 4635, " tim ": 793, tk: 4646, atk: 1323, tka: 4647, kan: 2856, uatk: 4755, atka: 1324, tkan: 4648, "kan ": 2857, buatk: 1504, uatka: 4756, atkan: 1325, "tkan ": 4649, dr: 1734, af: 951, "f ": 2199, " dr": 220, dra: 1735, raf: 3991, "af ": 952, " dra": 221, draf: 1736, "raf ": 3992, " draf": 222, "draf ": 1737, " is": 331, isi: 2718, " isi": 332, "isi ": 2719, " isi ": 333, ap: 1198, pk: 3923, iap: 2489, apk: 1211, pka: 3924, siap: 4375, iapk: 2493, apka: 1212, pkan: 3925, " siap": 716, siapk: 4377, iapka: 2494, apkan: 1213, "pkan ": 3926, ur: 4901, sur: 4487, ure: 4909, rel: 4048, "el ": 1876, " sur": 743, sure: 4490, urel: 4910, "rel ": 4049, " sure": 745, surel: 4491, "urel ": 4911, so: 4430, " so": 727, soa: 4431, oal: 3641, "al ": 1064, " soa": 728, soal: 4432, "oal ": 3642, " soal": 729, "soal ": 4433, " j": 341, ja: 2769, dw: 1758, " ja": 342, jad: 2771, adw: 948, dwa: 1759, wal: 4994, " jad": 343, jadw: 2775, adwa: 949, dwal: 1760, "wal ": 4995, " jadw": 345, jadwa: 2776, adwal: 950, "dwal ": 1761, " p": 550, pi: 3914, ik: 2554, et: 2158, " pi": 592, pik: 3916, ike: 2563, ket: 2913, "et ": 2159, " pik": 593, pike: 3917, iket: 2564, "ket ": 2914, " pike": 594, piket: 3918, "iket ": 2565, mo: 3332, oh: 3675, ho: 2454, " mo": 506, moh: 3337, oho: 3676, hon: 2455, "on ": 3716, " moh": 510, moho: 3338, ohon: 3677, "hon ": 2456, " moho": 511, mohon: 3339, "ohon ": 3678, ag: 957, ih: 2539, " ta": 752, tag: 4511, agi: 969, gih: 2326, iha: 2541, han: 2405, " tag": 755, tagi: 4512, agih: 973, giha: 2327, ihan: 2543, "han ": 2406, " tagi": 756, tagih: 4513, agiha: 974, gihan: 2328, "ihan ": 2544, la: 3018, bul: 1512, ula: 4820, lan: 3042, " bul": 130, bula: 1513, ulan: 4824, "lan ": 3043, " bula": 131, bulan: 1514, "ulan ": 4825, ni: 3529, ini: 2660, "ni ": 3530, " ini": 325, "ini ": 2661, " ini ": 326, pe: 3859, ah: 978, " pe": 567, per: 3892, eru: 2109, rub: 4222, uba: 4758, bah: 1366, aha: 980, " per": 580, peru: 3907, erub: 2110, ruba: 4223, ubah: 4759, baha: 1368, ahan: 981, " peru": 588, perub: 3908, eruba: 2111, rubah: 4224, ubaha: 4761, bahan: 1369, "ahan ": 982, vis: 4976, evis: 2192, visi: 4978, revis: 4075, evisi: 2193, "visi ": 4979, pr: 3953, ro: 4168, op: 3758, os: 3788, " pr": 605, pro: 3957, rop: 4181, opo: 3765, pos: 3948, osa: 3789, sal: 4263, " pro": 608, prop: 3964, ropo: 4182, opos: 3766, posa: 3949, osal: 3790, "sal ": 4264, " prop": 612, propo: 3965, ropos: 4183, oposa: 3767, posal: 3950, "osal ": 3791, og: 3666, gr: 2367, rog: 4175, ogr: 3672, gre: 2368, res: 4058, "es ": 2122, prog: 3962, rogr: 4176, ogre: 3673, gres: 2369, "res ": 4059, " prog": 611, progr: 3963, rogre: 4177, ogres: 3674, "gres ": 2370, oy: 3815, ye: 5039, roy: 4187, oye: 3816, yek: 5041, proy: 3966, roye: 4188, oyek: 3817, "yek ": 5042, " proy": 613, proye: 3967, royek: 4189, "oyek ": 3818, ki: 2927, ir: 2695, " ki": 405, kir: 2936, iri: 2700, rim: 4093, " kir": 406, kiri: 2937, irim: 2702, "rim ": 4094, " kiri": 407, kirim: 2938, "irim ": 2703, bi: 1439, " bi": 98, bis: 1465, isa: 2714, "sa ": 4251, " bis": 111, bisa: 1466, "isa ": 2715, " bisa": 112, "bisa ": 1467, me: 3264, dok: 1725, oku: 3688, kum: 3001, ume: 4853, men: 3276, "en ": 1950, " dok": 214, doku: 1726, okum: 3689, kume: 3005, umen: 4854, "men ": 3277, " doku": 215, dokum: 1727, okume: 3690, kumen: 3006, "umen ": 4855, ko: 2953, tr: 4680, " ko": 411, kon: 2954, ont: 3738, ntr: 3610, tra: 4681, rak: 3997, "ak ": 1032, " kon": 412, kont: 2959, ontr: 3747, ntra: 3611, trak: 4682, "rak ": 3998, " kont": 415, kontr: 2962, ontra: 3748, ntrak: 3612, "trak ": 4683, as: 1262, has: 2420, asi: 1269, sil: 4386, " has": 294, hasi: 2423, asil: 1274, "sil ": 4387, " hasi": 295, hasil: 2424, "asil ": 1275, " ra": 622, rap: 4013, apa: 1200, " rap": 630, rapa: 4014, apat: 1207, "pat ": 3852, " rapa": 631, rapat: 4016, "apat ": 1208, ab: 901, bs: 1487, ns: 3573, " ab": 6, abs: 911, bse: 1488, sen: 4340, ens: 2006, nsi: 3576, " abs": 7, abse: 912, bsen: 1489, sens: 4344, ensi: 2007, "nsi ": 3577, " abse": 8, absen: 913, bsens: 1490, sensi: 4345, "ensi ": 2008, sus: 4492, usu: 4928, sun: 4478, "un ": 4866, " sus": 746, susu: 4493, usun: 4929, "sun ": 4479, " susu": 747, susun: 4494, "usun ": 4930, pen: 3870, " pen": 572, peng: 3878, engi: 1988, ging: 2331, inga: 2648, ngat: 3484, "gat ": 2271, " peng": 576, pengi: 3882, engin: 1989, nging: 3510, ginga: 2332, ingat: 2650, "ngat ": 3485, na: 3385, " me": 484, nge: 3487, gen: 2284, ena: 1951, nai: 3393, "ai ": 997, " men": 492, meng: 3280, enge: 1981, ngen: 3488, gena: 2285, enai: 1955, "nai ": 3394, " meng": 494, menge: 3282, engen: 1982, ngena: 3489, genai: 2286, "enai ": 1956, " l": 425, or: 3768, " la": 426, lap: 3050, apo: 1214, por: 3945, ora: 3770, " lap": 436, lapo: 3051, apor: 1215, pora: 3946, oran: 3771, "ran ": 4004, " lapo": 437, lapor: 3052, apora: 1216, poran: 3947, "oran ": 3772, eu: 2175, keu: 2916, eua: 2176, uan: 4734, " keu": 403, keua: 2917, euan: 2177, uang: 4736, anga: 1160, " keua": 404, keuan: 2918, euang: 2178, uanga: 4738, angan: 1161, ol: 3691, tol: 4664, olo: 3696, lon: 3146, " tol": 796, tolo: 4665, olon: 3697, long: 3147, " tolo": 797, tolon: 4666, olong: 3698, "long ": 3148, ter: 4588, ima: 2598, "ma ": 3190, " ter": 775, teri: 4594, erim: 2061, rima: 4095, "ima ": 2599, " teri": 778, terim: 4595, erima: 2062, "rima ": 4096, "h ": 2391, kas: 2871, sih: 4381, "ih ": 2540, " kas": 379, kasi: 2873, asih: 1271, "sih ": 4382, " kasi": 380, kasih: 2875, "asih ": 1272, rm: 4143, erm: 2085, rmo: 4154, ona: 3717, nan: 3403, perm: 3898, ermo: 2089, rmoh: 4155, hona: 2457, onan: 3720, "nan ": 3404, " perm": 584, permo: 3900, ermoh: 2090, rmoho: 4156, ohona: 3679, honan: 2458, "onan ": 3721, iz: 2765, zi: 5050, " iz": 338, izi: 2766, zin: 5051, " izi": 339, izin: 2767, "zin ": 5052, " izin": 340, "izin ": 2768, rl: 4134, erl: 2078, rlu: 4141, "lu ": 3158, perl: 3896, erlu: 2083, "rlu ": 4142, " perl": 583, perlu: 3897, "erlu ": 2084, nf: 3465, fi: 2213, onf: 3724, nfi: 3466, fir: 2220, irm: 2707, rma: 4144, mas: 3228, konf: 2955, onfi: 3725, nfir: 3467, firm: 2221, irma: 2708, rmas: 4147, masi: 3230, "asi ": 1270, " konf": 413, konfi: 2956, onfir: 3726, nfirm: 3468, firma: 2222, irmas: 2709, rmasi: 4148, "masi ": 3231, eh: 1843, keh: 2889, eha: 1845, had: 2393, adi: 937, dir: 1700, ira: 2697, " keh": 387, keha: 2890, ehad: 1846, hadi: 2394, adir: 941, dira: 1702, iran: 2698, " keha": 388, kehad: 2891, ehadi: 1847, hadir: 2395, adira: 943, diran: 1703, "iran ": 2699, sin: 4392, iny: 2683, isin: 2722, siny: 4397, inya: 2684, " isin": 334, isiny: 2723, sinya: 4398, "inya ": 2685, uc: 4765, ca: 1520, " uc": 820, uca: 4766, cap: 1532, pan: 3839, " uca": 821, ucap: 4767, capa: 1533, apan: 1205, "pan ": 3840, " ucap": 822, ucapa: 4768, capan: 1534, "apan ": 1206, am: 1109, sel: 4328, ela: 1877, lam: 3036, ama: 1111, mat: 3234, " sel": 695, sela: 4329, elam: 1884, lama: 3038, amat: 1121, "mat ": 3235, " sela": 696, selam: 4331, elama: 1885, lamat: 3041, "amat ": 1122, " at": 52, ata: 1295, tas: 4552, "as ": 1263, " ata": 53, atas: 1304, "tas ": 4553, " atas": 54, "atas ": 1305, rj: 4119, ker: 2908, erj: 2069, rja: 4120, "ja ": 2770, " ker": 398, kerj: 2911, erja: 2070, "rja ": 4121, " kerj": 400, kerja: 2912, "erja ": 2071, ras: 4018, kera: 2909, eras: 2041, "ras ": 4019, " kera": 399, keras: 2910, "eras ": 2042, mk: 3319, imk: 2613, mka: 3320, rimk: 4100, imka: 2614, mkan: 3321, irimk: 2705, rimka: 4101, imkan: 2615, "mkan ": 3322, ura: 4903, rat: 4023, sura: 4488, urat: 4907, "rat ": 4024, " sura": 744, surat: 4489, "urat ": 4908, le: 3073, kt: 2986, " el": 230, ele: 1892, lek: 3083, ekt: 1872, ktr: 2990, tro: 4686, ron: 4178, oni: 3729, nik: 3531, "ik ": 2555, " ele": 231, elek: 1895, lekt: 3084, ektr: 1873, ktro: 2991, tron: 4687, roni: 4179, onik: 3730, "nik ": 3532, " elek": 233, elekt: 1896, lektr: 3085, ektro: 1874, ktron: 2992, troni: 4688, ronik: 4180, "onik ": 3731, bik: 1445, iki: 2566, kin: 2932, " bik": 101, biki: 1446, ikin: 2568, "kin ": 2933, " biki": 102, bikin: 1447, "ikin ": 2569, " f": 243, fo: 2223, " fo": 253, fol: 2225, oll: 3693, llo: 3125, low: 3151, "ow ": 3812, " fol": 254, foll: 2226, ollo: 3694, llow: 3126, "low ": 3152, " foll": 255, follo: 2227, ollow: 3695, "llow ": 3127, up: 4892, "p ": 3819, " up": 838, "up ": 4893, " up ": 839, set: 4358, ete: 2163, tel: 4567, lah: 3023, "ah ": 979, " set": 708, sete: 4360, etel: 2164, tela: 4569, elah: 1878, "lah ": 3024, " sete": 710, setel: 4361, etela: 2165, telah: 4570, "elah ": 1879, mi: 3296, "r ": 3983, sem: 4335, emi: 1932, min: 3303, ina: 2629, nar: 3407, "ar ": 1221, " sem": 698, semi: 4336, emin: 1933, mina: 3305, inar: 2631, "nar ": 3408, " semi": 699, semin: 4337, emina: 1934, minar: 3306, "inar ": 2632, kem: 2899, mar: 3223, ari: 1238, " kem": 393, kema: 2900, emar: 1921, mari: 3226, arin: 1242, "rin ": 4103, " kema": 394, kemar: 2901, emari: 1922, marin: 3227, "arin ": 1243, ses: 4353, esi: 2137, " ses": 705, sesi: 4354, "esi ": 2138, " sesi": 706, "sesi ": 4355, mb: 3238, bim: 1453, imb: 2607, mbi: 3253, bin: 1456, " bim": 105, bimb: 1454, imbi: 2608, mbin: 3256, bing: 1457, " bimb": 106, bimbi: 1455, imbin: 2609, mbing: 3257, binga: 1459, ingan: 2649, " w": 852, wo: 5018, rk: 4125, ks: 2976, sh: 4366, " wo": 866, wor: 5019, ork: 3781, rks: 4131, ksh: 2981, sho: 4367, hop: 2459, "op ": 3759, " wor": 867, work: 5020, orks: 3782, rksh: 4132, ksho: 2982, shop: 4368, "hop ": 2460, " work": 868, works: 5021, orksh: 3783, rksho: 4133, kshop: 2983, "shop ": 4369, bal: 1378, ala: 1065, las: 3053, asa: 1264, san: 4273, " bal": 74, bala: 1379, alas: 1074, lasa: 3055, asan: 1266, "san ": 4274, " bala": 75, balas: 1380, alasa: 1076, lasan: 3057, "asan ": 1267, for: 2231, orm: 3784, mal: 3213, " for": 258, form: 2232, orma: 3785, rmal: 4145, "mal ": 3214, " form": 259, forma: 2233, ormal: 3786, "rmal ": 4146, dat: 1619, "ta ": 4504, " dat": 167, data: 1620, "ata ": 1296, " data": 168, "data ": 1621, nj: 3545, ju: 2806, enj: 2001, nju: 3550, jua: 2807, ual: 4731, penj: 3886, enju: 2004, njua: 3551, jual: 2808, uala: 4732, alan: 1072, " penj": 577, penju: 3887, enjua: 2005, njual: 3552, juala: 2809, ualan: 4733, "alan ": 1073, gu: 2374, mu: 3367, ngu: 3522, gum: 2379, umu: 4862, mum: 3380, uma: 4843, man: 3219, engu: 1993, ngum: 3524, gumu: 2382, umum: 4863, muma: 3381, uman: 4846, "man ": 3220, pengu: 3883, engum: 1994, ngumu: 3526, gumum: 2383, umuma: 4864, muman: 3382, "uman ": 4847, hw: 2474, ahw: 993, hwa: 2475, "wa ": 4990, " bah": 71, bahw: 1373, ahwa: 994, "hwa ": 2476, " bahw": 73, bahwa: 1374, "ahwa ": 995, rt: 4203, ert: 2103, rte: 4208, tem: 4572, emu: 1942, mua: 3369, pert: 3905, erte: 2107, rtem: 4209, temu: 4579, emua: 1944, muan: 3371, "uan ": 4735, " pert": 587, perte: 3906, ertem: 2108, rtemu: 4211, temua: 4581, emuan: 1946, "muan ": 3372, iu: 2756, nd: 3429, du: 1744, diu: 1712, iun: 2757, und: 4875, ndu: 3455, dur: 1756, "ur ": 4902, " diu": 209, diun: 1713, iund: 2758, undu: 4879, ndur: 3456, "dur ": 1757, " diun": 210, diund: 1714, iundu: 2759, undur: 4880, "ndur ": 3457, gg: 2298, " mi": 500, ngg: 3493, ggu: 2309, gua: 2376, " min": 501, ming: 3309, ingg: 2653, nggu: 3500, ggua: 2311, guan: 2377, " ming": 503, mingg: 3310, inggu: 2655, nggua: 3502, gguan: 2312, "guan ": 2378, br: 1483, ef: 1827, " br": 116, bri: 1484, rie: 4086, ief: 2518, efi: 1828, fin: 2217, " bri": 117, brie: 1485, rief: 4087, iefi: 2519, efin: 1829, fing: 2218, " brie": 118, brief: 1486, riefi: 4088, iefin: 2520, efing: 1830, "fing ": 2219, ee: 1820, mee: 3265, eet: 1824, eti: 2166, tin: 4636, " mee": 485, meet: 3266, eeti: 1825, etin: 2169, ting: 4638, " meet": 486, meeti: 3267, eetin: 1826, eting: 2171, "ting ": 4639, aa: 896, rmi: 4149, int: 2672, taa: 4505, aan: 899, ermi: 2086, rmin: 4150, mint: 3313, inta: 2673, ntaa: 3585, taan: 4506, "aan ": 900, permi: 3899, ermin: 2087, rmint: 4151, minta: 3314, intaa: 2675, ntaan: 3586, "taan ": 4507, "las ": 3054, "alas ": 1075, bil: 1448, ila: 2578, " bil": 103, bila: 1449, ilan: 2581, lang: 3046, " bila": 104, bilan: 1450, ilang: 2582, "lang ": 3047, ud: 4771, sud: 4462, uda: 4772, dah: 1590, " sud": 737, suda: 4463, udah: 4774, "dah ": 1591, " suda": 738, sudah: 4465, "udah ": 4775, " am": 37, " ama": 38, aman: 1117, " aman": 39, "aman ": 1118, nda: 3431, " und": 832, unda: 4877, ndan: 3441, dang: 1606, " unda": 833, undan: 4878, ndang: 3442, danga: 1608, ac: 919, " ac": 9, aca: 920, car: 1535, " aca": 10, acar: 921, cara: 1536, "ara ": 1223, " acar": 11, acara: 922, "cara ": 1537, naw: 3418, war: 5e3, pena: 3871, enaw: 1959, nawa: 3419, awar: 1344, wara: 5001, " pena": 573, penaw: 3873, enawa: 1960, nawar: 3420, awara: 1345, waran: 5002, "aran ": 1225, sam: 4268, " sam": 667, sama: 4269, "ama ": 1112, " sama": 668, "sama ": 4270, ati: 1315, uati: 4753, atin: 1319, "tin ": 4637, buati: 1503, uatin: 4754, "atin ": 1320, yan: 5033, " yan": 878, yang: 5034, " yang": 879, "yang ": 5035, "nta ": 3584, " mint": 505, "inta ": 2674, maa: 3191, aaf: 897, " maa": 469, maaf: 3192, "aaf ": 898, " maaf": 470, "maaf ": 3193, are: 1231, ren: 4053, "na ": 3386, kare: 2867, aren: 1232, rena: 4054, "ena ": 1952, " kare": 377, karen: 2868, arena: 1233, "rena ": 4055, lat: 3060, " tel": 766, elat: 1890, "lat ": 3061, " tela": 767, telat: 4571, "elat ": 1891, gk: 2339, ngk: 3513, gku: 2346, " ran": 627, angk: 1166, ngku: 3517, gkum: 2347, "kum ": 3002, " rang": 629, rangk: 4009, angku: 1168, ngkum: 3518, "gkum ": 2348, lal: 3032, alu: 1103, " lal": 429, lalu: 3033, "alu ": 1104, " lalu": 430, "lalu ": 3034, dik: 1682, ika: 2556, jadi: 2772, adik: 939, dika: 1683, ikan: 2559, " jadi": 344, jadik: 2774, adika: 940, dikan: 1684, "ikan ": 2560, it: 2735, hu: 2467, pem: 3864, emb: 1923, mbe: 3249, ber: 1418, rit: 4116, ita: 2737, tah: 4514, ahu: 988, hua: 2468, " pem": 570, pemb: 3865, embe: 1926, mber: 3250, beri: 1422, erit: 2067, rita: 4117, itah: 2738, tahu: 4516, ahua: 989, huan: 2469, " pemb": 571, pembe: 3867, ember: 1927, mberi: 3252, berit: 1425, erita: 2068, ritah: 4118, itahu: 2739, tahua: 4517, ahuan: 990, "huan ": 2470, " be": 83, bes: 1436, eso: 2149, sok: 4434, " bes": 96, beso: 1437, esok: 2150, "sok ": 4435, " beso": 97, besok: 1438, "esok ": 2151, gga: 2299, gal: 2253, " tan": 761, angg: 1163, ngga: 3494, ggal: 2301, "gal ": 2254, " tang": 763, tangg: 4546, angga: 1164, nggal: 3496, "ggal ": 2302, ska: 4410, lisk: 3117, iska: 2725, skan: 4411, ulisk: 4834, liska: 3118, iskan: 2726, "skan ": 4412, gka: 2340, kat: 2877, " sin": 719, sing: 4393, ingk: 2658, ngka: 3514, gkat: 2343, "kat ": 2878, " sing": 720, singk: 4394, ingka: 2659, ngkat: 3516, "gkat ": 2344, ft: 2234, aft: 953, "ft ": 2235, raft: 3993, "aft ": 954, draft: 1738, "raft ": 3994, kl: 2945, " kl": 408, kli: 2946, lie: 3101, ien: 2521, " kli": 409, klie: 2947, lien: 3102, "ien ": 2522, " klie": 410, klien: 2948, "lien ": 3103, pes: 3909, " pes": 589, pesa: 3910, esan: 2126, " pesa": 590, pesan: 3911, "esan ": 2127, ui: 4791, " ui": 823, "ui ": 4792, " ui ": 824, ux: 4956, "x ": 5022, " ux": 846, "ux ": 4957, " ux ": 847, ana: 1143, rem: 4050, ind: 2635, nde: 3445, der: 1638, "er ": 2034, " rem": 636, remi: 4051, mind: 3307, inde: 2638, nder: 3446, "der ": 1639, " remi": 637, remin: 4052, emind: 1935, minde: 3308, inder: 2639, "nder ": 3447, mba: 3239, bay: 1404, yar: 5036, emba: 1924, mbay: 3247, baya: 1405, ayar: 1350, yara: 5037, pemba: 3866, embay: 1925, mbaya: 3248, bayar: 1406, ayara: 1351, yaran: 5038, sop: 4436, opa: 3760, " sop": 730, sopa: 4437, opan: 3761, " sopa": 731, sopan: 4438, "opan ": 3762, lk: 3119, alk: 1093, lka: 3120, walk: 4998, alka: 1094, lkan: 3121, dwalk: 1763, walka: 4999, alkan: 1095, "lkan ": 3122, pu: 3971, " pu": 614, puk: 3972, uku: 4813, kul: 2997, "ul ": 4819, " puk": 615, puku: 3973, ukul: 4814, "kul ": 2998, " puku": 616, pukul: 3974, "ukul ": 4815, " lu": 460, lus: 3182, usa: 4919, " lus": 465, lusa: 3184, "usa ": 4920, " lusa": 466, "lusa ": 3185, sor: 4439, ore: 3777, "re ": 4042, " sor": 732, sore: 4441, "ore ": 3778, " sore": 733, "sore ": 4442, " ju": 354, jud: 2812, udu: 4780, dul: 1747, " jud": 355, judu: 2813, udul: 4781, "dul ": 1748, " judu": 356, judul: 2814, "udul ": 4782, rju: 4122, " ber": 89, berj: 1426, erju: 2072, rjud: 4123, " berj": 91, berju: 1427, erjud: 2073, rjudu: 4124, jam: 2779, "am ": 1110, " jam": 346, "jam ": 2780, " jam ": 347, hk: 2450, tam: 4533, amb: 1123, ahk: 985, hka: 2451, " tam": 759, tamb: 4537, amba: 1124, mbah: 3241, bahk: 1371, ahka: 986, hkan: 2452, " tamb": 760, tamba: 4538, ambah: 1125, mbahk: 3244, bahka: 1372, ahkan: 987, "hkan ": 2453, kal: 2841, ale: 1079, len: 3086, end: 1962, " kal": 367, kale: 2844, alen: 1080, lend: 3087, ende: 1968, " kale": 369, kalen: 2845, alend: 1081, lende: 3089, ender: 1969, emp: 1937, mpa: 3343, " tem": 768, temp: 4576, empa: 1938, mpat: 3348, " temp": 770, tempa: 4577, empat: 1939, "mpat ": 3349, " ru": 652, rua: 4219, " rua": 653, ruan: 4220, " ruan": 654, ruang: 4221, "uang ": 4737, " pa": 551, pag: 3825, "gi ": 2320, " pag": 554, pagi: 3828, "agi ": 970, " pagi": 556, "pagi ": 3829, "di ": 1657, " di ": 183, tai: 4519, " lan": 433, lant: 3048, anta: 1184, ntai: 3587, "tai ": 4520, " lant": 435, lanta: 3049, antai: 1185, "ntai ": 3588, " lo": 453, lok: 3137, oka: 3685, " lok": 456, loka: 3139, okas: 3686, " loka": 457, lokas: 3140, okasi: 3687, "kasi ": 2874, " z": 880, zo: 5053, oo: 3749, " zo": 881, zoo: 5054, oom: 3753, "om ": 3700, " zoo": 882, zoom: 5055, "oom ": 3754, " zoom": 883, "zoom ": 5056, ed: 1805, " ge": 268, ged: 2281, edu: 1815, dun: 1753, ung: 4881, " ged": 269, gedu: 2282, edun: 1818, dung: 1754, "ung ": 4882, " gedu": 270, gedun: 2283, edung: 1819, "dung ": 1755, "b ": 1352, " b ": 64, har: 2415, "ri ": 4085, " har": 291, hari: 2416, "ari ": 1239, " hari": 292, "hari ": 2417, rab: 3986, abu: 917, "bu ": 1497, " rab": 623, rabu: 3989, "abu ": 918, " rabu": 624, "rabu ": 3990, kk: 2941, asu: 1286, suk: 4466, ukk: 4810, kka: 2942, " mas": 478, masu: 3232, asuk: 1287, sukk: 4470, ukka: 4811, kkan: 2943, " masu": 481, masuk: 3233, asukk: 1290, sukka: 4471, ukkan: 4812, "kkan ": 2944, " ag": 16, age: 965, " age": 19, agen: 967, gend: 2287, enda: 1963, "nda ": 3432, " agen": 20, agend: 968, genda: 2288, "enda ": 1964, eni: 1996, nin: 3538, " sen": 701, seni: 4342, enin: 1997, "nin ": 3539, " seni": 702, senin: 4343, "enin ": 1998, atu: 1329, tur: 4714, " atu": 56, atur: 1330, "tur ": 4715, " atur": 57, "atur ": 1331, jum: 2821, " jum": 359, juma: 2822, umat: 4848, " juma": 360, jumat: 2823, "umat ": 4849, " a ": 5, nto: 3606, tor: 4675, "or ": 3769, " kan": 374, kant: 2858, anto: 1188, ntor: 3608, "tor ": 4676, " kant": 375, kanto: 2859, antor: 1189, "ntor ": 3609, pus: 3976, sat: 4284, " pus": 617, pusa: 3978, usat: 4921, "sat ": 4285, " pusa": 618, pusat: 3979, "usat ": 4922, " au": 58, aul: 1335, "la ": 3019, " aul": 59, aula: 1336, "ula ": 4821, " aula": 60, "aula ": 1337, kam: 2850, amp: 1135, mpu: 3360, "us ": 4918, " kam": 371, kamp: 2854, ampu: 1138, mpus: 3362, "pus ": 3977, " kamp": 373, kampu: 2855, ampus: 1139, "mpus ": 3363, " mal": 476, mala: 3215, alam: 1069, "lam ": 3037, " mala": 477, malam: 3216, "alam ": 1070, " ca": 136, cat: 1539, tat: 4556, " cat": 143, cata: 1540, atat: 1306, "tat ": 4557, " cata": 144, catat: 1541, "atat ": 1307, ve: 4966, " ev": 238, eve: 2186, ven: 4967, "nt ": 3582, " eve": 241, even: 2187, vent: 4968, "ent ": 2010, " even": 242, event: 2188, "vent ": 4969, elas: 1886, "asa ": 1265, selas: 4332, elasa: 1888, "lasa ": 3056, "set ": 4359, " set ": 709, ali: 1082, lin: 3111, wali: 4996, alin: 1089, "lin ": 3112, dwali: 1762, walin: 4997, "alin ": 1090, dak: 1596, aka: 1033, ndak: 3439, daka: 1598, akan: 1036, endak: 1966, ndaka: 3440, dakan: 1599, "akan ": 1037, sim: 4388, imp: 2616, " sim": 717, simp: 4389, impa: 2617, mpan: 3346, " simp": 718, simpa: 4390, impan: 2618, "mpan ": 3347, rv: 4240, va: 4959, ese: 2131, ser: 4348, erv: 2114, rva: 4241, vas: 4963, " res": 638, rese: 4062, eser: 2134, serv: 4351, erva: 2115, rvas: 4242, vasi: 4964, " rese": 640, reser: 4064, eserv: 2136, serva: 4352, ervas: 2116, rvasi: 4243, "vasi ": 4965, " wa": 853, wak: 4991, akt: 1054, ktu: 2993, " wak": 854, wakt: 4992, aktu: 1057, "ktu ": 2994, " wakt": 855, waktu: 4993, "aktu ": 1058, bl: 1473, " bl": 113, blo: 1474, " blo": 114, blok: 1475, "lok ": 3138, " blok": 115, "blok ": 1476, pas: 3846, " pas": 564, pasa: 3847, sang: 4277, " pasa": 565, pasan: 3848, asang: 1268, "sang ": 4278, "bah ": 1367, "mbah ": 3242, ut: 4932, rut: 4237, uti: 4939, " rut": 657, ruti: 4238, utin: 4943, " ruti": 658, rutin: 4239, "utin ": 4944, " ul": 828, " ula": 829, " ulan": 830, ulang: 4826, " ad": 12, " ada": 13, " ada ": 14, uki: 4807, suki: 4468, ukin: 4808, asuki: 1289, sukin: 4469, "ukin ": 4809, erk: 2074, rka: 4126, derk: 1642, erka: 2075, rkan: 4129, nderk: 3448, derka: 1643, erkan: 2077, "rkan ": 4130, go: 2359, gl: 2350, " go": 273, goo: 2361, oog: 3750, ogl: 3667, gle: 2352, "le ": 3074, " goo": 274, goog: 2362, oogl: 3751, ogle: 3668, "gle ": 2353, " goog": 275, googl: 2363, oogle: 3752, "ogle ": 3669, nti: 3599, pent: 3888, enti: 2014, ntin: 3601, " pent": 578, penti: 3889, entin: 2015, nting: 3602, sl: 4419, ot: 3798, " sl": 724, slo: 4420, lot: 3149, "ot ": 3799, " slo": 725, slot: 4421, "lot ": 3150, " slot": 726, "slot ": 4422, gatk: 2274, " inga": 322, ngatk: 3486, gatka: 2275, " le": 443, lew: 3092, ewa: 2196, wat: 5005, " lew": 450, lewa: 3093, ewat: 2197, "wat ": 5006, " lewa": 451, lewat: 3094, "ewat ": 2198, ht: 2463, tm: 4651, ml: 3323, " ht": 311, htm: 2464, tml: 4652, "ml ": 3324, " htm": 312, html: 2465, "tml ": 4653, " html": 313, "html ": 2466, ig: 2527, dig: 1671, igi: 2531, git: 2336, tal: 4527, " dig": 191, digi: 1674, igit: 2532, gita: 2337, ital: 2740, "tal ": 4528, " digi": 193, digit: 1675, igita: 2533, gital: 2338, "ital ": 2741, rn: 4157, arn: 1247, rna: 4158, " war": 856, warn: 5003, arna: 1248, "rna ": 4159, " warn": 857, warna: 5004, "arna ": 1249, bir: 1462, iru: 2710, " bir": 109, biru: 1463, "iru ": 2711, " biru": 110, "biru ": 1464, "gu ": 2375, " ung": 834, ungu: 4883, "ngu ": 3523, " ungu": 835, "ungu ": 4884, " 1": 0, "1e": 887, e4: 1765, "40": 891, "0a": 884, " 1e": 1, "1e4": 888, e40: 1766, "40a": 892, "0af": 885, " 1e4": 2, "1e40": 889, e40a: 1767, "40af": 893, "0af ": 886, " 1e40": 3, "1e40a": 890, e40af: 1768, "40af ": 894, rw: 4245, erw: 2118, rwa: 4246, berw: 1434, erwa: 2119, rwar: 4247, " berw": 95, berwa: 1435, erwar: 2120, rwarn: 4248, hi: 2435, ij: 2547, " hi": 299, hij: 2436, ija: 2548, jau: 2788, " hij": 300, hija: 2437, ijau: 2549, "jau ": 2789, " hija": 301, hijau: 2438, "ijau ": 2550, mer: 3293, rah: 3995, " mer": 498, mera: 3294, erah: 2037, "rah ": 3996, " mera": 499, merah: 3295, "erah ": 2038, hala: 2399, " hala": 286, halam: 2400, alama: 1071, laman: 3039, tema: 4573, "ema ": 1915, " tema": 769, "tema ": 4574, nim: 3535, mini: 3311, inim: 2662, nima: 3536, imal: 2600, mali: 3217, alis: 1091, " mini": 504, minim: 3312, inima: 2663, nimal: 3537, imali: 2601, malis: 3218, "alis ": 1092, gay: 2276, " gay": 266, gaya: 2277, " gaya": 267, "gaya ": 2278, bert: 1432, " bert": 94, berte: 1433, rtema: 4210, rh: 4080, sed: 4311, ede: 1809, erh: 2054, rha: 4081, " sed": 685, sede: 4312, eder: 1810, derh: 1640, erha: 2055, rhan: 4082, hana: 2407, "ana ": 1144, " sede": 686, seder: 4313, ederh: 1811, derha: 1641, erhan: 2056, rhana: 4083, "hana ": 2408, pl: 3927, mpl: 3354, pla: 3928, ate: 1310, "te ": 4563, empl: 1940, mpla: 3355, plat: 3929, late: 3064, "ate ": 1311, templ: 4578, empla: 1941, mplat: 3356, plate: 3930, "late ": 3065, art: 1251, rtu: 4213, kart: 2869, artu: 1252, "rtu ": 4214, " kart": 378, kartu: 2870, "artu ": 1253, " or": 547, any: 1193, nye: 3637, "ye ": 5040, " ora": 548, rany: 4010, anye: 1196, "nye ": 3638, " oran": 549, orany: 3773, ranye: 4012, "anye ": 1197, hit: 2447, " hit": 306, hita: 2448, itam: 2743, "tam ": 4534, " hita": 307, hitam: 2449, "itam ": 2744, " n": 515, nu: 3620, " nu": 534, nua: 3621, ans: 1180, nsa: 3574, " nua": 535, nuan: 3622, uans: 4741, ansa: 1181, "nsa ": 3575, " nuan": 536, nuans: 3623, uansa: 4742, "ansa ": 1182, nc: 3421, anc: 1147, nca: 3422, can: 1527, ranc: 4005, anca: 1148, ncan: 3423, cang: 1528, " ranc": 628, ranca: 4006, ancan: 1149, ncang: 3424, "cang ": 1529, we: 5007, " we": 858, web: 5008, "eb ": 1779, " web": 859, "web ": 5009, " web ": 860, nl: 3559, ne: 3458, onl: 3732, nli: 3560, ine: 2640, "ne ": 3459, " onl": 542, onli: 3733, nlin: 3561, line: 3113, "ine ": 2641, " onli": 543, onlin: 3734, nline: 3562, "line ": 3114, sit: 4405, itu: 2752, tus: 4717, " sit": 722, situ: 4406, itus: 2754, "tus ": 4718, " situ": 723, situs: 4407, "itus ": 2755, rta: 4204, pese: 3912, sert: 4349, erta: 2104, "rta ": 4205, " pese": 591, peser: 3913, esert: 2135, serta: 4350, "erta ": 2105, nv: 3629, io: 2686, inv: 2680, nvi: 3630, vit: 4981, tio: 4640, ion: 2687, " inv": 329, invi: 2681, nvit: 3631, vita: 4982, itat: 2745, tati: 4558, atio: 1321, tion: 4641, "ion ": 2688, " invi": 330, invit: 2682, nvita: 3632, vitat: 4983, itati: 2746, tatio: 4559, ation: 1322, "tion ": 4642, kini: 2934, inin: 2664, ikini: 2570, kinin: 2935, "inin ": 2665, uh: 4789, but: 1515, utu: 4951, tuh: 4700, "uh ": 4790, " but": 132, butu: 1517, utuh: 4952, "tuh ": 4701, " butu": 133, butuh: 1518, "utuh ": 4953, dal: 1600, " dal": 159, dala: 1601, " dala": 160, dalam: 1603, ben: 1415, " ben": 87, bent: 1416, entu: 2016, " bent": 88, bentu: 1417, entuk: 2018, ene: 1972, ner: 3460, " gen": 271, gene: 2290, ener: 1973, nera: 3461, erat: 2043, rate: 4025, " gene": 272, gener: 2291, enera: 1974, nerat: 3462, erate: 2044, "rate ": 4026, " e ": 226, st: 4447, " po": 600, ost: 3795, ste: 4448, " pos": 603, post: 3951, oste: 3796, ster: 4449, "ter ": 4589, " post": 604, poste: 3952, oster: 3797, "ster ": 4450, leg: 3078, ega: 1832, eleg: 1893, lega: 3079, egan: 1833, " eleg": 232, elega: 1894, legan: 3080, "egan ": 1834, rs: 4190, sv: 4495, vp: 4986, " rs": 649, rsv: 4200, svp: 4496, "vp ": 4987, " rsv": 650, rsvp: 4201, "svp ": 4497, " rsvp": 651, "rsvp ": 4202, ib: 2500, dib: 1663, ibu: 2505, " dib": 186, dibu: 1666, ibua: 2507, " dibu": 188, dibua: 1667, ibuat: 2508, gn: 2354, sig: 4378, ign: 2534, "gn ": 2355, desi: 1649, esig: 2139, sign: 4379, "ign ": 2535, " desi": 178, desig: 1650, esign: 2140, "sign ": 4380, ami: 1126, mis: 3315, kami: 2851, amis: 1130, "mis ": 3316, " kami": 372, kamis: 2853, "amis ": 1131, and: 1150, ndi: 3449, land: 3044, andi: 1155, ndin: 3451, " land": 434, landi: 3045, andin: 1157, nding: 3452, "ge ": 2280, page: 3826, "age ": 966, " page": 555, "page ": 3827, " ub": 817, " uba": 818, " ubah": 819, "ubah ": 4760, nja: 3546, menj: 3289, enja: 2002, njad: 3547, "adi ": 938, " menj": 496, menja: 3290, enjad: 2003, njadi: 3548, "jadi ": 2773, "ti ": 4616, " gan": 262, gant: 2264, anti: 1186, "nti ": 3600, " gant": 263, ganti: 2265, "anti ": 1187, mn: 3328, amn: 1132, mny: 3329, jamn: 2781, amny: 1133, mnya: 3330, " jamn": 348, jamny: 2782, amnya: 1134, "mnya ": 3331, ln: 3128, aln: 1098, lny: 3129, galn: 2255, alny: 1099, lnya: 3130, ggaln: 2303, galny: 2256, alnya: 1100, "lnya ": 3131, uln: 4835, duln: 1751, ulny: 4836, uduln: 4783, dulny: 1752, ulnya: 4837, asin: 1276, kasin: 2876, asiny: 1277, cab: 1521, aba: 902, " cab": 137, caba: 1522, aban: 903, bang: 1383, " caba": 138, caban: 1523, abang: 905, "bang ": 1384, " ut": 843, uta: 4934, " uta": 844, utam: 4935, tama: 4535, " utam": 845, utama: 4936, "tama ": 4536, pene: 3876, neri: 3463, " pene": 575, pener: 3877, eneri: 1975, nerim: 3464, " ed": 227, edi: 1812, dit: 1710, "it ": 2736, " edi": 228, edit: 1813, "dit ": 1711, " edit": 229, "edit ": 1814, tar: 4548, " lat": 438, lata: 3062, atar: 1302, "tar ": 4549, " lata": 439, latar: 3063, "atar ": 1303, rnan: 4160, nany: 3405, anya: 1194, arnan: 1250, rnany: 4161, nanya: 3406, "anya ": 1195, eman: 1918, many: 3221, teman: 4575, emany: 1920, manya: 3222, rb: 4027, erb: 2045, rba: 4028, rui: 4227, perb: 3893, erba: 2046, rbar: 4031, arui: 1258, "rui ": 4228, " perb": 581, perba: 3894, erbar: 2048, rbaru: 4032, barui: 1400, "arui ": 1259, kor: 2966, rek: 4044, eks: 1868, ksi: 2984, " kor": 418, kore: 2967, orek: 3779, reks: 4046, eksi: 1870, "ksi ": 2985, " kore": 419, korek: 2968, oreks: 3780, reksi: 4047, "eksi ": 1871, tom: 4667, omb: 3701, mbo: 3258, bol: 1478, "ol ": 3692, " tom": 798, tomb: 4668, ombo: 3704, mbol: 3259, "bol ": 1479, " tomb": 799, tombo: 4669, ombol: 3705, "mbol ": 3260, " sun": 739, sunt: 4482, unti: 4888, " sunt": 740, sunti: 4483, untin: 4889, tad: 4508, " tad": 753, tadi: 4509, " tadi": 754, "tadi ": 4510, mpatn: 3350, "c ": 1519, " c ": 135, " mu": 512, mul: 3377, lai: 3025, " mul": 513, mula: 3378, ulai: 4822, "lai ": 3026, " mula": 514, mulai: 3379, "ulai ": 4823, nn: 3563, inn: 2669, nny: 3564, ainn: 1016, inny: 2670, nnya: 3565, sainn: 4259, ainny: 1017, innya: 2671, "nnya ": 3566, leb: 3075, ebi: 1788, bih: 1443, " leb": 444, lebi: 3076, ebih: 1789, "bih ": 1444, " lebi": 445, lebih: 3077, "ebih ": 1790, ea: 1769, " he": 296, hea: 2426, ead: 1770, ade: 934, ern: 2091, rny: 4165, " hea": 297, head: 2427, eade: 1771, ader: 935, dern: 1644, erny: 2094, rnya: 4166, " head": 298, heade: 2428, eader: 1772, adern: 936, derny: 1645, ernya: 2095, "rnya ": 4167, hap: 2412, apu: 1217, " hap": 289, hapu: 2413, apus: 1218, " hapu": 290, hapus: 2414, "apus ": 1219, dar: 1612, " dar": 165, dari: 1616, " dari": 166, "dari ": 1617, umn: 4856, lumn: 3171, umny: 4857, elumn: 1908, lumny: 3172, umnya: 4858, bai: 1375, aik: 1001, "ki ": 2928, rbai: 4029, baik: 1376, aiki: 1002, "iki ": 2567, erbai: 2047, rbaik: 4030, baiki: 1377, "aiki ": 1003, ann: 1177, gann: 2262, anny: 1178, ngann: 3483, ganny: 2263, annya: 1179, lig: 3104, igu: 2536, gus: 2389, ekal: 1853, kali: 2846, alig: 1085, ligu: 3105, igus: 2537, "gus ": 2390, sekal: 4322, ekali: 1854, kalig: 2848, aligu: 1086, ligus: 3106, "igus ": 2538, mud: 3374, udi: 4776, dia: 1658, kemu: 2902, emud: 1947, mudi: 3375, udia: 4778, dian: 1661, "ian ": 2486, " kemu": 395, kemud: 2903, emudi: 1948, mudia: 3376, udian: 4779, "dian ": 1662, " ser": 703, " sert": 704, rus: 4232, teru: 4602, erus: 2112, "rus ": 4233, " teru": 782, terus: 4603, "erus ": 2113, " pl": 597, plu: 3931, " plu": 598, plus: 3932, "lus ": 3183, " plus": 599, "plus ": 3933, uann: 4739, huann: 2471, uanny: 4740, taln: 4531, italn: 2742, talny: 4532, lia: 3096, alia: 1083, lian: 3099, kalia: 2847, alian: 1084, "lian ": 3100, ug: 4784, jug: 2815, uga: 4785, "ga ": 2242, " jug": 357, juga: 2816, "uga ": 4786, " juga": 358, "juga ": 2817, hr: 2461, " hr": 309, "hr ": 2462, " hr ": 310, pak: 3832, kai: 2833, " pak": 557, paka: 3834, akai: 1034, "kai ": 2834, " paka": 559, pakai: 3835, "akai ": 1035, ahas: 983, hasa: 2421, " baha": 72, bahas: 1370, ahasa: 984, "hasa ": 2422, " san": 670, sant: 4279, " sant": 671, santa: 4280, "eman ": 1919, eke: 1859, seke: 4324, ekel: 1860, kela: 2893, " seke": 693, sekel: 4325, ekela: 1861, kelas: 2894, "elas ": 1887, eca: 1797, seca: 4307, ecar: 1798, " seca": 683, secar: 4308, ecara: 1799, of: 3662, fe: 2206, rof: 4172, ofe: 3663, fes: 2210, sio: 4399, nal: 3398, prof: 3960, rofe: 4173, ofes: 3664, fesi: 2211, esio: 2141, sion: 4400, iona: 2689, onal: 3718, "nal ": 3399, " prof": 610, profe: 3961, rofes: 4174, ofesi: 3665, fesio: 2212, esion: 2142, siona: 4401, ional: 2690, "onal ": 3719, bap: 1388, " bap": 78, bapa: 1389, apak: 1202, "pak ": 3833, " bapa": 79, bapak: 1390, "apak ": 1203, " an": 40, " and": 42, "ndi ": 3450, " andi": 43, "andi ": 1156, " je": 351, jel: 2798, " jel": 352, jela: 2799, " jela": 353, jelas: 2800, " pak ": 558, bud: 1505, " bud": 126, budi: 1506, "udi ": 4777, " budi": 127, "budi ": 1507, "o ": 3639, alo: 1101, "lo ": 3133, halo: 2403, "alo ": 1102, " halo": 288, "halo ": 2404, aut: 1338, uto: 4945, omi: 3706, mia: 3298, "ia ": 2479, " aut": 61, auto: 1339, utom: 4948, tomi: 4670, omia: 3707, "mia ": 3299, " auto": 62, autom: 1341, utomi: 4949, tomia: 4671, "omia ": 3708, hai: 2396, " hai": 283, "hai ": 2397, " hai ": 284, " na": 516, nam: 3400, " nam": 519, nama: 3401, " nama": 520, "nama ": 3402, nk: 3553, " th": 786, tha: 4609, ank: 1174, nks: 3557, "ks ": 2977, " tha": 787, than: 4610, hank: 2410, anks: 1175, "nks ": 3558, " than": 788, thank: 4611, hanks: 2411, "anks ": 1176, " x": 869, xx: 5023, " xx": 871, xxx: 5025, "xx ": 5024, " xxx": 873, xxxx: 5027, "xxx ": 5026, " xxxx": 874, "xxxx ": 5028, lau: 3068, kala: 2842, alau: 1077, "lau ": 3069, " kala": 368, kalau: 2843, "alau ": 1078, dos: 1731, ose: 3792, " dos": 218, dose: 1732, osen: 3793, "sen ": 4341, " dose": 219, dosen: 1733, "osen ": 3794, rmis: 4152, misi: 3317, ermis: 2088, rmisi: 4153, "misi ": 3318, uj: 4793, tuj: 4702, uju: 4797, " tuj": 809, tuju: 4703, ujua: 4798, juan: 2810, " tuju": 810, tujua: 4704, ujuan: 4799, "juan ": 2811, id: 2513, tid: 4621, ida: 2514, " tid": 790, tida: 4622, idak: 2515, "dak ": 1597, " tida": 791, tidak: 4623, "idak ": 2516, "ir ": 2696, " had": 281, "dir ": 1701, " hadi": 282, "adir ": 942, "min ": 3304, " min ": 502, ani: 1169, nit: 3541, iti: 2749, tia: 4617, " pan": 560, pani: 3841, anit: 1170, niti: 3543, itia: 2750, "tia ": 4618, " pani": 561, panit: 3842, aniti: 1171, nitia: 3544, "itia ": 2751, mengi: 3285, kak: 2839, " kak": 365, "kak ": 2840, " kak ": 366, sint: 4395, " sint": 721, sinta: 4396, lur: 3179, uru: 4912, ruh: 4225, selu: 4333, elur: 1911, luru: 3180, uruh: 4913, "ruh ": 4226, " selu": 697, selur: 4334, eluru: 1912, luruh: 3181, "uruh ": 4914, ggo: 2306, got: 2364, ota: 3800, " ang": 44, nggo: 3498, ggot: 2307, gota: 2365, "ota ": 3801, " angg": 45, anggo: 1165, nggot: 3499, ggota: 2308, "gota ": 2366, "mas ": 3229, " mas ": 479, dim: 1690, " dim": 202, dima: 1691, imas: 2603, " dima": 203, dimas: 1692, "imas ": 2604, " bu ": 123, " ri": 646, " rin": 647, rina: 4104, "ina ": 2630, " rina": 648, "rina ": 4105, iba: 2502, bat: 1401, diba: 1664, ibat: 2503, bata: 1402, atal: 1297, talk: 4529, " diba": 187, dibat: 1665, ibata: 2504, batal: 1403, atalk: 1298, talka: 4530, " ib": 315, " ibu": 316, "ibu ": 2506, " ibu ": 317, pal: 3836, epal: 2027, pala: 3837, "ala ": 1066, kepal: 2907, epala: 2028, "pala ": 3838, iv: 2760, div: 1715, ivi: 2761, " div": 211, divi: 1716, ivis: 2762, " divi": 212, divis: 1717, ivisi: 2764, imi: 2610, rimi: 4098, imin: 2611, irimi: 2704, rimin: 4099, "imin ": 2612, " dik": 198, diki: 1685, ikir: 2571, " diki": 199, dikir: 1686, ikiri: 2572, " al": 34, " ala": 35, " alam": 36, "mi ": 3297, "ami ": 1127, "kami ": 2852, embi: 1928, mbim: 3254, pembi: 3868, embim: 1929, mbimb: 3255, "bing ": 1458, eto: 2172, seto: 4364, etor: 2173, " seto": 712, setor: 4365, "etor ": 2174, mak: 3208, " mak": 473, maka: 3209, akas: 1038, " maka": 474, makas: 3210, akasi: 1039, " lam": 431, amar: 1119, mara: 3224, " lama": 432, lamar: 3040, amara: 1120, maran: 3225, mag: 3196, aga: 958, " mag": 471, maga: 3197, agan: 961, gang: 2259, " maga": 472, magan: 3198, agang: 962, "gang ": 2260, tand: 4541, anda: 1152, " tand": 762, tanda: 4542, "anda ": 1153, tanga: 4545, nad: 3387, " nad": 517, nada: 3388, " nada": 518, "nada ": 3389, ram: 3999, mah: 3199, " ram": 625, rama: 4e3, amah: 1113, "mah ": 3200, " rama": 626, ramah: 4001, "amah ": 1114, kn: 2949, ekn: 1865, kny: 2950, jekn: 2796, ekny: 1866, knya: 2951, bjekn: 1472, jekny: 2797, eknya: 1867, "knya ": 2952, nag: 3390, enag: 1953, nagi: 3391, penag: 3872, enagi: 1954, nagih: 3392, ris: 4111, eris: 2065, risi: 4114, " beri": 90, beris: 1424, erisi: 2066, "risi ": 4115, kuma: 3003, gkuma: 2349, kuman: 3004, ili: 2585, aili: 1006, ilin: 2586, maili: 3205, ailin: 1007, "ilin ": 2587, lt: 3153, ons: 3735, nsu: 3578, sul: 4472, ult: 4838, lta: 3154, kons: 2957, onsu: 3736, nsul: 3579, sult: 4473, ulta: 4839, ltas: 3155, tasi: 4554, " kons": 414, konsu: 2958, onsul: 3737, nsult: 3580, sulta: 4474, ultas: 4840, ltasi: 3156, "tasi ": 4555, aj: 1020, gaj: 2248, aju: 1026, ngaj: 3478, gaju: 2251, ajua: 1027, penga: 3879, engaj: 1979, ngaju: 3480, gajua: 2252, ajuan: 1028, cu: 1576, " cu": 154, cut: 1581, " cut": 155, cuti: 1582, "uti ": 4940, " cuti": 156, "cuti ": 1583, db: 1623, ck: 1554, " fe": 247, fee: 2207, eed: 1821, edb: 1806, dba: 1624, bac: 1355, ack: 923, "ck ": 1555, " fee": 248, feed: 2208, eedb: 1822, edba: 1807, dbac: 1625, back: 1356, "ack ": 924, " feed": 249, feedb: 2209, eedba: 1823, edbac: 1808, dback: 1626, "back ": 1357, " ng": 526, gab: 2243, " nga": 527, ngab: 3476, gaba: 2244, abar: 906, bari: 1395, " ngab": 528, ngaba: 3477, gabar: 2245, abari: 907, barin: 1397, pai: 3830, samp: 4271, ampa: 1136, mpai: 3344, "pai ": 3831, " samp": 669, sampa: 4272, ampai: 1137, "mpai ": 3345, get: 2295, inge: 2651, nget: 3491, geti: 2296, " inge": 323, inget: 2652, ngeti: 3492, getin: 2297, "etin ": 2170, ic: 2509, dic: 1668, ica: 2510, " dic": 189, dica: 1669, icat: 2511, " dica": 190, dicat: 1670, icata: 2512, meni: 3287, enit: 1999, "nit ": 3542, " meni": 495, menit: 3288, "enit ": 2e3, pin: 3919, " pin": 595, pind: 3921, inda: 2636, ndah: 3435, dahk: 1592, " pind": 596, pinda: 3922, indah: 2637, ndahk: 3436, dahka: 1593, sc: 4289, ch: 1548, esc: 2128, sch: 4290, che: 1549, hed: 2429, ule: 4827, resc: 4060, esch: 2129, sche: 4291, ched: 1550, hedu: 2430, edul: 1816, dule: 1749, "ule ": 4828, " resc": 639, resch: 4061, esche: 2130, sched: 4292, chedu: 1551, hedul: 2431, edule: 1817, "dule ": 1750, dai: 1594, ndai: 3437, "dai ": 1595, andai: 1154, "ndai ": 3438, jan: 2783, " jan": 349, jang: 2784, " jang": 350, janga: 2785, lup: 3176, upa: 4894, "pa ": 3821, " lup": 463, lupa: 3177, "upa ": 4895, " lupa": 464, "lupa ": 3178, "ap ": 1199, seti: 4362, etia: 2167, tiap: 4619, "iap ": 2490, " seti": 711, setia: 4363, etiap: 2168, "tiap ": 4620, "ggu ": 2310, "nggu ": 3501, seh: 4317, " seh": 689, seha: 4318, ehar: 1848, " seha": 690, sehar: 4319, ehari: 1849, cal: 1524, " cal": 139, cale: 1525, ndar: 3443, "dar ": 1613, " cale": 140, calen: 1526, lenda: 3088, endar: 1967, "ndar ": 3444, dl: 1720, dea: 1629, adl: 945, dli: 1721, " dea": 170, dead: 1630, eadl: 1773, adli: 946, dlin: 1722, " dead": 171, deadl: 1631, eadli: 1774, adlin: 947, dline: 1723, bare: 1393, reng: 4056, "eng ": 1977, " bare": 81, baren: 1394, areng: 1234, "reng ": 4057, nas: 3413, " nas": 523, nasi: 3414, asio: 1278, " nasi": 524, nasio: 3416, asion: 1279, buk: 1508, uka: 4802, "ka ": 2826, " buk": 128, buka: 1509, "uka ": 4803, " buka": 129, "buka ": 1510, ers: 2096, rsa: 4191, bers: 1430, ersa: 2097, rsam: 4192, " bers": 93, bersa: 1431, ersam: 2098, rsama: 4193, kr: 2969, kea: 2883, eak: 1775, akr: 1048, kra: 2970, " kea": 383, keak: 2884, eakr: 1776, akra: 1049, krab: 2971, raba: 3987, "ban ": 1382, " keak": 384, keakr: 2885, eakra: 1777, akrab: 1050, kraba: 2972, raban: 3988, "aban ": 904, wi: 5010, " wi": 861, wis: 5013, isu: 2732, " wis": 864, wisu: 5014, isud: 2733, "uda ": 4773, " wisu": 865, wisud: 5015, isuda: 2734, "suda ": 4464, ji: 2801, aji: 1023, jia: 2803, gaji: 2249, ajia: 1024, jian: 2804, ngaji: 3479, gajia: 2250, ajian: 1025, "jian ": 2805, reu: 4069, eun: 2179, uni: 4885, " reu": 642, reun: 4070, euni: 2180, "uni ": 4886, " reun": 643, reuni: 4071, "euni ": 2181, kata: 2879, atan: 1299, "tan ": 4540, " angk": 46, angka: 1167, gkata: 2345, katan: 2880, "atan ": 1300, " ar": 48, " ari": 49, aris: 1245, risa: 4112, isan: 2716, " aris": 50, arisa: 1246, risan: 4113, "isan ": 2717, rg: 4076, lua: 3159, uar: 4745, arg: 1235, rga: 4077, kelu: 2897, elua: 1904, luar: 3160, uarg: 4746, arga: 1236, "rga ": 4078, " kelu": 392, kelua: 2898, eluar: 1905, luarg: 3161, uarga: 4747, "arga ": 1237, hun: 2472, " tah": 757, ahun: 991, "hun ": 2473, " tahu": 758, tahun: 4518, "ahun ": 992, rni: 4162, kah: 2830, pern: 3901, erni: 2092, rnik: 4163, nika: 3533, ikah: 2557, kaha: 2831, " pern": 585, perni: 3902, ernik: 2093, rnika: 4164, nikah: 3534, ikaha: 2558, kahan: 2832, pel: 3860, lun: 3173, unc: 4872, ncu: 3426, cur: 1578, " pel": 568, pelu: 3862, elun: 1909, lunc: 3174, uncu: 4873, ncur: 3427, cura: 1579, uran: 4904, " pelu": 569, pelun: 3863, elunc: 1910, luncu: 3175, uncur: 4874, ncura: 3428, curan: 1580, "uran ": 4905, od: 3656, rod: 4169, odu: 3659, duk: 1745, prod: 3958, rodu: 4170, oduk: 3660, "duk ": 1746, " prod": 609, produ: 3959, roduk: 4171, "oduk ": 3661, fa: 2200, ly: 3186, "y ": 5030, " fa": 244, fam: 2201, mil: 3300, ily: 2594, "ly ": 3187, " fam": 245, fami: 2202, amil: 1128, mily: 3301, "ily ": 2595, " fami": 246, famil: 2203, amily: 1129, "mily ": 3302, luc: 3164, ucu: 4769, "cu ": 1577, " luc": 461, lucu: 3165, "ucu ": 4770, " lucu": 462, "lucu ": 3166, sy: 4498, yu: 5046, " sy": 748, syu: 4499, yuk: 5047, kur: 3009, " syu": 749, syuk: 4500, yuku: 5048, ukur: 4816, kura: 3010, " syuk": 750, syuku: 4501, yukur: 5049, ukura: 4817, kuran: 3011, sm: 4423, esm: 2146, smi: 4424, resm: 4065, esmi: 2147, "smi ": 4425, " resm": 641, resmi: 4066, "esmi ": 2148, ss: 4443, dre: 1739, ess: 2152, ssc: 4444, sco: 4293, cod: 1566, ode: 3657, "de ": 1628, " dre": 223, dres: 1740, ress: 4067, essc: 2153, ssco: 4445, scod: 4294, code: 1567, "ode ": 3658, " dres": 224, dress: 1741, ressc: 4068, essco: 2154, sscod: 4446, scode: 4295, "code ": 1568, rum: 4229, " rum": 655, ruma: 4230, umah: 4844, " ruma": 656, rumah: 4231, "umah ": 4845, ink: 2666, nka: 3554, aink: 1014, inka: 2667, nkan: 3555, saink: 4258, ainka: 1015, inkan: 2668, "nkan ": 3556, mpe: 3351, impe: 2619, mpel: 3352, "pel ": 3861, simpe: 4391, impel: 2620, "mpel ": 3353, inf: 2642, nfo: 3469, "fo ": 2224, " inf": 319, info: 2643, "nfo ": 3470, " info": 320, "info ": 2644, bia: 1440, iar: 2495, " bia": 99, biar: 1441, "iar ": 2496, " biar": 100, "biar ": 1442, bag: 1359, gia: 2321, " bag": 68, bagi: 1362, agia: 971, gian: 2322, " bagi": 69, bagia: 1363, agian: 972, "gian ": 2323, " sal": 665, sala: 4265, " sala": 666, salam: 4267, mbu: 3261, embu: 1930, mbuk: 3262, ukan: 4804, kany: 2860, pembu: 3869, embuk: 1931, mbuka: 3263, bukan: 1511, ukany: 4806, kanya: 2861, lim: 3108, alim: 1087, lima: 3109, imat: 2605, " kali": 370, kalim: 2849, alima: 1088, limat: 3110, "imat ": 2606, iln: 2591, ailn: 1010, ilny: 2592, mailn: 3207, ailny: 1011, ilnya: 2593, esu: 2155, sua: 4456, uai: 4729, sesu: 4356, esua: 2156, suai: 4457, "uai ": 4730, " sesu": 707, sesua: 4357, esuai: 2157, "suai ": 4458, ty: 4719, yp: 5043, " ty": 813, typ: 4721, ypo: 5044, "po ": 3939, " typ": 814, typo: 4722, "ypo ": 5045, " typo": 815, "typo ": 4723, fon: 2228, ntn: 3603, " fon": 256, font: 2229, ontn: 3743, ntny: 3604, " font": 257, fontn: 2230, ontny: 3744, ntnya: 3605, rla: 4135, terl: 4598, erla: 2079, rlal: 4136, " terl": 780, terla: 4599, erlal: 2080, rlalu: 4137, amai: 1115, "mai ": 3202, ramai: 4002, "amai ": 1116, pn: 3934, enu: 2019, nut: 3626, tup: 4711, upn: 4898, pny: 3935, penu: 3890, enut: 2020, nutu: 3627, utup: 4954, tupn: 4712, upny: 4899, pnya: 3936, " penu": 579, penut: 3891, enutu: 2021, nutup: 3628, utupn: 4955, tupny: 4713, upnya: 4900, "pnya ": 3937, caran: 1538, arany: 1227, ranya: 4011, una: 4867, suna: 4480, unan: 4870, usuna: 4931, sunan: 4481, "unan ": 4871, kg: 2919, ou: 3805, "d ": 1584, ckg: 1556, kgr: 2920, gro: 2371, rou: 4184, oun: 3806, "nd ": 3430, " bac": 66, ackg: 925, ckgr: 1557, kgro: 2921, grou: 2372, roun: 4185, ound: 3807, "und ": 4876, " back": 67, backg: 1358, ackgr: 926, ckgro: 1558, kgrou: 2922, groun: 2373, round: 4186, "ound ": 3808, lag: 3020, " lag": 427, lagi: 3021, " lagi": 428, "lagi ": 3022, no: 3567, " no": 529, nom: 3568, omo: 3709, mor: 3340, " nom": 530, nomo: 3569, omor: 3710, "mor ": 3341, " nomo": 531, nomor: 3570, "omor ": 3711, tak: 4523, onta: 3739, ntak: 3589, "tak ": 4524, konta: 2960, ontak: 3740, "ntak ": 3590, sup: 4484, pay: 3855, " sup": 741, supa: 4485, upay: 4896, paya: 3856, " supa": 742, supay: 4486, upaya: 4897, "paya ": 3857, kab: 2827, " kab": 363, kaba: 2828, " kaba": 364, kabar: 2829, "bari ": 1396, " it": 335, " itu": 336, "itu ": 2753, " itu ": 337, ilk: 2588, ailk: 1008, ilka: 2589, mailk: 3206, ailka: 1009, ilkan: 2590, tl: 4650, " can": 141, " an ": 41, "to ": 4659, " to ": 795, penge: 3880, sak: 4260, aki: 1045, kit: 2939, " sak": 663, saki: 4261, akit: 1046, "kit ": 2940, " saki": 664, sakit: 4262, "akit ": 1047, log: 3134, ogo: 3670, "go ": 2360, " log": 454, logo: 3135, "ogo ": 3671, " logo": 455, "logo ": 3136, ton: 4672, one: 3722, " ton": 801, tone: 4673, "one ": 3723, " tone": 802, "tone ": 4674, " aj": 21, aja: 1021, " aja": 22, "aja ": 1022, " aja ": 23, " v": 848, " vi": 849, via: 4971, " via": 850, "via ": 4972, " via ": 851, oi: 3680, "ce ": 1543, "se ": 4297, kun: 3007, akun: 1061, "kun ": 3008, " akun": 33, "akun ": 1062, mel: 3268, " ny": 537, " nya": 538, " nya ": 539, "ay ": 1347, gir: 2333, ngir: 3511, giri: 2334, iman: 2602, engir: 1990, ngiri: 3512, girim: 2335, riman: 4097, ite: 2747, "ite ": 2748, " fi": 250, fil: 2214, ile: 2583, " fil": 251, file: 2215, "ile ": 2584, " file": 252, "file ": 2216, pre: 3954, " pre": 606, pres: 3955, esen: 2132, sent: 4346, ntas: 3593, " pres": 607, prese: 3956, resen: 4063, esent: 2133, senta: 4347, entas: 2013, ntasi: 3594, ast: 1283, if: 2525, tif: 4624, ifi: 2526, tifi: 4625, ikas: 2561, ikasi: 2562, " dit": 208, gani: 2261, datan: 1622, atang: 1301, ump: 4859, pul: 3975, gump: 2380, umpu: 4860, mpul: 3361, ngump: 3525, gumpu: 2381, umpul: 4861, tug: 4697, gas: 2268, " tug": 807, tuga: 4698, ugas: 4787, "gas ": 2269, " tuga": 808, tugas: 4699, "ugas ": 4788, " bs": 119, bsk: 1491, "sk ": 4409, " bsk": 120, "bsk ": 1492, " bsk ": 121, tet: 4604, " sc": 674, " sch": 675, " sche": 676, " tar": 764, nte: 3595, rvi: 4244, " int": 327, inte: 2676, ervi: 2117, " inte": 328, fu: 2239, ts: 4690, uts: 4950, "mu ": 3368, " ket": 401, kete: 2915, "emu ": 1943, " kete": 402, "temu ": 4580, kap: 2862, "eh ": 1844, tap: 4547, api: 1209, "pi ": 3915, "api ": 1210, anj: 1172, nji: 3549, "ji ": 2802, janj: 2786, anji: 1173, janji: 2787, " li": 452, ist: 2729, str: 4454, tri: 4685, rik: 4089, istr: 2731, "rik ": 4090, tih: 4626, lati: 3066, atih: 1316, tiha: 4628, latih: 3067, atiha: 1317, tihan: 4629, " kela": 390, mbaha: 3243, ci: 1552, " ku": 420, nci: 3425, vite: 4984, nvite: 3633, "vite ": 4985, "tah ": 4515, ake: 1040, make: 3211, "ake ": 1041, " make": 475, "make ": 3212, " op": 544, ope: 3763, " ope": 545, open: 3764, " open": 546, " ho": 308, ihal: 2542, hin: 2442, hing: 2443, " din": 205, " lom": 458, lomb: 3142, omba: 3702, "mba ": 3240, " lomb": 459, lomba: 3143, "omba ": 3703, nak: 3395, anak: 1145, "rd ": 4034, ell: 1899, par: 3843, rty: 4215, "ty ": 4720, " par": 562, part: 3844, arty: 1254, "rty ": 4216, " part": 563, party: 3845, "arty ": 1255, " kur": 423, " kura": 424, urang: 4906, oc: 3652, coc: 1563, oco: 3653, cok: 1569, " coc": 150, coco: 1564, ocok: 3654, "cok ": 1570, " coco": 151, cocok: 1565, "ocok ": 3655, alah: 1067, salah: 4266, "alah ": 1068, sn: 4426, usn: 4925, sny: 4427, haru: 2418, arus: 1260, rusn: 4235, usny: 4926, snya: 4428, " haru": 293, harus: 2419, arusn: 1261, rusny: 4236, usnya: 4927, "snya ": 4429, hang: 2409, iga: 2528, diga: 1672, igan: 2529, " diga": 192, digan: 1673, igant: 2530, mun: 3383, tras: 4684, "and ": 1151, " ur": 840, " uru": 841, urus: 4915, " urus": 842, "urus ": 4916, semu: 4338, uany: 4743, " semu": 700, semua: 4339, muany: 3373, uanya: 4744, "pin ": 3920, " aka": 25, " akan": 26, gun: 2384, guna: 2385, unak: 4868, naka: 3396, gunak: 2386, unaka: 4869, nakan: 3397, engg: 1983, ggun: 2313, pengg: 3881, enggu: 1985, nggun: 3503, gguna: 2314, iku: 2573, kut: 3015, "ut ": 4933, erik: 2059, riku: 4091, ikut: 2574, "kut ": 3016, berik: 1423, eriku: 2060, rikut: 4092, "ikut ": 2575, dij: 1679, ije: 2551, ask: 1280, " dij": 196, dije: 1680, ijel: 2552, lask: 3058, aska: 1281, " dije": 197, dijel: 1681, ijela: 2553, elask: 1889, laska: 3059, askan: 1282, con: 1571, toh: 4663, " con": 152, cont: 1572, onto: 3745, ntoh: 3607, " cont": 153, conto: 1573, ontoh: 3746, " pad": 552, " pada": 553, " xx ": 872, rasi: 4020, xxxxx: 5029, " x ": 870, lak: 3027, elak: 1880, laku: 3030, selak: 4330, elaku: 1881, "laku ": 3031, "sor ": 4440, ait: 1018, terk: 4596, rkai: 4127, kait: 2837, "ait ": 1019, " terk": 779, terka: 4597, erkai: 2076, rkait: 4128, "kait ": 2838, maan: 3194, "maan ": 3195, "gga ": 2300, "ngga ": 3495, "suk ": 4467, "asuk ": 1288, rgan: 4079, keg: 2886, egi: 1840, iat: 2497, " keg": 385, kegi: 2887, egia: 1841, giat: 2324, iata: 2498, " kegi": 386, kegia: 2888, egiat: 1842, giata: 2325, iatan: 2499, sti: 4451, tik: 4630, past: 3849, asti: 1284, stik: 4452, tika: 4632, " past": 566, pasti: 3850, astik: 1285, stika: 4453, tikan: 4633, eny: 2022, meny: 3292, " meny": 497, rse: 4194, ebu: 1791, ters: 4600, erse: 2099, rseb: 4195, sebu: 4303, ebut: 1794, "but ": 1516, " ters": 781, terse: 4601, erseb: 2100, rsebu: 4196, sebut: 4305, "ebut ": 1795, tru: 4689, ip: 2691, mem: 3271, " mem": 489, memi: 3274, " memi": 491, memin: 3275, emint: 1936, iah: 2483, " kul": 421, kuli: 2999, ulia: 4830, liah: 3097, "iah ": 2484, " kuli": 422, kulia: 3e3, uliah: 4831, "liah ": 3098, mla: 3325, mlah: 3326, "mlah ": 3327, ngun: 3527, gund: 2387, mengu: 3286, engun: 1995, ngund: 3528, gunda: 2388, "dang ": 1607, peni: 3884, penin: 3885, wib: 5011, "ib ": 2501, " wib": 862, "wib ": 5012, " wib ": 863, lui: 3167, " mel": 487, mela: 3269, elal: 1882, alui: 1107, "lui ": 3168, " mela": 488, melal: 3270, elalu: 1883, lalui: 3035, "alui ": 1108, rtak: 4206, taka: 4525, ertak: 2106, rtaka: 4207, takan: 4526, poi: 3940, oin: 3681, " poi": 601, poin: 3941, "oin ": 3682, " poin": 602, "poin ": 3942, mban: 3245, mbang: 3246, banga: 1385, " ap": 47, lik: 3107, tua: 4694, ntua: 3615, tuan: 4695, entua: 2017, ntuan: 3616, "tuan ": 4696, " uj": 825, uji: 4794, " uji": 826, sis: 4402, sist: 4403, iste: 2730, siste: 4404, " gu": 276, " gun": 277, " guna": 278, "kas ": 2872, " tr": 805, dap: 1609, " dap": 163, dapa: 1610, " dapa": 164, apaka: 1204, ere: 2052, rea: 4043, nger: 3490, erea: 2053, amu: 1140, det: 1653, eta: 2160, " det": 180, deta: 1654, etai: 2161, tail: 4521, " deta": 181, detai: 1655, etail: 2162, "tail ": 4522, "v ": 4958, iapa: 2491, siapa: 4376, iapan: 2492, adak: 930, menga: 3281, adaka: 931, koo: 2963, oor: 3755, ord: 3774, " koo": 416, koor: 2964, oord: 3756, ordi: 3775, dina: 1696, inas: 2633, " koor": 417, koord: 2965, oordi: 3757, ordin: 3776, rdina: 4040, dinas: 1697, inasi: 2634, "nasi ": 3415, aks: 1051, juk: 2818, ajuk: 1029, juka: 2819, ajuka: 1030, jukan: 2820, "ukan ": 4805, nis: 3540, elen: 1897, leng: 3090, engk: 1991, gkap: 2341, "kap ": 2863, eleng: 1898, lengk: 3091, engka: 1992, ngkap: 3515, "gkap ": 2342, eba: 1780, gai: 2246, seba: 4299, ebag: 1781, baga: 1360, agai: 959, "gai ": 2247, " seba": 679, sebag: 4300, ebaga: 1782, bagai: 1361, "agai ": 960, rti: 4212, rusa: 4234, memb: 3272, " memb": 490, ngn: 3519, gny: 2356, ngny: 3520, gnya: 2357, ngnya: 3521, "gnya ": 2358, "eri ": 2058, membe: 3273, tek: 4564, onte: 3741, ntek: 3596, teks: 4565, "eks ": 1869, konte: 2961, ontek: 3742, nteks: 3597, "teks ": 4566, peri: 3895, " peri": 582, uah: 4727, ebua: 1792, buah: 1499, "uah ": 4728, " sebu": 681, sebua: 4304, ebuah: 1793, "buah ": 1500, kh: 2923, akh: 1042, khi: 2924, hir: 2445, " akh": 27, akhi: 1043, khir: 2925, "hir ": 2446, " akhi": 28, akhir: 1044, "khir ": 2926, sik: 4383, nfor: 3471, asik: 1273, sika: 4384, infor: 2645, nform: 3472, ormas: 3787, sikan: 4385, mod: 3336, " mod": 509, erd: 2049, rda: 4035, terd: 4592, erda: 2050, rdap: 4036, " terd": 777, terda: 4593, erdap: 2051, rdapa: 4037, dapat: 1611, tura: 4716, atura: 1332, abe: 908, abel: 909, "bel ": 1412, "abel ": 910, ct: 1574, jec: 2791, ect: 1803, "ct ": 1575, ject: 2792, "ect ": 1804, "ject ": 2793, " rek": 634, reka: 4045, ekan: 1855, " reka": 635, "ekan ": 1856, adal: 932, " adal": 15, adala: 933, dalah: 1602, "ua ": 4726, "mua ": 3370, "emua ": 1945, imu: 2624, dimu: 1693, imul: 2625, " dimu": 204, dimul: 1694, imula: 2626, sum: 4475, umb: 4850, " nar": 521, nara: 3409, aras: 1228, rasu: 4021, asum: 1291, sumb: 4476, umbe: 4851, "ber ": 1419, " nara": 522, naras: 3410, arasu: 1229, rasum: 4022, asumb: 1292, sumbe: 4477, umber: 4852, "mber ": 3251, ld: 3070, dk: 1718, " ld": 440, ldk: 3071, "dk ": 1719, " ldk": 441, "ldk ": 3072, " ldk ": 442, kti: 2987, tiv: 4643, " akt": 29, akti: 1055, ktiv: 2988, tivi: 4644, "vis ": 4977, " akti": 30, aktiv: 1056, ktivi: 2989, tivis: 4645, "ivis ": 2763, mt: 3364, him: 2439, imt: 2621, mti: 3365, " him": 302, himt: 2440, imti: 2622, "mti ": 3366, " himt": 303, himti: 2441, "imti ": 2623, fat: 2204, "fat ": 2205, cia: 1553, enc: 1961, utan: 4937, "utan ": 4938, ote: 3802, pend: 3874, " pend": 574, " tomi": 800, " as": 51, atik: 1318, tau: 4560, atau: 1308, "tau ": 4561, " atau": 55, "atau ": 1309, ov: 3809, nov: 3571, "ov ": 3810, " nov": 532, "nov ": 3572, " nov ": 533, ment: 3291, nten: 3598, tg: 4605, " tg": 783, tgl: 4606, "gl ": 2351, " tgl": 784, "tgl ": 4607, " tgl ": 785, dep: 1635, " dep": 174, depa: 1636, epan: 2029, " depa": 175, depan: 1637, "epan ": 2030, dih: 1676, " dih": 194, diha: 1677, ihar: 2545, " diha": 195, dihar: 1678, ihari: 2546, sas: 4281, sasi: 4282, "sasi ": 4283, " hin": 304, " hing": 305, hingg: 2444, ingga: 2654, eva: 2183, val: 4960, uas: 4748, " eva": 239, eval: 2184, valu: 4961, alua: 1105, luas: 3162, uasi: 4749, " eval": 240, evalu: 2185, valua: 4962, aluas: 1106, luasi: 3163, "uasi ": 4750, rlo: 4138, berl: 1428, erlo: 2081, rlok: 4139, " berl": 92, berlo: 1429, erlok: 2082, rloka: 4140, inu: 2677, nus: 3624, " bin": 107, binu: 1460, inus: 2678, "nus ": 3625, " binu": 108, binus: 1461, "inus ": 2679, jak: 2777, jaka: 2778, bt: 1493, sab: 4252, abt: 914, btu: 1494, " sab": 661, sabt: 4253, abtu: 915, "btu ": 1495, " sabt": 662, sabtu: 4254, "abtu ": 916, ujia: 4795, " ujia": 827, ujian: 4796, ps: 3968, esk: 2143, skr: 4413, kri: 2973, rip: 4108, ips: 2692, psi: 3969, desk: 1651, eskr: 2144, skri: 4414, krip: 2974, rips: 4109, ipsi: 2693, "psi ": 3970, " desk": 179, deskr: 1652, eskri: 2145, skrip: 4415, krips: 2975, ripsi: 4110, "ipsi ": 2694, tob: 4660, obo: 3649, bot: 1480, ots: 3803, "ts ": 4691, utob: 4946, tobo: 4661, obot: 3650, bots: 1481, "ots ": 3804, autob: 1340, utobo: 4947, tobot: 4662, obots: 3651, "bots ": 1482, eki: 1862, kia: 2929, seki: 4326, ekia: 1863, kian: 2930, " seki": 694, sekia: 4327, ekian: 1864, "kian ": 2931, nat: 3417, " nat": 525, "tel ": 4568, " bel": 86, rsi: 4197, pers: 3903, ersi: 2101, rsia: 4198, " pers": 586, persi: 3904, ersia: 2102, rsiap: 4199, " ci": 146, "bar ": 1392, dara: 1614, "dara ": 1615, gh: 2315, ngh: 3504, gha: 2316, engh: 1986, ngha: 3505, ghad: 2317, diri: 1704, "iri ": 2701, mengh: 3284, engha: 1987, nghad: 3506, ghadi: 2318, adiri: 944, "diri ": 1705, aia: 998, kaia: 2835, aian: 999, kaian: 2836, "aian ": 1e3, "tik ": 4631, ggan: 2304, engga: 1984, nggan: 3497, ggant: 2305, mob: 3333, obi: 3646, " mob": 507, mobi: 3334, obil: 3647, bile: 1451, " mobi": 508, mobil: 3335, obile: 3648, "bile ": 1452, ds: 1742, nds: 3453, "ds ": 1743, " leg": 446, lege: 3081, egen: 1836, ends: 1970, "nds ": 3454, " lege": 447, legen: 3082, egend: 1837, gends: 2289, "ends ": 1971, tep: 4585, " tep": 773, tepa: 4586, " tepa": 774, tepat: 4587, darin: 1618, aring: 1244, mengg: 3283, " len": 448, " leng": 449, gar: 2266, " aga": 17, agar: 963, "gar ": 2267, " agar": 18, "agar ": 964, " masi": 480, dil: 1687, ksa: 2978, " dil": 200, dila: 1688, ilak: 2579, laks: 3028, aksa: 1052, ksan: 2979, sana: 4275, " dila": 201, dilak: 1689, ilaks: 2580, laksa: 3029, aksan: 1053, ksana: 2980, sanak: 4276, anaka: 1146, pd: 3858, beb: 1408, " beb": 84, bebe: 1409, eber: 1786, bera: 1420, erap: 2039, "apa ": 1201, " bebe": 85, beber: 1410, ebera: 1787, berap: 1421, erapa: 2040, "rapa ": 4015, " es": 237, tum: 4710, cant: 1530, ntum: 3619, " cant": 142, cantu: 1531, antum: 1192, daf: 1587, fta: 2236, ndaf: 3433, daft: 1588, afta: 955, ftar: 2237, tara: 4550, penda: 3875, endaf: 1965, ndaft: 3434, dafta: 1589, aftar: 956, ftara: 2238, taran: 4551, isik: 2720, visik: 4980, isika: 2721, cek: 1544, rapi: 4017, " rapi": 632, put: 3980, " put": 619, puti: 3981, utih: 4941, "tih ": 4627, " puti": 620, putih: 3982, "utih ": 4942, agu: 975, bagu: 1364, agus: 976, " bagu": 70, bagus: 1365, "agus ": 977, iad: 2480, " dia": 184, diad: 1659, iada: 2481, " diad": 185, diada: 1660, iadak: 2482, mena: 3278, enar: 1957, nari: 3411, arik: 1240, " mena": 493, menar: 3279, enari: 1958, narik: 3412, "arik ": 1241, " ce": 145, angat: 1162, irin: 2706, dirin: 1706, terb: 4590, " terb": 776, terba: 4591 }, idf: [5.799091, 5.799091, 5.799091, 5.799091, 1.963229, 4.745941, 5.511409, 5.616769, 5.616769, 3.496506, 3.496506, 3.496506, 4.46409, 4.518157, 4.555897, 7.408529, 4.007331, 6.715382, 6.715382, 4.06449, 4.06449, 6.715382, 6.715382, 6.715382, 3.026502, 6.4277, 6.4277, 7.120847, 7.120847, 7.120847, 7.120847, 3.086606, 3.095495, 7.408529, 6.309917, 6.561231, 6.561231, 6.561231, 6.561231, 6.561231, 4.818262, 7.120847, 6.022234, 6.109246, 5.288265, 6.204556, 5.734552, 7.120847, 5.511409, 5.616769, 5.616769, 7.408529, 4.793569, 6.109246, 6.204556, 7.408529, 5.073154, 5.073154, 3.444546, 4.700479, 4.700479, 3.753551, 3.753551, 1.409592, 5.073154, 2.7738, 6.561231, 6.561231, 5.462619, 5.616769, 7.120847, 4.843579, 5.105944, 6.204556, 5.462619, 5.562702, 3.136503, 3.145849, 5.868084, 5.868084, 5.734552, 6.561231, 6.309917, 2.669411, 7.408529, 7.408529, 7.408529, 6.561231, 6.561231, 3.179265, 5.734552, 3.882168, 7.408529, 5.462619, 4.769471, 4.923622, 3.509929, 3.523534, 2.459769, 5.868084, 5.868084, 4.029804, 4.029804, 5.799091, 5.799091, 4.317486, 4.317486, 6.897703, 6.897703, 4.656993, 4.6785, 3.047556, 3.047556, 6.4277, 6.561231, 6.561231, 4.615321, 4.63594, 4.63594, 7.408529, 7.408529, 7.408529, 1.976263, 6.715382, 2.025564, 2.025564, 6.204556, 6.204556, 5.616769, 5.616769, 5.942192, 5.942192, 5.868084, 5.868084, 2.961964, 6.561231, 4.230475, 6.897703, 6.897703, 6.309917, 6.309917, 7.120847, 7.408529, 4.446698, 4.46409, 7.408529, 7.408529, 3.342355, 3.389147, 3.389147, 7.408529, 7.408529, 6.897703, 6.897703, 6.561231, 6.561231, 6.561231, 1.484273, 2.657816, 5.868084, 5.868084, 2.840714, 2.840714, 7.408529, 7.408529, 4.6785, 4.6785, 5.416099, 5.416099, 2.726398, 6.561231, 6.561231, 2.901339, 2.901339, 7.120847, 7.120847, 4.348258, 4.499808, 6.4277, 7.408529, 7.120847, 7.120847, 2.219283, 2.764138, 7.408529, 7.408529, 5.462619, 6.4277, 5.942192, 6.561231, 6.561231, 3.719649, 7.408529, 3.736456, 7.408529, 7.408529, 7.120847, 7.408529, 5.868084, 5.942192, 7.120847, 7.408529, 6.204556, 6.4277, 7.408529, 7.408529, 4.163336, 4.189653, 7.408529, 6.309917, 6.309917, 5.734552, 5.734552, 3.018203, 5.139845, 5.174937, 3.234142, 3.234142, 5.329087, 5.329087, 3.631944, 3.736456, 3.736456, 5.942192, 5.942192, 1.998372, 6.204556, 5.562702, 5.562702, 5.562702, 5.174937, 5.174937, 5.416099, 6.561231, 2.103567, 2.103567, 2.105224, 7.408529, 5.562702, 7.120847, 7.120847, 5.734552, 5.734552, 3.616792, 5.616769, 5.673928, 5.673928, 6.561231, 6.561231, 6.561231, 6.897703, 6.897703, 6.897703, 3.843702, 5.942192, 5.942192, 6.561231, 6.561231, 4.041233, 4.041233, 3.223937, 3.530407, 3.963846, 3.963846, 5.562702, 5.562702, 5.041405, 5.041405, 4.923622, 5.139845, 5.139845, 6.4277, 6.4277, 5.799091, 5.799091, 5.799091, 6.897703, 6.897703, 6.897703, 2.327124, 2.748239, 6.4277, 6.4277, 5.211304, 5.211304, 4.302448, 4.980781, 7.408529, 5.041405, 5.942192, 5.942192, 3.160034, 3.174422, 7.408529, 5.799091, 5.799091, 6.4277, 6.4277, 6.4277, 4.150432, 4.745941, 4.745941, 7.120847, 7.120847, 7.120847, 7.120847, 5.105944, 5.105944, 7.408529, 6.204556, 6.309917, 3.68686, 3.68686, 3.68686, 2.457408, 5.616769, 5.616769, 5.616769, 2.693011, 5.462619, 5.462619, 3.276032, 4.843579, 5.942192, 3.558381, 3.806661, 3.806661, 7.120847, 7.408529, 4.793569, 4.818262, 4.244461, 4.244461, 5.010634, 4.843579, 6.4277, 6.4277, 6.4277, 5.673928, 5.673928, 5.673928, 1.760729, 2.031708, 2.462136, 3.631944, 2.830387, 2.777041, 2.810048, 5.511409, 5.868084, 5.942192, 6.309917, 6.309917, 6.309917, 2.883124, 3.030678, 3.030678, 5.416099, 5.416099, 5.416099, 5.462619, 1.620609, 2.329197, 6.309917, 6.309917, 6.022234, 6.022234, 2.858167, 4.869555, 3.05182, 5.799091, 4.244461, 4.951793, 4.869555, 4.745941, 4.769471, 4.615321, 5.799091, 4.980781, 4.46409, 4.46409, 2.013387, 2.333355, 6.022234, 6.022234, 5.416099, 5.416099, 5.942192, 5.942192, 5.329087, 7.120847, 7.120847, 5.616769, 5.868084, 6.4277, 6.561231, 3.383177, 3.389147, 5.673928, 6.561231, 5.673928, 7.120847, 7.120847, 6.204556, 6.204556, 3.892021, 3.912021, 3.912021, 5.329087, 5.371647, 5.371647, 4.189653, 4.555897, 5.511409, 6.309917, 5.288265, 7.408529, 7.408529, 5.511409, 5.511409, 6.561231, 7.120847, 7.120847, 7.408529, 7.408529, 2.533331, 3.407275, 6.309917, 6.309917, 4.332754, 4.332754, 6.4277, 6.4277, 4.499808, 6.561231, 4.615321, 5.562702, 5.562702, 6.4277, 6.561231, 7.120847, 7.120847, 7.120847, 4.273035, 4.595118, 4.595118, 7.408529, 7.408529, 7.408529, 7.408529, 5.799091, 5.799091, 7.408529, 4.176408, 7.408529, 7.408529, 4.230475, 4.230475, 7.408529, 7.408529, 3.82501, 6.561231, 6.561231, 5.942192, 5.942192, 4.007331, 4.007331, 1.766622, 2.63221, 5.868084, 5.868084, 6.4277, 6.4277, 4.745941, 4.793569, 7.408529, 4.722951, 4.722951, 4.052794, 6.561231, 7.408529, 4.150432, 3.325358, 3.325358, 2.927411, 3.86275, 3.86275, 7.408529, 7.408529, 6.561231, 7.120847, 7.120847, 3.678827, 7.408529, 4.745941, 6.309917, 4.203076, 7.408529, 4.745941, 4.769471, 3.198873, 3.198873, 5.416099, 4.203076, 4.163336, 4.818262, 3.359647, 7.408529, 7.408529, 7.408529, 3.383177, 3.383177, 5.734552, 5.868084, 5.868084, 3.788642, 4.429604, 6.022234, 6.022234, 5.139845, 5.174937, 7.408529, 7.408529, 5.562702, 5.562702, 7.408529, 6.109246, 6.4277, 6.4277, 6.204556, 6.561231, 6.561231, 7.408529, 7.408529, 4.980781, 5.010634, 5.010634, 7.408529, 7.408529, 7.408529, 4.332754, 5.799091, 5.868084, 5.868084, 7.120847, 7.120847, 7.408529, 4.700479, 4.722951, 4.722951, 1.520575, 3.056103, 5.211304, 5.211304, 3.457285, 6.4277, 3.503195, 5.105944, 6.109246, 5.511409, 5.673928, 5.673928, 7.408529, 7.408529, 6.109246, 6.4277, 7.120847, 2.434097, 5.734552, 5.868084, 4.793569, 4.843579, 3.457285, 5.868084, 7.120847, 4.951793, 4.150432, 5.616769, 6.4277, 6.561231, 3.104464, 4.63594, 7.408529, 5.673928, 4.536849, 5.371647, 7.408529, 4.317486, 5.462619, 5.073154, 5.616769, 5.868084, 5.174937, 5.562702, 5.562702, 6.309917, 6.4277, 5.734552, 5.868084, 5.868084, 6.204556, 7.408529, 7.408529, 6.4277, 6.561231, 4.348258, 7.120847, 7.120847, 4.429604, 5.799091, 6.204556, 5.734552, 5.868084, 5.371647, 2.079036, 2.111879, 2.111879, 4.951793, 4.951793, 7.120847, 7.408529, 2.348046, 3.030678, 5.249045, 5.249045, 5.673928, 5.673928, 5.174937, 5.868084, 5.799091, 3.330991, 3.342355, 7.408529, 3.431967, 7.408529, 7.408529, 5.734552, 5.734552, 5.511409, 6.561231, 6.4277, 6.561231, 5.673928, 5.673928, 3.815793, 3.815793, 6.4277, 6.4277, 6.715382, 6.561231, 6.561231, 6.561231, 3.779753, 3.974542, 3.974542, 6.309917, 6.309917, 5.942192, 5.942192, 1.334717, 2.851149, 7.408529, 7.408529, 7.408529, 7.408529, 6.204556, 6.204556, 4.575315, 5.416099, 5.105944, 5.462619, 5.511409, 3.179265, 3.179265, 7.408529, 7.408529, 7.408529, 1.642293, 3.189021, 6.715382, 3.223937, 7.408529, 3.342355, 6.022234, 3.407275, 4.302448, 4.302448, 3.308644, 3.308644, 6.309917, 6.309917, 2.993712, 3.018203, 6.897703, 7.120847, 4.869555, 5.174937, 6.109246, 4.125114, 4.163336, 6.897703, 5.174937, 5.174937, 4.843579, 4.843579, 4.176408, 4.332754, 6.022234, 4.745941, 5.734552, 5.868084, 6.4277, 6.561231, 2.596344, 2.764138, 3.039081, 4.029804, 5.511409, 5.511409, 4.896223, 5.249045, 6.022234, 6.561231, 6.561231, 6.4277, 6.4277, 6.4277, 3.413391, 4.380007, 4.380007, 4.980781, 4.980781, 4.203076, 4.203076, 3.342355, 4.258646, 4.258646, 5.734552, 5.734552, 6.561231, 6.561231, 6.4277, 6.561231, 4.536849, 6.4277, 4.6785, 4.745941, 4.745941, 5.942192, 5.942192, 5.942192, 1.58647, 2.572247, 4.481789, 4.481789, 6.109246, 6.109246, 5.868084, 5.868084, 4.396267, 4.396267, 2.989688, 5.868084, 3.01408, 7.408529, 2.445684, 5.799091, 5.799091, 3.395153, 3.728018, 4.332754, 3.353849, 3.353849, 7.408529, 7.408529, 3.901971, 7.120847, 7.120847, 4.46409, 7.120847, 6.561231, 6.897703, 5.139845, 7.408529, 7.408529, 7.408529, 4.869555, 4.896223, 4.896223, 4.203076, 6.204556, 6.204556, 4.364006, 4.380007, 2.564342, 7.408529, 2.601779, 2.601779, 6.204556, 6.4277, 7.408529, 7.408529, 7.408529, 6.897703, 7.120847, 7.408529, 4.396267, 6.897703, 6.897703, 5.734552, 5.734552, 4.700479, 4.700479, 6.561231, 6.561231, 6.561231, 1.618569, 4.364006, 4.364006, 4.364006, 5.462619, 5.462619, 5.462619, 6.897703, 6.897703, 7.120847, 7.120847, 7.408529, 5.249045, 5.288265, 5.288265, 1.713675, 1.98947, 1.98947, 4.769471, 4.769471, 2.883124, 2.883124, 5.799091, 5.868084, 7.408529, 7.408529, 7.408529, 5.799091, 5.942192, 5.942192, 6.897703, 6.897703, 7.120847, 7.120847, 7.120847, 7.120847, 2.7357, 3.169603, 5.073154, 5.073154, 3.308644, 3.308644, 4.896223, 4.896223, 4.923622, 5.371647, 6.309917, 6.309917, 5.868084, 5.868084, 4.258646, 4.258646, 4.258646, 5.511409, 6.715382, 5.799091, 6.715382, 6.109246, 6.109246, 2.520689, 2.523205, 2.7357, 3.996282, 3.996282, 4.843579, 4.869555, 4.869555, 4.869555, 5.799091, 5.799091, 5.799091, 5.799091, 5.799091, 5.799091, 5.799091, 5.799091, 5.799091, 5.799091, 5.799091, 1.145131, 5.211304, 5.868084, 5.868084, 5.868084, 5.868084, 4.137693, 5.041405, 5.734552, 6.022234, 6.897703, 5.673928, 5.734552, 7.408529, 7.408529, 7.408529, 5.616769, 5.616769, 5.616769, 7.408529, 7.408529, 7.408529, 5.211304, 5.211304, 3.407275, 3.489861, 3.489861, 3.489861, 5.942192, 6.561231, 6.561231, 6.561231, 1.920969, 3.056103, 3.064723, 7.120847, 7.120847, 7.408529, 7.408529, 6.4277, 6.4277, 6.4277, 2.931192, 3.047556, 6.4277, 6.561231, 5.371647, 6.561231, 5.942192, 6.897703, 6.561231, 6.561231, 6.561231, 2.830387, 2.830387, 2.830387, 3.558381, 3.753551, 5.041405, 5.105944, 7.408529, 7.408529, 2.851149, 5.616769, 6.715382, 6.715382, 6.4277, 6.4277, 6.715382, 6.715382, 3.985353, 6.4277, 4.06449, 4.06449, 3.254868, 3.444546, 5.616769, 5.616769, 5.673928, 5.673928, 7.120847, 7.120847, 7.120847, 2.726398, 3.319755, 4.189653, 4.6785, 4.6785, 5.105944, 5.105944, 4.518157, 4.518157, 4.518157, 5.174937, 5.799091, 5.799091, 5.868084, 5.868084, 6.204556, 6.204556, 6.204556, 1.803953, 3.303134, 7.120847, 7.120847, 7.120847, 5.105944, 5.174937, 5.174937, 2.098612, 2.152771, 6.4277, 6.4277, 6.561231, 6.561231, 5.511409, 5.511409, 4.46409, 4.923622, 6.561231, 6.561231, 5.799091, 5.799091, 7.120847, 7.120847, 4.951793, 6.309917, 6.561231, 5.562702, 5.562702, 5.562702, 6.309917, 6.561231, 6.561231, 7.408529, 7.408529, 2.515677, 4.287633, 3.953264, 5.462619, 5.511409, 4.951793, 4.951793, 4.818262, 4.818262, 7.120847, 7.120847, 7.120847, 7.120847, 7.120847, 7.408529, 7.408529, 7.408529, 6.022234, 6.022234, 6.022234, 6.897703, 7.408529, 7.408529, 5.010634, 7.120847, 7.120847, 5.073154, 5.073154, 3.073419, 3.086606, 7.408529, 7.408529, 1.559204, 2.147567, 3.270699, 5.673928, 6.897703, 6.897703, 3.882168, 4.364006, 4.818262, 5.616769, 5.616769, 5.511409, 6.4277, 5.942192, 4.869555, 4.869555, 3.01408, 3.018203, 3.018203, 3.457285, 5.249045, 5.249045, 5.511409, 5.511409, 5.799091, 5.799091, 5.462619, 5.462619, 4.163336, 4.163336, 3.601866, 3.601866, 3.601866, 7.120847, 7.120847, 5.249045, 5.249045, 5.249045, 5.010634, 5.041405, 4.176408, 4.244461, 7.120847, 7.120847, 7.408529, 7.408529, 2.11355, 2.618263, 3.489861, 4.0883, 6.109246, 6.109246, 6.561231, 6.561231, 4.818262, 4.818262, 6.4277, 6.4277, 5.868084, 5.868084, 4.380007, 4.396267, 4.396267, 4.575315, 5.942192, 5.673928, 5.673928, 5.329087, 5.329087, 5.511409, 5.511409, 5.511409, 4.302448, 5.073154, 5.073154, 4.869555, 4.869555, 7.408529, 1.101645, 1.307463, 4.258646, 4.302448, 7.120847, 7.408529, 5.799091, 5.868084, 5.868084, 4.896223, 7.408529, 5.734552, 6.561231, 6.4277, 5.562702, 6.109246, 6.4277, 1.406289, 1.920969, 1.943286, 1.943286, 7.408529, 3.00181, 3.039081, 6.204556, 5.105944, 5.616769, 5.942192, 5.562702, 5.673928, 5.673928, 7.120847, 7.408529, 4.896223, 4.896223, 4.896223, 4.536849, 4.536849, 4.536849, 4.980781, 5.010634, 5.010634, 2.538434, 4.273035, 4.287633, 3.922174, 3.93243, 4.769471, 4.769471, 3.131863, 3.145849, 7.408529, 3.753551, 4.150432, 4.150432, 4.722951, 4.722951, 2.696, 5.942192, 3.150555, 7.408529, 5.734552, 5.868084, 7.408529, 5.249045, 5.288265, 3.319755, 3.319755, 6.715382, 7.120847, 4.029804, 4.029804, 4.029804, 5.562702, 5.562702, 5.562702, 5.942192, 5.942192, 5.942192, 1.75721, 3.753551, 2.593638, 3.544296, 3.030678, 5.371647, 3.184131, 5.511409, 7.408529, 7.408529, 7.408529, 5.371647, 5.416099, 5.734552, 6.561231, 5.562702, 5.616769, 5.616769, 2.851149, 2.965878, 7.408529, 7.408529, 5.616769, 5.734552, 7.408529, 5.616769, 5.616769, 3.131863, 3.131863, 3.276032, 5.105944, 4.869555, 4.980781, 4.980781, 7.408529, 7.408529, 4.980781, 6.109246, 5.462619, 5.462619, 7.408529, 7.408529, 2.540994, 4.700479, 4.364006, 4.656993, 5.462619, 5.799091, 6.4277, 3.039081, 3.788642, 3.93243, 3.93243, 7.408529, 5.799091, 5.799091, 6.204556, 6.309917, 5.511409, 5.511409, 7.408529, 7.408529, 7.408529, 6.715382, 7.408529, 7.408529, 4.125114, 4.150432, 7.408529, 4.843579, 4.869555, 7.408529, 7.408529, 1.523351, 1.896445, 3.537328, 5.371647, 6.561231, 6.561231, 4.843579, 4.923622, 7.408529, 6.561231, 6.561231, 6.204556, 6.309917, 4.364006, 4.364006, 7.408529, 7.408529, 4.6785, 4.722951, 5.511409, 5.562702, 5.562702, 4.348258, 7.408529, 7.408529, 7.408529, 5.371647, 5.371647, 4.869555, 4.869555, 3.108978, 3.108978, 3.108978, 3.359647, 3.359647, 3.359647, 5.010634, 5.010634, 5.073154, 7.408529, 2.556499, 2.993712, 4.700479, 4.700479, 4.700479, 3.744967, 3.753551, 7.408529, 3.770943, 6.309917, 6.309917, 6.4277, 6.4277, 2.981688, 7.408529, 2.989688, 3.018203, 6.4277, 6.561231, 4.189653, 2.034795, 3.377242, 5.942192, 5.942192, 6.561231, 6.561231, 5.211304, 6.715382, 6.715382, 5.562702, 5.616769, 7.120847, 7.120847, 3.303134, 4.176408, 4.555897, 5.371647, 5.105944, 4.63594, 4.63594, 6.204556, 6.204556, 5.139845, 5.139845, 5.174937, 5.416099, 5.511409, 5.511409, 3.082191, 6.022234, 6.309917, 6.715382, 7.120847, 3.145849, 3.145849, 5.868084, 5.868084, 5.868084, 4.499808, 7.408529, 6.561231, 6.561231, 5.734552, 6.4277, 6.309917, 5.073154, 6.109246, 5.462619, 6.4277, 6.561231, 6.561231, 6.4277, 6.4277, 6.4277, 2.264918, 7.408529, 7.408529, 7.408529, 3.203836, 7.408529, 3.218874, 3.218874, 6.561231, 6.561231, 6.561231, 3.099969, 7.408529, 7.408529, 7.408529, 5.073154, 6.204556, 6.4277, 5.799091, 3.882168, 3.882168, 7.408529, 7.408529, 5.462619, 5.511409, 4.769471, 4.793569, 4.923622, 4.923622, 3.509929, 3.523534, 3.523534, 2.373743, 5.868084, 5.868084, 5.868084, 4.575315, 4.595118, 4.029804, 4.029804, 4.029804, 5.673928, 5.799091, 5.799091, 7.408529, 7.408529, 4.203076, 4.203076, 4.203076, 4.137693, 4.203076, 6.204556, 4.317486, 6.897703, 6.897703, 4.656993, 4.6785, 4.6785, 3.047556, 3.047556, 3.047556, 4.258646, 4.258646, 4.273035, 4.396267, 6.309917, 6.4277, 6.561231, 6.561231, 6.561231, 6.022234, 6.4277, 6.4277, 7.408529, 7.408529, 7.408529, 4.615321, 4.63594, 4.63594, 4.63594, 5.511409, 5.616769, 5.616769, 5.616769, 7.408529, 7.408529, 7.408529, 7.408529, 7.408529, 1.915467, 4.615321, 2.007354, 7.408529, 7.408529, 2.007354, 2.360812, 5.371647, 3.330991, 6.204556, 6.204556, 6.204556, 5.329087, 5.329087, 5.616769, 6.561231, 5.942192, 5.942192, 5.942192, 5.562702, 6.897703, 5.868084, 5.868084, 6.309917, 2.961964, 6.897703, 6.897703, 6.897703, 6.309917, 6.309917, 6.309917, 5.673928, 5.868084, 5.942192, 7.408529, 7.408529, 5.462619, 5.462619, 5.462619, 3.419545, 3.425737, 3.551314, 5.511409, 4.348258, 4.364006, 4.364006, 3.377242, 7.408529, 7.408529, 3.407275, 3.407275, 3.407275, 6.022234, 6.309917, 6.309917, 6.309917, 6.715382, 7.408529, 5.868084, 6.561231, 6.561231, 6.561231, 6.561231, 3.276032, 3.389147, 3.389147, 3.389147, 7.408529, 7.408529, 7.408529, 5.868084, 5.942192, 5.942192, 7.408529, 7.408529, 6.897703, 6.897703, 6.897703, 7.408529, 7.408529, 5.288265, 6.561231, 5.868084, 5.868084, 5.868084, 6.561231, 6.561231, 6.561231, 5.868084, 1.533598, 2.777041, 7.408529, 7.408529, 7.408529, 5.288265, 5.562702, 6.561231, 6.561231, 6.309917, 6.4277, 5.010634, 6.109246, 5.371647, 5.371647, 5.734552, 5.734552, 7.408529, 5.868084, 1.80641, 2.840714, 1.98652, 7.120847, 1.98947, 6.715382, 6.715382, 6.897703, 4.481789, 6.309917, 7.408529, 7.408529, 4.6785, 4.722951, 7.408529, 5.288265, 5.371647, 5.462619, 7.408529, 6.561231, 6.561231, 6.561231, 6.561231, 2.11355, 5.799091, 6.561231, 6.561231, 6.561231, 2.901339, 2.901339, 2.901339, 7.120847, 7.120847, 7.120847, 2.7357, 3.030678, 4.302448, 4.302448, 6.561231, 6.561231, 6.204556, 6.309917, 4.348258, 4.499808, 4.499808, 6.4277, 6.4277, 7.408529, 7.408529, 7.120847, 7.120847, 7.120847, 1.82128, 2.217426, 6.309917, 7.408529, 7.408529, 6.561231, 6.561231, 5.462619, 6.4277, 6.561231, 5.942192, 5.942192, 6.561231, 6.561231, 6.561231, 3.719649, 7.408529, 7.408529, 3.736456, 3.736456, 7.408529, 7.408529, 7.408529, 7.120847, 7.408529, 7.408529, 5.462619, 6.4277, 6.561231, 5.942192, 6.022234, 7.120847, 7.408529, 7.408529, 6.204556, 6.4277, 6.561231, 7.408529, 7.408529, 5.868084, 7.408529, 7.408529, 6.109246, 6.309917, 5.371647, 6.561231, 5.942192, 5.942192, 6.897703, 7.120847, 7.408529, 4.163336, 4.189653, 4.189653, 5.416099, 5.511409, 6.309917, 6.309917, 6.309917, 5.734552, 5.734552, 5.734552, 7.120847, 7.120847, 6.4277, 6.561231, 6.561231, 6.561231, 3.018203, 5.139845, 5.174937, 5.174937, 3.234142, 3.234142, 3.234142, 5.329087, 5.329087, 5.329087, 3.631944, 3.736456, 3.736456, 4.018505, 5.105944, 5.942192, 5.942192, 5.942192, 7.408529, 7.408529, 2.540994, 5.734552, 5.734552, 2.652069, 2.714127, 6.309917, 6.309917, 5.868084, 5.868084, 5.139845, 5.139845, 5.139845, 6.204556, 6.204556, 2.830387, 2.830387, 2.830387, 3.537328, 5.462619, 3.647329, 1.973352, 5.799091, 5.799091, 5.799091, 5.799091, 5.139845, 5.868084, 6.4277, 6.4277, 6.561231, 6.561231, 6.022234, 6.022234, 6.022234, 2.840714, 4.923622, 6.715382, 6.715382, 6.715382, 3.213836, 3.223937, 3.223937, 7.408529, 7.408529, 4.575315, 4.595118, 4.595118, 6.715382, 7.408529, 7.408529, 6.897703, 6.897703, 3.325358, 6.022234, 6.022234, 6.022234, 3.401196, 3.407275, 3.407275, 7.408529, 7.408529, 3.655111, 6.561231, 6.561231, 6.561231, 4.302448, 4.302448, 4.302448, 5.511409, 5.511409, 5.511409, 4.896223, 6.309917, 6.309917, 5.139845, 5.139845, 3.797611, 6.561231, 6.561231, 6.561231, 3.86275, 3.872412, 3.872412, 4.63594, 4.63594, 4.63594, 4.63594, 3.108978, 5.416099, 5.416099, 5.416099, 3.297655, 7.408529, 7.408529, 3.308644, 3.308644, 5.416099, 5.416099, 5.416099, 5.371647, 7.408529, 5.462619, 5.942192, 5.942192, 6.309917, 6.309917, 2.640673, 4.076324, 3.00181, 4.700479, 4.700479, 7.408529, 7.408529, 3.189021, 3.189021, 6.715382, 6.897703, 6.897703, 7.120847, 7.120847, 7.120847, 6.309917, 6.309917, 6.309917, 5.416099, 7.408529, 5.511409, 5.511409, 6.561231, 6.561231, 6.561231, 2.574896, 4.499808, 4.189653, 5.799091, 5.799091, 7.408529, 7.408529, 7.408529, 7.408529, 6.4277, 6.4277, 4.923622, 5.734552, 5.562702, 7.408529, 5.799091, 5.868084, 5.105944, 5.416099, 5.416099, 6.561231, 6.561231, 7.408529, 7.408529, 7.408529, 7.120847, 7.120847, 7.120847, 3.056103, 5.562702, 5.562702, 3.218874, 3.303134, 5.511409, 5.868084, 5.868084, 6.109246, 6.109246, 1.700312, 1.885735, 3.70312, 2.105224, 2.105224, 4.896223, 6.109246, 5.211304, 6.4277, 6.4277, 4.793569, 6.204556, 6.561231, 5.734552, 5.734552, 6.109246, 6.204556, 6.561231, 6.561231, 3.963846, 3.974542, 4.163336, 5.734552, 7.120847, 4.332754, 5.105944, 5.105944, 4.923622, 4.923622, 4.176408, 7.408529, 4.287633, 7.408529, 4.317486, 6.561231, 6.561231, 1.633977, 4.216682, 4.555897, 5.799091, 6.561231, 6.561231, 5.462619, 5.462619, 7.408529, 7.408529, 6.4277, 6.4277, 7.408529, 2.723316, 3.953264, 4.332754, 7.408529, 5.511409, 6.309917, 3.05182, 3.05182, 7.408529, 7.408529, 4.769471, 4.793569, 6.4277, 5.010634, 2.596344, 6.4277, 2.833818, 5.211304, 2.897669, 5.249045, 5.416099, 6.561231, 6.897703, 7.408529, 7.120847, 7.120847, 4.595118, 4.700479, 6.715382, 7.120847, 7.120847, 6.022234, 6.4277, 7.120847, 4.869555, 5.105944, 5.174937, 6.309917, 6.309917, 3.996282, 4.203076, 4.203076, 5.616769, 5.616769, 5.511409, 5.562702, 5.562702, 3.198873, 5.734552, 3.336657, 3.353849, 7.120847, 6.4277, 6.4277, 6.309917, 7.408529, 6.561231, 6.561231, 6.561231, 6.561231, 7.120847, 2.729489, 2.7357, 3.483261, 3.483261, 5.734552, 5.734552, 6.897703, 7.120847, 3.395153, 3.401196, 1.659136, 2.977712, 3.056103, 3.308644, 4.769471, 4.769471, 7.408529, 7.408529, 6.4277, 6.561231, 6.4277, 6.4277, 4.575315, 4.575315, 5.139845, 5.416099, 7.120847, 7.120847, 7.120847, 6.897703, 7.408529, 4.287633, 4.287633, 4.302448, 3.579887, 7.408529, 6.204556, 6.309917, 4.029804, 4.029804, 5.462619, 5.562702, 6.4277, 6.4277, 5.799091, 5.799091, 3.719649, 5.562702, 5.734552, 3.882168, 3.882168, 6.022234, 6.109246, 7.120847, 6.561231, 5.249045, 6.561231, 6.561231, 7.408529, 7.408529, 5.616769, 5.673928, 4.518157, 4.793569, 6.4277, 4.980781, 5.942192, 5.942192, 5.010634, 5.371647, 5.371647, 6.309917, 6.309917, 5.211304, 5.511409, 5.511409, 6.897703, 6.897703, 7.120847, 7.408529, 3.463716, 4.518157, 4.575315, 7.120847, 3.86275, 3.86275, 4.595118, 5.462619, 5.462619, 5.139845, 5.174937, 6.309917, 6.561231, 6.561231, 7.408529, 4.923622, 4.923622, 4.923622, 2.663597, 5.616769, 4.230475, 4.499808, 4.499808, 5.616769, 5.616769, 6.561231, 6.561231, 6.561231, 5.249045, 7.120847, 7.120847, 5.462619, 5.799091, 6.561231, 4.112692, 4.332754, 6.4277, 6.4277, 6.204556, 6.204556, 7.408529, 7.408529, 7.408529, 6.561231, 6.561231, 6.561231, 3.516708, 3.516708, 3.516708, 5.942192, 5.942192, 5.942192, 5.942192, 5.942192, 5.942192, 3.325358, 4.869555, 6.715382, 7.120847, 7.120847, 5.673928, 5.868084, 5.868084, 3.711351, 6.4277, 6.4277, 3.770943, 5.942192, 3.872412, 6.561231, 6.561231, 6.561231, 5.249045, 6.204556, 6.204556, 6.204556, 5.673928, 5.673928, 5.673928, 3.655111, 7.120847, 7.120847, 7.120847, 5.734552, 5.734552, 5.799091, 3.806661, 7.120847, 7.120847, 3.834312, 3.843702, 5.511409, 6.897703, 5.799091, 5.799091, 5.799091, 3.744967, 5.462619, 5.673928, 5.673928, 5.673928, 7.408529, 7.408529, 5.673928, 6.561231, 6.561231, 6.561231, 6.204556, 6.204556, 6.204556, 4.230475, 6.897703, 6.897703, 6.897703, 4.63594, 4.63594, 4.63594, 5.511409, 5.511409, 5.511409, 3.662954, 5.799091, 5.942192, 5.942192, 5.942192, 6.4277, 6.561231, 6.561231, 3.974542, 3.974542, 3.985353, 5.041405, 5.105944, 7.408529, 7.408529, 7.408529, 7.408529, 1.468358, 1.485165, 4.769471, 6.4277, 6.4277, 6.4277, 6.715382, 6.715382, 5.211304, 5.562702, 5.562702, 6.4277, 6.561231, 3.03487, 3.069062, 6.4277, 6.4277, 1.662326, 1.795401, 6.309917, 6.561231, 7.408529, 4.722951, 4.722951, 3.922174, 3.922174, 6.561231, 6.715382, 6.897703, 6.897703, 3.922174, 4.793569, 5.562702, 5.562702, 4.700479, 4.700479, 5.041405, 5.041405, 5.041405, 2.73259, 6.309917, 5.139845, 5.139845, 5.139845, 3.753551, 5.462619, 5.462619, 4.041233, 4.06449, 7.408529, 6.4277, 6.4277, 3.297655, 3.308644, 3.308644, 5.868084, 5.942192, 5.942192, 2.786829, 3.018203, 6.897703, 3.039081, 3.069062, 6.4277, 7.120847, 7.408529, 6.204556, 6.204556, 6.204556, 4.176408, 6.022234, 4.348258, 4.348258, 7.408529, 7.408529, 7.120847, 7.120847, 7.120847, 7.120847, 2.343826, 3.444546, 4.869555, 5.616769, 5.616769, 5.416099, 5.416099, 5.673928, 5.673928, 5.673928, 3.292205, 3.544296, 4.700479, 4.700479, 6.715382, 6.715382, 6.715382, 3.736456, 3.736456, 3.736456, 4.429604, 4.656993, 7.120847, 7.120847, 4.793569, 5.249045, 5.734552, 5.942192, 5.942192, 6.561231, 6.561231, 5.673928, 7.408529, 5.799091, 5.799091, 6.309917, 6.4277, 7.408529, 7.408529, 7.408529, 5.249045, 7.408529, 5.799091, 5.799091, 5.799091, 6.204556, 6.204556, 6.204556, 5.416099, 5.734552, 5.734552, 5.734552, 6.561231, 6.561231, 6.561231, 3.489861, 4.536849, 4.348258, 4.348258, 4.348258, 6.309917, 7.408529, 7.408529, 6.561231, 6.561231, 6.309917, 6.561231, 6.561231, 7.120847, 7.120847, 5.371647, 5.371647, 2.714127, 2.320932, 5.371647, 5.371647, 5.371647, 5.211304, 5.211304, 4.273035, 4.980781, 5.010634, 7.120847, 7.120847, 5.041405, 5.041405, 3.401196, 4.332754, 4.302448, 4.302448, 7.408529, 4.896223, 4.896223, 5.942192, 5.942192, 5.942192, 3.118069, 3.131863, 3.131863, 7.408529, 7.408529, 4.722951, 5.105944, 5.139845, 5.799091, 5.799091, 4.923622, 6.4277, 6.4277, 6.4277, 6.309917, 6.309917, 6.309917, 5.511409, 5.562702, 5.562702, 4.125114, 4.745941, 4.745941, 4.745941, 7.120847, 7.120847, 7.120847, 6.897703, 6.897703, 7.120847, 7.120847, 7.120847, 5.105944, 5.105944, 5.105944, 4.518157, 4.518157, 4.518157, 4.518157, 3.01408, 3.314184, 3.383177, 5.942192, 5.942192, 4.273035, 4.273035, 6.109246, 6.309917, 3.68686, 3.68686, 3.68686, 3.68686, 5.174937, 5.799091, 5.799091, 6.309917, 6.561231, 5.868084, 5.868084, 6.204556, 6.204556, 6.204556, 1.471872, 2.262974, 3.609301, 7.408529, 7.408529, 7.408529, 6.897703, 7.120847, 2.800031, 4.150432, 3.039081, 3.039081, 3.912021, 6.309917, 7.120847, 7.120847, 4.029804, 4.029804, 5.868084, 5.868084, 5.416099, 5.416099, 5.416099, 4.700479, 6.309917, 6.4277, 6.561231, 6.561231, 5.073154, 5.616769, 5.942192, 5.942192, 6.109246, 6.4277, 6.561231, 6.561231, 6.022234, 6.109246, 6.204556, 6.204556, 4.216682, 4.63594, 4.63594, 4.63594, 5.371647, 5.371647, 6.897703, 6.897703, 6.897703, 7.408529, 3.558381, 7.408529, 7.408529, 7.408529, 3.736456, 3.736456, 3.736456, 6.4277, 6.4277, 5.462619, 5.511409, 5.511409, 3.407275, 3.544296, 5.371647, 7.408529, 5.562702, 5.562702, 7.408529, 7.408529, 4.656993, 4.700479, 4.745941, 4.745941, 7.408529, 7.408529, 7.408529, 3.213836, 5.868084, 4.843579, 5.371647, 5.371647, 5.799091, 5.799091, 7.408529, 7.408529, 5.562702, 5.562702, 5.562702, 3.655111, 5.139845, 4.029804, 4.364006, 5.249045, 6.022234, 6.022234, 6.309917, 6.309917, 6.4277, 2.064601, 2.149299, 5.616769, 7.408529, 7.408529, 5.799091, 5.799091, 6.4277, 6.561231, 6.309917, 6.4277, 6.4277, 6.561231, 6.561231, 6.561231, 5.511409, 5.511409, 5.511409, 5.673928, 5.673928, 2.462136, 3.476703, 3.286785, 4.052794, 4.163336, 4.163336, 7.408529, 6.561231, 6.561231, 5.799091, 5.799091, 4.189653, 4.203076, 4.203076, 6.4277, 6.4277, 6.4277, 6.022234, 6.022234, 6.022234, 5.462619, 5.868084, 5.868084, 6.561231, 6.561231, 7.120847, 7.120847, 7.120847, 7.408529, 7.408529, 7.408529, 1.618569, 2.478863, 4.06449, 6.715382, 4.150432, 4.150432, 7.408529, 7.408529, 5.329087, 6.309917, 6.4277, 5.734552, 5.734552, 5.462619, 5.462619, 5.462619, 5.462619, 5.799091, 6.715382, 2.24184, 3.218874, 3.558381, 4.302448, 4.163336, 5.942192, 5.942192, 4.163336, 7.120847, 4.203076, 3.551314, 3.551314, 5.211304, 5.211304, 3.169603, 3.806661, 4.163336, 4.163336, 5.211304, 5.211304, 6.4277, 6.561231, 6.561231, 5.734552, 5.799091, 5.799091, 4.332754, 4.396267, 4.555897, 6.309917, 7.408529, 6.715382, 6.897703, 6.897703, 4.793569, 4.818262, 4.818262, 4.615321, 4.615321, 4.615321, 4.302448, 4.317486, 4.869555, 5.139845, 5.139845, 7.120847, 7.408529, 7.408529, 7.408529, 3.286785, 6.204556, 5.942192, 5.942192, 5.942192, 3.788642, 7.120847, 3.82501, 3.953264, 6.4277, 6.022234, 7.408529, 5.511409, 5.511409, 5.511409, 4.6785, 4.6785, 2.110211, 3.565499, 2.989688, 3.047556, 5.562702, 5.616769, 3.174422, 3.342355, 7.120847, 7.120847, 4.843579, 4.843579, 4.100422, 6.4277, 6.4277, 4.189653, 4.189653, 6.897703, 7.408529, 7.408529, 5.799091, 5.868084, 5.868084, 2.989688, 4.980781, 3.292205, 5.799091, 5.799091, 3.736456, 3.901971, 5.562702, 5.105944, 5.105944, 4.869555, 4.869555, 7.120847, 7.120847, 5.673928, 5.673928, 5.673928, 5.799091, 6.4277, 6.561231, 6.561231, 6.309917, 6.309917, 6.309917, 6.309917, 5.562702, 5.562702, 5.562702, 7.120847, 5.734552, 5.673928, 5.673928, 5.673928, 5.673928, 1.863351, 5.416099, 2.304606, 3.189021, 3.218874, 6.561231, 2.830387, 2.830387, 7.120847, 7.408529, 2.7738, 2.806698, 5.511409, 5.511409, 5.734552, 5.868084, 5.942192, 7.408529, 7.408529, 4.722951, 4.745941, 4.150432, 7.408529, 7.408529, 7.408529, 4.273035, 4.396267, 6.309917, 6.309917, 6.109246, 6.109246, 6.109246, 5.329087, 7.408529, 5.416099, 5.416099, 5.416099, 2.474055, 4.818262, 5.616769, 5.616769, 5.371647, 5.371647, 2.678195, 2.678195, 2.678195, 5.416099, 5.416099, 5.416099, 7.408529, 7.408529, 7.408529, 5.416099, 5.462619, 5.462619, 2.224874, 1.524278, 5.511409, 6.309917, 6.309917, 6.309917, 5.329087, 5.371647, 5.371647, 5.288265, 5.511409, 7.408529, 7.408529, 7.120847, 7.120847, 6.022234, 6.022234, 2.770569, 4.869555, 4.869555, 3.05182, 3.05182, 4.429604, 5.249045, 5.511409, 5.799091, 4.244461, 4.951793, 6.022234, 5.329087, 4.869555, 4.869555, 2.161505, 2.213722, 4.769471, 4.769471, 6.561231, 6.561231, 6.897703, 7.120847, 2.977712, 3.189021, 3.189021, 5.734552, 5.734552, 4.951793, 4.980781, 3.407275, 7.408529, 3.413391, 4.273035, 3.942793, 6.309917, 4.769471, 5.249045, 5.673928, 5.734552, 1.995396, 2.327124, 6.022234, 6.022234, 6.022234, 5.416099, 5.416099, 5.416099, 5.942192, 5.942192, 5.942192, 5.174937, 6.4277, 6.4277, 7.120847, 7.120847, 5.616769, 5.616769, 5.868084, 6.4277, 6.4277, 6.561231, 6.561231, 3.383177, 3.389147, 3.483261, 5.734552, 5.616769, 6.561231, 6.561231, 5.616769, 5.616769, 5.416099, 5.562702, 7.120847, 6.204556, 6.204556, 6.204556, 6.561231, 6.561231, 6.561231, 6.561231, 7.120847, 7.120847, 7.120847, 7.120847, 2.973752, 5.139845, 7.120847, 7.120847, 7.120847, 3.711351, 3.953264, 5.249045, 5.249045, 3.86275, 3.86275, 3.86275, 7.120847, 7.120847, 4.818262, 4.869555, 4.869555, 4.869555, 5.329087, 5.371647, 5.371647, 5.371647, 6.204556, 6.204556, 6.204556, 6.204556, 4.176408, 4.555897, 5.511409, 5.511409, 6.309917, 6.309917, 5.288265, 6.561231, 7.120847, 5.734552, 7.408529, 7.408529, 7.408529, 5.511409, 5.511409, 5.511409, 5.868084, 6.022234, 6.022234, 6.022234, 7.408529, 7.408529, 7.408529, 3.662954, 4.843579, 7.408529, 7.408529, 7.408529, 4.273035, 4.273035, 4.273035, 5.511409, 5.511409, 4.793569, 7.120847, 7.120847, 7.120847, 6.561231, 6.561231, 6.561231, 5.041405, 5.073154, 1.797837, 3.082191, 2.106884, 2.111879, 6.897703, 6.897703, 4.818262, 6.561231, 6.561231, 6.561231, 5.174937, 5.174937, 7.120847, 7.408529, 5.799091, 5.799091, 5.799091, 4.189653, 4.189653, 4.189653, 6.309917, 6.4277, 1.252256, 2.253312, 4.364006, 6.309917, 6.309917, 6.309917, 5.329087, 5.371647, 5.673928, 5.734552, 6.715382, 7.408529, 7.408529, 7.120847, 7.408529, 4.203076, 4.216682, 4.244461, 7.408529, 3.753551, 4.364006, 4.518157, 4.980781, 6.4277, 5.868084, 3.728018, 5.139845, 6.561231, 6.561231, 4.843579, 4.843579, 4.615321, 4.615321, 5.562702, 5.562702, 5.562702, 4.481789, 5.371647, 5.073154, 5.562702, 5.942192, 7.408529, 7.408529, 4.46409, 5.868084, 6.561231, 6.561231, 4.923622, 4.923622, 7.408529, 7.408529, 4.843579, 4.869555, 7.120847, 7.120847, 7.120847, 2.675259, 5.139845, 4.595118, 4.595118, 4.595118, 5.329087, 5.416099, 5.416099, 7.408529, 7.408529, 6.561231, 6.561231, 6.561231, 3.00181, 3.018203, 6.309917, 3.05182, 6.897703, 7.120847, 5.799091, 5.799091, 5.799091, 2.965878, 5.105944, 6.897703, 7.120847, 5.249045, 5.249045, 5.371647, 5.371647, 5.371647, 5.462619, 5.511409, 5.511409, 7.408529, 5.799091, 5.799091, 5.799091, 4.615321, 5.139845, 5.462619, 5.462619, 3.694957, 3.770943, 6.4277, 6.4277, 3.551314, 3.551314, 3.551314, 3.551314, 5.562702, 6.715382, 5.942192, 5.942192, 5.942192, 4.429604, 4.429604, 4.429604, 4.429604, 2.343826, 5.041405, 7.408529, 7.408529, 7.408529, 4.0883, 6.309917, 4.189653, 4.189653, 6.715382, 7.408529, 7.408529, 7.120847, 7.120847, 2.601779, 2.601779, 2.601779, 6.309917, 6.309917, 5.942192, 5.942192, 6.204556, 6.204556, 6.309917, 6.309917, 2.495874, 4.041233, 5.371647, 5.562702, 5.616769, 7.120847, 7.120847, 6.561231, 6.561231, 6.561231, 7.408529, 7.408529, 3.218874, 3.303134, 5.511409, 5.511409, 5.868084, 5.868084, 5.868084, 5.942192, 5.942192, 5.942192, 6.109246, 6.109246, 6.109246, 3.882168, 5.868084, 4.007331, 4.007331, 5.673928, 5.673928, 2.036342, 1.467481, 2.897669, 5.734552, 5.868084, 5.868084, 7.408529, 7.408529, 6.4277, 6.4277, 6.4277, 5.562702, 5.562702, 2.092044, 6.561231, 2.101913, 2.156255, 6.4277, 6.561231, 5.511409, 4.722951, 4.793569, 4.818262, 7.408529, 7.408529, 3.193935, 4.041233, 4.722951, 4.722951, 4.163336, 4.163336, 3.996282, 4.364006, 5.174937, 5.174937, 5.734552, 6.4277, 6.4277, 6.4277, 6.4277, 3.797611, 6.4277, 5.211304, 5.329087, 4.150432, 4.150432, 4.615321, 4.63594, 3.325358, 3.325358, 3.371343, 4.230475, 7.408529, 4.396267, 5.942192, 7.408529, 4.63594, 7.408529, 7.408529, 6.561231, 6.561231, 5.616769, 5.616769, 7.408529, 5.734552, 4.189653, 6.204556, 6.204556, 4.203076, 4.203076, 6.4277, 6.4277, 6.4277, 6.4277, 6.561231, 6.561231, 2.826968, 3.86275, 3.86275, 3.872412, 7.120847, 7.408529, 7.408529, 6.561231, 7.120847, 7.408529, 7.120847, 7.408529, 3.496506, 5.174937, 7.408529, 7.408529, 4.745941, 7.120847, 5.371647, 7.120847, 7.120847, 6.204556, 6.715382, 6.309917, 6.309917, 4.203076, 4.203076, 7.408529, 7.408529, 4.722951, 4.769471, 4.769471, 2.345934, 5.562702, 3.753551, 3.753551, 5.616769, 5.673928, 5.673928, 2.796714, 5.105944, 4.163336, 4.163336, 5.734552, 5.734552, 4.203076, 4.203076, 4.150432, 4.163336, 4.595118, 4.595118, 4.499808, 5.329087, 4.980781, 4.980781, 5.942192, 5.942192, 5.942192, 5.942192, 3.670859, 3.68686, 7.408529, 7.408529, 7.408529, 4.843579, 4.843579, 4.843579, 4.843579, 3.260117, 7.408529, 7.408529, 7.408529, 7.408529, 3.314184, 3.314184, 3.314184, 6.561231, 6.561231, 3.450895, 4.203076, 5.073154, 5.105944, 5.799091, 5.799091, 5.105944, 5.371647, 6.4277, 6.4277, 6.561231, 6.561231, 4.923622, 4.923622, 4.923622, 6.897703, 7.120847, 7.120847, 4.818262, 7.408529, 4.869555, 4.869555, 7.120847, 7.120847, 7.120847, 3.912021, 7.120847, 4.287633, 7.408529, 4.317486, 4.348258, 7.408529, 6.4277, 6.561231, 6.561231, 5.673928, 5.673928, 5.734552, 6.561231, 6.561231, 6.561231, 7.408529, 1.192588, 2.389044, 2.934987, 6.022234, 6.022234, 6.022234, 6.561231, 6.561231, 6.561231, 5.462619, 5.462619, 6.204556, 6.309917, 6.309917, 5.139845, 5.139845, 5.105944, 5.139845, 5.139845, 4.595118, 5.511409, 5.105944, 5.105944, 4.112692, 4.150432, 7.408529, 7.408529, 7.408529, 7.408529, 5.462619, 5.462619, 7.408529, 5.562702, 7.408529, 6.4277, 6.4277, 6.4277, 5.010634, 5.868084, 5.868084, 5.868084, 7.120847, 5.868084, 5.868084, 5.868084, 1.647526, 6.309917, 1.847847, 4.244461, 7.408529, 7.408529, 6.4277, 6.561231, 6.309917, 6.4277, 5.462619, 5.511409, 1.98652, 1.98652, 6.204556, 6.309917, 2.993712, 2.997753, 3.030678, 6.561231, 5.562702, 6.109246, 6.4277, 6.4277, 7.408529, 7.408529, 6.022234, 6.204556, 6.204556, 4.332754, 5.371647, 4.769471, 6.4277, 6.4277, 5.010634, 5.010634, 4.818262, 5.511409, 5.511409, 5.511409, 5.462619, 5.799091, 6.715382, 6.715382, 1.152139, 1.469235, 1.671956, 6.4277, 6.4277, 5.211304, 5.562702, 6.4277, 1.76426, 1.802727, 4.722951, 4.125114, 4.793569, 4.700479, 4.818262, 5.416099, 5.462619, 7.408529, 5.942192, 5.942192, 2.786829, 3.018203, 6.897703, 3.039081, 7.120847, 6.204556, 6.204556, 4.176408, 6.022234, 4.348258, 7.408529, 7.120847, 7.120847, 7.120847, 3.265394, 3.292205, 3.544296, 4.700479, 6.715382, 6.715382, 4.429604, 4.656993, 7.120847, 4.793569, 5.942192, 5.942192, 7.408529, 7.408529, 7.408529, 4.518157, 4.769471, 6.309917, 7.408529, 6.561231, 7.120847, 7.120847, 2.813409, 3.678827, 5.139845, 6.561231, 5.371647, 5.371647, 4.163336, 4.163336, 4.163336, 4.481789, 4.518157, 7.408529, 5.288265, 6.309917, 5.673928, 5.673928, 3.953264, 4.189653, 4.203076, 4.203076, 7.408529, 5.562702, 5.616769, 5.616769, 4.769471, 6.561231, 6.561231, 6.561231, 4.896223, 4.896223, 5.799091, 5.868084, 5.868084, 5.868084, 4.287633, 4.302448, 4.302448, 4.302448, 6.204556, 6.561231, 6.561231, 6.561231, 7.408529, 7.408529, 4.380007, 4.980781, 5.010634, 5.562702, 5.562702, 6.309917, 6.309917, 6.309917, 1.813817, 5.734552, 2.826968, 4.555897, 6.309917, 6.309917, 4.287633, 4.287633, 6.561231, 6.561231, 3.353849, 3.353849, 7.120847, 7.120847, 6.561231, 7.408529, 7.408529, 7.408529, 3.788642, 3.93243, 5.799091, 5.868084, 6.561231, 6.561231, 6.561231, 4.6785, 6.897703, 4.769471, 4.769471, 5.734552, 5.734552, 5.799091, 2.369414, 3.145849, 7.408529, 7.408529, 2.861694, 2.861694, 7.408529, 4.700479, 5.010634, 5.010634, 5.010634, 6.897703, 6.897703, 6.561231, 6.561231, 6.561231, 4.793569, 4.818262, 4.818262, 4.869555, 7.408529, 2.329197, 2.393459, 2.393459, 4.700479, 4.722951, 4.481789, 4.348258, 4.380007, 4.380007, 3.365478, 3.389147, 3.389147, 7.408529, 7.408529, 7.408529, 7.408529, 7.408529, 7.408529, 7.408529, 7.408529, 7.408529, 7.408529, 5.073154, 5.799091, 5.868084, 5.734552, 5.799091, 5.799091, 6.109246, 6.204556, 6.204556, 6.204556, 5.073154, 5.799091, 5.799091, 5.799091, 7.408529, 7.408529, 5.734552, 5.734552, 5.734552, 3.286785, 3.314184, 3.314184, 3.383177, 5.942192, 6.897703, 7.120847, 7.408529, 2.950313, 3.438237, 4.189653, 4.189653, 4.189653, 5.174937, 5.174937, 5.174937, 2.556499, 6.4277, 5.942192, 5.942192, 5.942192, 2.599058, 2.601779, 2.601779, 3.371343, 4.869555, 6.204556, 7.408529, 7.408529, 6.4277, 6.4277, 3.753551, 3.753551, 3.753551, 6.561231, 6.561231, 6.561231, 6.715382, 6.897703, 7.120847, 1.877778, 3.193935, 4.793569, 5.139845, 5.139845, 5.942192, 5.942192, 7.408529, 7.408529, 5.511409, 5.511409, 5.511409, 2.245649, 2.245649, 6.561231, 6.561231, 6.561231, 5.868084, 5.868084, 5.868084, 6.204556, 6.309917, 6.309917, 4.951793, 6.561231, 6.561231, 7.120847, 7.408529, 6.561231, 6.561231, 6.897703, 6.897703, 5.734552, 5.734552, 4.46409, 5.799091, 5.799091, 5.799091, 4.869555, 4.869555, 7.408529, 7.408529, 7.408529, 3.728018, 4.273035, 4.980781, 4.980781, 4.980781, 7.120847, 7.408529, 5.868084, 5.868084, 5.868084, 2.635023, 4.481789, 4.364006, 4.364006, 5.616769, 4.722951, 7.408529, 7.408529, 7.408529, 3.974542, 4.203076, 5.511409, 5.511409, 4.258646, 4.273035, 4.273035, 3.974542, 3.985353, 4.041233, 6.715382, 4.745941, 5.868084, 5.868084, 5.868084, 5.288265, 5.329087, 5.329087, 6.561231, 6.561231, 6.561231, 5.371647, 6.309917, 6.204556, 6.204556, 7.408529, 7.408529, 7.408529, 6.204556, 6.561231, 6.561231, 6.561231, 7.408529, 7.408529, 5.673928, 5.942192, 7.120847, 7.408529, 5.371647, 5.371647, 5.371647, 5.371647, 3.901971, 1.94611, 5.799091, 3.342355, 3.342355, 3.342355, 3.457285, 6.4277, 6.4277, 3.503195, 3.503195, 5.073154, 5.105944, 4.700479, 5.329087, 5.416099, 5.462619, 5.734552, 5.734552, 5.734552, 4.007331, 4.203076, 5.673928, 5.673928, 7.408529, 7.408529, 7.408529, 6.109246, 6.4277, 6.4277, 7.120847, 7.408529, 2.705023, 3.314184, 3.359647, 3.359647, 6.561231, 6.561231, 6.561231, 7.408529, 2.418096, 5.416099, 6.561231, 5.868084, 5.868084, 4.793569, 4.843579, 6.309917, 5.799091, 6.109246, 6.561231, 3.438237, 5.868084, 6.561231, 6.4277, 7.120847, 7.408529, 4.951793, 4.980781, 4.150432, 5.211304, 7.120847, 7.408529, 4.793569, 6.561231, 7.408529, 7.408529, 5.616769, 5.616769, 6.4277, 6.4277, 6.561231, 6.561231, 3.091041, 4.63594, 4.63594, 7.408529, 5.616769, 5.616769, 4.536849, 4.793569, 5.942192, 5.371647, 5.371647, 7.408529, 7.408529, 4.317486, 4.348258, 5.416099, 5.462619, 5.073154, 5.616769, 5.616769, 5.868084, 5.868084, 4.980781, 7.120847, 5.511409, 5.562702, 5.562702, 6.109246, 7.408529, 6.4277, 6.4277, 4.018505, 4.029804, 4.029804, 4.029804, 4.555897, 4.923622, 4.923622, 4.923622, 5.868084, 5.868084, 5.868084, 6.561231, 6.561231, 6.561231, 6.561231, 4.536849, 6.561231, 7.120847, 7.120847, 7.408529, 7.120847, 7.120847, 5.562702, 5.562702, 5.562702, 5.416099, 5.868084, 5.868084, 6.561231, 6.561231, 4.348258, 7.120847, 7.120847, 7.120847, 4.429604, 5.799091, 5.799091, 6.204556, 6.204556, 5.734552, 5.734552, 5.868084, 5.868084, 5.371647, 5.371647, 7.408529, 7.408529, 7.408529, 2.024034, 2.111879, 2.111879, 2.111879, 7.408529, 4.076324, 4.595118, 4.951793, 4.951793, 7.120847, 7.408529, 7.408529, 2.411317, 1.709201, 2.777041, 4.896223, 6.022234, 6.022234, 5.249045, 5.249045, 3.736456, 4.018505, 5.105944, 5.105944, 4.745941, 4.745941, 5.734552, 5.799091, 5.673928, 5.673928, 6.109246, 6.561231, 2.654939, 4.150432, 5.868084, 5.868084, 3.104464, 3.169603, 5.799091, 4.364006, 5.511409, 4.722951, 3.314184, 3.325358, 7.408529, 3.342355, 7.408529, 6.022234, 6.4277, 7.408529, 7.408529, 7.408529, 5.734552, 6.4277, 6.4277, 6.4277, 4.575315, 4.575315, 5.139845, 5.139845, 5.416099, 5.416099, 6.309917, 7.408529, 7.120847, 7.120847, 7.120847, 7.120847, 7.120847, 7.408529, 2.69003, 4.203076, 7.408529, 5.416099, 7.408529, 5.511409, 5.511409, 4.6785, 4.700479, 5.734552, 5.734552, 5.734552, 5.371647, 5.673928, 5.799091, 6.561231, 6.561231, 4.595118, 5.734552, 6.561231, 6.561231, 6.109246, 7.120847, 6.561231, 6.561231, 6.561231, 5.942192, 5.942192, 5.673928, 5.673928, 5.673928, 3.806661, 3.806661, 7.120847, 3.834312, 5.462619, 5.511409, 5.616769, 7.408529, 4.287633, 4.287633, 4.302448, 4.302448, 2.249473, 2.954181, 4.63594, 4.63594, 4.63594, 6.022234, 7.120847, 6.309917, 6.309917, 3.254868, 3.953264, 4.018505, 4.052794, 7.408529, 6.4277, 6.4277, 6.022234, 6.022234, 4.656993, 5.616769, 6.715382, 6.715382, 5.416099, 5.462619, 7.408529, 7.408529, 7.408529, 5.288265, 5.616769, 5.616769, 6.4277, 6.4277, 5.673928, 5.734552, 5.799091, 3.719649, 5.562702, 5.734552, 3.882168, 3.882168, 3.882168, 4.125114, 6.109246, 7.120847, 7.120847, 6.4277, 6.4277, 4.273035, 4.273035, 4.273035, 5.249045, 6.561231, 6.561231, 6.561231, 7.408529, 7.408529, 7.408529, 5.616769, 5.673928, 3.419545, 3.797611, 4.041233, 4.041233, 5.288265, 5.288265, 4.793569, 6.4277, 6.4277, 4.980781, 4.980781, 5.942192, 5.942192, 5.942192, 3.064723, 3.127244, 3.276032, 5.105944, 5.105944, 5.371647, 5.371647, 5.371647, 6.309917, 6.309917, 6.309917, 4.230475, 5.799091, 5.799091, 5.799091, 6.204556, 6.204556, 6.204556, 5.734552, 5.734552, 5.734552, 6.561231, 6.561231, 6.561231, 5.868084, 5.868084, 5.868084, 6.561231, 6.561231, 6.561231, 5.371647, 5.371647, 5.371647, 5.010634, 5.511409, 5.511409, 5.511409, 6.897703, 6.897703, 6.897703, 7.120847, 7.408529, 7.408529, 6.561231, 6.561231, 6.561231, 3.286785, 4.499808, 4.555897, 7.120847, 7.120847, 3.86275, 3.86275, 4.818262, 4.332754, 7.408529, 4.951793, 4.980781, 7.408529, 7.408529, 3.005883, 4.481789, 3.963846, 3.963846, 3.974542, 5.462619, 5.462619, 5.462619, 6.022234, 6.022234, 5.462619, 5.462619, 6.309917, 6.309917, 6.309917, 4.951793, 5.073154, 7.408529, 7.408529, 7.408529, 5.868084, 5.942192, 5.942192, 6.309917, 6.561231, 6.561231, 6.561231, 7.408529, 4.923622, 4.923622, 4.923622, 4.923622, 2.678195, 1.953208, 2.572247, 7.408529, 7.408529, 7.408529, 4.499808, 4.499808, 4.951793, 6.561231, 5.868084, 7.408529, 7.408529, 7.408529, 5.329087, 5.799091, 6.204556, 7.408529, 6.4277, 4.244461, 4.769471, 4.793569, 5.105944, 5.105944, 4.216682, 4.595118, 7.408529, 7.408529, 6.309917, 6.4277, 5.511409, 5.511409, 7.408529, 7.408529, 7.408529, 4.951793, 4.951793, 3.179265, 3.179265, 3.179265, 5.462619, 6.309917, 6.309917, 6.309917, 5.942192, 5.942192, 5.942192, 1.598386, 7.120847, 3.174422, 6.715382, 6.715382, 3.223937, 3.223937, 6.715382, 7.408529, 6.897703, 3.342355, 6.022234, 6.022234, 3.407275, 3.407275, 4.302448, 4.302448, 4.302448, 3.308644, 3.308644, 3.308644, 6.309917, 6.309917, 6.309917, 2.993712, 3.018203, 4.700479, 3.189021, 6.897703, 6.897703, 7.120847, 7.120847, 4.843579, 5.174937, 7.408529, 6.4277, 5.562702, 6.109246, 6.109246, 4.125114, 4.163336, 4.163336, 6.897703, 6.897703, 4.244461, 5.288265, 5.174937, 5.174937, 5.616769, 5.616769, 7.120847, 7.120847, 4.429604, 4.536849, 4.536849, 6.561231, 6.561231, 4.176408, 4.332754, 4.332754, 6.022234, 6.022234, 4.722951, 5.673928, 5.868084, 5.868084, 6.4277, 6.4277, 6.561231, 6.561231, 4.273035, 4.273035, 4.273035, 4.273035, 1.783309, 2.418096, 2.751399, 3.039081, 3.039081, 3.996282, 7.120847, 4.041233, 6.4277, 6.4277, 6.4277, 3.93243, 3.93243, 6.715382, 6.897703, 6.897703, 5.799091, 5.799091, 5.511409, 5.511409, 5.868084, 6.561231, 4.0883, 5.211304, 5.249045, 6.022234, 6.022234, 4.656993, 4.656993, 5.139845, 5.139845, 5.139845, 7.120847, 7.408529, 7.408529, 6.561231, 6.561231, 6.561231, 4.029804, 7.408529, 6.204556, 6.204556, 6.204556, 7.408529, 7.408529, 7.408529, 4.189653, 4.189653, 4.189653, 6.4277, 6.4277, 6.4277, 6.4277, 6.561231, 6.561231, 6.561231, 7.408529, 7.408529, 7.408529, 7.408529, 2.813409, 4.380007, 4.380007, 4.380007, 3.516708, 3.516708, 4.980781, 4.980781, 4.980781, 4.176408, 7.408529, 4.203076, 4.203076, 5.942192, 5.942192, 5.942192, 5.942192, 5.616769, 6.109246, 6.561231, 6.561231, 7.408529, 7.408529, 7.408529, 7.120847, 2.854652, 5.942192, 5.942192, 6.022234, 4.258646, 4.258646, 4.258646, 5.105944, 5.139845, 5.868084, 5.734552, 4.150432, 7.408529, 4.843579, 4.843579, 4.869555, 4.869555, 6.309917, 6.309917, 6.309917, 7.408529, 7.408529, 7.408529, 4.615321, 4.896223, 6.561231, 6.561231, 6.561231, 6.561231, 6.4277, 6.561231, 6.561231, 4.536849, 6.4277, 6.4277, 4.6785, 4.6785, 4.745941, 4.745941, 4.745941, 6.561231, 6.561231, 6.561231, 5.942192, 5.942192, 5.942192, 5.942192, 1.789336, 1.727219, 3.655111, 6.309917, 6.309917, 6.309917, 4.481789, 4.481789, 4.481789, 6.109246, 6.109246, 6.109246, 5.105944, 7.408529, 5.174937, 5.799091, 5.868084, 4.244461, 4.287633, 7.120847, 7.120847, 6.109246, 6.561231, 7.120847, 7.120847, 3.68686, 3.901971, 6.561231, 6.561231, 5.562702, 5.562702, 3.882168, 5.105944, 5.799091, 5.799091, 4.396267, 4.396267, 2.443356, 4.869555, 5.673928, 5.799091, 2.520689, 3.348086, 6.4277, 3.039081, 7.408529, 6.022234, 6.4277, 7.408529, 7.408529, 5.416099, 6.204556, 6.022234, 6.022234, 3.892021, 4.364006, 4.869555, 4.869555, 7.120847, 7.408529, 2.230498, 4.656993, 7.408529, 7.408529, 7.408529, 5.105944, 7.408529, 5.174937, 5.799091, 5.868084, 2.923645, 3.444546, 3.70312, 4.896223, 4.332754, 5.105944, 4.923622, 4.317486, 7.408529, 4.348258, 3.330991, 3.348086, 3.353849, 7.408529, 7.408529, 7.408529, 3.806661, 6.309917, 7.120847, 7.120847, 7.120847, 7.120847, 4.446698, 4.46409, 7.120847, 7.120847, 6.561231, 6.561231, 6.897703, 6.897703, 5.139845, 5.174937, 7.120847, 7.408529, 7.408529, 7.408529, 4.446698, 4.869555, 4.869555, 4.896223, 5.462619, 5.511409, 5.562702, 2.535879, 3.843702, 5.249045, 5.673928, 6.309917, 6.309917, 6.204556, 6.204556, 6.204556, 7.120847, 7.408529, 6.897703, 7.408529, 7.408529, 7.408529, 6.715382, 7.408529, 7.120847, 7.120847, 4.348258, 4.380007, 3.425737, 4.656993, 3.762209, 3.762209, 4.869555, 4.869555, 4.869555, 7.120847, 7.120847, 7.120847, 3.104464, 3.108978, 3.108978, 3.113514, 7.408529, 3.670859, 3.68686, 3.68686, 3.319755, 3.319755, 3.319755, 3.319755, 2.362955, 7.408529, 7.408529, 7.408529, 7.408529, 6.897703, 2.601779, 2.601779, 2.601779, 3.694957, 6.4277, 6.4277, 3.753551, 3.753551, 7.120847, 7.408529, 7.408529, 4.63594, 4.63594, 6.897703, 7.120847, 7.408529, 5.174937, 5.616769, 5.799091, 5.799091, 7.408529, 7.408529, 6.561231, 6.561231, 6.561231, 7.408529, 6.897703, 7.120847, 2.125325, 2.897669, 7.408529, 7.408529, 7.408529, 6.897703, 6.897703, 6.897703, 5.868084, 5.868084, 5.616769, 5.616769, 5.673928, 2.861694, 2.861694, 4.700479, 4.700479, 4.700479, 7.408529, 6.4277, 6.561231, 6.561231, 4.980781, 5.041405, 7.408529, 6.4277, 6.561231, 6.309917, 7.408529, 6.561231, 6.561231, 6.561231, 1.953208, 1.75604, 7.408529, 7.408529, 7.408529, 5.942192, 6.022234, 5.616769, 5.616769, 5.616769, 2.840714, 3.444546, 3.872412, 3.963846, 6.204556, 6.561231, 6.561231, 5.010634, 5.010634, 7.408529, 7.408529, 5.562702, 5.616769, 5.616769, 7.120847, 7.120847, 7.120847, 2.007354, 2.360812, 5.371647, 5.371647, 3.330991, 3.330991, 3.476703, 4.076324, 4.076324, 4.348258, 5.462619, 4.258646, 4.258646, 4.273035, 5.211304, 5.462619, 5.462619, 5.462619, 6.561231, 6.561231, 2.551304, 5.041405, 5.868084, 5.616769, 5.616769, 5.734552, 6.204556, 6.561231, 6.561231, 2.675259, 2.678195, 2.717181, 5.868084, 5.249045, 5.249045, 5.416099, 6.897703, 6.897703, 5.288265, 5.288265, 5.288265, 5.288265, 5.462619, 7.120847, 7.408529, 7.408529, 5.616769, 5.673928, 5.673928, 1.780908, 2.813409, 5.211304, 5.616769, 6.204556, 7.120847, 6.561231, 4.843579, 4.843579, 4.843579, 4.843579, 4.869555, 4.869555, 2.103567, 2.111879, 2.111879, 5.942192, 5.942192, 1.704746, 1.856862, 3.942793, 4.6785, 5.734552, 5.734552, 4.896223, 6.022234, 5.288265, 6.309917, 6.309917, 4.595118, 6.897703, 6.897703, 4.6785, 4.869555, 6.4277, 5.868084, 5.868084, 5.868084, 6.204556, 6.204556, 6.309917, 2.901339, 3.281394, 4.793569, 6.309917, 6.309917, 5.942192, 5.942192, 5.462619, 5.462619, 7.408529, 7.408529, 7.408529, 5.174937, 5.174937, 5.174937, 5.511409, 5.511409, 5.511409, 7.120847, 7.408529, 7.408529, 6.561231, 6.561231, 6.561231, 1.654899, 4.536849, 5.942192, 6.561231, 6.561231, 6.561231, 6.561231, 5.734552, 5.868084, 5.868084, 1.974807, 6.561231, 1.98652, 1.98652, 6.204556, 6.204556, 4.244461, 5.139845, 4.769471, 4.769471, 5.673928, 5.673928, 2.861694, 6.561231, 6.561231, 2.883124, 2.883124, 4.769471, 5.734552, 5.562702, 5.942192, 6.561231, 6.561231, 6.561231, 6.561231, 6.561231, 3.616792, 4.793569, 4.896223, 5.139845, 5.211304, 7.408529, 6.4277, 6.4277, 4.6785, 4.6785, 4.700479, 5.868084, 6.109246, 6.109246, 7.120847, 7.408529, 2.726398, 3.711351, 3.68686, 4.007331, 4.951793, 4.951793, 4.176408, 4.189653, 7.408529, 7.408529, 7.408529, 4.745941, 4.745941, 4.896223, 6.561231, 3.314184, 5.868084, 5.799091, 5.868084, 5.868084, 7.408529, 7.408529, 5.416099, 6.561231, 7.408529, 7.408529, 5.942192, 5.942192, 3.753551, 7.408529, 7.408529, 3.770943, 3.770943, 7.408529, 5.462619, 5.868084, 5.868084, 6.4277, 6.561231, 6.897703, 6.897703, 7.120847, 6.204556, 7.120847, 7.120847, 7.120847, 6.561231, 6.561231, 6.561231, 5.734552, 5.734552, 5.799091, 5.799091, 3.359647, 7.120847, 7.120847, 6.897703, 6.897703, 6.897703, 3.670859, 7.120847, 3.711351, 3.736456, 7.120847, 4.818262, 4.869555, 4.869555, 7.408529, 7.408529, 6.561231, 6.561231, 5.616769, 2.202692, 6.204556, 5.073154, 5.073154, 5.073154, 2.830387, 3.537328, 5.462619, 5.462619, 3.647329, 3.647329, 3.099969, 6.4277, 6.4277, 3.131863, 3.131863, 5.799091, 5.799091, 4.843579, 4.896223, 4.923622, 5.371647, 6.309917, 6.309917, 5.868084, 5.868084, 5.868084, 7.120847, 7.408529, 4.258646, 4.258646, 4.258646, 4.273035, 5.329087, 5.799091, 5.799091, 6.109246, 6.109246, 6.109246, 6.109246, 6.897703, 5.511409, 1.683855, 1.740949, 3.996282, 3.996282, 3.996282, 6.4277, 6.561231, 6.561231, 4.302448, 4.722951, 5.371647, 5.371647, 6.561231, 6.561231, 6.561231, 5.868084, 5.868084, 5.942192, 5.942192, 5.673928, 5.673928, 5.673928, 4.869555, 4.869555, 4.869555, 4.869555] }], known_words: ["1e40af", "a", "absensi", "acara", "acaranya", "ada", "adalah", "agar", "agenda", "agendakan", "aja", "akan", "akhir", "aktivis", "aku", "akun", "alamat", "aman", "an", "andi", "anggota", "angkatan", "arisan", "atas", "atau", "atur", "aula", "autobots", "automia", "b", "background", "bagian", "bagus", "bahasa", "bahwa", "balas", "balasan", "bantu", "bapak", "bareng", "baru", "beberapa", "bentuk", "berikut", "berisi", "berjudul", "berlokasi", "bersama", "bertema", "berwarna", "besok", "biar", "bikin", "bikinin", "bilang", "bimbingan", "binus", "biru", "bisa", "blok", "briefing", "bsk", "bu", "buat", "buatin", "buatkan", "budi", "buka", "bulan", "butuh", "c", "cabang", "calendar", "catat", "coba", "cocok", "cuti", "dalam", "dan", "dari", "daring", "data", "deadline", "dengan", "depan", "desain", "desainkan", "desainnya", "design", "deskripsi", "detail", "di", "diadakan", "dibatalkan", "dibuat", "dicatat", "diganti", "digital", "digitalnya", "dihari", "dijelaskan", "dikirim", "dikirimkan", "dilaksanakan", "dimas", "dimulai", "diskusi", "diundur", "divisi", "dokumen", "dong", "dosen", "draf", "draft", "dresscode", "e", "edit", "elegan", "elektronik", "email", "emailin", "emailkan", "emailnya", "evaluasi", "event", "family", "feedback", "file", "follow", "fontnya", "formal", "ganti", "gathering", "gaya", "gedung", "generate", "google", "gunakan", "hadir", "hai", "halaman", "hall", "halo", "hapus", "hari", "harusnya", "hasil", "headernya", "hijau", "himti", "hingga", "hitam", "hr", "html", "ibu", "info", "informasi", "ingatkan", "ingetin", "ingin", "ini", "invitation", "invite", "isi", "isinya", "itu", "izin", "jadi", "jadikan", "jadwal", "jadwalin", "jadwalkan", "jam", "jamnya", "jangan", "jelas", "judul", "judulnya", "juga", "jumat", "kabari", "kak", "kalau", "kalender", "kalenderkan", "kalimat", "kami", "kamis", "kampus", "kantor", "karena", "kartu", "kasih", "ke", "keakraban", "kegiatan", "kehadiran", "kelas", "kelompok", "keluarga", "kemarin", "kemudian", "kepada", "kepala", "keras", "kerja", "keuangan", "kirim", "kirimin", "kirimkan", "klien", "konfirmasi", "konsultasi", "kontak", "konteks", "kontrak", "koordinasi", "koreksi", "kuliah", "kurang", "lagi", "lalu", "lamaran", "landing", "lantai", "laporan", "latar", "ldk", "lebih", "legends", "lengkap", "lewat", "logo", "lokasi", "lokasinya", "lomba", "lucu", "lupa", "lusa", "maaf", "magang", "makasih", "make", "malam", "mas", "masuk", "masukin", "masukkan", "mau", "meeting", "melalui", "meminta", "menarik", "mengenai", "menghadiri", "mengingatkan", "mengirim", "mengundang", "menit", "menjadi", "merah", "min", "minggu", "mingguan", "minimalis", "minta", "mobile", "mohon", "mulai", "nada", "nama", "narasumber", "nasional", "ngabarin", "nomor", "nov", "nuansa", "nya", "online", "oranye", "pada", "page", "pagi", "pak", "pakai", "panitia", "party", "pasang", "pastikan", "peluncuran", "pembayaran", "pemberitahuan", "pemberitahuannya", "pembimbing", "pembukanya", "penagihan", "penawaran", "pendaftaran", "penerima", "pengajian", "pengajuan", "pengingat", "pengumuman", "penjualan", "penting", "penutupnya", "perbaiki", "perbarui", "perlu", "permintaan", "permisi", "permohonan", "pernikahan", "persiapan", "pertemuan", "perubahan", "pesan", "peserta", "piket", "pindahkan", "plus", "poin", "poster", "presentasi", "produk", "profesional", "progres", "proposal", "proyek", "pukul", "pusat", "putih", "rabu", "ramah", "ramai", "rancang", "rangkum", "rangkuman", "rapat", "reminder", "reschedule", "reservasi", "resmi", "reuni", "review", "revisi", "revisikan", "rina", "rsvp", "ruang", "rumah", "rutin", "sabtu", "sakit", "salah", "salam", "sama", "sampai", "santai", "saya", "schedule", "sebagai", "sebelum", "sebelumnya", "sebuah", "secara", "secepatnya", "sederhana", "segera", "sehari", "sekalian", "sekaligus", "sekarang", "sekelas", "sekian", "selaku", "selamat", "selasa", "seluruh", "seminar", "semua", "semuanya", "senin", "serta", "sertakan", "sesi", "sesuai", "set", "setelah", "setiap", "setor", "siang", "siapkan", "simpan", "simpel", "singkat", "sinta", "situs", "slot", "soal", "sopan", "sore", "subjek", "subjeknya", "sudah", "sunting", "supaya", "surat", "surel", "susun", "susunan", "syukuran", "tadi", "tagihan", "tahun", "tambah", "tambahkan", "tanda", "tandai", "tangan", "tanggal", "tanggalnya", "telat", "tema", "teman", "temanya", "tempat", "tempatnya", "template", "tentang", "terbaru", "terdapat", "terima", "terkait", "terlalu", "tersebut", "terus", "tgl", "thanks", "tidak", "tim", "to", "tolong", "tombol", "tomia", "tone", "town", "tugas", "tujuan", "tulis", "tuliskan", "typo", "ubah", "ucapan", "ui", "ujian", "ulang", "undangan", "undangannya", "ungu", "untuk", "up", "urus", "utama", "ux", "via", "waktu", "warna", "warnanya", "web", "wib", "wisuda", "workshop", "x", "xx", "xxxx", "xxxxx", "ya", "yang", "zoom"], weights: [[-0.089238, -0.089238, -0.089238, -0.089238, 0.795859, 0.2403, -0.071254, -0.042341, -0.042341, 0.137616, 0.137616, 0.137616, 1.139799, 1.142209, 1.144489, 0.011807, 0.624668, 0.032151, 0.032151, 0.614118, 0.614118, -0.016314, -0.016314, -0.016314, 0.214241, 0.148688, 0.148688, 9391e-6, 9391e-6, 0.021248, 0.021248, 0.135588, 0.152726, -0.04008, 0.055033, -0.01491, -0.01491, -0.013276, -0.013276, -0.013276, -0.360386, -0.126893, -0.102196, -0.010026, -0.216137, -0.068437, -0.171124, -0.069095, -0.15663, -0.13912, -0.13912, 0.125512, 0.142251, 0.071102, -0.033799, 0.122208, 0.091504, 0.091504, -8668e-6, 8379e-6, 8379e-6, -0.020509, -0.020509, -0.246508, 0.118223, 0.016946, -0.020386, -0.020386, -0.226349, -0.213938, -0.023832, -0.184945, -0.124867, -0.085179, -0.078432, -0.046395, 0.099348, 2572e-6, -0.038165, -0.038165, 0.255869, 0.168214, 0.125474, 0.030478, -0.067201, -0.067201, -306e-5, -0.054894, -0.054894, -0.188181, -0.026537, 0.044867, 0.101008, -0.198389, -0.174875, -0.120482, 0.29007, 0.296841, -0.237322, -0.062798, -0.062798, -0.340845, -0.340845, -0.093572, -0.093572, 0.198284, 0.198284, 0.169006, 0.169006, -0.088909, -0.178826, -0.148281, -0.148281, 0.179327, 0.184999, 0.184999, 0.252043, 0.263148, 0.263148, 0.052545, 0.052545, 0.052545, -0.681905, -0.026925, -0.626948, -0.626948, 0.045951, 0.045951, -0.168974, -0.168974, -0.060849, -0.060849, -0.043955, -0.043955, 0.247294, -0.084434, 0.57356, 437e-6, 437e-6, 0.246473, 0.246473, -0.042161, -0.042358, 0.466933, 0.435497, -0.037373, 0.04622, -0.064586, -0.053935, -0.053935, -0.011141, -0.011141, -4434e-6, -4434e-6, -0.027723, -0.027723, -0.027723, -0.139671, -1.037509, -0.194395, -0.194395, -1.128236, -1.128236, -0.015425, -0.015425, 0.24777, 0.24777, -0.15772, -0.15772, 0.046964, 0.194035, 0.194035, -0.011371, -0.011371, 0.114307, 0.114307, -0.267932, -0.296637, -0.064812, 0.106587, 0.035632, 0.035632, 0.837049, 1.103566, -0.04457, -0.04457, -0.167319, -0.063212, -0.117994, 0.119348, 0.119348, -0.488237, -0.020924, -0.476485, 0.089637, 0.089637, 0.128582, -0.021964, -0.059396, -0.04035, -0.011911, 0.049699, 0.140542, 0.109212, 0.041937, -4323e-6, 0.308333, 0.336506, -0.012381, 0.043602, 0.043602, 0.10916, 0.10916, -0.072591, -0.055708, -0.069008, -0.013585, -0.013585, -0.045823, -0.045823, -0.552646, -0.495155, -0.495155, -0.103929, -0.103929, -1.395456, -0.088013, -0.115971, -0.115971, -0.115971, -0.094468, -0.094468, -0.067948, -0.037461, -1.533, -1.533, -1.532155, -0.15244, 0.607642, 0.096895, 0.096895, 0.548382, 0.548382, -0.406768, -0.155322, -0.154319, -0.154319, -0.021799, -0.021799, -0.021799, -0.073571, -0.073571, -0.073571, -0.29655, -0.042698, -0.042698, -0.039058, -0.039058, -0.256156, -0.256156, -0.531136, -0.804657, -0.645044, -0.645044, -0.154919, -0.154919, -0.168132, -0.168132, 0.089297, 0.103967, 0.103967, -0.013442, -0.013442, 0.264566, 0.264566, 0.264566, -0.102088, -0.102088, -0.102088, -0.106997, 0.19147, -0.035512, -0.035512, -506e-5, -506e-5, -0.213091, -0.198546, -9028e-6, -0.042584, -0.154562, -0.154562, 0.470341, 0.508551, -0.076954, -0.014111, -0.014111, -0.021085, -0.021085, -0.021085, -0.145253, -0.135349, -0.135349, 0.021248, 0.021248, 0.083437, 0.083437, -0.10814, -0.10814, 0.118131, 0.050631, 0.061111, -0.417746, -0.417746, -0.417746, 0.06094, 0.089305, 0.089305, 0.089305, 0.262319, -0.277169, -0.277169, 0.419083, 0.669194, 0.335226, -0.220755, 0.193734, 0.193734, 0.057405, 0.066677, -0.323522, -0.322323, -0.251871, -0.251871, -0.169186, -0.123878, -0.10756, -0.10756, -0.10756, -0.061171, -0.061171, -0.061171, 0.82316, 1.052159, 0.667003, -0.420607, 1.094544, 0.732512, 0.819879, -0.165775, 0.125547, 0.112297, -0.05159, -0.05159, -0.05159, -0.112389, 3707e-6, 3707e-6, -0.245837, -0.245837, 0.02976, 0.046043, -0.512849, 0.254474, -0.296871, -0.296871, 0.092391, 0.092391, 0.376483, -0.140223, 0.548756, -0.120169, 0.038301, -0.021679, 0.07396, 0.091309, 0.0406, -0.231656, -0.056624, -0.193871, 0.051666, 0.051666, -0.987411, -1.031749, -0.111437, -0.111437, 0.717852, 0.717852, -0.03638, -0.03638, -0.024235, 0.16449, -0.0205, -0.13912, -0.218611, -0.044725, -0.198779, -0.5702, -0.569125, 3486e-6, -0.014113, 0.011946, 0.16645, 0.16645, -0.021745, -0.021745, -0.304599, -0.304324, -0.304324, 0.147009, 0.153419, 0.153419, -0.373818, -0.311158, -0.20296, -0.022719, -0.147394, -0.022548, -0.022548, -0.150326, -0.150326, 0.328557, 0.254989, 0.254989, -0.070852, -0.070852, -0.039991, -0.312144, -0.056812, -0.056812, -0.521431, -0.521431, -0.037028, -0.037028, 0.139697, -0.042139, 0.178667, -0.041412, -0.041412, -0.018387, -0.066557, 0.021248, 0.021248, 0.021248, -0.115887, -0.135757, -0.135757, 0.14549, 0.14549, 0.041402, 0.041402, -0.104696, -0.104696, 0.070693, -0.031549, -0.019818, -0.019818, -0.014401, -0.014401, -0.010928, -0.010928, 0.424984, -0.01594, -0.01594, 0.112297, 0.112297, 0.379245, 0.379245, -0.10045, -0.025147, -0.050269, -0.050269, -0.02514, -0.02514, -0.230812, -0.148682, -0.130513, 0.102397, 0.102397, 0.351963, -9371e-6, -0.051234, 0.395073, -0.178367, -0.178367, -1732e-6, 0.222586, 0.222586, -0.060387, -0.060387, -0.030055, -0.01652, -0.016099, -0.105384, -0.031859, -0.128477, 0.287104, -0.168795, -0.029194, -0.170039, -0.156604, -0.114026, -0.114026, -0.103919, 0.284915, -0.253797, -0.129495, 0.154769, 0.14549, 0.14549, -994e-5, 0.093953, 0.093953, -0.273319, -0.210848, -0.210848, -0.287297, -0.203792, -0.073839, -0.073839, -0.076757, -0.075094, -0.061507, -0.061507, -0.159477, -0.159477, 0.13124, -0.05276, -0.037015, -0.037015, 0.094115, -0.063153, -0.063153, 0.191414, 0.191414, -0.165049, -0.160714, -0.160714, -0.018675, -0.018675, -0.018675, -0.24708, -0.178372, -0.171664, -0.171664, -0.042389, -0.042389, -0.039552, -0.14287, -0.153832, -0.153832, 0.579397, 0.603239, 0.375444, 0.375444, 0.30438, -0.055987, 0.338936, 0.077988, 0.039722, 0.051625, -0.101234, -0.101234, 0.138362, 0.138362, 0.204615, 0.247645, -0.035855, -0.231267, -0.167335, -0.141044, -0.192897, -0.168195, -0.157914, -0.051646, -0.07176, -0.062135, -0.113485, -0.041788, 0.194013, -0.057372, 0.172187, -0.303813, -0.025299, -0.068818, -0.068734, -0.104347, 0.129663, 0.608179, -0.116308, -0.184941, -0.104278, -0.104976, -0.04114, -0.142869, -0.142869, 0.12127, 0.137807, -0.244865, -0.247457, -0.247457, -0.088073, -0.085166, -0.085166, -0.017351, -7964e-6, -0.029798, -0.075887, -0.075887, -0.058907, -0.141428, -0.076199, -0.01101, 0.017252, 0.10597, 0.82266, 0.85042, 0.85042, -0.026048, -0.026048, -0.041093, -0.030527, 0.42421, 0.531591, 0.24912, 0.24912, -0.067343, -0.067343, -0.1193, -0.03176, -0.102302, 0.530972, 0.553098, -0.045029, -0.132241, -0.012915, -0.012915, 0.164613, 0.164613, 0.258512, 0.269027, 0.226019, -0.191988, -0.188218, -0.188218, -0.306214, -0.306214, -0.078163, -0.078163, -0.026925, -0.068554, -0.068554, -0.068554, 0.289023, 0.162579, 0.162579, 0.022808, 0.022808, 0.189831, 0.189831, 0.25465, 0.561251, 0.049489, 0.049489, -0.031724, -0.031724, -0.123229, -0.123229, 0.449064, 0.292522, 0.227597, -0.067133, -0.062361, 0.43139, 0.43139, -0.080622, -0.080622, -0.080622, 0.26597, 0.134469, 0.028788, 0.141857, -0.045355, 0.043828, 0.147976, -0.039042, -0.217474, -0.217474, -0.078044, -0.078044, 0.111246, 0.111246, -0.042585, -0.237846, -0.016867, 0.475342, 0.021601, 0.097276, -0.087738, 0.214549, 0.201407, 0.023608, 0.235275, 0.235275, -0.233207, -0.233207, 0.315943, 0.323449, 0.012309, 0.255567, 0.34679, -0.081914, 0.134131, -0.080968, -0.052644, -0.148193, 0.069296, -0.326748, 0.224901, 0.224901, 0.064281, -0.011616, 0.092391, -0.11559, -0.11559, 0.410635, 0.410635, 0.410635, -0.017902, -0.236345, -0.236345, -0.118694, -0.118694, 0.223862, 0.223862, -0.548139, -0.116171, -0.116171, -0.041578, -0.041578, -0.033175, -0.033175, -0.019644, -0.01412, -0.442646, -0.052865, -0.417987, -0.130392, -0.130392, -0.096781, -0.096781, -0.096781, -0.199837, 0.256454, -0.20948, -0.20948, -0.0451, -0.0451, -0.117559, -0.117559, 0.102057, 0.102057, 0.445764, 0.145681, 0.375063, 0.034973, -0.521147, -0.091932, -0.091932, -0.431082, -0.354416, -0.14878, -0.122368, -0.122368, 0.118654, 0.118654, -0.218634, -0.056312, -0.060124, 0.051666, -0.042459, -0.01727, 0.042482, -0.278543, 0.021567, 0.021567, 0.021567, -0.156352, -0.092437, -0.092437, -0.027177, 0.040238, 0.040238, -0.074706, -0.069758, -0.042076, -0.059391, -0.016695, -0.016695, 0.014621, -0.044425, 0.068661, -0.020467, -0.020467, 0.064176, -0.015336, 0.038044, -0.092179, 0.17278, 0.17278, -0.073559, -0.073559, -0.157423, -0.157423, -0.023929, -0.023929, -0.023929, -1.573686, -0.439347, -0.439347, -0.439347, -0.089031, -0.089031, -0.089031, -0.06675, -0.06675, 0.183727, 0.183727, 0.226898, 0.07867, 0.084808, 0.084808, -1.564971, -1.701353, -1.701353, -0.142938, -0.142938, -0.19422, -0.19422, -0.012469, 6932e-6, 0.131355, 0.131355, 0.131355, -0.042172, -0.081686, -0.081686, -0.06675, -0.06675, 0.047916, 0.047916, 0.047916, 0.047916, -0.122158, -0.28766, 0.200844, 0.200844, -0.436217, -0.436217, -0.195689, -0.195689, -0.190423, 0.142663, 0.191596, 0.191596, -0.134597, -0.134597, 0.27741, 0.27741, 0.27741, -0.021046, -0.090575, 0.056071, 0.077604, -0.021301, -0.021301, -0.111383, -0.110981, 0.081677, -0.31065, -0.31065, 0.052697, 0.014179, 0.014179, 0.014179, -0.089238, -0.089238, -0.089238, -0.089238, -0.089238, -0.089238, -0.089238, -0.089238, -0.089238, -0.089238, -0.089238, -0.126458, -0.102834, -0.050269, -0.050269, -0.078994, -0.078994, -0.12169, -0.38318, -0.105751, -0.111437, 437e-6, -0.326623, -0.302825, 0.065398, 0.065398, 0.065398, -0.042341, -0.042341, -0.042341, 0.049489, 0.049489, 0.049489, 0.223591, 0.223591, 0.083614, 0.115432, 0.115432, 0.115432, -0.038205, -0.021799, -0.020386, -0.020386, 0.545445, 0.369871, 0.386183, -0.052214, -0.052214, 0.011807, 0.011807, -0.021085, -0.021085, -0.021085, -0.620453, -0.590136, -0.036978, -0.03086, -0.06595, -0.014391, -0.03638, -0.027327, 0.194035, 0.194035, 0.194035, 1.094544, 1.094544, 1.094544, -0.57661, -0.498657, -0.155117, -0.12063, -0.052921, -0.052921, 0.560578, 0.0772, 0.028788, 0.028788, -0.02514, -0.02514, 0.032151, 0.032151, 0.567447, -0.055987, 0.614118, 0.614118, 0.153855, 0.290792, -0.153466, -0.153466, -0.055769, -0.055769, -0.023832, -0.023832, -0.023832, -0.536697, -0.525439, -0.179987, -0.108502, -0.108502, -0.09106, -0.07929, 0.137018, 0.137018, 0.137018, -0.1796, -0.085085, -0.085085, -0.117559, -0.117559, -0.085179, -0.085179, -0.085179, -1.296839, 0.123756, 0.131252, 0.131252, 0.131252, -0.158707, -0.149056, -0.149056, -1.525957, -1.515446, -0.060046, -0.060046, -0.050912, -0.050912, -0.033476, -0.033476, -0.185473, -0.154619, -0.13895, -0.13895, 0.068209, 0.068209, -0.042459, -0.042459, -0.087191, 0.018463, -0.030308, -0.184918, -0.184918, -0.184918, 0.080189, -0.027723, -0.027723, 0.125453, 0.125453, 0.151957, -328e-5, 0.06105, 0.045118, -0.070338, 0.185817, 0.185817, -0.12227, -0.12227, -0.130482, -0.130482, 9391e-6, 9391e-6, 9391e-6, -0.031724, -0.031724, -0.031724, -0.111437, -0.111437, -0.111437, 0.032062, 0.049699, 0.049699, 0.216241, 0.021248, 0.021248, 0.200844, 0.200844, 0.114533, 0.144166, -0.04008, -0.04008, 0.257981, 0.241968, -0.310218, 0.107093, -0.060655, -0.060655, -0.243416, -0.076431, -0.217723, -0.041788, -0.041788, -0.049636, -0.017284, -0.037537, -0.140223, -0.140223, 0.656109, 0.660606, 0.660606, -0.542978, -0.438112, -0.438112, -0.163196, -0.163196, -0.120169, -0.120169, 0.232324, 0.232324, -0.253797, -0.253797, 0.427062, 0.427062, 0.427062, -0.015336, -0.015336, -0.287929, -0.287929, -0.287929, -0.044647, -0.042584, -0.49082, -0.521977, 0.096895, 0.096895, -0.060387, -0.060387, 0.39594, 0.717568, -0.252296, -0.022726, -0.056429, -0.056429, -0.01727, -0.01727, -0.216523, -0.216523, -0.037028, -0.037028, -0.032368, -0.032368, 0.098929, 0.102057, 0.102057, -0.149092, 0.06695, -0.154319, -0.154319, -0.090325, -0.090325, -0.165775, -0.165775, -0.165775, 0.255874, 0.219516, 0.219516, 0.07396, 0.07396, -0.011336, -0.722211, -0.801711, -0.183384, -0.217474, 0.044116, 0.049699, 0.024111, -0.03176, -0.03176, 0.283221, -0.129511, 0.24763, -0.021833, 0.180962, 0.150528, -0.010026, 0.115533, -0.68878, 0.021128, -1.62288, -1.622002, -0.010352, 0.389506, 0.388287, -0.068437, -0.24244, -0.204957, -0.065315, -0.092946, -0.101234, -0.101234, 1008e-6, 0.013844, -0.092437, -0.092437, -0.092437, -0.210963, -0.210963, -0.210963, -0.165273, -0.160714, -0.160714, -0.321162, 0.077686, 0.117468, -0.588173, -0.583715, 0.0406, 0.0406, -0.025761, 2572e-6, -0.042358, -0.416409, -0.328893, -0.328893, -0.153832, -0.153832, 0.114625, 0.180894, 0.444376, -0.067201, -0.064303, -0.038165, -0.03489, 0.021669, -934e-5, 0.518093, 0.518093, -0.063793, -0.051526, -0.331647, -0.331647, -0.331647, -0.041412, -0.041412, -0.041412, -0.154562, -0.154562, -0.154562, 0.207327, 0.314026, 0.193974, 0.384384, -0.09471, -0.148338, 0.087976, -0.188714, -0.061507, -0.061507, -0.021538, 0.064924, 0.067928, -0.075098, 0.168214, -0.148481, -0.13912, -0.13912, 0.424232, 0.495635, -0.031859, -0.031859, 0.035587, -0.076336, 0.145558, -0.13912, -0.13912, -0.489547, -0.489547, -0.455997, -0.087413, -0.114033, -0.193871, -0.193871, 0.138362, 0.138362, -0.143175, 0.079126, -0.187009, -0.187009, -0.076954, -0.076954, 0.25636, 0.134176, 0.151481, 7928e-6, 0.202316, 4592e-6, 0.247645, -0.174458, -0.042377, -0.11008, -0.11008, -0.032644, -0.014111, -0.014111, 0.093031, 0.048708, -0.161391, -0.161391, -0.021964, -0.021964, -0.021964, 0.09267, -0.020852, -0.020852, 0.358416, 0.395073, -7981e-6, 0.284753, 0.182491, -0.061507, -0.061507, 0.197994, 0.034913, 0.6247, -0.165775, -0.042704, -0.042704, 0.501858, 0.478251, -0.033152, -0.066557, -0.066557, -0.033799, -0.032279, 0.505114, 0.505114, 0.122208, 0.122208, -0.140244, -0.16106, -0.048049, -0.154919, -0.154919, -0.118693, 0.026852, 0.026852, 0.292199, -0.049502, -0.049502, -0.297757, -0.297757, 0.132363, 0.132363, 0.132363, -0.012667, -0.012667, -0.012667, 0.075713, 0.075713, 0.091504, -0.021682, -0.24012, -0.262239, 8379e-6, 8379e-6, 8379e-6, -0.035353, -0.020509, 0.04451, -0.04326, -0.049592, -0.049592, -0.040845, -0.040845, 0.34328, 0.13703, 0.30784, 0.302844, 0.016893, -0.05483, 0.046637, -0.439417, -0.058727, -0.038205, -0.038205, -0.021799, -0.020386, -0.154821, 0.028788, 0.028788, -0.170489, -0.153466, -0.023832, -0.023832, -0.460433, -0.360319, -0.17774, -0.113766, -0.09106, 8841e-6, 8841e-6, -0.085179, -0.085179, -0.153055, -0.153055, -0.149056, -0.081369, -0.049636, -0.049636, 0.06903, -0.111437, 0.155284, 0.077368, 0.093202, 2572e-6, 2572e-6, -0.038165, -0.038165, -0.038165, -0.217181, 0.035647, 0.168214, 0.168214, -0.302825, -0.29859, -0.04009, -0.126841, 0.079126, -0.187009, 0.093287, -0.042704, -0.042704, 0.016893, 0.016893, 0.016893, 0.076073, -0.067201, -0.067201, -0.067201, 0.167931, 0.065398, 0.114657, 0.114657, -0.054894, -0.054894, -0.054894, -0.285982, -0.061507, -0.067201, -0.067201, -0.105245, 9438e-6, -0.045787, -0.085085, 0.044867, 0.044867, 0.101008, 0.101008, -0.198389, -0.192353, -0.174875, -0.172947, -0.120482, -0.120482, 0.29007, 0.296841, 0.296841, -0.19861, -0.062798, -0.062798, -0.062798, -0.136793, -0.135757, -0.343466, -0.343466, -0.343466, 0.019873, -0.093572, -0.093572, 0.14549, 0.14549, 0.156934, 0.156934, 0.156934, 0.250528, 0.156934, -0.054301, 0.198284, 0.169006, 0.169006, -0.088909, -0.178826, -0.178826, -0.148281, -0.148281, -0.148281, -0.119062, -0.119062, -0.111858, -0.104229, -0.01558, 0.179327, 0.184999, 0.184999, 0.184999, 0.062125, -0.044425, -0.044425, 0.04451, 0.04451, 0.04451, 0.252043, 0.263148, 0.263148, 0.263148, -2456e-6, -0.042341, -0.042341, -0.042341, 0.052545, 0.052545, 0.049489, 0.049489, 0.049489, -0.596878, 0.252897, -0.668136, -0.045355, -0.045355, -0.661172, -0.538145, -0.049502, -0.29195, 0.045951, 0.045951, 0.045951, -0.192653, -0.192653, -0.168974, -0.039809, -0.060849, -0.060849, -0.060849, -5871e-6, 0.04872, -0.043955, -0.043955, -0.095571, 0.544779, 437e-6, 437e-6, 437e-6, 0.246473, 0.246473, 0.246473, -0.064304, -0.03176, -0.024485, -0.042358, -0.042358, -0.089031, -0.089031, -0.089031, 0.186296, 0.191438, 0.320054, -0.188714, 0.53569, 0.505114, 0.505114, -0.077191, -0.017201, -0.056551, -0.039042, -0.039042, -0.039042, 0.125548, 0.190056, 0.190056, 0.190056, 0.21254, -0.037433, -0.053259, -0.021799, -0.020386, -0.020386, -0.020386, -0.136062, -0.053935, -0.053935, -0.053935, -0.011141, -0.011141, -0.011141, -0.103633, -0.103929, -0.103929, -0.011141, -0.011141, -4434e-6, -4434e-6, -4434e-6, -0.019374, -0.019374, -0.161772, -0.01594, -0.141044, -0.141044, -0.141044, -0.027723, -0.027723, -0.027723, -0.11589, -1.087062, 0.591291, -0.052921, -0.052921, -0.052921, 0.064991, -0.089722, 0.186463, 0.186463, 0.215223, 0.180962, 0.16706, 0.029069, 0.153537, 0.153537, -0.180831, -0.180831, 0.011807, -0.194395, -2.167364, -1.128236, -1.718211, -0.074414, -1.701353, -0.070682, -0.070682, -0.064962, 0.491965, 0.246473, 0.131495, 0.131495, 0.24777, 0.157331, 0.145558, -0.120405, -0.162029, -0.140329, -0.033152, -0.021799, -0.021799, -0.021799, -0.021799, 0.335247, -0.034368, 0.194035, 0.194035, 0.194035, -0.011371, -0.011371, -0.011371, 0.114307, 0.114307, 0.114307, 0.426054, 0.591001, -0.217474, -0.217474, 0.139789, 0.139789, -0.033048, -0.028845, -0.27087, -0.296637, -0.296637, -0.064812, -0.064812, 0.106587, 0.106587, 0.035632, 0.035632, 0.035632, 0.263876, 0.481307, -0.229126, -0.04457, -0.04457, -0.198779, -0.198779, -0.167319, -0.063212, -0.042704, -0.117994, -0.117994, 0.119348, 0.119348, 0.119348, -0.488237, -0.020924, -0.020924, -0.476485, -0.476485, 0.089637, 0.089637, 0.089637, 0.128582, -0.021964, -0.021964, -0.086718, -0.051645, -0.03086, -0.04035, -0.031722, -0.011911, 0.049699, 0.049699, 0.140542, 0.109212, -9371e-6, 0.041937, 0.041937, 0.074361, -0.022548, -0.022548, 0.096992, -0.051096, -0.06595, -0.014391, -0.03638, -0.03638, -0.027327, 323e-6, -0.031902, 0.308333, 0.336506, 0.336506, -0.129181, -0.122244, 0.043602, 0.043602, 0.043602, 0.10916, 0.10916, 0.10916, 0.021248, 0.021248, 0.237488, 0.194035, 0.194035, 0.194035, -0.072591, -0.055708, -0.069008, -0.069008, -0.013585, -0.013585, -0.013585, -0.045823, -0.045823, -0.045823, -0.552646, -0.495155, -0.495155, -0.437594, -0.12063, -0.103929, -0.103929, -0.103929, 0.14549, 0.14549, 0.077266, -0.15668, -0.15668, 0.112219, 0.059519, 0.190056, 0.190056, -0.057129, -0.057129, 0.103967, 0.103967, 0.103967, -0.021813, -0.021813, 1.094544, 1.094544, 1.094544, 0.775052, 0.232324, 0.456191, -0.879574, -0.089238, -0.089238, -0.089238, -0.089238, -0.020408, 0.154286, -0.021085, -0.021085, 0.194035, 0.194035, -0.111437, -0.111437, -0.111437, -0.075833, -0.190423, 0.028788, 0.028788, 0.028788, 0.112261, 0.141857, 0.141857, -0.067201, -0.067201, -0.141083, -0.135757, -0.135757, 0.013392, -0.045355, -0.045355, 0.04872, 0.04872, 0.021504, 0.147976, 0.147976, 0.147976, -0.052684, -0.039042, -0.039042, -0.019374, -0.019374, -0.105612, -0.021799, -0.021799, -0.021799, -0.217474, -0.217474, -0.217474, -0.122244, -0.122244, -0.122244, 0.246515, 0.190056, 0.190056, 0.103967, 0.103967, 0.296714, -0.021799, -0.021799, -0.021799, 0.222586, 0.241828, 0.241828, 0.263148, 0.263148, 0.263148, 0.263148, 0.380584, -0.067948, -0.067948, -0.067948, -0.013025, 0.14549, 0.14549, -0.078044, -0.078044, 0.747036, 0.747036, 0.747036, 0.057713, -566e-5, 0.062864, -0.03638, -0.03638, 0.111246, 0.111246, -0.184495, -0.03091, -0.255959, -0.53151, -0.53151, -0.034182, -0.034182, 0.090994, 0.090994, -0.018649, -0.016867, -0.016867, 0.475342, 0.475342, 0.475342, -0.01558, -0.01558, -0.01558, -0.185661, -0.05189, -0.150326, -0.150326, -0.037461, -0.037461, -0.037461, -0.337068, -0.343634, -0.016621, -0.089707, -0.089707, -0.019493, -0.019493, -0.060387, -0.060387, -0.020848, -0.020848, 0.168318, 0.071558, 0.137243, -0.021964, -0.104393, -0.084165, -0.125044, -0.067948, -0.067948, -0.037461, -0.037461, -0.046191, -0.046191, -0.016169, -0.0205, -0.0205, -0.0205, -0.077402, -0.156313, -0.156313, 0.114657, -0.066045, 0.314116, -0.141044, -0.141044, -0.087738, -0.087738, -1.205988, -1.623324, -0.371419, -1.532155, -1.532155, -0.140318, -0.07573, -0.084748, -0.044725, -0.044725, -0.192612, -0.028504, -0.05483, -0.092429, -0.092429, -0.081876, -0.054301, -0.039809, -0.039809, 0.270309, 0.273322, 0.201407, 0.164613, -0.027601, -0.14878, -0.028898, -0.028898, -0.141204, -0.141204, 0.393275, 0.027897, 0.520414, 0.037388, 0.502249, -0.198779, -0.198779, 0.603683, 0.187055, -0.145094, -0.056624, -0.016053, -0.016053, -0.085522, -0.085522, -0.031859, -0.031859, -0.040845, -0.040845, -0.042661, 1.047516, 0.723493, 0.473236, -0.052921, 0.197945, 0.246473, 0.548756, 0.548756, 0.14549, 0.14549, -0.069821, -0.047044, -0.013442, -0.135899, -0.05846, 0.195742, -0.144627, -0.2052, -0.038062, -0.055419, -0.104154, 0.052326, 0.169827, -0.123321, -4488e-6, -4488e-6, 0.065411, 0.08654, -0.028044, -0.012151, -0.012151, -0.1188, -0.056333, -0.074414, 0.408979, 0.196509, 0.235275, 0.287104, 0.287104, -0.190222, -0.168795, -0.168795, -0.041788, -0.041788, -0.071976, -0.054114, -0.054114, 0.150085, 0.277863, -0.1573, -0.122368, -0.075887, 0.194013, 0.194013, 0.049407, 0.119992, -0.054894, -0.057372, -0.057372, -0.057372, -0.032972, -0.313756, -0.377982, -0.651234, -0.651234, 0.10916, 0.10916, 0.104002, 0.114307, 0.015473, 0.044006, 0.057933, 0.588242, -0.22269, -0.078044, -0.156604, -0.156604, -0.067201, -0.067201, -0.017773, -0.014113, -0.013442, -0.013442, -0.237466, -0.230784, -0.153055, -0.216982, -0.060124, -0.060124, -0.060124, 0.027624, -0.02228, -0.137751, -0.137751, -0.217474, -0.270329, -0.029673, 9438e-6, 0.015748, -0.061706, -0.061706, -0.184497, -0.154919, -0.045787, -0.045787, -0.085085, -0.085085, 0.12556, 0.123486, 0.013915, 0.044867, 0.044867, 0.182115, 0.078366, -0.042459, 0.139789, -9139e-6, -0.01727, -0.01727, 0.101008, 0.101008, -0.071574, -0.068818, -0.075163, -0.028868, -0.017729, -0.016258, -0.05424, -0.05424, -0.085072, -0.104347, -0.104347, -0.028845, -0.028845, -0.065959, -0.192353, -0.192353, 0.04872, 0.04872, 0.11454, 0.129663, 0.133546, -0.190974, -0.251113, -0.091155, 0.316259, 0.316259, -0.375725, -0.142507, -0.142507, -0.265458, -0.259583, 0.308469, 0.256304, 0.256304, 0.072774, -0.120482, -0.120482, -0.120482, 0.118259, -0.022955, -0.360281, -0.296637, -0.296637, -0.104278, -0.104278, 0.269027, 0.269027, 0.269027, 0.02351, -0.075887, -0.075887, 0.112235, -0.107384, 0.256304, 0.215044, 0.323449, -0.064812, -0.064812, -0.076199, -0.076199, 0.106587, 0.106587, 0.106587, -0.191988, -0.191988, -0.191988, 0.225926, 0.225926, 0.225926, -0.103929, -0.103929, -0.103929, 8047e-6, 8047e-6, 8047e-6, 0.545011, 0.153841, -1129e-6, 0.035632, 0.035632, 0.053424, -0.081914, -0.081914, 0.509454, 0.134131, 0.134131, 0.443879, 0.335226, 0.241828, -0.080968, -0.080968, -0.080968, -0.19252, -0.021745, -0.021745, -0.021745, -0.188218, -0.188218, -0.188218, 0.095005, 0.096895, 0.096895, 0.096895, 0.548382, 0.548382, 0.288389, -0.316877, 0.078423, 0.078423, -0.361406, -0.35434, 0.017806, 0.149957, -0.104696, -0.104696, -0.104696, -0.512422, -0.107968, -0.154319, -0.154319, -0.154319, -0.026444, -0.026444, -0.096718, -0.021799, -0.021799, -0.021799, -0.076199, -0.076199, -0.076199, 0.028371, -0.073571, -0.073571, -0.073571, 0.263148, 0.263148, 0.263148, -0.20296, -0.20296, -0.20296, -0.472517, -0.160233, -0.042698, -0.042698, -0.042698, -0.097503, -0.039058, -0.039058, -0.311546, -0.311546, -0.30798, -0.155117, -0.12063, -0.052921, -0.052921, -0.052921, 0.039481, 0.262389, -0.933009, -0.21085, -0.037015, -0.037015, -0.037015, 0.028788, 0.028788, -0.2052, -0.184918, -0.184918, -0.036707, -0.027723, 0.387261, 0.448339, -0.117748, -0.117748, -1.428026, -1.200517, 0.053437, -0.021294, 8395e-6, -0.243697, -0.243697, -0.613229, -0.588173, 252e-6, 0.032151, 0.17278, 0.17278, 0.452465, 0.119617, -0.154919, -0.154919, 0.612101, 0.612101, -0.168132, -0.168132, -0.168132, 0.449343, -0.104262, 0.103967, 0.103967, 0.103967, 0.554335, -0.085522, -0.085522, 0.689967, 0.614118, 0.14549, -0.013442, -0.013442, -0.012646, -0.078044, -0.078044, 0.319757, 0.335226, 0.335226, 0.540932, 0.464297, 0.075943, 0.388287, 0.448339, -0.117748, 0.20914, 0.125872, -0.068437, -0.068437, -0.068437, 0.249425, 0.387434, 0.068846, 0.068846, -0.123321, -0.123321, -4488e-6, -4488e-6, -4488e-6, -4488e-6, 0.026167, 0.290792, 0.551125, -0.153466, -0.153466, 0.747036, 0.747036, -0.055769, -0.055769, -0.055769, -0.150873, -0.225958, 0.08654, 0.08654, -0.028044, -0.028044, -0.028044, -0.476485, -0.476485, -0.476485, -0.249061, -0.210658, -0.012151, 0.029216, -0.153653, -0.011616, -0.171124, -0.065315, -0.065315, -0.03086, -0.041259, 0.275374, 0.021567, 0.264566, 0.264566, -0.079591, -0.064812, -0.024863, -0.024863, -0.024863, 0.167533, -0.019818, 0.264566, 0.264566, 0.264566, -0.068437, -0.068437, -0.068437, -0.027226, -0.01101, -0.01101, -0.01101, -0.020386, -0.020386, -0.020386, -0.127227, 0.155907, 0.068846, 0.068846, 0.068846, -0.062005, -0.012218, -0.012218, -0.053654, -0.053654, -0.259572, -0.211059, -0.206325, -0.074414, -0.074414, -0.177036, -0.177036, -0.631731, -9378e-6, -0.06595, -0.06595, -0.06595, -506e-5, -506e-5, -0.226036, -0.199769, -0.197961, -0.015336, -0.015336, -0.042584, -0.042584, -0.297679, -0.044475, -0.217474, -0.217474, -0.061015, -0.092437, -0.092437, -0.154562, -0.154562, -0.154562, 0.552687, 0.590716, 0.590716, -0.076954, -0.076954, -0.095722, -0.07929, -0.11806, -0.014111, -0.014111, -0.07946, -0.021085, -0.021085, -0.021085, 0.190056, 0.190056, 0.190056, -0.163962, -0.154919, -0.154919, -0.146392, -0.135349, -0.135349, -0.135349, 0.021248, 0.021248, 0.021248, 0.078394, 0.078394, 0.083437, 9391e-6, 9391e-6, -0.10814, -0.10814, -0.10814, 0.161363, 0.137018, 0.137018, 0.137018, 0.240494, 0.061785, 0.093953, -0.05424, -0.05424, 0.17652, 0.17652, 0.125485, 0.061111, -0.417746, -0.417746, -0.417746, -0.417746, -0.1796, -0.085085, -0.085085, -0.068396, -0.025148, -0.117559, -0.117559, -0.085179, -0.085179, -0.085179, 0.345568, 0.215856, -0.050708, -0.04457, -0.04457, -0.04457, 0.367107, 0.254989, -0.07364, -0.265596, 0.069296, 0.069296, -0.16982, 0.168867, 0.110421, 0.110421, -0.331647, -0.331647, -0.062798, -0.062798, 0.747036, 0.747036, 0.747036, 0.063771, 0.191596, -0.063212, -0.042704, -0.042704, -0.036978, 0.089305, -0.117994, -0.117994, 0.052364, 0.087029, 0.119348, 0.119348, 0.096667, 0.105154, 0.040238, 0.040238, 0.437787, 0.263148, 0.263148, 0.263148, 0.153419, 0.153419, 0.149957, 0.149957, -0.035354, -0.020523, -0.613088, -0.020924, -0.020924, -0.020924, -0.476485, -0.476485, -0.476485, -0.064812, -0.064812, -0.167438, -0.163196, -0.163196, -0.199958, -0.220596, 0.017998, -0.018848, -0.034514, -0.034514, 0.089637, 0.089637, -0.038586, -0.02501, -0.135349, -0.135349, -0.021964, -0.021964, -0.021964, -0.463242, 0.080105, -0.136352, -0.104347, -0.104347, 2e-3, 2e-3, -0.043477, -0.043477, -0.142869, -0.142869, -0.142869, -0.44373, -0.150998, -0.343466, -0.292868, -0.09512, -0.031722, -0.031722, 0.015748, 0.015748, -0.086915, -1.565034, -1.513671, -0.061054, 0.049699, 0.049699, -0.093572, -0.093572, 38e-4, 0.058869, -0.062571, -0.060046, -0.060046, -0.050912, -0.050912, -0.050912, -0.033476, -0.033476, -0.033476, -0.154319, -0.154319, -0.231676, -0.308572, -0.263508, -0.043282, -0.253797, -0.253797, -0.03233, -9371e-6, -9371e-6, -0.120169, -0.120169, 0.150209, 0.156934, 0.156934, -0.014223, -0.014223, -0.014223, -0.065505, -0.065505, -0.065505, 0.214795, 0.31664, 0.31664, -0.086302, -0.086302, 0.021248, 0.021248, 0.021248, 0.041937, 0.041937, 0.041937, 0.498101, -0.074425, 0.162708, -0.026925, 0.195421, 0.195421, -0.022548, -0.022548, 0.258024, 0.124385, 0.137807, 0.164613, 0.164613, -477e-5, -477e-5, -0.277169, -0.277169, -0.160233, -0.093292, 0.87863, 0.474003, 0.771249, 0.302559, 0.608337, 0.335226, 0.335226, 0.331004, 0.083437, 0.284915, -0.221817, -0.221817, -0.036678, -0.036678, -0.094203, 0.193734, -0.253797, -0.253797, -0.098235, -0.098235, -0.150395, -0.13895, -0.13895, 0.066528, 0.068209, 0.068209, -0.053464, -0.084079, -0.059008, -0.031222, 0.066677, 0.316701, 0.169006, 0.169006, -0.323522, -0.322323, -0.322323, -0.091242, -0.091242, -0.091242, -0.362661, -0.443453, -0.297757, -0.213633, -0.213633, 0.093158, 0.106587, 0.106587, 0.106587, -0.497921, -5427e-6, -0.03638, -0.03638, -0.03638, -0.342877, 323e-6, -0.331015, -0.288602, -0.014223, -0.065505, -0.031902, -0.20296, -0.20296, -0.20296, -0.178826, -0.178826, -0.526001, -0.343815, -0.211217, -0.148281, -0.145805, -0.13912, -0.443191, -0.370512, -0.037355, -0.037355, -0.123878, -0.123878, 0.281741, -0.074613, -0.074613, 0.336506, 0.336506, 0.010032, -0.051971, 0.062747, -0.145011, -0.134597, -0.134597, -0.708844, 0.057542, -0.60361, -0.085085, -0.085085, -0.476485, -0.355035, -0.203232, -0.10814, -0.10814, -0.297757, -0.297757, -0.048643, -0.048643, -0.101234, -0.101234, -0.101234, -0.202846, -0.10756, -0.11559, -0.11559, 0.043602, 0.043602, 0.043602, 0.043602, 0.122487, 0.122487, 0.122487, 0.021248, 0.10916, -0.061171, -0.061171, -0.061171, -0.061171, 0.884805, -0.011875, 0.519461, -0.497384, -0.4869, -0.03086, 1.094544, 1.094544, 0.135263, 0.143859, 0.789967, 0.877903, -0.165775, -0.165775, 0.131569, 0.123668, 0.112297, 0.013844, 0.013844, -0.157483, -0.135349, -0.163846, -0.019374, -0.019374, -0.019374, -0.111858, -0.104229, -0.01558, -0.01558, -0.068061, -0.068061, -0.068061, -0.029696, -0.017252, -0.017569, -0.017569, -0.017569, -0.113234, -0.120837, -0.041788, -0.041788, -0.094751, -0.094751, 0.034228, 0.034228, 0.034228, -0.245837, -0.245837, -0.245837, 0.125453, 0.125453, 0.125453, 0.02976, 0.046043, 0.046043, 0.03729, 0.305781, -0.210341, -0.296871, -0.296871, -0.296871, -0.122716, -0.104347, -0.104347, 2099e-6, -0.070338, 0.141665, 0.141665, -0.042459, -0.042459, 0.092391, 0.092391, 0.10325, -0.140223, -0.140223, 0.548756, 0.548756, -0.592671, -0.438112, -0.163196, -0.120169, 0.038301, -0.021679, 0.075709, -0.090325, 0.07396, 0.07396, 0.460832, 0.440254, 0.0406, 0.0406, -0.039809, -0.039809, 0.028888, 0.029216, -0.07723, 0.090994, 0.090994, -0.075098, -0.075098, -0.199886, -0.193871, -0.020861, -0.054382, -896e-6, 0.016826, -0.054421, 0.048708, -0.154896, -0.011616, -0.171714, -0.171124, -1.056632, -1.073906, -0.111437, -0.111437, -0.111437, 0.747036, 0.747036, 0.747036, -0.03638, -0.03638, -0.03638, -0.036189, 0.13276, 0.13276, -0.0205, -0.0205, -0.13912, -0.13912, -0.218611, -0.044725, -0.044725, -0.198779, -0.198779, -0.5702, -0.569125, -0.651234, 0.10916, 1588e-6, -0.014113, -0.014113, 9962e-6, 9962e-6, -0.012502, -0.142869, 0.16645, -0.021745, -0.021745, -0.021745, -0.020386, -0.020386, -0.020386, -0.020386, 9391e-6, 9391e-6, 9391e-6, 9391e-6, -0.160183, -0.150998, 0.475342, 0.475342, 0.475342, -0.047388, -0.02914, -0.09512, -0.09512, -0.318903, -0.318903, -0.318903, -0.041337, -0.041337, 0.173278, 0.182491, 0.182491, 0.182491, 0.147009, 0.153419, 0.153419, 0.153419, -0.044788, -0.044788, -0.044788, -0.044788, -0.383689, -0.311158, -0.20296, -0.20296, -0.022719, -0.022719, -0.147394, -0.063153, -0.059963, -0.056347, -0.022548, -0.022548, -0.022548, -0.150326, -0.150326, -0.150326, -0.02416, -0.111437, -0.111437, -0.111437, 0.106587, 0.106587, 0.106587, -0.029056, -0.125368, 0.049699, 0.049699, 0.049699, 0.17652, 0.17652, 0.17652, -0.150326, -0.150326, 0.185218, 0.021248, 0.021248, 0.021248, -0.037461, -0.037461, -0.037461, 0.193009, 0.200844, 0.890615, 0.140725, 0.947053, 0.85042, 0.367107, 0.367107, -0.117213, -0.03086, -0.041259, -0.041259, -0.069008, -0.069008, 0.131168, -0.04008, -0.14991, -0.14991, -0.14991, 0.336506, 0.336506, 0.336506, 0.015748, -0.086915, -0.141165, -0.518831, 0.071539, -0.056812, -0.056812, -0.056812, -0.11257, -0.17997, -0.067245, -0.173589, 308e-6, 0.049699, 0.049699, -0.047442, -0.019493, -0.553668, -0.552931, -0.521977, -0.060387, -0.269149, -0.076431, -0.244844, -0.213748, -0.037028, -0.032368, 0.052637, -0.090012, -0.042139, -0.042139, -478e-6, -478e-6, 0.178667, 0.178667, -0.041412, -0.041412, -0.041412, 0.107875, 0.052585, 0.093118, 0.137243, -0.037537, -0.021964, -0.021964, -0.221156, -0.084165, -0.066557, -0.066557, -0.141204, -0.141204, 0.026852, 0.026852, -0.14118, -0.140223, 0.021248, 0.021248, 0.021248, 0.559477, 0.435419, -0.135757, -0.135757, -0.135757, 0.037798, -0.067948, -0.067948, 0.14549, 0.14549, -0.037461, -0.037461, -0.037461, 0.637638, 0.660606, 0.246473, 0.548756, -0.04453, -0.012151, -0.104696, -0.104696, -0.104696, -0.328441, -0.154421, 0.367107, 0.254989, -0.438112, -0.438112, 0.153419, 0.153419, 0.153419, -0.171185, -0.163196, -0.163196, -0.064784, -0.120169, -0.120169, -0.120169, 0.144239, 0.16512, -477e-5, -477e-5, -0.312329, -0.310962, -0.074613, -0.074613, 0.391428, 0.391428, 0.391428, 0.391428, -0.023068, 0.032003, -0.042698, -0.042698, -0.042698, -0.314741, -0.314741, -0.314741, -0.314741, 0.191796, -0.042584, -0.019818, -0.019818, -0.019818, 0.170501, 0.14955, 0.075429, 0.075429, -0.029238, -0.010928, -0.010928, -0.0205, -0.0205, -0.016695, -0.016695, -0.016695, 0.449068, 0.449068, -0.042698, -0.042698, -0.028851, -0.028851, -0.022719, -0.022719, -0.192984, -0.546, -0.081149, -0.156313, -0.13912, 0.096895, 0.096895, -0.01594, -0.01594, -0.01594, -0.060387, -0.060387, 0.114657, -0.066045, 0.314116, 0.314116, -0.141044, -0.141044, -0.141044, 0.112297, 0.112297, 0.112297, -0.087738, -0.087738, -0.087738, 0.204735, -0.247457, 0.379245, 0.379245, -0.154319, -0.154319, 0.324809, -1.439095, -0.343516, -0.062828, -0.050269, -0.050269, -0.017703, -0.017703, -0.02514, -0.02514, -0.02514, -0.031274, -0.031274, -1.537867, -0.01727, -1.539589, -1.529421, -0.060046, -0.050912, -0.033476, -0.23671, -0.148682, -0.12227, -0.130513, -0.130513, -0.32483, -0.256156, 0.102397, 0.102397, -0.253797, -0.253797, -0.331116, -0.316106, -0.103454, -0.103454, -0.078526, -0.037028, -0.037028, -0.044725, -0.044725, 0.129735, -0.021808, -0.300345, -0.251992, 0.395073, 0.395073, -0.097544, -0.082562, -0.178367, -0.178367, -7767e-6, 0.047534, -0.010928, 0.12473, 0.088616, 0.102497, 8841e-6, -0.046754, -0.046754, -0.05483, -0.05483, -0.137162, -0.137162, -0.061507, -0.092429, 0.112179, -0.054301, -0.054301, 0.156934, 0.156934, -0.044425, -0.044425, -0.044425, -0.043036, -0.039809, -0.039809, -0.06948, 0.222586, 0.222586, 0.241828, -0.066532, -0.060387, -0.060387, -0.030055, -0.01652, -0.012255, -0.016099, -0.012493, -0.148669, -0.069008, -0.031859, -0.031859, -0.128477, -0.022962, 0.010063, -0.025973, -4488e-6, -0.067338, -0.077559, 0.287104, 0.287104, -0.168795, -0.168795, 0.026221, -0.029194, -0.174446, -0.156604, -0.156604, -0.099791, -0.100096, -8273e-6, -8273e-6, -0.155991, -0.154319, -0.154319, 0.067875, -0.128759, 0.201407, 0.201407, 0.164613, 0.164613, 0.284915, 0.284915, -0.263449, -0.253797, -0.153984, -0.153984, -0.105829, -0.090325, -0.016258, -0.016258, -0.075924, -0.075924, -0.075924, -0.075924, -0.428566, -0.417746, -0.025495, -0.025495, -0.025495, 0.130367, 0.130367, 0.130367, 0.130367, 0.089047, 0.14549, 0.14549, 0.14549, -994e-5, 0.061785, 0.061785, 0.061785, -0.063153, -0.063153, 0.172615, 0.364596, 0.219516, 0.227597, 0.284935, 0.284935, -0.028898, 0.059352, -0.107399, -0.105959, -0.086302, -0.086302, -0.141204, -0.141204, -0.141204, -0.027392, -0.0205, -0.0205, 0.065235, -0.012218, 0.07396, 0.07396, 0.021248, 0.021248, 0.021248, 0.169975, 0.018927, 0.520414, 0.037388, 0.502249, 0.51289, -0.012031, -0.203119, -0.198779, -0.198779, -0.190624, -0.190624, -0.173589, -0.053654, -0.053654, -0.053654, -0.080371, -0.598378, -0.666892, -0.597892, -0.073839, -0.073839, -0.073839, -0.016053, -0.016053, -0.016053, -0.085522, -0.085522, -0.168298, -0.167918, -0.167918, -0.213633, -0.213633, -0.036559, -0.034629, -0.034629, -0.122788, -0.108064, -0.087413, -0.087413, 0.146423, 0.195421, -0.061507, -0.061507, -0.031859, -0.031859, -0.173233, -0.173233, -0.022548, -0.159477, 0.13124, -0.040845, -0.040845, -0.040845, -0.027478, -0.03176, -0.03176, -0.03176, 0.214158, -0.141044, -0.141044, -0.141044, -0.533304, -0.129911, -1.108981, 0.449468, -0.052921, -0.052921, 0.137807, 0.186463, 0.215223, 0.180962, 0.186758, 0.197945, -1.718211, -1.718211, 0.362722, 0.246473, 0.626722, 0.630489, 0.591001, 0.139789, 0.150528, -0.010026, 0.115533, 0.115533, 0.14549, 0.14549, -3345e-6, -0.021813, -0.021813, -0.079878, -0.01953, -0.047574, -0.013442, -0.013442, -0.135899, -0.135899, -0.42191, -0.20296, -0.20296, -0.20296, -0.277169, -0.160233, -0.093292, -0.093292, -0.017058, 0.240631, -1.009857, -0.037015, -0.037015, -0.2052, -0.184918, -0.036707, -1.265849, -1.189084, -0.243697, 0.590759, 0.119617, 0.612101, 0.177967, -0.104154, -0.085522, 0.146342, 0.335226, 0.335226, 0.540932, 0.464297, 0.075943, 0.388287, 0.20914, -0.068437, -0.068437, 0.249425, 0.387434, 0.068846, -0.123321, -4488e-6, -4488e-6, -4488e-6, -0.163281, -0.150873, -0.225958, 0.08654, -0.028044, -0.028044, -0.249061, -0.210658, -0.012151, -0.153653, -0.065315, -0.065315, -0.024863, -0.024863, -0.024863, -0.229336, -0.142938, -0.062005, -0.012218, -0.053654, -0.074414, -0.074414, -0.042606, 0.064397, -0.12919, -0.037461, -0.104347, -0.104347, -0.253797, -0.253797, -0.253797, 0.088004, 0.120246, -251e-5, 0.146266, 0.287104, -0.101234, -0.101234, -0.20669, -0.188472, -0.168795, -0.168795, 0.013844, -0.050993, -0.041788, -0.041788, -0.187147, -0.13895, -0.13895, -0.13895, -0.092437, -0.092437, -0.175683, -0.171664, -0.171664, -0.171664, -0.149632, -0.149457, -0.149457, -0.149457, 0.094115, -0.063153, -0.063153, -0.063153, 0.191414, 0.191414, -0.224023, -0.17635, -0.160714, -0.054114, -0.054114, -0.022719, -0.022719, -0.022719, -0.324401, 0.277863, -0.165678, -0.059008, -0.031222, -0.031222, 0.117468, 0.117468, -0.063153, -0.063153, -0.122368, -0.122368, -0.075887, -0.075887, 0.035394, -0.05189, -0.05189, 0.025178, -0.476504, -0.583715, 0.140276, 0.147452, -0.039058, -0.039058, -0.039058, 0.036818, -4434e-6, 0.0406, 0.0406, -0.056347, -0.056347, -0.035165, -0.158297, 2572e-6, 0.119992, 0.119992, -0.216718, -0.216718, -0.042358, 0.024815, -0.160714, -0.160714, -0.160714, 0.169006, 0.169006, -0.057372, -0.057372, -0.057372, -0.323522, -0.322323, -0.322323, -0.297757, -0.042595, -0.568885, -0.509104, -0.506939, -0.156342, -0.153832, -0.225954, -0.245414, -0.236345, -0.236345, 0.032754, -0.053935, -0.053935, 0.14549, 0.14549, 0.14549, 0.04451, 0.04451, 0.04451, -0.011141, -0.011141, -0.011141, -0.011141, -0.155573, -0.032016, -0.027966, -0.143218, -0.141428, -0.141428, -0.091197, -0.076199, -0.076199, -0.076199, 0.215648, 0.264566, 0.264566, 0.264566, -0.019818, -0.019818, -0.01101, -0.01101, -0.01101, 0.05619, 0.061785, 0.061785, 0.093953, -0.05424, -0.092197, -0.090945, -0.085166, 0.257355, 0.281474, 0.075429, 0.075429, 0.075429, -0.069008, -0.069008, -0.069008, -0.029224, -0.044425, -0.042698, -0.042698, -0.042698, -0.027156, -0.016695, -0.016695, -0.085092, 0.014179, -0.052035, -0.010928, -0.010928, -0.044425, -0.044425, -8273e-6, -8273e-6, -8273e-6, -0.063153, -0.063153, -0.063153, -0.049041, -0.027392, -0.0205, -0.300126, -0.044688, -0.242996, -0.213633, -0.213633, -0.05424, -0.05424, -0.020467, -0.020467, -0.20296, -0.20296, -0.20296, -0.015725, -0.015725, -0.037461, -0.037461, -0.037461, -0.171664, -0.171664, -0.171664, -0.030434, -0.022719, -0.022719, -0.170677, -0.063153, -0.063153, -0.059963, -0.05189, -0.039058, -0.039058, -4434e-6, -4434e-6, -0.056347, -0.056347, 0.25272, 0.264566, 0.264566, 0.264566, 0.014179, 0.014179, -0.022548, -0.022548, -0.022548, 0.046943, 0.17652, -0.118694, -0.118694, -0.118694, -0.042389, -0.039552, 0.017252, 0.017252, 0.017252, -0.076091, -0.070193, -0.181218, -0.181218, -0.038558, -0.153832, -0.022548, -0.022548, -0.022548, 0.103282, 0.223862, -0.150326, -0.150326, 0.27741, 0.17652, 0.17652, -0.311546, -0.30798, -0.256156, -0.093292, -0.043862, 0.017252, 0.017252, 0.017252, -0.051249, -0.045823, -0.045823, -7964e-6, -7964e-6, -7964e-6, 0.449105, 0.449068, -0.068437, -0.068437, 0.137083, 0.04451, 0.04451, -0.047179, -0.020386, -0.020386, -0.020386, 0.191414, 0.191414, 0.01202, -0.042698, -0.015336, -9028e-6, 0.10597, 0.10597, 0.10597, 0.10597, 0.348395, 0.459582, 0.056991, -0.377795, -0.377795, -0.377795, 0.30438, -0.055987, -0.055987, 0.338936, 0.338936, 0.219516, 0.227597, 0.019087, -11e-6, 0.025226, 0.045118, 0.10916, 0.10916, 0.10916, 0.116436, 0.172624, -0.101234, -0.101234, 0.138362, 0.138362, 0.138362, 0.204615, 0.247645, 0.247645, -0.035855, -0.020852, 0.376735, 0.506086, -0.012667, -0.012667, -0.01412, -0.01412, -0.01412, -0.038932, -0.293458, -0.229282, -0.086302, -0.141044, -0.141044, -0.192897, -0.168195, -3683e-6, -0.085085, -0.081876, -0.039809, -0.186854, -0.051646, -0.016053, -0.040845, -0.07176, -0.052921, -0.062135, -0.038465, -0.113485, -0.251153, -0.088521, 0.121291, 0.12026, -0.053654, -0.051696, -0.051696, -0.041788, -0.041788, 0.194013, 0.194013, -0.057372, -0.057372, 0.146017, -0.303813, -0.292239, -0.025299, -0.071574, -0.071574, -0.068734, -0.028868, -0.05424, -0.104347, -0.104347, 0.129663, 0.129663, 0.608179, 0.51289, -0.14934, -0.142507, -0.184941, -0.104278, -0.104278, -0.104976, -0.104976, -0.10138, -0.051526, -0.151886, -0.142869, -0.142869, 0.102626, -0.017933, 0.137807, 0.137807, -0.333489, -0.331647, -0.331647, -0.331647, -0.347178, -0.141204, -0.141204, -0.141204, -0.247457, -0.247457, -0.247457, -0.057372, -0.057372, -0.057372, -0.057372, -0.131108, -0.023929, -0.090945, -0.090945, -0.085166, -0.0205, -0.0205, -0.041412, -0.041412, -0.041412, -4614e-6, 0.017252, 0.017252, -7964e-6, -7964e-6, -0.029798, -0.075887, -0.075887, -0.075887, -0.058907, -0.141428, -0.141428, -0.076199, -0.076199, -0.01101, -0.01101, 0.017252, 0.017252, 0.10597, 0.10597, 0.106587, 0.106587, 0.106587, 0.768849, 0.85042, 0.85042, 0.85042, -0.012218, -0.06556, -0.049732, -0.026048, -0.026048, -0.041093, -0.030527, -0.030527, 0.638853, -0.084967, 0.217451, 0.141774, -0.111437, -0.111437, 0.24912, 0.24912, -0.495155, -0.437594, -0.12063, -0.12063, -0.164961, -0.164961, -0.062009, -0.035165, -0.067343, -0.067343, -0.056429, -0.01727, -0.402861, -0.342141, -0.03176, -0.03176, -0.013295, 0.052476, -0.102302, -0.291567, -0.188714, -0.153832, 0.495, 0.516881, -0.067201, 0.553098, -0.045029, -0.104453, -0.038007, -0.023184, -0.061507, -0.061507, -0.066706, -0.052865, -0.013442, -0.013442, -0.237466, -0.230784, -0.153055, -0.153055, -0.216982, -0.216982, -0.100445, -0.021685, -0.060124, -0.060124, -0.060124, -0.032388, -0.032388, -0.022548, -0.289668, 0.223862, -0.02228, -0.157168, -0.012915, -0.150326, -0.150326, -0.417987, -0.418113, 0.164613, 0.164613, 0.164613, 0.121118, -0.017532, -0.056624, 0.168214, 0.168214, 0.077372, -0.01101, 0.269027, 0.269027, 0.149714, -0.075887, 0.256304, -0.191988, -0.191988, -0.103929, -0.103929, -0.188218, -0.188218, -0.188218, -0.316877, -0.316877, 0.078423, -0.361406, -0.14225, -0.132919, -0.13912, 4828e-6, -0.137751, -0.137751, -0.217474, -0.217474, 0.163879, 0.499965, 0.263148, 0.263148, 0.263148, 0.051217, 0.047598, 0.015748, 0.015748, -0.327978, -0.288602, -0.064085, -0.043282, -0.03233, -0.014223, -0.014223, -0.065505, -0.065505, -0.204467, -0.119879, -0.026925, -0.026925, -0.070558, -0.044805, 0.106587, 0.106587, 0.106587, -0.168654, -0.13912, -0.13912, -0.045787, -0.045787, 0.015123, 0.021487, -0.085085, 0.12556, 0.123486, 0.013915, 0.044867, 0.044867, 0.044867, 0.379866, 0.064259, -0.042459, -0.042459, 0.11553, 0.11553, 0.17652, 0.17652, 0.17652, -9139e-6, -0.01727, -0.01727, -0.01727, 0.101008, 0.101008, 0.101008, -0.071574, -0.068818, -0.449234, -0.438186, -0.256156, -0.256156, -0.268209, -0.268209, -0.028868, -0.017729, -0.017729, -0.016258, -0.016258, -0.05424, -0.05424, -0.05424, -0.523062, -0.464515, -0.455997, -0.087413, -0.087413, -0.104347, -0.104347, -0.104347, -0.028845, -0.028845, -0.028845, -0.09768, -0.141428, -0.141428, -0.141428, -0.076199, -0.076199, -0.076199, -0.01101, -0.01101, -0.01101, -0.037461, -0.037461, -0.037461, 0.017252, 0.017252, 0.017252, -0.020386, -0.020386, -0.020386, 0.10597, 0.10597, 0.10597, -0.115772, -0.192353, -0.192353, -0.192353, 0.04872, 0.04872, 0.04872, 0.11454, 0.129663, 0.129663, -0.068554, -0.068554, -0.068554, 0.115115, -0.19669, -0.256619, -0.091155, -0.091155, 0.316259, 0.316259, -0.163287, 0.501573, -0.0238, -0.195648, -0.193871, 0.138362, 0.138362, -0.191898, -0.11326, 0.143015, 0.143015, 0.162579, -0.142507, -0.142507, -0.142507, -0.046476, -0.046476, -0.187009, -0.187009, 0.022808, 0.022808, 0.022808, -0.211991, -0.13286, -0.046191, -0.076954, -0.076954, 0.163808, 0.189831, 0.189831, 0.308469, 0.256304, 0.256304, 0.256304, 0.072774, -0.120482, -0.120482, -0.120482, -0.120482, -0.392143, 0.226705, 0.043354, 0.049489, 0.049489, 0.049489, -0.296637, -0.296637, -0.184993, -0.13895, -0.039064, -0.031724, -0.031724, -0.031724, -0.056774, 0.053395, -0.123229, -0.076954, -0.060895, 0.267092, 0.089607, 0.097181, 0.227597, 0.227597, -0.065162, -0.217311, 0.049699, 0.049699, 0.236957, 0.247645, -0.062361, -0.062361, -8558e-6, -8558e-6, -8558e-6, -0.026048, -0.026048, 0.43139, 0.43139, 0.43139, 0.068994, 0.190056, 0.190056, 0.190056, -0.103929, -0.103929, -0.103929, 0.231113, -0.086103, 0.159617, 0.028788, 0.028788, 0.141857, 0.141857, 0.013392, -0.045355, 0.04872, 0.043828, 0.147976, 0.147976, -0.039042, -0.039042, -0.217474, -0.217474, -0.217474, -0.078044, -0.078044, -0.078044, 0.111246, 0.111246, 0.111246, -0.042585, -0.237846, -0.53151, 0.090994, -0.016867, -0.016867, 0.475342, 0.475342, -1518e-6, 0.097276, -0.019493, -0.020848, 0.137243, -0.087738, -0.087738, 0.214549, 0.201407, 0.201407, 0.023608, 0.023608, 0.077085, -0.04851, 0.235275, 0.235275, -0.042341, -0.042341, -0.075887, -0.075887, -0.122264, -0.302449, -0.302449, 0.256304, 0.256304, 0.315943, 0.323449, 0.323449, 0.012309, 0.012309, 0.235909, 0.320995, -0.081914, -0.081914, 0.134131, 0.134131, -0.080968, -0.080968, 0.17652, 0.17652, 0.17652, 0.17652, -0.100248, 0.050863, -0.112661, 0.069296, 0.069296, -0.260122, 0.110421, -0.321935, -0.064812, -0.064812, -0.064812, -0.11008, -0.11008, -0.064817, -0.059854, -0.059854, -0.014111, -0.014111, 0.224901, 0.224901, 0.31664, -0.086302, 0.012721, 0.026378, -0.011616, 0.092391, 0.092391, -0.083156, -0.083156, -0.213633, -0.213633, -0.213633, -0.060531, -0.051971, -0.051971, -0.11559, -0.11559, -0.11559, 0.351501, 0.052545, -0.090417, -0.090417, -0.090417, 0.106587, 0.106587, 0.106587, 0.336506, 0.336506, 0.336506, 0.410635, 0.410635, 0.410635, 0.410635, -0.191988, -0.191988, -0.191988, -0.076954, -0.076954, -0.076954, -0.076954, 0.159582, -0.236345, -0.236345, -0.236345, 0.225926, 0.225926, -0.118694, -0.118694, -0.118694, 0.213217, -0.016363, 0.223862, 0.223862, -0.103929, -0.103929, -0.103929, -0.103929, 0.103662, -0.067349, -7964e-6, -7964e-6, -0.020852, -0.020852, -0.020852, 0.05102, -0.349624, 8047e-6, 8047e-6, 0.012309, -0.119062, -0.119062, -0.119062, -0.161721, -0.155159, -0.134597, -0.041578, 0.395073, -7981e-6, 0.284753, 0.284753, 0.182491, 0.182491, -0.022719, -0.022719, -0.022719, -0.061507, -0.061507, -0.061507, -0.150139, -0.084032, -0.067658, -0.067658, -0.033175, -0.033175, -0.019644, -0.01412, -0.01412, -0.442646, -0.052865, -0.052865, -0.417987, -0.417987, -0.130392, -0.130392, -0.130392, -0.068554, -0.068554, -0.068554, -0.096781, -0.096781, -0.096781, -0.096781, 0.164437, 0.038026, -0.250837, -0.031222, -0.031222, -0.031222, -0.20948, -0.20948, -0.20948, -0.0451, -0.0451, -0.0451, -0.188819, -0.016851, -0.1796, -0.085085, -0.117559, 0.137524, 0.117468, 0.035632, 0.035632, -0.166023, -0.063153, -0.091155, -0.091155, -0.494157, -0.355035, -0.042704, -0.042704, -0.203232, -0.203232, -0.064085, -0.10814, -0.110731, -0.110731, 0.102057, 0.102057, 0.560293, 0.453747, 0.306812, 0.137918, 0.228368, -0.133647, -0.028094, 0.388287, 0.040538, -0.131182, -0.124442, -0.052921, -0.052921, -6964e-6, 0.082542, -0.085862, -0.085862, 0.194015, 0.505114, -0.297757, -0.297757, 0.09378, 0.122208, -0.256487, -0.190623, -0.05189, -0.05189, -0.05189, -0.071985, 0.125284, -0.154276, -0.089707, -0.084165, -0.125485, -0.4442, -0.371419, -0.140318, -0.14878, -0.028898, -0.141204, 0.525517, 0.027897, 0.51289, -0.047484, -0.051775, -0.122368, 0.118654, 0.118654, 0.118654, -0.188186, 4131e-6, -0.056312, -0.056312, -0.060124, -0.060124, 0.036676, 0.051666, -0.042459, -0.042459, -0.01727, -0.01727, 0.042482, 0.04872, -0.278543, -0.259583, 0.045956, 0.021567, 0.021567, 0.021567, -0.131023, 1228e-6, 1228e-6, -0.092437, -0.234774, -0.163962, -0.154919, -0.043508, -0.575316, 0.038819, -0.101234, 0.168867, 0.168867, 0.040238, 0.040238, 0.040238, -0.026409, -0.020523, -3421e-6, -0.030527, 0.026852, 0.026852, 0.242101, 0.151484, 0.111118, 0.111118, -0.080895, -0.069758, 0.552606, 0.36858, 0.32625, 0.333266, -0.297757, -0.297757, -0.297757, 0.021248, 0.021248, 0.021248, 0.131077, 0.132363, 0.132363, 0.135797, -0.039549, -0.432847, -0.417746, -0.417746, 0.020896, 0.020896, 0.020896, 0.020896, -0.022157, -0.059391, 0.04451, 0.04451, 0.04451, -4434e-6, -0.016695, -0.016695, -0.016695, -0.033681, -0.044425, -0.044425, -8273e-6, -8273e-6, 0.116559, -0.020467, -0.020467, -0.017746, -0.017746, 0.064176, -0.015336, -9028e-6, -0.025282, -0.075537, -0.035165, -0.035165, -0.046505, 0.069155, -0.037461, -0.037461, -0.037461, 0.036583, 0.131761, 0.091394, -0.252899, -9752e-6, 0.119992, 0.119992, 0.119992, 0.17278, 0.17278, 0.17278, -0.043955, -0.043955, -0.082039, -0.082039, -0.07611, -0.216718, -0.216718, -0.157423, -0.157423, -0.157423, -0.042358, -0.060241, -0.057372, -0.057372, 0.068763, 0.084355, -0.021682, -0.134614, -0.11559, 0.094832, 0.138362, -0.023929, -0.023929, -0.023929, -0.118356, -0.340415, 0.037388, -0.045355, -0.045355, 8047e-6, 0.012309, -0.041788, -0.041788, -0.041788, 0.307107, 0.401769, 0.131929, 0.148936, -0.021745, -0.025148, -0.025148, -0.160714, -0.160714, -0.012031, -0.012031, -0.156313, -0.13912, -0.13912, 0.096895, 0.096895, 0.096895, -0.661172, -0.538145, -0.049502, -0.049502, -0.29195, -0.29195, -0.551128, -0.518817, -0.518817, -0.439991, -0.142507, -0.119062, -0.119062, -0.111858, -0.097595, -0.089031, -0.089031, -0.089031, -0.01594, -0.01594, -0.121209, -0.170083, -0.134597, -0.051393, -0.051393, -0.131264, 0.045951, -0.198779, -0.198779, 0.026341, 0.034228, 0.061179, -0.057129, -0.106771, -0.106771, -0.245837, 0.17278, 0.17278, -0.080424, -0.080424, -0.262093, -0.262093, 0.061155, 0.183727, 0.226898, 0.226898, -0.082039, -0.07611, -0.07611, 0.657331, -0.290079, -0.121157, -0.168974, 0.042408, 0.091875, -0.039809, 0.284753, 0.284753, 0.284753, 0.179272, 0.182491, 0.182491, 0.821672, 0.85042, 0.85042, -0.096781, -0.096781, 0.669314, 0.740497, -0.099477, -722e-5, -0.173589, -0.173589, 0.028383, -0.06066, 0.084808, 0.190056, 0.190056, 0.082399, 0.367107, 0.367107, -0.161658, -0.104709, -0.074613, -0.057129, -0.057129, -0.057129, -0.028851, -0.028851, -0.022719, -0.044357, -0.079758, -0.011612, 0.022808, 0.022808, -0.085959, -0.085959, 0.046043, 0.046043, -0.061507, -0.061507, -0.061507, -0.069008, -0.069008, -0.069008, 0.314116, 0.314116, 0.314116, -0.046103, -0.012218, -0.012218, -0.053654, -0.053654, -0.053654, -1.610931, -0.195216, -0.252421, -0.206325, -0.206325, -0.067658, -0.067658, -3198e-6, -0.141044, -0.141044, -1.717257, -0.020386, -1.718211, -1.718211, -0.021813, -0.021813, -0.045331, 0.103967, -0.142938, -0.142938, -0.188218, -0.188218, -0.207245, -0.033175, -0.033175, -0.19422, -0.19422, 0.048718, 0.036975, 0.093154, 0.112297, -0.01412, -0.01412, -0.057372, -0.057372, -0.057372, -0.522715, 0.052286, -0.298854, -0.264169, -0.218004, -0.070852, -0.052865, -0.052865, -0.417987, -0.417987, -0.418113, -8102e-6, -0.087738, -0.087738, 0.092434, 0.131355, 0.043712, -0.390866, 0.298792, 0.379245, -0.026048, -0.026048, 0.321553, 0.336506, -0.076954, -0.076954, -0.076954, -0.130392, -0.130392, -0.084032, -0.067658, 4781e-6, -0.054534, -0.120107, -0.104323, -0.104323, -0.029291, -0.029291, 0.12274, -0.027723, -0.030527, -0.030527, 0.189831, 0.189831, -0.020509, 0.04451, 0.04451, -0.04326, -0.04326, 0.097009, -0.092114, -0.043955, -0.043955, -0.060241, -0.057372, -0.06675, -0.06675, 0.179943, 0.326798, 0.096895, 0.096895, 0.096895, 0.256304, 0.256304, 0.256304, 0.548382, 0.548382, 0.288389, 0.288389, -0.374828, 0.047916, 0.047916, 0.149957, 0.149957, 0.149957, -0.268489, 0.021248, -0.271492, -0.253727, -0.037355, -0.322323, -0.297757, -0.297757, -0.042595, -0.042595, -0.068554, -0.068554, 0.075054, 0.525051, -0.085179, 0.200844, 0.200844, 0.200844, 1.094544, 0.775052, 0.232324, 0.232324, 0.456191, 0.456191, -0.504261, -0.040845, -0.040845, -0.489547, -0.489547, -0.104696, -0.104696, -0.140295, -0.195689, -0.190423, 0.142663, 0.191596, 0.191596, -0.134597, -0.134597, -0.134597, -0.015336, -9028e-6, 0.27741, 0.27741, 0.27741, 0.17652, -0.07192, 0.046903, 0.056071, -0.023771, -0.021301, -2632e-6, -0.021301, 0.038049, 0.022619, -0.196494, -0.095567, -0.31065, -0.31065, -0.31065, 0.016893, -0.05483, -0.05483, -0.058227, -0.153832, 0.10597, 0.10597, -0.023929, -0.023929, -0.023929, -0.098295, -0.098295, -0.096781, -0.096781, -0.061171, -0.061171, -0.061171, 0.014179, 0.014179, 0.014179, 0.014179], [-0.091995, -0.091995, -0.091995, -0.091995, -0.520348, -0.22453, -0.125917, -0.090198, -0.090198, 0.050199, 0.050199, 0.050199, -0.180165, -0.11691, -0.107276, -0.017254, -0.085832, 0.304218, 0.304218, -0.271184, -0.271184, 0.052459, 0.052459, 0.052459, -0.292416, -0.125278, -0.125278, -0.050793, -0.050793, -0.051938, -0.051938, -0.187939, -0.152067, -0.08715, -0.036748, -0.025966, -0.025966, -0.046693, -0.046693, -0.046693, -0.310936, -0.055331, -0.084515, -0.068874, -0.198224, -0.061468, -0.158142, 0.108295, 0.041317, -0.114395, -0.114395, -0.023062, 0.086375, 0.221725, 0.132265, 0.177269, -0.092708, -0.092708, -0.111783, 0.022318, 0.022318, -0.137382, -0.137382, -0.851448, 0.042777, 0.146228, 0.145035, 0.145035, 0.7031, 0.692112, 0.039084, -0.180662, -0.117551, -0.088582, -0.090038, -0.067827, 0.049927, 0.079425, -0.109309, -0.109309, -0.137504, -0.047122, -0.096993, -0.641405, 0.162569, 0.162569, 0.129417, -0.021714, -0.021714, -0.45538, -0.024963, -0.231094, -0.0121, 0.054772, -0.199561, -0.193894, -0.398046, -0.387242, -0.09753, 0.240962, 0.240962, -0.41286, -0.41286, -0.12736, -0.12736, -0.173225, -0.173225, -8794e-6, -8794e-6, 0.059862, 0.067942, 0.189275, 0.189275, -0.020119, -0.017204, -0.017204, -0.161618, -0.156347, -0.156347, -0.026791, -0.026791, -0.026791, -0.995143, -0.056037, -0.874652, -0.874652, -0.053556, -0.053556, -0.117527, -0.117527, -0.065989, -0.065989, -0.097581, -0.097581, -0.112776, 0.042211, -0.296892, 0.085909, 0.085909, -0.072202, -0.072202, -0.03937, -0.036067, -0.265953, -0.253174, -0.222577, 0.121951, 0.042617, 4718e-6, 4718e-6, 0.032436, 0.032436, 0.078489, 0.078489, -0.052048, -0.052048, -0.052048, -0.298521, -0.144058, 0.050656, 0.050656, -0.277657, -0.277657, -0.035696, -0.035696, 0.250874, 0.250874, -0.018487, -0.018487, -0.195964, -0.043888, -0.043888, -0.071166, -0.071166, -0.022388, -0.022388, -0.134425, -0.064675, -0.082815, -0.027098, -0.04981, -0.04981, -0.18982, 0.126386, -0.033311, -0.033311, -0.218354, -0.058777, -0.084497, -0.046806, -0.046806, -0.108441, 0.144411, -0.155416, -0.018246, -0.018246, 0.167938, 0.194029, 0.063406, -0.041423, 0.111129, -0.025428, -0.108831, -0.080244, -0.037461, 0.076396, -0.237134, -0.20593, -0.040654, 0.030317, 0.030317, -0.139653, -0.139653, 0.064709, 7338e-6, 0.012733, 0.132712, 0.132712, -0.102322, -0.102322, 0.163746, 0.043032, 0.043032, 0.20715, 0.20715, -0.427206, -0.143601, 0.458346, 0.458346, 0.458346, -0.068301, -0.068301, -0.038471, -0.039993, -0.500425, -0.500425, -0.495427, -0.032251, -0.092107, -0.018571, -0.018571, -0.079997, -0.079997, 0.113686, -0.122623, -0.114902, -0.114902, -0.031309, -0.031309, -0.031309, 0.275141, 0.275141, 0.275141, 0.075431, -0.05972, -0.05972, 0.123984, 0.123984, 0.047368, 0.047368, 0.721577, 1.040973, 1.405872, 1.405872, -0.121693, -0.121693, -0.220506, -0.220506, -0.134338, -0.06514, -0.06514, -0.093914, -0.093914, -0.091741, -0.091741, -0.091741, -0.046348, -0.046348, -0.046348, -0.381444, -0.286847, 0.104556, 0.104556, -0.0797, -0.0797, -0.19855, -0.167804, -7663e-6, -0.05759, 0.549294, 0.549294, -0.479384, -0.547828, 0.173616, -0.058819, -0.058819, 0.077157, 0.077157, 0.077157, -0.044953, -0.073219, -0.073219, -0.051938, -0.051938, -0.016482, -0.016482, 0.07253, 0.07253, -0.031665, -0.072047, -0.065311, -0.182514, -0.182514, -0.182514, -0.140244, -0.170736, -0.170736, -0.170736, -0.149915, 0.297316, 0.297316, -0.02986, -0.127887, -0.086772, 0.110227, -0.075469, -0.075469, -0.16068, -0.044129, -0.28378, -0.274715, 0.204928, 0.204928, 0.282344, -0.039076, -0.060046, -0.060046, -0.060046, -0.05882, -0.05882, -0.05882, -0.280173, -0.103932, 0.251909, 1.285167, -0.711949, -0.369942, -0.505931, 0.280073, -0.04068, -0.035057, -0.04016, -0.04016, -0.04016, -0.239791, -0.133999, -0.133999, -0.050831, -0.050831, -0.122187, -0.076456, -0.758321, -0.774538, -0.037681, -0.037681, -0.075182, -0.075182, -0.26208, -0.059884, -0.345029, 0.193202, -0.355231, -0.206527, -0.19851, -0.144247, -0.122798, -0.210629, -0.069697, -0.157206, -0.155035, -0.155035, -0.499298, -0.100396, -0.068021, -0.068021, -0.167609, -0.167609, -0.100811, -0.100811, -0.193138, -0.102186, -0.010862, -0.114395, -0.059069, -0.046347, -0.018737, -0.367087, -0.363638, -0.118842, -0.028174, -0.101955, 0.093041, 0.093041, -0.043493, -0.043493, -0.260581, -0.254097, -0.254097, -0.089507, -0.076464, -0.076464, 0.428863, 0.088474, -0.117755, -0.082617, 0.284925, -0.015428, -0.015428, 0.399209, 0.399209, 0.027024, -0.079891, -0.079891, 0.178952, 0.178952, 2849e-6, -0.118779, 0.305483, 0.305483, -0.113382, -0.113382, -0.075263, -0.075263, -0.208441, -0.051951, -0.173333, -0.073802, -0.073802, 0.160494, 0.177843, -0.051938, -0.051938, -0.051938, 0.499496, 0.563982, 0.563982, -0.092179, -0.092179, 0.123055, 0.123055, -0.045622, -0.045622, -0.357958, 0.132471, -0.139886, -0.139886, 0.226126, 0.226126, -0.021122, -0.021122, -0.390879, -0.110503, -0.110503, -0.035057, -0.035057, -0.318377, -0.318377, 0.050505, -0.154647, -0.060235, -0.060235, -0.069558, -0.069558, 0.134979, 0.170415, -0.052674, -0.107462, -0.107462, -0.066304, -0.047497, 0.227738, -0.16544, -0.010338, -0.010338, 0.201417, -0.22413, -0.22413, -0.021098, -0.021098, -0.056843, -0.040758, -0.020934, 0.468549, -0.034341, -0.17875, -0.061159, 0.742274, -0.101852, 0.146383, 0.047509, -0.180832, -0.180832, -6859e-6, -0.182678, 0.065575, -0.13858, -0.098673, -0.092179, -0.092179, -0.030429, -0.043374, -0.043374, 0.519169, 0.401256, 0.401256, 0.053231, 0.116178, -0.08967, -0.08967, 0.251455, 0.184554, -0.03855, -0.03855, -0.100129, -0.100129, 0.097904, -0.067291, -0.039932, -0.039932, 0.229973, 0.293528, 0.293528, -0.023168, -0.023168, -0.225561, -0.21935, -0.21935, 0.114253, 0.114253, 0.114253, -0.096343, -0.086422, -0.075386, -0.075386, -0.03637, -0.03637, -0.028885, 0.039161, 0.040962, 0.040962, -0.766589, -0.553557, -0.442965, -0.442965, -0.3326, -0.078853, -0.294041, -0.058116, -0.061437, -1931e-6, 0.166144, 0.166144, -0.024069, -0.024069, -0.112534, -0.050427, -0.075303, -0.042469, -0.096711, -0.085771, -0.079656, -0.063443, -0.173078, -0.092441, -0.098093, 0.281519, -0.365744, -0.078503, -0.04499, 0.180083, 0.196354, 0.966684, -0.02799, 0.096199, -0.158747, -0.085858, -0.028148, -0.249013, -0.128725, -0.045438, 0.033286, -0.087333, -0.022608, -0.075548, -0.075548, 0.068908, 0.092663, 0.095735, -0.090755, -0.090755, -0.060929, -0.025071, -0.025071, -0.041368, -0.03102, -0.392663, -0.039544, -0.039544, -0.348752, -0.099273, -0.032807, -0.041591, -0.223768, -0.058761, -0.735002, -0.663526, -0.663526, -0.166184, -0.166184, -0.068096, -0.03872, 0.18037, -0.333254, -0.192472, -0.192472, 0.157762, 0.157762, -0.200534, -0.094453, -0.131378, -0.215295, -0.272171, 0.124439, 0.881161, -0.081501, -0.081501, -0.116711, -0.116711, -0.244503, -0.16431, -0.100575, -0.024102, -0.055609, -0.055609, 1.326838, 1.326838, -0.071941, -0.071941, -0.056037, -0.031026, -0.031026, -0.031026, -0.265995, -0.172106, -0.172106, -0.095742, -0.095742, -0.070701, -0.070701, -0.518295, -0.147337, -0.02966, -0.02966, -0.024011, -0.024011, 0.306392, 0.306392, -0.242224, -0.128073, -0.14624, -0.408071, -0.3976, 0.110759, 0.110759, -0.030064, -0.030064, -0.030064, -0.254971, -0.08475, -0.127751, -6529e-6, -0.040944, -0.085989, -0.114983, -0.022604, 0.066816, 0.066816, 0.082893, 0.082893, 0.069769, 0.069769, -0.060899, -0.025805, -0.027031, -0.058935, -0.076437, -0.121954, 0.048076, -0.301912, -0.280626, -0.040666, -0.10408, -0.10408, -0.116712, -0.116712, 0.013238, -0.188049, 0.304112, -0.231021, -0.103004, -0.073488, -0.034183, -0.061403, -0.368837, -0.278683, -0.111892, -0.266251, -0.143501, -0.143501, -0.047638, 0.014458, -0.075182, -0.043725, -0.043725, -0.044232, -0.044232, -0.044232, -0.263959, -0.248213, -0.248213, 0.051956, 0.051956, -0.099307, -0.099307, -0.155846, -0.012938, -0.012938, -0.146766, -0.146766, 0.135253, 0.135253, 0.06041, 0.071013, -0.248412, -0.057769, -0.21412, 6166e-6, 6166e-6, -0.145101, -0.145101, -0.145101, 0.278881, 0.425648, 0.841707, 0.841707, -0.051285, -0.051285, -0.222949, -0.222949, 0.152528, 0.152528, -0.115517, -0.05185, -0.094973, 0.197935, -0.080016, -0.111012, -0.111012, 0.124837, -0.050672, 0.244931, -0.482131, -0.482131, 0.084341, 0.084341, 0.239316, 0.234139, 0.212038, -0.155035, 0.107112, 0.280385, 0.040649, -0.047168, 0.120134, 0.120134, 0.120134, 0.215455, -0.067681, -0.067681, -0.20273, 0.069046, 0.069046, -0.243399, -0.228892, 0.208201, 0.249192, 0.058514, 0.058514, 0.14996, 0.172942, -0.020273, 0.033425, 0.033425, -0.018928, -0.010344, -0.028283, -0.403806, -0.04854, -0.04854, 0.069624, 0.069624, -0.457073, -0.457073, 0.177999, 0.177999, 0.177999, 0.387128, 1.26028, 1.26028, 1.26028, -0.14068, -0.14068, -0.14068, -0.028719, -0.028719, -0.037365, -0.037365, -0.033143, 0.655448, 0.707992, 0.707992, -0.172625, 0.154195, 0.154195, 0.196698, 0.196698, -0.711443, -0.711443, 0.036526, -0.067352, -0.041536, -0.041536, -0.041536, 0.189033, 0.218465, 0.218465, -0.028719, -0.028719, -0.058082, -0.058082, -0.058082, -0.058082, -0.054679, 0.371771, 0.109735, 0.109735, 0.307527, 0.307527, -0.208634, -0.208634, -0.205769, -0.238982, -0.113562, -0.113562, -0.14567, -0.14567, -0.243277, -0.243277, -0.243277, -0.177331, -0.169648, -0.040087, -0.155463, 0.090401, 0.090401, -0.014265, -0.012613, -0.013574, 0.040344, 0.040344, -0.088238, -0.081067, -0.081067, -0.081067, -0.091995, -0.091995, -0.091995, -0.091995, -0.091995, -0.091995, -0.091995, -0.091995, -0.091995, -0.091995, -0.091995, 0.235382, -0.060588, -0.060235, -0.060235, -7723e-6, -7723e-6, -0.358841, -0.079717, 665e-5, -0.068021, 0.085909, -0.096299, -0.069871, -0.032703, -0.032703, -0.032703, -0.090198, -0.090198, -0.090198, -0.02966, -0.02966, -0.02966, -0.212461, -0.212461, 0.031712, 0.095276, 0.095276, 0.095276, 0.102995, -0.031309, 0.145035, 0.145035, 0.508421, -0.626116, -0.607595, -0.037523, -0.037523, -0.017254, -0.017254, 0.077157, 0.077157, 0.077157, 1.980583, 2.157094, -0.141008, -0.084821, -0.054692, -9906e-6, -0.100811, 0.057206, -0.043888, -0.043888, -0.043888, -0.711949, -0.711949, -0.711949, -0.230321, 0.069613, -0.193434, -0.1693, -0.038611, -0.038611, 0.012239, 0.068189, -0.127751, -0.127751, -0.069558, -0.069558, 0.304218, 0.304218, -0.314795, -0.078853, -0.271184, -0.271184, 0.226058, -0.129501, 0.694739, 0.694739, -0.094425, -0.094425, 0.039084, 0.039084, 0.039084, 0.485757, 0.835693, -0.278367, -0.18676, -0.18676, -0.124371, -0.117031, 0.198076, 0.198076, 0.198076, -0.240829, -0.049548, -0.049548, -0.222949, -0.222949, -0.088582, -0.088582, -0.088582, -0.310262, -0.10371, -0.010195, -0.010195, -0.010195, 0.57989, 0.608299, 0.608299, -0.570627, -0.586715, -0.073697, -0.073697, -0.024713, -0.024713, 0.087437, 0.087437, -0.096477, -0.131513, -0.056681, -0.056681, 0.082577, 0.082577, 0.107112, 0.107112, -0.113645, 0.113936, 0.041775, -0.145305, -0.145305, -0.145305, -0.093928, -0.052048, -0.052048, -0.051513, -0.051513, -0.32285, 7322e-6, -0.244579, -0.014244, -9e-6, -0.208408, -0.208408, 0.026274, 0.026274, -0.058004, -0.058004, -0.050793, -0.050793, -0.050793, -0.024011, -0.024011, -0.024011, -0.068021, -0.068021, -0.068021, -0.047961, -0.025428, -0.025428, 0.074497, -0.051938, -0.051938, 0.109735, 0.109735, -0.148493, -0.160069, -0.08715, -0.08715, -0.720966, -0.655751, -0.232416, -0.154902, 0.145581, 0.145581, -0.092172, 6018e-6, -0.121041, -0.078503, -0.078503, -0.07825, -0.058628, -0.030167, -0.059884, -0.059884, -0.385847, -0.375764, -0.375764, 0.043023, -0.078382, -0.078382, -0.030152, -0.030152, 0.193202, 0.193202, -0.08437, -0.08437, 0.065575, 0.065575, -0.389511, -0.389511, -0.389511, -0.010344, -0.010344, 0.140238, 0.140238, 0.140238, -0.060119, -0.05759, 0.046397, 0.070309, -0.018571, -0.018571, -0.021098, -0.021098, -0.266204, -0.424926, 0.123197, 0.22384, -0.091204, -0.091204, 0.280385, 0.280385, -0.136262, -0.136262, -0.075263, -0.075263, -0.065801, -0.065801, 0.147833, 0.152528, 0.152528, -0.28932, -0.16137, -0.114902, -0.114902, -0.085081, -0.085081, 0.280073, 0.280073, 0.280073, -0.303201, -0.152476, -0.152476, -0.19851, -0.19851, 0.081512, -0.15467, -1.073338, 0.035978, 0.066816, -0.053051, -0.025428, -0.10097, -0.094453, -0.094453, -0.301803, -0.030026, -0.122825, -0.030321, -0.027091, -0.175186, -0.068874, -0.100093, -0.029538, -0.098026, 0.13062, 0.121604, 0.079259, -0.123981, -0.081717, -0.061468, -0.256481, -0.176639, -0.111614, 0.135707, 0.166144, 0.166144, -0.023394, -0.014638, -0.067681, -0.067681, -0.067681, 0.552416, 0.552416, 0.552416, -0.229285, -0.21935, -0.21935, 0.600481, -0.501554, -0.470341, 1.449496, 1.458247, -0.122798, -0.122798, 0.057329, 0.079425, -0.036067, 0.477882, 0.506115, 0.506115, 0.040962, 0.040962, -0.092984, 0.122199, -0.238391, 0.162569, -0.01846, -0.109309, 0.114155, -0.209648, -0.199165, -0.17998, -0.17998, 0.222537, 0.104101, -0.314739, -0.314739, -0.314739, -0.073802, -0.073802, -0.073802, 0.549294, 0.549294, 0.549294, -0.032132, 0.057365, 6879e-6, -0.143818, 0.031777, -0.176277, 0.027817, 0.199951, -0.03855, -0.03855, -0.060955, -0.016142, -7714e-6, 0.033017, -0.047122, 0.048985, -0.114395, -0.114395, -0.420075, -0.295211, -0.034341, -0.034341, -0.14268, -0.089503, -0.072566, -0.114395, -0.114395, 0.167762, 0.167762, 0.068814, 0.166253, -0.408214, -0.157206, -0.157206, -0.024069, -0.024069, 0.565729, 0.122615, 0.430058, 0.430058, 0.173616, 0.173616, -0.246677, -0.148623, -0.213696, -0.162484, -0.079831, -0.042111, -0.050427, -0.097988, -0.131182, 0.011634, 0.011634, -0.041973, -0.058819, -0.058819, 0.220934, 0.234119, -0.105867, -0.105867, 0.194029, 0.194029, 0.194029, -0.085627, -0.052447, -0.052447, -0.185896, -0.16544, -0.010295, -0.107511, -0.079251, -0.03855, -0.03855, -0.938667, -0.690542, -0.230776, 0.058067, -0.046389, -0.046389, -0.336216, -0.279962, -0.056666, 0.177843, 0.177843, 0.132265, 0.138161, -0.278629, -0.278629, 0.177269, 0.177269, 0.175337, 0.201419, -0.129764, -0.121693, -0.121693, -0.321747, -0.019825, -0.019825, -0.058164, -0.086855, -0.086855, -0.230322, -0.230322, -0.723572, -0.723572, -0.723572, 0.08719, 0.08719, 0.08719, -0.045378, -0.045378, -0.092708, 0.068292, -0.148857, -0.011832, 0.022318, 0.022318, 0.022318, -0.187947, -0.137382, -0.138239, -0.067655, -0.060333, -0.060333, -0.048245, -0.048245, -0.031371, -0.020109, -0.023152, 3783e-6, -0.057833, -0.055046, -0.232473, 0.9815, -4927e-6, 0.102995, 0.102995, -0.031309, 0.145035, 0.563244, -0.127751, -0.127751, 0.676514, 0.694739, 0.039084, 0.039084, 0.918962, 1.161572, -0.162929, -0.061259, -0.124371, 0.230073, 0.230073, -0.088582, -0.088582, 0.59101, 0.59101, 0.608299, -0.100129, -0.07825, -0.07825, 0.034474, -0.068021, 4059e-6, 0.074965, -0.074911, 0.079425, 0.079425, -0.109309, -0.109309, -0.109309, 0.295679, -0.045217, -0.047122, -0.047122, -0.069871, -0.024342, -0.052985, 0.469791, 0.122615, 0.430058, -0.062195, -0.046389, -0.046389, -0.057833, -0.057833, -0.057833, -0.508543, 0.162569, 0.162569, 0.162569, 0.035336, -0.032703, 0.054764, 0.054764, -0.021714, -0.021714, -0.021714, -0.431574, -0.03855, 0.162569, 0.162569, -0.082494, 0.010102, -0.054908, -0.049548, -0.231094, -0.231094, -0.0121, -0.0121, 0.054772, -0.026765, -0.199561, -0.198252, -0.193894, -0.193894, -0.398046, -0.387242, -0.387242, 0.036911, 0.240962, 0.240962, 0.240962, 0.552039, 0.563982, -0.459251, -0.459251, -0.459251, -0.195208, -0.12736, -0.12736, -0.092179, -0.092179, -0.187347, -0.187347, -0.187347, -0.193097, -0.187347, -0.030015, -0.173225, -8794e-6, -8794e-6, 0.059862, 0.067942, 0.067942, 0.189275, 0.189275, 0.189275, -0.016395, -0.016395, -1708e-6, 0.015146, -0.024261, -0.020119, -0.017204, -0.017204, -0.017204, 6059e-6, 0.172942, 0.172942, -0.138239, -0.138239, -0.138239, -0.161618, -0.156347, -0.156347, -0.156347, -0.108437, -0.090198, -0.090198, -0.090198, -0.026791, -0.026791, -0.02966, -0.02966, -0.02966, -1.010539, -0.36697, -0.901625, -0.040944, -0.040944, -0.895334, -0.54644, -0.086855, -0.647464, -0.053556, -0.053556, -0.053556, -0.028907, -0.028907, -0.117527, 0.101699, -0.065989, -0.065989, -0.065989, -0.059514, 0.047411, -0.097581, -0.097581, -0.277399, -0.304309, 0.085909, 0.085909, 0.085909, -0.072202, -0.072202, -0.072202, -0.122698, -0.094453, -0.09078, -0.036067, -0.036067, -0.14068, -0.14068, -0.14068, 1307e-6, 0.022453, -0.105564, 0.199951, -0.291085, -0.278629, -0.278629, -0.083972, -0.025886, 0.244283, -0.022604, -0.022604, -0.022604, 2628e-6, -0.183622, -0.183622, -0.183622, 0.022489, -0.025067, 0.091982, -0.031309, 0.145035, 0.145035, 0.145035, 0.207208, 4718e-6, 4718e-6, 4718e-6, 0.032436, 0.032436, 0.032436, 0.196136, 0.20715, 0.20715, 0.032436, 0.032436, 0.078489, 0.078489, 0.078489, -0.045464, -0.045464, -0.20488, -0.110503, -0.085771, -0.085771, -0.085771, -0.052048, -0.052048, -0.052048, 0.021377, -0.408817, -0.753743, -0.038611, -0.038611, -0.038611, -0.07814, -0.049997, -0.037978, -0.037978, -0.039176, -0.027091, -0.076494, 0.059986, -0.134749, -0.134749, 0.036148, 0.036148, -0.017254, 0.050656, -0.044038, -0.277657, 0.144344, -0.047484, 0.154195, 0.167608, 0.167608, 0.187727, 0.133583, -0.072202, -0.091677, -0.091677, 0.250874, 0.299519, -0.072566, 0.027347, -0.042746, -1688e-6, -0.056666, -0.031309, -0.031309, -0.031309, -0.031309, -0.272704, 0.119825, -0.043888, -0.043888, -0.043888, -0.071166, -0.071166, -0.071166, -0.022388, -0.022388, -0.022388, -0.298645, -0.381168, 0.066816, 0.066816, -0.027979, -0.027979, 0.03751, 0.061013, -0.142144, -0.064675, -0.064675, -0.082815, -0.082815, -0.027098, -0.027098, -0.04981, -0.04981, -0.04981, 1.081043, 1.60703, -0.046391, -0.033311, -0.033311, -0.018737, -0.018737, -0.218354, -0.058777, -0.046389, -0.084497, -0.084497, -0.046806, -0.046806, -0.046806, -0.108441, 0.144411, 0.144411, -0.155416, -0.155416, -0.018246, -0.018246, -0.018246, 0.167938, 0.194029, 0.194029, -0.060812, 0.031165, -0.084821, -0.041423, -0.081241, 0.111129, -0.025428, -0.025428, -0.108831, -0.080244, -0.047497, -0.037461, -0.037461, -0.063581, -0.015428, -0.015428, -0.035464, -0.071998, -0.054692, -9906e-6, -0.100811, -0.100811, 0.057206, -0.054884, 0.112721, -0.237134, -0.20593, -0.20593, 0.454419, 0.49266, 0.030317, 0.030317, 0.030317, -0.139653, -0.139653, -0.139653, -0.051938, -0.051938, -0.051542, -0.043888, -0.043888, -0.043888, 0.064709, 7338e-6, 0.012733, 0.012733, 0.132712, 0.132712, 0.132712, -0.102322, -0.102322, -0.102322, 0.163746, 0.043032, 0.043032, 0.179524, -0.1693, 0.20715, 0.20715, 0.20715, -0.092179, -0.092179, -0.391632, -0.147278, -0.147278, -0.353587, -0.344029, -0.183622, -0.183622, 0.13221, 0.13221, -0.06514, -0.06514, -0.06514, 0.176042, 0.176042, -0.711949, -0.711949, -0.711949, -0.477615, -0.08437, -0.36864, -0.115744, -0.091995, -0.091995, -0.091995, -0.091995, 0.03968, 0.031188, 0.077157, 0.077157, -0.043888, -0.043888, -0.068021, -0.068021, -0.068021, 0.232566, -0.205769, -0.127751, -0.127751, -0.127751, 0.064014, -6529e-6, -6529e-6, 0.162569, 0.162569, 0.557805, 0.563982, 0.563982, 0.015442, -0.040944, -0.040944, 0.047411, 0.047411, -0.055056, -0.114983, -0.114983, -0.114983, 0.0295, -0.022604, -0.022604, -0.045464, -0.045464, 0.270086, -0.031309, -0.031309, -0.031309, 0.066816, 0.066816, 0.066816, 0.49266, 0.49266, 0.49266, -0.204535, -0.183622, -0.183622, -0.06514, -0.06514, -0.271955, -0.031309, -0.031309, -0.031309, -0.22413, -0.221695, -0.221695, -0.156347, -0.156347, -0.156347, -0.156347, -0.086096, -0.038471, -0.038471, -0.038471, 0.041588, -0.092179, -0.092179, 0.082893, 0.082893, -0.185172, -0.185172, -0.185172, 0.022141, 0.074307, -0.032274, -0.100811, -0.100811, 0.069769, 0.069769, 0.128654, 0.041464, -4018e-6, -0.095906, -0.095906, 0.098684, 0.098684, 0.032403, 0.032403, -0.030201, -0.027031, -0.027031, -0.058935, -0.058935, -0.058935, -0.024261, -0.024261, -0.024261, 0.34791, -0.060727, 0.399209, 0.399209, -0.039993, -0.039993, -0.039993, -0.371892, -0.308161, -0.247362, -0.105476, -0.105476, -0.020256, -0.020256, -0.021098, -0.021098, -0.046639, -0.046639, -0.059182, -0.141263, -0.07552, 0.194029, -0.081292, -0.079091, -0.087043, -0.038471, -0.038471, -0.039993, -0.039993, -0.028515, -0.028515, -0.021412, -0.010862, -0.010862, -0.010862, 0.010335, -0.01441, -0.01441, 0.054764, 0.05899, -38e-5, -0.085771, -0.085771, 0.048076, 0.048076, -0.599553, -0.554766, -0.30254, -0.495427, -0.495427, 0.138041, -0.095586, 0.228461, -0.046347, -0.046347, -0.091092, -0.089495, -0.055046, -0.068286, -0.068286, -0.049918, -0.030015, 0.101699, 0.101699, -0.361609, -0.35538, -0.280626, -0.116711, -0.018313, 0.244931, 0.087049, 0.087049, 0.194392, 0.194392, -0.260734, -0.025476, -0.232427, -0.037901, -0.211958, -0.018737, -0.018737, -0.540909, -0.115241, -0.160474, -0.069697, -0.054112, -0.054112, -0.10195, -0.10195, -0.034341, -0.034341, -0.048245, -0.048245, 0.103705, -0.590934, -0.329602, -0.194587, -0.038611, -0.109213, -0.072202, -0.345029, -0.345029, -0.092179, -0.092179, 0.201468, 0.206195, -0.093914, 0.329017, -0.344967, -0.049514, -0.163827, -0.117267, -0.093328, 0.047058, -0.113026, -0.145539, -0.042743, -0.118425, -0.067525, -0.067525, -0.214992, -0.186981, -0.04706, 0.200083, 0.200083, -0.068598, -0.052771, -0.047484, -0.155199, -0.113244, -0.10408, -0.061159, -0.061159, 0.649899, 0.742274, 0.742274, -0.078503, -0.078503, 1502e-6, -0.097367, -0.097367, -0.553327, -0.059041, -0.498189, -0.482131, -0.039544, -0.04499, -0.04499, -0.042207, -0.025038, -0.021714, 0.180083, 0.180083, 0.180083, -0.077211, -0.315174, -0.288465, -0.288909, -0.288909, -0.139653, -0.139653, -0.039353, -0.022388, 0.016128, -0.048597, -0.273325, -0.429306, 0.161904, 0.082893, 0.047509, 0.047509, 0.162569, 0.162569, -0.035369, -0.028174, -0.093914, -0.093914, 1.019652, 0.98688, 0.59101, 0.588993, 0.212038, 0.212038, 0.212038, 0.103226, -0.029544, 0.044097, 0.044097, 0.066816, -0.212688, -0.023944, 0.010102, 0.026434, 0.118733, 0.118733, -0.136112, -0.121693, -0.054908, -0.054908, -0.049548, -0.049548, -0.302053, -0.120586, -0.098811, -0.231094, -0.231094, -0.027977, 0.048175, 0.107112, -0.027979, 0.298388, 0.280385, 0.280385, -0.0121, -0.0121, 0.088441, 0.096199, -0.165811, -0.112319, -0.023318, -0.098637, -0.068688, -0.068688, -0.073237, -0.085858, -0.085858, 0.061013, 0.061013, 0.063164, -0.026765, -0.026765, 0.047411, 0.047411, 0.078925, -0.028148, -0.480651, -0.214957, -0.157287, -0.044015, -0.346377, -0.346377, -0.090973, -0.048686, -0.048686, -0.134626, -0.126706, -0.098563, -0.06265, -0.06265, -0.044984, -0.193894, -0.193894, -0.193894, -0.47768, -0.07487, -0.043244, -0.064675, -0.064675, 0.033286, 0.033286, -0.16431, -0.16431, -0.16431, -0.224088, -0.039544, -0.039544, -0.13861, -0.091775, -0.06265, -0.253232, -0.188049, -0.082815, -0.082815, -0.032807, -0.032807, -0.027098, -0.027098, -0.027098, -0.024102, -0.024102, -0.024102, -0.395426, -0.395426, -0.395426, 0.20715, 0.20715, 0.20715, 0.317332, 0.317332, 0.317332, -0.342087, -0.060083, 0.027693, -0.04981, -0.04981, 3079e-6, -0.073488, -0.073488, -0.291784, -0.034183, -0.034183, -0.270403, -0.086772, -0.221695, -0.061403, -0.061403, -0.061403, -0.088239, -0.043493, -0.043493, -0.043493, -0.055609, -0.055609, -0.055609, 1.286772, -0.018571, -0.018571, -0.018571, -0.079997, -0.079997, -0.049941, 1.403155, -0.065559, -0.065559, 1.448649, 1.158954, -0.128425, -0.095559, -0.045622, -0.045622, -0.045622, 0.138972, -0.052074, -0.114902, -0.114902, -0.114902, 0.100684, 0.100684, -0.327774, -0.031309, -0.031309, -0.031309, -0.032807, -0.032807, -0.032807, -0.086981, 0.275141, 0.275141, 0.275141, -0.156347, -0.156347, -0.156347, -0.117755, -0.117755, -0.117755, 0.262981, 0.369912, -0.05972, -0.05972, -0.05972, 0.072101, 0.123984, 0.123984, 0.030933, 0.030933, 0.040013, -0.193434, -0.1693, -0.038611, -0.038611, -0.038611, -0.13616, -0.146748, 0.251012, -0.180032, -0.039932, -0.039932, -0.039932, -0.127751, -0.127751, -0.117267, -0.145305, -0.145305, -0.061968, -0.052048, -0.09055, -0.223486, 0.295226, 0.295226, 0.491318, -0.268437, -0.098472, -0.05785, -0.036199, 0.846654, 0.846654, 1.428619, 1.449496, 0.283189, 0.304218, -0.04854, -0.04854, -0.316704, -0.082085, -0.121693, -0.121693, -0.180311, -0.180311, -0.220506, -0.220506, -0.220506, -0.083359, 0.138998, -0.06514, -0.06514, -0.06514, -0.435229, -0.10195, -0.10195, -0.319915, -0.271184, -0.092179, -0.093914, -0.093914, 0.067008, 0.082893, 0.082893, 0.085498, -0.086772, -0.086772, -0.252558, -0.085185, -0.02311, -0.081717, -0.223486, 0.295226, -0.028882, 5396e-6, -0.061468, -0.061468, -0.061468, -0.262129, -0.089022, -0.145514, -0.145514, -0.118425, -0.118425, -0.067525, -0.067525, -0.067525, -0.067525, -0.019752, -0.129501, 0.407382, 0.694739, 0.694739, -0.185172, -0.185172, -0.094425, -0.094425, -0.094425, 0.016588, 0.153884, -0.186981, -0.186981, -0.04706, -0.04706, -0.04706, -0.155416, -0.155416, -0.155416, -0.089269, -6378e-6, 0.200083, 0.106113, -0.118988, 0.014458, -0.158142, -0.111614, -0.111614, -0.084821, -0.038421, 2246e-6, 0.120134, -0.091741, -0.091741, -0.104541, -0.082815, -0.032797, -0.032797, -0.032797, -0.234151, -0.139886, -0.091741, -0.091741, -0.091741, -0.061468, -0.061468, -0.061468, 0.08044, -0.041591, -0.041591, -0.041591, 0.145035, 0.145035, 0.145035, -0.147643, 0.120039, -0.145514, -0.145514, -0.145514, -0.061328, -0.014763, -0.014763, -0.050696, -0.050696, -0.196886, -0.162533, -0.148968, -0.047484, -0.047484, 96e-6, 96e-6, 0.995386, -0.351446, -0.054692, -0.054692, -0.054692, -0.0797, -0.0797, -0.211311, -0.174982, -0.158392, -0.010344, -0.010344, -0.05759, -0.05759, -0.050411, -0.263885, 0.066816, 0.066816, 0.352319, -0.067681, -0.067681, 0.549294, 0.549294, 0.549294, -0.445189, -0.512531, -0.512531, 0.173616, 0.173616, -0.162946, -0.117031, -0.109552, -0.058819, -0.058819, 0.085496, 0.077157, 0.077157, 0.077157, -0.183622, -0.183622, -0.183622, -0.13011, -0.121693, -0.121693, -0.079326, -0.073219, -0.073219, -0.073219, -0.051938, -0.051938, -0.051938, -0.033225, -0.033225, -0.016482, -0.050793, -0.050793, 0.07253, 0.07253, 0.07253, 0.183425, 0.198076, 0.198076, 0.198076, -0.227984, -0.080799, -0.043374, -0.068688, -0.068688, -0.206424, -0.206424, -0.100168, -0.065311, -0.182514, -0.182514, -0.182514, -0.182514, -0.240829, -0.049548, -0.049548, -0.035513, -0.019132, -0.222949, -0.222949, -0.088582, -0.088582, -0.088582, 1.408293, -0.263898, -0.11651, -0.033311, -0.033311, -0.033311, -0.163824, -0.079891, 0.071829, 0.254506, -0.111892, -0.111892, -0.371577, -0.047934, -0.06656, -0.06656, -0.314739, -0.314739, 0.240962, 0.240962, -0.185172, -0.185172, -0.185172, -0.327367, -0.113562, -0.058777, -0.046389, -0.046389, -0.13617, -0.170736, -0.084497, -0.084497, -0.09542, -0.067279, -0.046806, -0.046806, -0.015252, 0.039595, 0.069046, 0.069046, -0.229457, -0.156347, -0.156347, -0.156347, -0.076464, -0.076464, -0.095559, -0.095559, -0.052278, -0.043368, -0.170901, 0.144411, 0.144411, 0.144411, -0.155416, -0.155416, -0.155416, -0.082815, -0.082815, -0.046179, -0.030152, -0.030152, 0.371828, 0.475843, -0.135928, -0.026108, -0.10746, -0.10746, -0.018246, -0.018246, 0.036392, -0.086373, -0.073219, -0.073219, 0.194029, 0.194029, 0.194029, -0.135161, -0.135941, -4371e-6, -0.085858, -0.085858, 0.038806, 0.038806, -0.039399, -0.039399, -0.075548, -0.075548, -0.075548, -0.019008, 0.594856, -0.459251, -0.340358, -0.188815, -0.081241, -0.081241, 0.026434, 0.026434, 0.065732, -0.656886, -0.602073, -0.410605, -0.025428, -0.025428, -0.12736, -0.12736, 0.298791, 0.180082, -0.083786, -0.073697, -0.073697, -0.024713, -0.024713, -0.024713, 0.087437, 0.087437, 0.087437, -0.114902, -0.114902, -0.36244, -0.380555, 0.21395, 0.080093, 0.065575, 0.065575, 0.074676, -0.047497, -0.047497, 0.193202, 0.193202, -0.193905, -0.187347, -0.187347, -0.04664, -0.04664, -0.04664, -0.111379, -0.111379, -0.111379, -0.151562, -0.062999, -0.062999, -0.100395, -0.100395, -0.051938, -0.051938, -0.051938, -0.037461, -0.037461, -0.037461, -0.952249, -0.546899, -0.319673, -0.056037, -0.283155, -0.283155, -0.015428, -0.015428, -0.038611, 0.082703, 0.092663, -0.116711, -0.116711, -0.125921, -0.125921, 0.297316, 0.297316, 0.369912, -0.01129, -0.547922, -0.431386, -0.396845, -0.205553, -0.266053, -0.086772, -0.086772, -0.190587, -0.016482, -0.182678, 0.157097, 0.157097, 0.010322, 0.010322, -0.135102, -0.075469, 0.065575, 0.065575, -0.190073, -0.190073, -0.077997, -0.056681, -0.056681, 0.064754, 0.082577, 0.082577, -0.319871, -0.217957, -0.192131, -0.032008, -0.044129, -0.028062, -8794e-6, -8794e-6, -0.28378, -0.274715, -0.274715, 0.045536, 0.045536, 0.045536, -0.331459, -0.309972, -0.230322, -0.125907, -0.125907, -0.036117, -0.027098, -0.027098, -0.027098, -0.340759, -0.053624, -0.100811, -0.100811, -0.100811, -0.284962, -0.054884, -0.31942, -0.227629, -0.04664, -0.111379, 0.112721, -0.117755, -0.117755, -0.117755, 0.067942, 0.067942, 0.414962, -0.170073, -0.011485, 0.189275, -0.378685, -0.114395, 0.804134, 0.813353, 0.274792, 0.274792, -0.039076, -0.039076, -0.246028, -0.069732, -0.069732, -0.20593, -0.20593, -0.039445, -0.016437, -0.02593, 0.298465, -0.14567, -0.14567, 0.025794, 0.488199, -0.298524, -0.049548, -0.049548, -0.155416, -0.087331, -0.106879, 0.07253, 0.07253, -0.230322, -0.230322, -0.090118, -0.090118, 0.166144, 0.166144, 0.166144, -0.098288, -0.060046, -0.043725, -0.043725, 0.030317, 0.030317, 0.030317, 0.030317, -0.176041, -0.176041, -0.176041, -0.051938, -0.139653, -0.05882, -0.05882, -0.05882, -0.05882, 0.168761, -0.05884, 0.651653, 1.691628, 1.749076, -0.084821, -0.711949, -0.711949, -0.262945, -0.371802, -0.376738, -0.512642, 0.280073, 0.280073, -0.047123, -0.036626, -0.035057, -0.014638, -0.014638, -0.076518, -0.073219, 0.060253, -0.045464, -0.045464, -0.045464, -1708e-6, 0.015146, -0.024261, -0.024261, 0.121118, 0.121118, 0.121118, -0.177695, -0.013383, -0.170812, -0.170812, -0.170812, -0.402785, -0.049393, -0.078503, -0.078503, 0.020011, 0.020011, -0.277839, -0.277839, -0.277839, -0.050831, -0.050831, -0.050831, -0.051513, -0.051513, -0.051513, -0.122187, -0.076456, -0.076456, -0.882172, -0.818021, -0.029149, -0.037681, -0.037681, -0.037681, 8964e-6, -0.085858, -0.085858, 0.056605, -9e-6, -0.032128, -0.032128, 0.107112, 0.107112, -0.075182, -0.075182, -0.300025, -0.059884, -0.059884, -0.345029, -0.345029, 0.057197, -0.078382, -0.030152, 0.193202, -0.355231, -0.206527, -0.155025, -0.085081, -0.19851, -0.19851, -0.858958, -0.853374, -0.122798, -0.122798, 0.101699, 0.101699, 0.178096, 0.106113, -0.193082, 0.032403, 0.032403, 0.033017, 0.033017, -0.392537, -0.157206, 0.027605, -0.027159, 0.039358, 0.028768, -0.11543, 0.234119, -0.055149, 0.014458, -0.081236, -0.158142, -0.551889, -0.126526, -0.068021, -0.068021, -0.068021, -0.185172, -0.185172, -0.185172, -0.100811, -0.100811, -0.100811, -0.207831, -0.117428, -0.117428, -0.010862, -0.010862, -0.114395, -0.114395, -0.059069, -0.046347, -0.046347, -0.018737, -0.018737, -0.367087, -0.363638, -0.288909, -0.139653, -0.120894, -0.028174, -0.028174, -0.104177, -0.104177, -279e-5, -0.075548, 0.093041, -0.043493, -0.043493, -0.043493, 0.145035, 0.145035, 0.145035, 0.145035, -0.050793, -0.050793, -0.050793, -0.050793, -0.321137, 0.594856, -0.058935, -0.058935, -0.058935, -0.522578, -0.393941, -0.188815, -0.188815, -0.296742, -0.296742, -0.296742, 0.023343, 0.023343, -0.124597, -0.079251, -0.079251, -0.079251, -0.089507, -0.076464, -0.076464, -0.076464, -0.037138, -0.037138, -0.037138, -0.037138, 0.420583, 0.088474, -0.117755, -0.117755, -0.082617, -0.082617, 0.284925, 0.293528, 0.047611, 0.014083, -0.015428, -0.015428, -0.015428, 0.399209, 0.399209, 0.399209, -0.087743, -0.068021, -0.068021, -0.068021, -0.027098, -0.027098, -0.027098, -0.013876, -0.106656, -0.025428, -0.025428, -0.025428, -0.206424, -0.206424, -0.206424, 0.399209, 0.399209, 0.030321, -0.051938, -0.051938, -0.051938, -0.039993, -0.039993, -0.039993, 0.101918, 0.109735, -0.776929, -0.187611, -0.710395, -0.663526, -0.163824, -0.163824, -0.078648, -0.084821, -0.038421, -0.038421, 0.012733, 0.012733, -0.146549, -0.08715, -153e-5, -153e-5, -153e-5, -0.20593, -0.20593, -0.20593, 0.026434, 0.065732, -1.179927, 0.065873, -0.17995, 0.305483, 0.305483, 0.305483, -0.102721, -0.077842, 0.32953, 0.363129, 0.061386, -0.025428, -0.025428, 0.089533, -0.020256, 0.042858, 0.057841, 0.070309, -0.021098, -0.160304, 6018e-6, -0.199189, -0.105413, -0.075263, -0.065801, 0.155509, -0.127435, -0.051951, -0.051951, 0.542083, 0.542083, -0.173333, -0.173333, -0.073802, -0.073802, -0.073802, -0.130815, -0.181319, -0.094629, -0.07552, -0.030167, 0.194029, 0.194029, 0.225135, -0.079091, 0.177843, 0.177843, 0.194392, 0.194392, -0.019825, -0.019825, -0.071684, -0.059884, -0.051938, -0.051938, -0.051938, 0.015302, -0.089813, 0.563982, 0.563982, 0.563982, -0.104159, -0.038471, -0.038471, -0.092179, -0.092179, -0.039993, -0.039993, -0.039993, -0.295804, -0.375764, -0.072202, -0.345029, 0.179047, 0.200083, -0.045622, -0.045622, -0.045622, -0.576486, -0.197514, -0.163824, -0.079891, -0.078382, -0.078382, -0.076464, -0.076464, -0.076464, -0.037038, -0.030152, -0.030152, -0.023136, 0.193202, 0.193202, 0.193202, -0.237557, -0.146074, -0.125921, -0.125921, -0.308922, -0.092164, -0.069732, -0.069732, -0.399136, -0.399136, -0.399136, -0.399136, -0.087461, -0.029301, -0.05972, -0.05972, -0.05972, 0.278839, 0.278839, 0.278839, 0.278839, 0.116773, -0.05759, -0.139886, -0.139886, -0.139886, 0.242235, 0.076417, 0.197501, 0.197501, -0.029389, -0.021122, -0.021122, -0.010862, -0.010862, 0.058514, 0.058514, 0.058514, -0.0569, -0.0569, -0.05972, -0.05972, -0.13714, -0.13714, -0.082617, -0.082617, -0.224222, 0.13546, -0.034416, -0.01441, -0.114395, -0.018571, -0.018571, -0.110503, -0.110503, -0.110503, -0.021098, -0.021098, 0.054764, 0.05899, -38e-5, -38e-5, -0.085771, -0.085771, -0.085771, -0.035057, -0.035057, -0.035057, 0.048076, 0.048076, 0.048076, -0.364909, -0.090755, -0.318377, -0.318377, -0.114902, -0.114902, -0.53404, -0.402816, -0.023278, -0.07683, -0.060235, -0.060235, -0.02321, -0.02321, -0.069558, -0.069558, -0.069558, -0.167449, -0.167449, -0.466256, 0.280385, -0.558277, -0.574075, -0.073697, -0.024713, 0.087437, 0.126258, 0.170415, 0.026274, -0.052674, -0.052674, 0.022349, 0.047368, -0.107462, -0.107462, 0.065575, 0.065575, -0.019601, -0.255535, 0.284444, 0.284444, -0.123183, -0.075263, -0.075263, -0.046347, -0.046347, -0.178435, -0.095245, 0.04009, -0.106276, -0.16544, -0.16544, 0.02784, 0.03758, -0.010338, -0.010338, -0.024523, 0.070508, -0.021122, 0.147633, -0.084082, -0.017704, 0.230073, -0.018387, -0.018387, -0.055046, -0.055046, -0.09611, -0.09611, -0.03855, -0.068286, -0.213249, -0.030015, -0.030015, -0.187347, -0.187347, 0.172942, 0.172942, 0.172942, 0.093567, 0.101699, 0.101699, 0.280669, -0.22413, -0.22413, -0.221695, -0.045313, -0.021098, -0.021098, -0.056843, -0.040758, -0.027553, -0.020934, -8349e-6, 0.452165, 0.012733, -0.034341, -0.034341, -0.17875, 0.076751, -0.018068, -0.032236, -0.067525, -0.105323, -0.024607, -0.061159, -0.061159, 0.742274, 0.742274, -0.016337, -0.101852, 0.135013, 0.047509, 0.047509, -0.603378, -0.171498, -0.077614, -0.077614, -0.123926, -0.114902, -0.114902, -0.448341, -0.059536, -0.280626, -0.280626, -0.116711, -0.116711, -0.182678, -0.182678, 0.053368, 0.065575, -0.16065, -0.16065, -0.156982, -0.085081, -0.098637, -0.098637, -0.120183, -0.120183, -0.120183, -0.120183, -0.217101, -0.182514, -0.071401, -0.071401, -0.071401, 0.245802, 0.245802, 0.245802, 0.245802, 0.012413, -0.092179, -0.092179, -0.092179, -0.030429, -0.080799, -0.080799, -0.080799, 0.293528, 0.293528, -0.059041, -0.103044, -0.152476, -0.14624, -0.066745, -0.066745, 0.087049, -0.124578, 0.258653, 0.015908, -0.100395, -0.100395, 0.194392, 0.194392, 0.194392, -0.030952, -0.010862, -0.010862, -0.206021, -0.014763, -0.19851, -0.19851, -0.051938, -0.051938, -0.051938, 0.108851, -0.040559, -0.232427, -0.037901, -0.211958, -0.210078, -5776e-6, -0.027447, -0.018737, -0.018737, 0.347522, 0.347522, 0.363129, -0.050696, -0.050696, -0.050696, 0.272841, -1.187163, -0.077327, 0.055205, -0.08967, -0.08967, -0.08967, -0.054112, -0.054112, -0.054112, -0.10195, -0.10195, -0.072725, -0.048608, -0.048608, -0.125907, -0.125907, 0.22591, 0.159258, 0.159258, 0.229348, 0.10626, 0.166253, 0.166253, -0.318684, -0.283155, -0.03855, -0.03855, -0.034341, -0.034341, -0.109703, -0.109703, -0.015428, -0.100129, 0.097904, -0.048245, -0.048245, -0.048245, -0.157449, -0.094453, -0.094453, -0.094453, -0.086918, -0.085771, -0.085771, -0.085771, -0.236946, 0.113906, -0.025527, -0.210236, -0.038611, -0.038611, 0.092663, -0.037978, -0.039176, -0.027091, -0.115399, -0.109213, 0.144344, 0.144344, -0.120869, -0.072202, -0.406057, -0.398927, -0.381168, -0.027979, -0.175186, -0.068874, -0.100093, -0.100093, -0.092179, -0.092179, 0.105574, 0.176042, 0.176042, 0.089921, -0.099589, 0.191099, -0.093914, -0.093914, 0.329017, 0.329017, 0.159299, -0.117755, -0.117755, -0.117755, 0.297316, 0.369912, -0.01129, -0.01129, -0.186326, -0.132503, -0.208017, -0.039932, -0.039932, -0.117267, -0.145305, -0.061968, -0.061655, -0.277009, 0.846654, -0.242847, -0.082085, -0.180311, 0.12721, -0.113026, -0.10195, -0.035069, -0.086772, -0.086772, -0.252558, -0.085185, -0.02311, -0.081717, -0.028882, -0.061468, -0.061468, -0.262129, -0.089022, -0.145514, -0.118425, -0.067525, -0.067525, -0.067525, -6431e-6, 0.016588, 0.153884, -0.186981, -0.04706, -0.04706, -0.089269, -6378e-6, 0.200083, -0.118988, -0.111614, -0.111614, -0.032797, -0.032797, -0.032797, 0.128048, 0.196698, -0.061328, -0.014763, -0.050696, -0.047484, -0.047484, -0.231781, -0.122448, -0.113482, -0.039993, -0.085858, -0.085858, 0.065575, 0.065575, 0.065575, -0.262866, -0.255663, -0.023958, 0.103594, -0.061159, 0.166144, 0.166144, 0.626857, 0.736662, 0.742274, 0.742274, -0.014638, -0.085031, -0.078503, -0.078503, -0.118228, -0.056681, -0.056681, -0.056681, -0.067681, -0.067681, -0.091797, -0.075386, -0.075386, -0.075386, 0.570487, 0.585141, 0.585141, 0.585141, 0.229973, 0.293528, 0.293528, 0.293528, -0.023168, -0.023168, -0.263979, -0.129504, -0.21935, -0.097367, -0.097367, -0.082617, -0.082617, -0.082617, -0.211073, -0.059041, -0.756832, -0.192131, -0.032008, -0.032008, -0.470341, -0.470341, 0.293528, 0.293528, -0.482131, -0.482131, -0.039544, -0.039544, 1367e-6, -0.060727, -0.060727, 0.106399, 1.388806, 1.458247, -0.01736, 0.079892, 0.123984, 0.123984, 0.123984, -0.06722, 0.078489, -0.122798, -0.122798, 0.014083, 0.014083, -0.078079, -0.538705, 0.079425, -0.025038, -0.025038, -0.715625, -0.715625, -0.036067, -0.103498, -0.21935, -0.21935, -0.21935, -8794e-6, -8794e-6, 0.180083, 0.180083, 0.180083, -0.28378, -0.274715, -0.274715, -0.230322, -0.071989, 1.096724, 1.143353, 1.145699, 0.054422, 0.040962, 0.422397, -0.26649, -0.248213, -0.248213, -0.099987, 4718e-6, 4718e-6, -0.092179, -0.092179, -0.092179, -0.138239, -0.138239, -0.138239, 0.032436, 0.032436, 0.032436, 0.032436, 0.035583, 0.151082, 0.174145, -0.10094, -0.099273, -0.099273, -0.042431, -0.032807, -0.032807, -0.032807, -0.211636, -0.091741, -0.091741, -0.091741, -0.139886, -0.139886, -0.041591, -0.041591, -0.041591, -0.047414, -0.080799, -0.080799, -0.043374, -0.068688, -0.050026, -0.036088, -0.025071, -0.156161, -0.334858, 0.197501, 0.197501, 0.197501, 0.012733, 0.012733, 0.012733, 0.131657, 0.172942, -0.05972, -0.05972, -0.05972, 0.098238, 0.058514, 0.058514, 0.155579, -0.081067, 0.149248, -0.021122, -0.021122, 0.172942, 0.172942, -0.077614, -0.077614, -0.077614, 0.293528, 0.293528, 0.293528, 0.08924, -0.030952, -0.010862, -923e-6, -0.201796, -0.172834, -0.125907, -0.125907, -0.068688, -0.068688, 0.033425, 0.033425, -0.117755, -0.117755, -0.117755, 0.142816, 0.142816, -0.039993, -0.039993, -0.039993, -0.075386, -0.075386, -0.075386, -0.090013, -0.082617, -0.082617, 0.416714, 0.293528, 0.293528, 0.047611, -0.060727, 0.123984, 0.123984, 0.078489, 0.078489, 0.014083, 0.014083, -0.193021, -0.091741, -0.091741, -0.091741, -0.081067, -0.081067, -0.015428, -0.015428, -0.015428, -0.316656, -0.206424, 0.051956, 0.051956, 0.051956, -0.03637, -0.028885, -0.223768, -0.223768, -0.223768, -7707e-6, 0.030442, -0.044772, -0.044772, -0.063446, 0.040962, -0.015428, -0.015428, -0.015428, 0.193982, -0.099307, 0.399209, 0.399209, -0.243277, -0.206424, -0.206424, 0.030933, 0.040013, 0.047368, -0.01129, -0.311689, -0.223768, -0.223768, -0.223768, -0.117201, -0.102322, -0.102322, -0.03102, -0.03102, -0.03102, -0.240323, -0.0569, -0.061468, -0.061468, -0.019344, -0.138239, -0.138239, 0.102879, 0.145035, 0.145035, 0.145035, -0.023168, -0.023168, -0.072594, -0.05972, -0.010344, -7663e-6, -0.058761, -0.058761, -0.058761, -0.058761, -0.214109, -0.631325, 0.093039, -0.552395, -0.552395, -0.552395, -0.3326, -0.078853, -0.078853, -0.294041, -0.294041, -0.152476, -0.14624, -0.068632, -0.152861, 0.081557, -0.014244, -0.139653, -0.139653, -0.139653, -0.063959, -0.175043, 0.166144, 0.166144, -0.024069, -0.024069, -0.024069, -0.112534, -0.050427, -0.050427, -0.075303, -0.052447, -0.047121, -0.167931, 0.08719, 0.08719, 0.071013, 0.071013, 0.071013, 0.347822, -0.027055, -0.174214, -0.100395, -0.085771, -0.085771, -0.079656, -0.063443, -0.074982, -0.049548, -0.049918, 0.101699, -0.124411, -0.092441, -0.054112, -0.048245, -0.098093, -0.038611, 0.281519, 0.287021, -0.365744, -0.247006, 0.08779, -0.114936, -0.142905, -0.050696, -0.015309, -0.015309, -0.078503, -0.078503, -0.04499, -0.04499, 0.180083, 0.180083, 0.224786, 0.966684, 0.909917, -0.02799, 0.088441, 0.088441, -0.158747, -0.112319, -0.068688, -0.085858, -0.085858, -0.028148, -0.028148, -0.249013, -0.210078, -0.057523, -0.048686, -0.045438, 0.033286, 0.033286, -0.087333, -0.087333, 0.118364, 0.104101, -0.095914, -0.075548, -0.075548, 0.053726, -0.015753, 0.092663, 0.092663, -0.302183, -0.314739, -0.314739, -0.314739, 0.252407, 0.194392, 0.194392, 0.194392, -0.090755, -0.090755, -0.090755, 0.180083, 0.180083, 0.180083, 0.180083, -0.189082, 0.177999, -0.036088, -0.036088, -0.025071, -0.010862, -0.010862, -0.073802, -0.073802, -0.073802, -0.257432, -0.223768, -0.223768, -0.03102, -0.03102, -0.392663, -0.039544, -0.039544, -0.039544, -0.348752, -0.099273, -0.099273, -0.032807, -0.032807, -0.041591, -0.041591, -0.223768, -0.223768, -0.058761, -0.058761, -0.027098, -0.027098, -0.027098, -0.604287, -0.663526, -0.663526, -0.663526, -0.014763, 0.073838, 0.237449, -0.166184, -0.166184, -0.068096, -0.03872, -0.03872, -0.269643, -0.131259, -0.049896, -0.234837, -0.068021, -0.068021, -0.192472, -0.192472, 0.043032, 0.179524, -0.1693, -0.1693, 0.185727, 0.185727, -0.089487, -0.078079, 0.157762, 0.157762, -0.091204, 0.280385, -0.13949, -0.439023, -0.094453, -0.094453, 0.069746, 0.086296, -0.131378, 0.196173, 0.199951, 0.040962, -0.149973, -0.206334, 0.162569, -0.272171, 0.124439, 0.013982, 0.074727, -0.030381, -0.03855, -0.03855, -0.139759, -0.057769, -0.093914, -0.093914, 1.019652, 0.98688, 0.59101, 0.59101, 0.588993, 0.588993, 0.114876, -0.055069, 0.212038, 0.212038, 0.212038, -0.029468, -0.029468, -0.015428, 0.790521, -0.099307, -0.029544, 0.332723, -0.081501, 0.399209, 0.399209, -0.21412, -0.204959, -0.116711, -0.116711, -0.116711, -0.018015, 0.021721, -0.069697, -0.047122, -0.047122, -0.102509, -0.041591, -0.16431, -0.16431, -0.129519, -0.039544, -0.06265, -0.024102, -0.024102, 0.20715, 0.20715, -0.055609, -0.055609, -0.055609, 1.403155, 1.403155, -0.065559, 1.448649, 0.039347, -0.121084, -0.114395, -0.011876, 0.044097, 0.044097, 0.066816, 0.066816, -0.713922, -0.330493, -0.156347, -0.156347, -0.156347, -0.017038, -0.037336, 0.026434, 0.026434, -0.168738, -0.227629, 0.114196, 0.080093, 0.074676, -0.04664, -0.04664, -0.111379, -0.111379, -0.215603, 8209e-6, -0.056037, -0.056037, -0.175727, -0.173009, -0.027098, -0.027098, -0.027098, -0.152878, -0.114395, -0.114395, -0.054908, -0.054908, -0.094911, -0.079074, -0.049548, -0.302053, -0.120586, -0.098811, -0.231094, -0.231094, -0.231094, -0.203127, 0.123451, 0.107112, 0.107112, 0.086851, 0.086851, -0.206424, -0.206424, -0.206424, 0.298388, 0.280385, 0.280385, 0.280385, -0.0121, -0.0121, -0.0121, 0.088441, 0.096199, -0.171561, -0.047162, 0.047368, 0.047368, -0.121879, -0.121879, -0.112319, -0.023318, -0.023318, -0.098637, -0.098637, -0.068688, -0.068688, -0.068688, 0.109124, 0.152885, 0.068814, 0.166253, 0.166253, -0.085858, -0.085858, -0.085858, 0.061013, 0.061013, 0.061013, -0.276182, -0.099273, -0.099273, -0.099273, -0.032807, -0.032807, -0.032807, -0.041591, -0.041591, -0.041591, -0.039993, -0.039993, -0.039993, -0.223768, -0.223768, -0.223768, 0.145035, 0.145035, 0.145035, -0.058761, -0.058761, -0.058761, 0.037037, -0.026765, -0.026765, -0.026765, 0.047411, 0.047411, 0.047411, 0.078925, -0.028148, -0.028148, -0.031026, -0.031026, -0.031026, -0.731805, -0.428766, -0.373978, -0.044015, -0.044015, -0.346377, -0.346377, -0.192312, -0.215589, -0.022356, -0.158684, -0.157206, -0.024069, -0.024069, 0.090092, 0.155036, -0.17471, -0.17471, -0.172106, -0.048686, -0.048686, -0.048686, 0.032604, 0.032604, 0.430058, 0.430058, -0.095742, -0.095742, -0.095742, -0.059747, -0.160573, -0.028515, 0.173616, 0.173616, 0.020006, -0.070701, -0.070701, -0.098563, -0.06265, -0.06265, -0.06265, -0.044984, -0.193894, -0.193894, -0.193894, -0.193894, -0.355537, -0.480077, -0.226341, -0.02966, -0.02966, -0.02966, -0.064675, -0.064675, -0.122392, -0.056681, 0.114338, -0.024011, -0.024011, -0.024011, 0.05051, -0.231405, 0.306392, 0.173616, 0.16678, -0.248453, -0.139465, -0.131981, -0.14624, -0.14624, -0.596334, -0.10956, -0.025428, -0.025428, -0.065664, -0.050427, -0.3976, -0.3976, 0.129164, 0.129164, 0.129164, -0.166184, -0.166184, 0.110759, 0.110759, 0.110759, 0.031467, -0.183622, -0.183622, -0.183622, 0.20715, 0.20715, 0.20715, -0.292718, 0.204569, -0.059518, -0.127751, -0.127751, -6529e-6, -6529e-6, 0.015442, -0.040944, 0.047411, -0.085989, -0.114983, -0.114983, -0.022604, -0.022604, 0.066816, 0.066816, 0.066816, 0.082893, 0.082893, 0.082893, 0.069769, 0.069769, 0.069769, -0.060899, -0.025805, -0.095906, 0.032403, -0.027031, -0.027031, -0.058935, -0.058935, -0.086398, -0.121954, -0.020256, -0.046639, -0.07552, 0.048076, 0.048076, -0.301912, -0.280626, -0.280626, -0.040666, -0.040666, -0.265837, -0.111125, -0.10408, -0.10408, -0.090198, -0.090198, -0.039544, -0.039544, -0.219135, -0.18112, -0.18112, -0.06265, -0.06265, 0.013238, -0.188049, -0.188049, 0.304112, 0.304112, -0.258706, -0.136518, -0.073488, -0.073488, -0.034183, -0.034183, -0.061403, -0.061403, -0.206424, -0.206424, -0.206424, -0.206424, 0.016811, 0.406868, -0.309145, -0.111892, -0.111892, -0.301858, -0.06656, -0.265789, -0.082815, -0.082815, -0.082815, 0.011634, 0.011634, 0.221099, 0.244768, 0.244768, -0.058819, -0.058819, -0.143501, -0.143501, -0.062999, -0.100395, 0.074074, 6564e-6, 0.014458, -0.075182, -0.075182, 0.135219, 0.135219, -0.125907, -0.125907, -0.125907, -0.027962, -0.016437, -0.016437, -0.043725, -0.043725, -0.043725, -0.165563, -0.026791, 0.095186, 0.095186, 0.095186, -0.027098, -0.027098, -0.027098, -0.20593, -0.20593, -0.20593, -0.044232, -0.044232, -0.044232, -0.044232, -0.024102, -0.024102, -0.024102, 0.173616, 0.173616, 0.173616, 0.173616, -0.53359, -0.248213, -0.248213, -0.248213, -0.395426, -0.395426, 0.051956, 0.051956, 0.051956, -0.110534, -0.021034, -0.099307, -0.099307, 0.20715, 0.20715, 0.20715, 0.20715, -0.158781, -0.074868, -0.03102, -0.03102, -0.052447, -0.052447, -0.052447, -0.034995, 9599e-6, 0.317332, 0.317332, 0.304112, -0.016395, -0.016395, -0.016395, -0.26615, -0.259138, -0.14567, -0.146766, -0.16544, -0.010295, -0.107511, -0.107511, -0.079251, -0.079251, -0.082617, -0.082617, -0.082617, -0.03855, -0.03855, -0.03855, 0.101136, -0.146046, 0.204234, 0.204234, 0.135253, 0.135253, 0.06041, 0.071013, 0.071013, -0.248412, -0.057769, -0.057769, -0.21412, -0.21412, 6166e-6, 6166e-6, 6166e-6, -0.031026, -0.031026, -0.031026, -0.145101, -0.145101, -0.145101, -0.145101, -0.554728, -0.368799, -0.471864, -0.032008, -0.032008, -0.032008, 0.841707, 0.841707, 0.841707, -0.051285, -0.051285, -0.051285, -0.295535, -0.084035, -0.240829, -0.049548, -0.222949, -0.495295, -0.470341, -0.04981, -0.04981, 0.222468, 0.293528, -0.044015, -0.044015, -0.17942, -0.087331, -0.046389, -0.046389, -0.106879, -0.106879, 0.391299, 0.07253, 0.29749, 0.29749, 0.152528, 0.152528, -0.612513, -0.291579, -0.132277, -0.077594, -0.451401, -0.491696, -0.058914, -0.081717, 0.081353, 0.246498, 0.124863, -0.038611, -0.038611, -0.013942, 0.103311, -0.112294, -0.112294, -0.440912, -0.278629, -0.230322, -0.230322, 0.155616, 0.177269, -0.297802, 0.13967, -0.060727, -0.060727, -0.060727, -0.192687, -0.038255, -0.163872, -0.105476, -0.079091, -0.160022, -0.184302, -0.30254, 0.138041, 0.244931, 0.087049, 0.194392, -0.223438, -0.025476, -0.210078, -0.444499, -0.490027, -0.482131, 0.084341, 0.084341, 0.084341, 0.209633, -0.042299, 0.234139, 0.234139, 0.212038, 0.212038, -0.163654, -0.155035, 0.107112, 0.107112, 0.280385, 0.280385, 0.040649, 0.047411, -0.047168, -0.126706, 0.059467, 0.120134, 0.120134, 0.120134, 0.079213, -0.075435, -0.075435, -0.067681, 0.188248, -0.13011, -0.121693, 0.354279, 1.366818, 0.107207, 0.166144, -0.047934, -0.047934, 0.069046, 0.069046, 0.069046, -0.159949, -0.043368, -0.054509, -0.03872, -0.019825, -0.019825, -0.112436, -0.032736, -0.08776, -0.08776, -0.249948, -0.228892, -0.355284, -0.198714, -0.163606, -0.157289, -0.230322, -0.230322, -0.230322, -0.051938, -0.051938, -0.051938, -0.730289, -0.723572, -0.723572, -0.71534, -0.050078, -0.122649, -0.182514, -0.182514, 0.128845, 0.128845, 0.128845, 0.128845, 0.109331, 0.249192, -0.138239, -0.138239, -0.138239, 0.078489, 0.058514, 0.058514, 0.058514, 0.023013, 0.172942, 0.172942, -0.077614, -0.077614, 0.02025, 0.033425, 0.033425, -0.162745, -0.162745, -0.018928, -0.010344, -7663e-6, -0.086463, -0.015129, -0.078079, -0.078079, 0.096516, -0.03663, -0.039993, -0.039993, -0.039993, -0.02204, -0.152411, -0.144733, -0.682194, 7445e-6, -0.025038, -0.025038, -0.025038, -0.04854, -0.04854, -0.04854, -0.097581, -0.097581, 0.045733, 0.045733, 0.066146, -0.715625, -0.715625, -0.457073, -0.457073, -0.457073, -0.036067, 0.170357, 0.180083, 0.180083, -0.052152, -0.099259, 0.068292, -0.056166, -0.043725, 0.150681, -0.024069, 0.177999, 0.177999, 0.177999, 0.064829, -1.010812, -0.037901, -0.040944, -0.040944, 0.317332, 0.304112, -0.078503, -0.078503, -0.078503, -0.475309, -0.30603, -0.125992, -0.101181, -0.043493, -0.019132, -0.019132, -0.21935, -0.21935, -5776e-6, -5776e-6, -0.01441, -0.114395, -0.114395, -0.018571, -0.018571, -0.018571, -0.895334, -0.54644, -0.086855, -0.086855, -0.647464, -0.647464, 1.03393, 1.155085, 1.155085, 1.270896, -0.048686, -0.016395, -0.016395, -1708e-6, -0.221975, -0.14068, -0.14068, -0.14068, -0.110503, -0.110503, -0.464131, -0.294181, -0.14567, -0.163967, -0.163967, -0.065875, -0.053556, -0.018737, -0.018737, -0.300445, -0.277839, -0.343103, 0.13221, -0.086202, -0.086202, -0.050831, -0.04854, -0.04854, -0.059309, -0.059309, 0.383875, 0.383875, 0.015814, -0.037365, -0.033143, -0.033143, 0.045733, 0.066146, 0.066146, -1.105983, -0.778263, 0.015269, -0.117527, 0.148005, 0.05949, 0.101699, -0.107511, -0.107511, -0.107511, -0.081612, -0.079251, -0.079251, -0.704994, -0.663526, -0.663526, -0.145101, -0.145101, -0.663348, -0.808366, 0.747374, 0.01251, 0.363129, 0.363129, 0.601132, -0.065142, 0.707992, -0.183622, -0.183622, -0.567708, -0.163824, -0.163824, -0.461998, -0.195714, -0.069732, 0.13221, 0.13221, 0.13221, -0.13714, -0.13714, -0.082617, -0.174658, 0.022487, -0.204933, -0.095742, -0.095742, -0.080709, -0.080709, -0.076456, -0.076456, -0.03855, -0.03855, -0.03855, 0.012733, 0.012733, 0.012733, -38e-5, -38e-5, -38e-5, -0.019699, -0.014763, -0.014763, -0.050696, -0.050696, -0.050696, -0.232646, -0.30091, 0.037767, -0.148968, -0.148968, 0.204234, 0.204234, -0.148729, -0.085771, -0.085771, 0.21901, 0.145035, 0.144344, 0.144344, 0.176042, 0.176042, 0.050761, -0.06514, 0.196698, 0.196698, -0.055609, -0.055609, -0.647164, 0.135253, 0.135253, -0.711443, -0.711443, 0.162267, -0.084294, 0.027387, -0.035057, 0.071013, 0.071013, 0.180083, 0.180083, 0.180083, -0.174502, 0.100693, -0.071729, -0.1056, -0.232946, 0.178952, -0.057769, -0.057769, -0.21412, -0.21412, -0.204959, 717e-6, 0.048076, 0.048076, -0.055167, -0.041536, -0.374629, -5473e-6, -0.429201, -0.318377, -0.166184, -0.166184, -0.213941, -0.20593, 0.173616, 0.173616, 0.173616, 6166e-6, 6166e-6, -0.146046, 0.204234, -0.05304, 0.079414, 0.288168, 0.305566, 0.305566, -0.022353, -0.022353, -0.225664, -0.052048, -0.03872, -0.03872, -0.070701, -0.070701, -0.137382, -0.138239, -0.138239, -0.067655, -0.067655, -0.025459, 0.05394, -0.097581, -0.097581, 0.170357, 0.180083, -0.028719, -0.028719, -0.026692, -0.075425, -0.018571, -0.018571, -0.018571, -0.06265, -0.06265, -0.06265, -0.079997, -0.079997, -0.049941, -0.049941, 0.892707, -0.058082, -0.058082, -0.095559, -0.095559, -0.095559, 1.265494, -0.051938, 1.028665, 0.891435, 0.274792, -0.274715, -0.230322, -0.230322, -0.071989, -0.071989, -0.031026, -0.031026, -0.15401, -0.432968, -0.088582, 0.109735, 0.109735, 0.109735, -0.711949, -0.477615, -0.08437, -0.08437, -0.36864, -0.36864, 0.142785, -0.048245, -0.048245, 0.167762, 0.167762, -0.045622, -0.045622, -0.220303, -0.208634, -0.205769, -0.238982, -0.113562, -0.113562, -0.14567, -0.14567, -0.14567, -0.010344, -7663e-6, -0.243277, -0.243277, -0.243277, -0.206424, -0.193653, 0.02446, -0.040087, 0.146804, 0.090401, 0.14088, 0.090401, 0.138379, -0.141655, 0.763124, 0.777014, 0.040344, 0.040344, 0.040344, -0.057833, -0.055046, -0.055046, 2749e-6, 0.040962, -0.058761, -0.058761, 0.177999, 0.177999, 0.177999, -0.146664, -0.146664, -0.145101, -0.145101, -0.05882, -0.05882, -0.05882, -0.081067, -0.081067, -0.081067, -0.081067], [-0.069252, -0.069252, -0.069252, -0.069252, -0.297328, -0.021941, 0.206446, 0.243613, 0.243613, -0.293615, -0.293615, -0.293615, -0.323198, -0.357303, -0.377519, 0.028021, -0.487375, -0.106991, -0.106991, -0.42957, -0.42957, 0.063015, 0.063015, 0.063015, 0.142199, -0.025805, -0.025805, 0.031338, 0.031338, 0.056951, 0.056951, 0.125659, 0.047391, 0.188187, 0.111536, 0.123516, 0.123516, 0.104642, 0.104642, 0.104642, 0.12966, -0.01151, 0.125202, 0.136785, 0.06568, 0.148144, -0.065699, 0.099951, -0.101167, -0.083396, -0.083396, 0.012939, -0.201519, -944e-6, 0.063392, -0.096089, -0.212489, -0.212489, -0.110003, -0.156713, -0.156713, 4278e-6, 4278e-6, 0.033145, -0.13035, 0.442629, -0.021621, -0.021621, -0.19066, -0.169214, -0.034009, 0.572294, 0.328695, 0.333681, 0.328251, 0.242836, 9288e-6, 0.025761, 0.150373, 0.150373, -0.024445, -0.055305, -622e-6, -0.41991, -0.030553, -0.030553, -0.040883, -0.021012, -0.021012, -0.200989, 0.236969, -0.175136, -0.032221, -0.101866, -0.105534, -0.097491, -0.289564, -0.293677, -0.064623, -0.075018, -0.075018, -0.033347, -0.033347, 0.321792, 0.321792, 0.068543, 0.068543, -0.041822, -0.041822, -0.176579, -0.153428, -0.092203, -0.092203, 0.031539, -0.019164, -0.019164, -0.033494, -0.097072, -0.097072, -0.033065, -0.033065, -0.033065, 0.224388, 0.14099, 0.16203, 0.16203, 0.091153, 0.091153, -0.077331, -0.077331, 0.156462, 0.156462, -0.048122, -0.048122, -0.256437, -0.02413, -0.309246, -0.023753, -0.023753, -0.043613, -0.043613, -0.010441, -0.020406, -0.258197, -0.249416, -0.083865, -0.073698, -0.020393, -0.044599, -0.044599, 0.014013, 0.014013, -5552e-6, -5552e-6, 0.161028, 0.161028, 0.161028, -0.037285, -0.341999, -7669e-6, -7669e-6, -0.407599, -0.407599, 0.034387, 0.034387, -0.25174, -0.25174, 0.301068, 0.301068, 0.032971, -0.042461, -0.042461, 0.131976, 0.131976, -0.030752, -0.030752, -0.180291, -0.104609, -0.08512, -0.036839, 0.098551, 0.098551, -0.550339, -0.803389, -0.086601, -0.086601, 0.047424, 0.093041, -0.025791, -0.02171, -0.02171, -0.288022, -0.021551, -0.307364, -0.023017, -0.023017, -0.062031, -9195e-6, 0.148294, 0.181204, -0.068576, -0.043665, 0.176065, 0.114246, 0.078551, -0.015091, 0.061804, 0.020892, 0.096565, 0.116139, 0.116139, 0.143594, 0.143594, 0.249098, 0.229435, 0.233545, -0.021537, -0.021537, 0.274846, 0.274846, 0.831299, 0.864817, 0.864817, -0.096564, -0.096564, 1.49633, -0.058555, -0.184097, -0.184097, -0.184097, 1587e-6, 1587e-6, -0.109261, 0.134374, 1.735531, 1.735531, 1.746555, -0.074089, -0.156507, -0.032616, -0.032616, -0.135076, -0.135076, 0.013031, -0.092184, -0.086647, -0.086647, 0.088067, 0.088067, 0.088067, -0.023128, -0.023128, -0.023128, 0.043967, 0.180522, 0.180522, -0.031018, -0.031018, -0.079407, -0.079407, -0.414217, -0.452906, -0.335778, -0.335778, -0.086149, -0.086149, -0.126222, -0.126222, -0.13377, -0.1194, -0.1194, -0.025317, -0.025317, 0.014908, 0.014908, 0.014908, 0.015064, 0.015064, 0.015064, -0.532304, -0.324722, 0.011679, 0.011679, 0.015358, 0.015358, -0.033714, -0.098668, 0.042429, 0.031493, -0.099928, -0.099928, -0.417847, -0.377895, -0.063699, 0.201837, 0.201837, -0.018779, -0.018779, -0.018779, -0.152469, -0.095374, -0.095374, 0.056951, 0.056951, -0.03043, -0.03043, -0.103979, -0.103979, -0.04846, 0.101849, 0.064389, -0.327419, -0.327419, -0.327419, -0.045556, 0.13096, 0.13096, 0.13096, -0.262194, 0.032227, 0.032227, -0.199517, -0.290144, -0.077441, 0.039888, 0.043478, 0.043478, 2689e-6, 0.013564, -0.223036, -0.24584, 0.248844, 0.248844, -0.046089, 0.328522, -0.219325, -0.219325, -0.219325, 0.261584, 0.261584, 0.261584, -1.13128, -1.069956, -0.45285, -0.392932, -0.214368, -0.976424, -0.962519, -0.054413, -0.121755, -0.120372, 0.202799, 0.202799, 0.202799, -0.468079, -0.438349, -0.438349, -0.111586, -0.111586, 0.015362, -0.096678, 0.788977, -0.387698, -0.096058, -0.096058, 0.10448, 0.10448, -0.448808, 0.140069, -0.51417, -0.101272, -0.055571, 0.014064, -0.124427, -0.160893, -0.146766, 0.084071, 0.202071, -0.112622, 0.056442, 0.056442, 1.122466, 0.83798, -0.071442, -0.071442, -0.144708, -0.144708, 0.210376, 0.210376, -0.029912, 2358e-6, 0.063402, -0.083396, -0.028864, 0.160501, -0.196109, 0.644092, 0.631293, 0.266444, 0.061058, 0.229845, -0.126422, -0.126422, 0.140597, 0.140597, 0.473731, 0.479017, 0.479017, 0.109648, 0.135164, 0.135164, 0.164246, 0.288594, 0.152073, 0.176097, 0.041486, 0.06522, 0.06522, -0.137312, -0.137312, -0.133235, -0.073286, -0.073286, -0.038158, -0.038158, -0.604269, -4984e-6, -0.067964, -0.067964, -0.021407, -0.021407, 0.198434, 0.198434, -0.194008, -0.022528, -0.207066, 0.250149, 0.250149, -0.040753, -0.029317, 0.056951, 0.056951, 0.056951, -0.375197, -0.262841, -0.262841, -0.058804, -0.058804, -0.054919, -0.054919, -0.076771, -0.076771, -0.022607, -0.218159, 0.197531, 0.197531, -0.349773, -0.349773, 0.028008, 0.028008, -0.436436, -0.04513, -0.04513, -0.120372, -0.120372, -0.348499, -0.348499, -0.020184, -0.139492, 0.17094, 0.17094, 0.177877, 0.177877, -0.153554, -0.141172, -0.021519, -0.231597, -0.231597, -0.19781, 0.146157, -0.056294, -0.263493, 0.05166, 0.05166, -0.033602, -0.147672, -0.147672, 0.041941, 0.041941, 0.078868, 0.06195, 0.023645, 0.163088, -0.067623, 0.477968, -0.07642, -0.230223, 0.178177, -0.159074, -0.136946, 0.143501, 0.143501, 0.033794, -0.071416, -0.209713, 0.517856, 0.011323, -0.058804, -0.058804, 0.013861, 0.031926, 0.031926, -0.072199, -0.061649, -0.061649, 0.330863, 0.348869, 0.314788, 0.314788, 0.081263, 0.090419, 0.340566, 0.340566, -0.114769, -0.114769, -0.080172, 0.255218, 0.15057, 0.15057, -0.078415, -0.0743, -0.0743, -0.06603, -0.06603, -0.084719, -0.114022, -0.114022, 0.026844, 0.026844, 0.026844, -0.03564, -0.030436, -0.0659, -0.0659, 0.116606, 0.116606, 0.090854, -0.145649, -0.144115, -0.144115, -0.292193, -0.185332, 0.020226, 0.020226, -0.40725, -0.030456, -0.396059, 0.211897, 0.115809, 0.107688, 0.076429, 0.076429, -0.046406, -0.046406, 0.023252, -0.074534, 0.109674, 0.595757, -0.050291, -0.068979, 0.435699, 0.428966, 0.363952, 0.273313, 0.104673, -0.097207, 0.180793, 0.225087, -0.040884, -0.076718, 0.147699, -0.242751, 0.111565, 0.142111, 0.155244, -0.125829, -0.03725, -0.099594, 0.396159, 0.161736, 0.257934, -0.082396, 0.217964, 0.27559, 0.27559, -0.084966, -0.080871, -0.208397, -0.11228, -0.11228, 0.099516, 0.094329, 0.094329, 0.021255, -0.017948, 0.460364, -0.020785, -0.020785, 0.484823, -0.072416, 0.204119, 0.151792, 0.297186, 0.107024, -1.079052, -1.030093, -1.030093, -0.118287, -0.118287, -0.071996, -0.017366, -0.360327, -0.044916, -0.113899, -0.113899, 0.140053, 0.140053, 0.240661, -0.046042, 0.315188, -0.212273, -0.19753, -0.034286, -0.249899, -9999e-6, -9999e-6, 0.075995, 0.075995, -0.028135, -0.033098, 0.019918, -0.020727, -0.094641, -0.094641, -0.246254, -0.246254, 0.171338, 0.171338, 0.14099, -0.0165, -0.0165, -0.0165, -0.355282, -0.26999, -0.26999, -0.133725, -0.133725, -0.028959, -0.028959, 0.346981, 0.115567, -0.052903, -0.052903, 0.094598, 0.094598, -0.11934, -0.11934, -0.034996, 0.060074, -0.114927, 0.242412, 0.269858, 0.034519, 0.034519, -0.016713, -0.016713, -0.016713, -0.200326, 0.047872, -0.015017, 0.030474, 0.057752, 3693e-6, 0.074178, -0.038204, -0.154723, -0.154723, -0.060815, -0.060815, -0.022497, -0.022497, -0.298582, -0.278568, 0.094773, -0.143684, 0.094563, 3963e-6, 0.113958, -0.123311, -0.172133, 0.077942, -0.109061, -0.109061, -9881e-6, -9881e-6, -0.124486, -0.057277, -0.149463, 0.262908, -0.136114, 0.279309, -0.02634, 0.192886, 0.217851, 0.118801, -0.137668, 0.367774, -0.071252, -0.071252, 0.231255, 0.156853, 0.10448, -0.019968, -0.019968, -0.042777, -0.042777, -0.042777, 0.371218, 0.460661, 0.460661, 0.338975, 0.338975, -0.251742, -0.251742, 1.041215, 0.585052, 0.585052, 0.303738, 0.303738, -0.029917, -0.029917, -0.015553, -0.04386, 0.550173, 0.197397, 0.423672, 0.107973, 0.107973, -0.070817, -0.070817, -0.070817, -0.167207, -0.645376, -0.333885, -0.333885, 0.193389, 0.193389, 1592e-6, 1592e-6, -0.247499, -0.247499, -0.439458, 0.091095, -0.473675, -0.072119, -0.090069, 0.305889, 0.305889, -0.468278, -0.36334, -0.188387, 0.346143, 0.346143, -0.061263, -0.061263, -0.144385, -0.136576, -0.019352, 0.056442, 0.028497, -0.043528, 0.069639, -0.220703, -0.046978, -0.046978, -0.046978, -0.112544, 0.013964, 0.013964, 0.421548, -2635e-6, -2635e-6, 0.428588, 0.402853, -5205e-6, -0.104063, -0.033319, -0.033319, -0.036747, -0.057302, 0.022168, 0.136412, 0.136412, 5567e-6, 0.033354, 0.060088, 0.699683, -862e-6, -862e-6, 0.236711, 0.236711, 0.560097, 0.560097, -0.035847, -0.035847, -0.035847, -0.48709, -0.413951, -0.413951, -0.413951, 0.246734, 0.246734, 0.246734, 0.094277, 0.094277, -0.014325, -0.014325, -0.090484, -0.099247, -0.089341, -0.089341, -0.453416, -0.869707, -0.869707, -0.155416, -0.155416, 0.469959, 0.469959, 0.14108, 0.173408, -0.037038, -0.037038, -0.037038, -0.05256, -0.042628, -0.042628, 0.094277, 0.094277, 0.080212, 0.080212, 0.080212, 0.080212, -0.605414, -0.486105, -0.148379, -0.148379, -0.413977, -0.413977, -0.126102, -0.126102, -0.125397, -0.187081, -0.100625, -0.100625, -0.08073, -0.08073, -0.088474, -0.088474, -0.088474, 0.279883, 0.166952, 0.150319, 0.160025, -0.013187, -0.013187, 0.051489, 0.048289, -0.121486, 0.260593, 0.260593, -0.177098, -0.169371, -0.169371, -0.169371, -0.069252, -0.069252, -0.069252, -0.069252, -0.069252, -0.069252, -0.069252, -0.069252, -0.069252, -0.069252, -0.069252, -0.330135, 0.25206, 0.17094, 0.17094, 0.119864, 0.119864, 0.038487, -0.052983, -0.087777, -0.071442, -0.023753, 0.027219, 0.047033, 0.02318, 0.02318, 0.02318, 0.243613, 0.243613, 0.243613, -0.052903, -0.052903, -0.052903, -0.176157, -0.176157, -0.241875, -0.310568, -0.310568, -0.310568, 0.060177, 0.088067, -0.021621, -0.021621, -0.346864, 0.333265, 0.345559, -0.05587, -0.05587, 0.028021, 0.028021, -0.018779, -0.018779, -0.018779, -0.634933, -0.788681, 0.180519, 0.19748, 0.075709, 0.046192, 0.210376, -0.195549, -0.042461, -0.042461, -0.042461, -0.214368, -0.214368, -0.214368, 0.841256, 0.555746, 0.477667, 0.513574, -0.043228, -0.043228, -0.600454, 0.038479, -0.015017, -0.015017, 0.177877, 0.177877, -0.106991, -0.106991, -0.44009, -0.030456, -0.42957, -0.42957, -0.346311, -0.44217, -0.162776, -0.162776, 0.289089, 0.289089, -0.034009, -0.034009, -0.034009, 0.345628, 0.014245, 0.419266, 0.191984, 0.191984, 0.264442, 0.280512, -0.254819, -0.254819, -0.254819, 0.16529, 0.183652, 0.183652, 1592e-6, 1592e-6, 0.333681, 0.333681, 0.333681, 1.449524, 0.168816, -0.066351, -0.066351, -0.066351, -0.153339, -0.154498, -0.154498, 1.849934, 1.937671, 0.142111, 0.142111, -0.088024, -0.088024, -0.150307, -0.150307, -0.127957, -0.044342, -0.025313, -0.025313, -0.085538, -0.085538, 0.028497, 0.028497, 0.102367, 0.080823, 0.106638, -0.101346, -0.101346, -0.101346, 0.164579, 0.161028, 0.161028, 0.011411, 0.011411, 0.100897, 0.333275, -0.224203, 0.157147, 0.199722, -0.261226, -0.261226, -0.099288, -0.099288, 3352e-6, 3352e-6, 0.031338, 0.031338, 0.031338, 0.094598, 0.094598, 0.094598, -0.071442, -0.071442, -0.071442, -0.013535, -0.043665, -0.043665, -0.104231, 0.056951, 0.056951, -0.148379, -0.148379, 0.146133, 0.075729, 0.188187, 0.188187, -0.558528, -0.118094, 0.223374, 0.139949, -0.033218, -0.033218, -0.238091, -0.246188, -0.023687, 0.225087, 0.225087, 0.279353, 0.147713, 0.164632, 0.140069, 0.140069, -0.509854, -0.529367, -0.529367, -0.487962, -0.205884, -0.205884, -0.142889, -0.142889, -0.101272, -0.101272, -0.100283, -0.100283, -0.209713, -0.209713, -0.32236, -0.32236, -0.32236, 0.033354, 0.033354, -0.082709, -0.082709, -0.082709, 0.044971, 0.031493, -0.043828, -0.049129, -0.032616, -0.032616, 0.041941, 0.041941, -0.868354, -1.088757, 0.29161, 0.02264, 0.191328, 0.191328, -0.043528, -0.043528, -0.037547, -0.037547, 0.198434, 0.198434, 0.203813, 0.203813, -0.222774, -0.247499, -0.247499, -0.034796, 0.152738, -0.086647, -0.086647, -0.098338, -0.098338, -0.054413, -0.054413, -0.054413, -0.187059, -0.091813, -0.091813, -0.124427, -0.124427, 0.056057, -0.225464, 0.057613, -0.170542, -0.154723, -0.046481, -0.043665, -0.072898, -0.046042, -0.046042, 0.183093, 0.089509, 0.124851, 0.116256, -0.014108, 0.062827, 0.136785, -0.051205, -0.443188, 0.147592, -0.788788, -0.784914, -0.046296, -0.463183, -0.531453, 0.148144, 0.219017, -0.08388, 0.343628, 0.114572, 0.076429, 0.076429, 0.070528, 0.03663, 0.013964, 0.013964, 0.013964, -0.190868, -0.190868, -0.190868, -0.067378, -0.114022, -0.114022, -0.273402, -1e-5, 0.017574, -0.329708, -0.354994, -0.146766, -0.146766, 2799e-6, 0.025761, -0.020406, -0.379804, -0.295698, -0.295698, -0.144115, -0.144115, 0.388615, -0.056929, 9878e-6, -0.030553, 0.146143, 0.150373, -1044e-6, 0.22803, 0.242689, -0.220444, -0.220444, -0.079626, -0.058415, 0.45731, 0.45731, 0.45731, 0.250149, 0.250149, 0.250149, -0.099928, -0.099928, -0.099928, -0.626301, -0.380714, 0.03119, -0.198504, 0.125315, 0.462058, -0.080133, -0.09718, 0.340566, 0.340566, 0.019281, 0.107711, 0.114783, 0.169869, -0.055305, -0.1297, -0.083396, -0.083396, -0.458616, -0.551141, -0.067623, -0.067623, 0.26028, 0.303298, -0.048524, -0.083396, -0.083396, -0.453871, -0.453871, -0.419764, -0.085721, -0.125955, -0.112622, -0.112622, -0.046406, -0.046406, -0.136933, -0.089753, -0.087474, -0.087474, -0.063699, -0.063699, 0.317692, 0.525126, 0.229217, 0.158181, 0.086906, 0.153464, -0.074534, 0.056492, 0.050215, -0.056192, -0.056192, 0.07673, 0.201837, 0.201837, -0.120116, -0.114129, -0.091049, -0.091049, -9195e-6, -9195e-6, -9195e-6, 0.121594, 0.120653, 0.120653, -0.072256, -0.263493, 0.036768, -0.191694, -0.140593, 0.340566, 0.340566, -0.231777, -0.17425, -0.067431, 0.198561, 0.124766, 0.124766, -0.081161, -0.184869, 0.167007, -0.029317, -0.029317, 0.063392, 0.050888, -0.258263, -0.258263, -0.096089, -0.096089, -0.151269, -0.120902, -0.113588, -0.086149, -0.086149, -0.225136, -0.036517, -0.036517, -0.088695, 0.070736, 0.070736, -0.23395, -0.23395, 0.132532, 0.132532, 0.132532, -0.089957, -0.089957, -0.089957, -0.178924, -0.178924, -0.212489, 0.045756, -0.059964, 0.035475, -0.156713, -0.156713, -0.156713, -0.016508, 4278e-6, -0.022457, 0.015729, 0.209885, 0.209885, 0.175353, 0.175353, 0.041368, -0.019063, 0.036316, -0.061729, 0.209539, 0.221115, -0.234917, 0.111471, -0.031674, 0.060177, 0.060177, 0.088067, -0.021621, -0.211231, -0.015017, -0.015017, -0.186467, -0.162776, -0.034009, -0.034009, 0.07385, -0.412938, 0.536474, 0.354328, 0.264442, -0.238027, -0.238027, 0.333681, 0.333681, -0.177027, -0.177027, -0.154498, 0.363542, 0.279353, 0.279353, 0.013947, -0.071442, 0.047784, -0.04916, 0.106053, 0.025761, 0.025761, 0.150373, 0.150373, 0.150373, -0.097732, -0.060224, -0.055305, -0.055305, 0.047033, -0.126739, 0.176169, -0.089429, -0.089753, -0.087474, 0.074211, 0.124766, 0.124766, 0.209539, 0.209539, 0.209539, -0.211736, -0.030553, -0.030553, -0.030553, 0.022628, 0.02318, 0.018399, 0.018399, -0.021012, -0.021012, -0.021012, 0.033106, 0.340566, -0.030553, -0.030553, 0.369025, 0.017474, 0.218026, 0.183652, -0.175136, -0.175136, -0.032221, -0.032221, -0.101866, -0.071367, -0.105534, -0.119468, -0.097491, -0.097491, -0.289564, -0.293677, -0.293677, -0.111027, -0.075018, -0.075018, -0.075018, -0.264614, -0.262841, -0.037406, -0.037406, -0.037406, 0.269811, 0.321792, 0.321792, -0.058804, -0.058804, 0.113882, 0.113882, 0.113882, 0.085838, 0.113882, 0.075111, 0.068543, -0.041822, -0.041822, -0.176579, -0.153428, -0.153428, -0.092203, -0.092203, -0.092203, 0.595582, 0.595582, 0.537783, 0.498907, 0.078059, 0.031539, -0.019164, -0.019164, -0.019164, -0.052831, -0.057302, -0.057302, -0.022457, -0.022457, -0.022457, -0.033494, -0.097072, -0.097072, -0.097072, 0.214445, 0.243613, 0.243613, 0.243613, -0.033065, -0.033065, -0.052903, -0.052903, -0.052903, 0.206864, 0.048498, 0.166835, 0.057752, 0.057752, 0.151861, -8721e-6, 0.070736, 0.241851, 0.091153, 0.091153, 0.091153, -0.105717, -0.105717, -0.077331, -0.039826, 0.156462, 0.156462, 0.156462, 0.023775, 0.048551, -0.048122, -0.048122, 354e-5, -0.332414, -0.023753, -0.023753, -0.023753, -0.043613, -0.043613, -0.043613, -0.052837, -0.046042, -0.044921, -0.020406, -0.020406, 0.246734, 0.246734, 0.246734, -0.241517, -0.230378, -0.176205, -0.09718, -0.266868, -0.258263, -0.258263, -0.052236, 0.070043, -0.087112, -0.038204, -0.038204, -0.038204, -0.085149, -0.046065, -0.046065, -0.046065, -0.118641, 3107e-6, 0.05792, 0.088067, -0.021621, -0.021621, -0.021621, -0.075478, -0.044599, -0.044599, -0.044599, 0.014013, 0.014013, 0.014013, -0.099056, -0.096564, -0.096564, 0.014013, 0.014013, -5552e-6, -5552e-6, -5552e-6, 0.149553, 0.149553, 0.033037, -0.04513, -0.068979, -0.068979, -0.068979, 0.161028, 0.161028, 0.161028, 0.130948, -0.632995, 0.145452, -0.043228, -0.043228, -0.043228, 0.260657, 0.302304, -0.033168, -0.033168, -0.019618, -0.014108, -0.237971, 0.027708, -0.279479, -0.279479, 0.014195, 0.014195, 0.028021, -7669e-6, -0.905813, -0.407599, -0.825535, 0.130446, -0.869707, 0.01292, 0.01292, -0.050385, -0.312993, -0.043613, -0.067544, -0.067544, -0.25174, -0.223198, -0.048524, 0.289975, 0.339413, 0.22202, 0.167007, 0.088067, 0.088067, 0.088067, 0.088067, -0.404967, -0.143023, -0.042461, -0.042461, -0.042461, 0.131976, 0.131976, 0.131976, -0.030752, -0.030752, -0.030752, -0.526969, -0.454042, -0.154723, -0.154723, -0.012286, -0.012286, -0.02489, -0.019479, -0.194116, -0.104609, -0.104609, -0.08512, -0.08512, -0.036839, -0.036839, 0.098551, 0.098551, 0.098551, -0.842159, -1.116042, -0.262356, -0.086601, -0.086601, -0.196109, -0.196109, 0.047424, 0.093041, 0.124766, -0.025791, -0.025791, -0.02171, -0.02171, -0.02171, -0.288022, -0.021551, -0.021551, -0.307364, -0.307364, -0.023017, -0.023017, -0.023017, -0.062031, -9195e-6, -9195e-6, 0.291462, 0.159888, 0.19748, 0.181204, 0.193546, -0.068576, -0.043665, -0.043665, 0.176065, 0.114246, 0.146157, 0.078551, 0.078551, 0.024363, 0.06522, 0.06522, -0.026127, 0.012103, 0.075709, 0.046192, 0.210376, 0.210376, -0.195549, -0.142041, -0.07268, 0.061804, 0.020892, 0.020892, -0.115532, -0.189403, 0.116139, 0.116139, 0.116139, 0.143594, 0.143594, 0.143594, 0.056951, 0.056951, -0.047164, -0.042461, -0.042461, -0.042461, 0.249098, 0.229435, 0.233545, 0.233545, -0.021537, -0.021537, -0.021537, 0.274846, 0.274846, 0.274846, 0.831299, 0.864817, 0.864817, 0.525903, 0.513574, -0.096564, -0.096564, -0.096564, -0.058804, -0.058804, -0.462467, 0.046145, 0.046145, -0.515178, -0.494783, -0.046065, -0.046065, -0.02732, -0.02732, -0.1194, -0.1194, -0.1194, 0.073901, 0.073901, -0.214368, -0.214368, -0.214368, 0.180877, -0.100283, -0.395785, 0.347224, -0.069252, -0.069252, -0.069252, -0.069252, -0.155611, -0.055119, -0.018779, -0.018779, -0.042461, -0.042461, -0.071442, -0.071442, -0.071442, -0.193523, -0.125397, -0.015017, -0.015017, -0.015017, 0.017125, 0.030474, 0.030474, -0.030553, -0.030553, -0.263019, -0.262841, -0.262841, 0.068823, 0.057752, 0.057752, 0.048551, 0.048551, 0.062858, 0.074178, 0.074178, 0.074178, -0.046261, -0.038204, -0.038204, 0.149553, 0.149553, -0.352409, 0.088067, 0.088067, 0.088067, -0.154723, -0.154723, -0.154723, -0.189403, -0.189403, -0.189403, -0.149485, -0.046065, -0.046065, -0.1194, -0.1194, -0.112681, 0.088067, 0.088067, 0.088067, -0.147672, -0.187547, -0.187547, -0.097072, -0.097072, -0.097072, -0.097072, -0.227607, -0.109261, -0.109261, -0.109261, -0.086788, -0.058804, -0.058804, -0.060815, -0.060815, -0.150796, -0.150796, -0.150796, 0.13827, -0.045175, 0.173922, 0.210376, 0.210376, -0.022497, -0.022497, 0.072014, 0.505622, -0.289441, -0.306232, -0.306232, 0.013822, 0.013822, -0.093858, -0.093858, 0.106721, 0.094773, 0.094773, -0.143684, -0.143684, -0.143684, 0.078059, 0.078059, 0.078059, -0.129302, 7709e-6, -0.137312, -0.137312, 0.134374, 0.134374, 0.134374, 0.595951, 0.433684, 0.606663, 0.34489, 0.34489, 0.068344, 0.068344, 0.041941, 0.041941, 0.102247, 0.102247, 0.101442, 0.264998, -0.135544, -9195e-6, 0.219296, 0.239844, 0.022118, -0.109261, -0.109261, 0.134374, 0.134374, 0.029821, 0.029821, 0.028292, 0.063402, 0.063402, 0.063402, -0.01156, -0.111649, -0.111649, 0.018399, 0.072062, -0.092026, -0.068979, -0.068979, 0.113958, 0.113958, 1.085366, 1.340569, -0.38401, 1.746555, 1.746555, -0.12512, -0.010387, -0.124311, 0.160501, 0.160501, 0.490937, 0.324238, 0.221115, 0.180166, 0.180166, 0.15157, 0.075111, -0.039826, -0.039826, -0.065495, -0.057284, -0.172133, 0.075995, 0.087588, -0.188387, -0.138079, -0.138079, -0.080929, -0.080929, -0.165248, 0.044118, -0.056928, 0.095127, -0.112761, -0.196109, -0.196109, 0.248105, 0.431221, 0.625385, 0.202071, 0.126601, 0.126601, 0.397672, 0.397672, -0.067623, -0.067623, 0.175353, 0.175353, 0.019049, -0.74604, -0.468206, -0.26253, -0.043228, -0.243508, -0.043613, -0.51417, -0.51417, -0.058804, -0.058804, -0.112414, -0.161885, -0.025317, -0.142712, 0.404937, -0.063453, 0.156213, 0.05578, 0.119925, 0.395965, 0.445162, -0.057263, -0.062154, 2099e-6, -0.164681, -0.164681, 0.107926, 1601e-6, 0.155438, -0.028203, -0.028203, 0.292916, 0.198785, 0.130446, -0.045297, 0.014342, -0.109061, -0.07642, -0.07642, -0.058748, -0.230223, -0.230223, 0.225087, 0.225087, 0.248114, 0.279479, 0.279479, 0.319685, 0.040166, 0.334629, 0.346143, -0.020785, -0.040884, -0.040884, -2971e-6, 0.020237, -0.021012, -0.076718, -0.076718, -0.076718, 0.168499, 0.434521, 0.437568, 0.561602, 0.561602, 0.143594, 0.143594, -0.061428, -0.030752, -0.066143, -0.053553, -0.354063, -0.287826, -0.152983, -0.060815, -0.136946, -0.136946, -0.030553, -0.030553, 0.086246, 0.061058, -0.025317, -0.025317, -0.308023, -0.290641, -0.177027, -0.150194, -0.019352, -0.019352, -0.019352, 2507e-6, 0.057552, -0.173493, -0.173493, -0.154723, 0.178558, 0.012699, 0.017474, 0.046715, -0.059913, -0.059913, -0.045135, -0.086149, 0.218026, 0.218026, 0.183652, 0.183652, -0.029871, 0.206278, 0.213345, -0.175136, -0.175136, 0.065385, 0.075508, 0.028497, -0.012286, 0.095401, -0.043528, -0.043528, -0.032221, -0.032221, 0.163775, 0.142111, 0.181904, -0.027132, 0.076384, -0.087381, 0.236966, 0.236966, -0.145599, -0.125829, -0.125829, -0.019479, -0.019479, -0.070769, -0.071367, -0.071367, 0.048551, 0.048551, -0.076385, -0.03725, -0.195392, -0.068578, -0.139109, 0.130777, -0.191204, -0.191204, 0.112877, 0.335743, 0.335743, -0.177369, -0.209848, -0.05863, -0.068417, -0.068417, 8414e-6, -0.097491, -0.097491, -0.097491, -0.247846, 0.157926, 0.082474, -0.104609, -0.104609, 0.257934, 0.257934, -0.033098, -0.033098, -0.033098, 0.018106, -0.020785, -0.020785, -0.103971, -0.049905, -0.068417, 0.02647, -0.057277, -0.08512, -0.08512, 0.204119, 0.204119, -0.036839, -0.036839, -0.036839, -0.020727, -0.020727, -0.020727, -0.320855, -0.320855, -0.320855, -0.096564, -0.096564, -0.096564, -0.14978, -0.14978, -0.14978, 0.146345, 0.189295, 0.068233, 0.098551, 0.098551, 0.169333, 0.279309, 0.279309, -0.24948, -0.02634, -0.02634, -0.230565, -0.077441, -0.187547, 0.192886, 0.192886, 0.192886, 0.031391, 0.140597, 0.140597, 0.140597, -0.094641, -0.094641, -0.094641, -0.356283, -0.032616, -0.032616, -0.032616, -0.135076, -0.135076, -0.035954, -0.263955, 0.068014, 0.068014, -0.302495, -0.290148, -0.043857, 0.044298, -0.076771, -0.076771, -0.076771, 0.531532, -0.067224, -0.086647, -0.086647, -0.086647, 0.059142, 0.059142, 0.251752, 0.088067, 0.088067, 0.088067, 0.204119, 0.204119, 0.204119, 0.062822, -0.023128, -0.023128, -0.023128, -0.097072, -0.097072, -0.097072, 0.152073, 0.152073, 0.152073, 0.097313, -0.102109, 0.180522, 0.180522, 0.180522, -0.056747, -0.031018, -0.031018, 0.068313, 0.068313, 0.03172, 0.477667, 0.513574, -0.043228, -0.043228, -0.043228, -0.023301, -0.038092, -0.872183, -0.191114, 0.15057, 0.15057, 0.15057, -0.015017, -0.015017, 0.05578, -0.101346, -0.101346, 0.196588, 0.161028, -0.531854, -0.499324, -0.078269, -0.078269, -0.616269, -0.530521, 0.150454, 0.135433, 0.052795, -0.114357, -0.114357, -0.340857, -0.329708, -0.117769, -0.106991, -862e-6, -862e-6, -0.262658, -0.171772, -0.086149, -0.086149, -0.140909, -0.140909, -0.126222, -0.126222, -0.126222, -0.299393, -0.126658, -0.1194, -0.1194, -0.1194, -0.114154, 0.397672, 0.397672, -0.459189, -0.42957, -0.058804, -0.025317, -0.025317, -0.061002, -0.060815, -0.060815, -0.126167, -0.077441, -0.077441, -0.473095, -0.552708, -6195e-6, -0.531453, -0.499324, -0.078269, -0.049802, -0.023444, 0.148144, 0.148144, 0.148144, -0.080865, -0.123066, -1676e-6, -1676e-6, 2099e-6, 2099e-6, -0.164681, -0.164681, -0.164681, -0.164681, -0.424915, -0.44217, -0.271117, -0.162776, -0.162776, -0.150796, -0.150796, 0.289089, 0.289089, 0.289089, 0.024458, 0.032825, 1601e-6, 1601e-6, 0.155438, 0.155438, 0.155438, -0.307364, -0.307364, -0.307364, 0.350018, 0.098679, -0.028203, -9761e-6, 0.088324, 0.156853, -0.065699, 0.343628, 0.343628, 0.19748, 0.181946, -0.021392, -0.046978, 0.014908, 0.014908, -0.070455, -0.08512, -864e-6, -864e-6, -864e-6, 0.278777, 0.197531, 0.014908, 0.014908, 0.014908, 0.148144, 0.148144, 0.148144, 0.125515, 0.151792, 0.151792, 0.151792, -0.021621, -0.021621, -0.021621, -0.094035, -0.240548, -1676e-6, -1676e-6, -1676e-6, 0.231405, 0.063286, 0.063286, 0.184573, 0.184573, 0.143016, 0.049057, 0.016189, 0.130446, 0.130446, -0.16492, -0.16492, -0.128942, -0.081067, 0.075709, 0.075709, 0.075709, 0.015358, 0.015358, -0.010469, -0.10086, -0.096078, 0.033354, 0.033354, 0.031493, 0.031493, 0.108249, 0.355, -0.154723, -0.154723, -0.12592, 0.013964, 0.013964, -0.099928, -0.099928, -0.099928, -0.432533, -0.393153, -0.393153, -0.063699, -0.063699, 0.408989, 0.280512, 0.299822, 0.201837, 0.201837, -0.261606, -0.018779, -0.018779, -0.018779, -0.046065, -0.046065, -0.046065, -0.093402, -0.086149, -0.086149, -0.123062, -0.095374, -0.095374, -0.095374, 0.056951, 0.056951, 0.056951, -0.03453, -0.03453, -0.03043, 0.031338, 0.031338, -0.103979, -0.103979, -0.103979, -0.259898, -0.254819, -0.254819, -0.254819, 0.073382, 0.163439, 0.031926, 0.236966, 0.236966, -0.067989, -0.067989, 0.07689, 0.064389, -0.327419, -0.327419, -0.327419, -0.327419, 0.16529, 0.183652, 0.183652, 0.313817, -0.118528, 1592e-6, 1592e-6, 0.333681, 0.333681, 0.333681, -0.969236, -0.240523, 0.105586, -0.086601, -0.086601, -0.086601, -0.081353, -0.073286, -0.527063, -0.626361, -0.137668, -0.137668, 0.437165, -0.041316, 0.037821, 0.037821, 0.45731, 0.45731, -0.075018, -0.075018, -0.150796, -0.150796, -0.150796, 0.053629, -0.100625, 0.093041, 0.124766, 0.124766, 0.069767, 0.13096, -0.025791, -0.025791, 0.11359, 0.060391, -0.02171, -0.02171, -0.055153, -0.021712, -2635e-6, -2635e-6, 0.041643, -0.097072, -0.097072, -0.097072, 0.135164, 0.135164, 0.044298, 0.044298, 0.037293, 0.093041, -0.392968, -0.021551, -0.021551, -0.021551, -0.307364, -0.307364, -0.307364, -0.08512, -0.08512, -0.102145, -0.142889, -0.142889, -0.08658, -0.261105, 0.26401, 0.046186, 0.256003, 0.256003, -0.023017, -0.023017, -0.136354, -0.131794, -0.095374, -0.095374, -9195e-6, -9195e-6, -9195e-6, 0.286422, 0.125921, 0.159989, -0.125829, -0.125829, 0.2515, 0.2515, 0.131874, 0.131874, 0.27559, 0.27559, 0.27559, -0.039305, -0.164298, -0.037406, -0.061274, 0.024977, 0.193546, 0.193546, 0.046715, 0.046715, 0.076597, 1.858964, 1.987191, 0.267615, -0.043665, -0.043665, 0.321792, 0.321792, -0.096588, -0.074078, 0.12619, 0.142111, 0.142111, -0.088024, -0.088024, -0.088024, -0.150307, -0.150307, -0.150307, -0.086647, -0.086647, 0.562399, 0.676159, -0.204637, -0.057478, -0.209713, -0.209713, -0.017786, 0.146157, 0.146157, -0.101272, -0.101272, 0.138833, 0.113882, 0.113882, 0.091444, 0.091444, 0.091444, 0.309133, 0.309133, 0.309133, -0.037614, -0.038155, -0.038155, -0.042162, -0.042162, 0.056951, 0.056951, 0.056951, 0.078551, 0.078551, 0.078551, 4347e-6, 0.121747, -0.048095, 0.14099, -0.172789, -0.172789, 0.06522, 0.06522, 0.030006, -0.048091, -0.080871, 0.075995, 0.075995, -0.062642, -0.062642, 0.032227, 0.032227, -0.102109, 0.1854, -0.22983, -0.248553, -0.160724, 0.048802, -0.237754, -0.077441, -0.077441, -0.088532, -0.03043, -0.071416, 0.033907, 0.033907, 0.20889, 0.20889, -0.087506, 0.043478, -0.209713, -0.209713, 0.019329, 0.019329, -0.030479, -0.025313, -0.025313, -0.086736, -0.085538, -0.085538, 0.737048, 0.688143, 0.590383, 0.118327, 0.013564, -0.110769, -0.041822, -0.041822, -0.223036, -0.24584, -0.24584, 0.201684, 0.201684, 0.201684, -0.155607, -0.136714, -0.23395, 0.084182, 0.084182, -4002e-6, -0.036839, -0.036839, -0.036839, 0.566596, 0.070987, 0.210376, 0.210376, 0.210376, 0.550999, -0.142041, 0.664727, 0.409608, 0.091444, 0.309133, -0.07268, 0.152073, 0.152073, 0.152073, -0.153428, -0.153428, 0.151589, 0.208505, -0.138491, -0.092203, -0.093444, -0.083396, 0.168909, -0.058502, -0.084932, -0.084932, 0.328522, 0.328522, 0.051404, 0.048527, 0.048527, 0.020892, 0.020892, 0.180722, 0.12647, 0.067636, -0.099528, -0.08073, -0.08073, -0.49248, -0.156148, -0.392502, 0.183652, 0.183652, -0.307364, -0.30701, -0.019915, -0.103979, -0.103979, -0.23395, -0.23395, 0.01939, 0.01939, 0.076429, 0.076429, 0.076429, -0.184001, -0.219325, -0.019968, -0.019968, 0.116139, 0.116139, 0.116139, 0.116139, 0.183781, 0.183781, 0.183781, 0.056951, 0.143594, 0.261584, 0.261584, 0.261584, 0.261584, -1.006377, 0.289524, -0.549049, -0.519691, -0.621438, 0.19748, -0.214368, -0.214368, -0.09228, -0.083695, -0.996005, -0.982338, -0.054413, -0.054413, -0.090521, -0.121642, -0.120372, 0.03663, 0.03663, -0.04673, -0.095374, 0.719545, 0.149553, 0.149553, 0.149553, 0.537783, 0.498907, 0.078059, 0.078059, 0.188767, 0.188767, 0.188767, -0.081461, 0.071939, -0.135383, -0.135383, -0.135383, -0.208749, 0.523696, 0.225087, 0.225087, 0.36858, 0.36858, -0.508188, -0.508188, -0.508188, -0.111586, -0.111586, -0.111586, 0.011411, 0.011411, 0.011411, 0.015362, -0.096678, -0.096678, 0.659143, -0.4617, -0.115784, -0.096058, -0.096058, -0.096058, -0.174763, -0.125829, -0.125829, 0.165572, 0.199722, -0.066161, -0.066161, 0.028497, 0.028497, 0.10448, 0.10448, -0.608488, 0.140069, 0.140069, -0.51417, -0.51417, -0.365941, -0.205884, -0.142889, -0.101272, -0.055571, 0.014064, 0.128233, -0.098338, -0.124427, -0.124427, -0.070239, 1011e-6, -0.146766, -0.146766, -0.039826, -0.039826, -0.044218, -9761e-6, -0.059689, -0.093858, -0.093858, 0.169869, 0.169869, -0.121626, -0.112622, -0.201932, 0.151372, -0.261352, -0.226605, -0.031397, -0.114129, 0.079953, 0.156853, -0.074435, -0.065699, 1.233122, 0.848935, -0.071442, -0.071442, -0.071442, -0.150796, -0.150796, -0.150796, 0.210376, 0.210376, 0.210376, 0.042056, 0.090444, 0.090444, 0.063402, 0.063402, -0.083396, -0.083396, -0.028864, 0.160501, 0.160501, -0.196109, -0.196109, 0.644092, 0.631293, 0.561602, 0.143594, 0.275848, 0.061058, 0.061058, 0.239618, 0.239618, 0.17217, 0.27559, -0.126422, 0.140597, 0.140597, 0.140597, -0.021621, -0.021621, -0.021621, -0.021621, 0.031338, 0.031338, 0.031338, 0.031338, 0.190615, -0.164298, -0.143684, -0.143684, -0.143684, -0.190776, -0.21092, 0.024977, 0.024977, 0.584898, 0.584898, 0.584898, 0.079217, 0.079217, -0.135668, -0.140593, -0.140593, -0.140593, 0.109648, 0.135164, 0.135164, 0.135164, 0.064242, 0.064242, 0.064242, 0.064242, 0.162655, 0.288594, 0.152073, 0.152073, 0.176097, 0.176097, 0.041486, -0.0743, -0.033172, 0.13664, 0.06522, 0.06522, 0.06522, -0.137312, -0.137312, -0.137312, -0.098793, -0.071442, -0.071442, -0.071442, -0.036839, -0.036839, -0.036839, -0.136871, 0.018854, -0.043665, -0.043665, -0.043665, -0.067989, -0.067989, -0.067989, -0.137312, -0.137312, 0.017243, 0.056951, 0.056951, 0.056951, 0.134374, 0.134374, 0.134374, -0.125215, -0.148379, -0.601471, 0.069415, -1.046462, -1.030093, -0.081353, -0.081353, 0.49608, 0.19748, 0.181946, 0.181946, 0.233545, 0.233545, 0.146243, 0.188187, -0.09898, -0.09898, -0.09898, 0.020892, 0.020892, 0.020892, 0.046715, 0.076597, 0.359638, 0.437187, -0.064012, -0.067964, -0.067964, -0.067964, 0.432705, 0.456731, -0.024993, 557e-6, 6329e-6, -0.043665, -0.043665, 0.04868, 0.068344, -0.029375, -0.024937, -0.049129, 0.041941, -0.054616, -0.246188, 0.189144, -0.11825, 0.198434, 0.203813, 0.219316, 0.331935, -0.022528, -0.022528, 0.186942, 0.186942, -0.207066, -0.207066, 0.250149, 0.250149, 0.250149, 0.329993, 0.371671, 0.01694, -0.135544, 0.164632, -9195e-6, -9195e-6, 0.067133, 0.239844, -0.029317, -0.029317, -0.080929, -0.080929, -0.036517, -0.036517, 0.135774, 0.140069, 0.056951, 0.056951, 0.056951, -0.745955, -0.08234, -0.262841, -0.262841, -0.262841, -0.149805, -0.109261, -0.109261, -0.058804, -0.058804, 0.134374, 0.134374, 0.134374, -0.544436, -0.529367, -0.043613, -0.51417, -0.041232, -0.028203, -0.076771, -0.076771, -0.076771, 0.042764, -0.260492, -0.081353, -0.073286, -0.205884, -0.205884, 0.135164, 0.135164, 0.135164, -0.114529, -0.142889, -0.142889, 0.112332, -0.101272, -0.101272, -0.101272, -909e-5, 0.048818, -0.062642, -0.062642, 0.271328, 0.259945, 0.048527, 0.048527, -0.355552, -0.355552, -0.355552, -0.355552, 0.211474, 0.017975, 0.180522, 0.180522, 0.180522, -0.278221, -0.278221, -0.278221, -0.278221, -0.077977, 0.031493, 0.197531, 0.197531, 0.197531, -0.372982, -0.016289, -0.371413, -0.371413, 0.085179, 0.028008, 0.028008, 0.063402, 0.063402, -0.033319, -0.033319, -0.033319, -0.053805, -0.053805, 0.180522, 0.180522, 0.160664, 0.160664, 0.176097, 0.176097, -0.282931, 0.054441, -0.110331, -0.111649, -0.083396, -0.032616, -0.032616, -0.04513, -0.04513, -0.04513, 0.041941, 0.041941, 0.018399, 0.072062, -0.092026, -0.092026, -0.068979, -0.068979, -0.068979, -0.120372, -0.120372, -0.120372, 0.113958, 0.113958, 0.113958, -0.411591, -0.11228, -0.348499, -0.348499, -0.086647, -0.086647, -0.40193, 0.922311, -0.311027, 0.226158, 0.17094, 0.17094, 0.076362, 0.076362, 0.177877, 0.177877, 0.177877, 0.056322, 0.056322, 1.807236, -0.043528, 1.829706, 1.917071, 0.142111, -0.088024, -0.150307, -0.124273, -0.141172, -0.099288, -0.021519, -0.021519, -0.376813, -0.079407, -0.231597, -0.231597, -0.209713, -0.209713, 0.0615, 0.213478, -0.14906, -0.14906, 0.293924, 0.198434, 0.198434, 0.160501, 0.160501, 0.065492, 0.212945, 0.248069, 0.214531, -0.263493, -0.263493, -0.022937, -1989e-6, 0.05166, 0.05166, 0.383072, 0.033004, 0.028008, -0.257842, -0.020275, -0.036569, -0.238027, 0.120344, 0.120344, 0.221115, 0.221115, 0.434665, 0.434665, 0.340566, 0.180166, 0.198417, 0.075111, 0.075111, 0.113882, 0.113882, -0.057302, -0.057302, -0.057302, -4075e-6, -0.039826, -0.039826, 0.123881, -0.147672, -0.147672, -0.187547, 0.084706, 0.041941, 0.041941, 0.078868, 0.06195, 0.012355, 0.023645, 0.040236, 0.347912, 0.233545, -0.067623, -0.067623, 0.477968, 0.058558, 0.312786, -0.088549, -0.164681, 0.279742, 0.13772, -0.07642, -0.07642, -0.230223, -0.230223, 0.087136, 0.178177, -0.114717, -0.136946, -0.136946, 0.105683, 0.12541, 0.026887, 0.026887, -0.097628, -0.086647, -0.086647, 0.187876, 0.09789, -0.172133, -0.172133, 0.075995, 0.075995, -0.071416, -0.071416, -0.166603, -0.209713, 0.605, 0.605, -0.155829, -0.098338, -0.087381, -0.087381, 0.296347, 0.296347, 0.296347, 0.296347, -0.22855, -0.327419, 0.19667, 0.19667, 0.19667, -0.128694, -0.128694, -0.128694, -0.128694, 0.104078, -0.058804, -0.058804, -0.058804, 0.013861, 0.163439, 0.163439, 0.163439, -0.0743, -0.0743, -0.233378, -0.17418, -0.091813, -0.114927, 0.021455, 0.021455, -0.138079, -0.086013, -0.0709, -0.074877, -0.042162, -0.042162, -0.080929, -0.080929, -0.080929, 0.106949, 0.063402, 0.063402, -0.081957, 0.063286, -0.124427, -0.124427, 0.056951, 0.056951, 0.056951, -0.044877, 0.10812, -0.056928, 0.095127, -0.112761, -0.106867, -0.011412, -0.163768, -0.196109, -0.196109, -0.025212, -0.025212, 557e-6, 0.184573, 0.184573, 0.184573, -0.060432, 0.183082, 0.158814, -0.292176, 0.314788, 0.314788, 0.314788, 0.126601, 0.126601, 0.126601, 0.397672, 0.397672, -0.053759, -0.050674, -0.050674, 0.084182, 0.084182, 0.072447, 0.081471, 0.081471, 0.039888, 0.1547, -0.085721, -0.085721, -0.061679, -0.172789, 0.340566, 0.340566, -0.067623, -0.067623, -0.064615, -0.064615, 0.06522, -0.114769, -0.080172, 0.175353, 0.175353, 0.175353, -0.159797, -0.046042, -0.046042, -0.046042, -0.100612, -0.068979, -0.068979, -0.068979, -1.011832, 0.055444, -0.957449, -0.181974, -0.043228, -0.043228, -0.080871, -0.033168, -0.019618, -0.014108, -0.214257, -0.243508, -0.825535, -0.825535, -0.051264, -0.043613, -0.471228, -0.458113, -0.454042, -0.012286, 0.062827, 0.136785, -0.051205, -0.051205, -0.058804, -0.058804, 0.180638, 0.073901, 0.073901, -0.073653, 0.037308, -0.162859, -0.025317, -0.025317, -0.142712, -0.142712, 0.161373, 0.152073, 0.152073, 0.152073, 0.032227, -0.102109, 0.1854, 0.1854, -0.235498, -0.038374, -0.533862, 0.15057, 0.15057, 0.05578, -0.101346, 0.196588, -0.533144, -0.511213, -0.114357, -0.212363, -0.171772, -0.140909, 0.271255, 0.445162, 0.397672, -874e-6, -0.077441, -0.077441, -0.473095, -0.552708, -6195e-6, -0.531453, -0.049802, 0.148144, 0.148144, -0.080865, -0.123066, -1676e-6, 2099e-6, -0.164681, -0.164681, -0.164681, 0.099841, 0.024458, 0.032825, 1601e-6, 0.155438, 0.155438, 0.350018, 0.098679, -0.028203, 0.088324, 0.343628, 0.343628, -864e-6, -864e-6, -864e-6, 0.098497, -0.155416, 0.231405, 0.063286, 0.184573, 0.130446, 0.130446, -0.093003, 0.010488, -0.015136, 0.134374, -0.125829, -0.125829, -0.209713, -0.209713, -0.209713, 0.029212, -0.078461, 0.072293, 7188e-6, -0.07642, 0.076429, 0.076429, 0.021369, -0.186746, -0.230223, -0.230223, 0.03663, 0.250512, 0.225087, 0.225087, -7327e-6, -0.025313, -0.025313, -0.025313, 0.013964, 0.013964, -0.023215, -0.0659, -0.0659, -0.0659, -0.245235, -0.244469, -0.244469, -0.244469, -0.078415, -0.0743, -0.0743, -0.0743, -0.06603, -0.06603, 0.279485, -0.139359, -0.114022, 0.279479, 0.279479, 0.176097, 0.176097, 0.176097, 0.461688, 0.040166, 0.680654, 0.590383, 0.118327, 0.118327, 0.017574, 0.017574, -0.0743, -0.0743, 0.346143, 0.346143, -0.020785, -0.020785, -0.028018, 7709e-6, 7709e-6, -0.052908, -0.365361, -0.354994, -0.071754, -0.064081, -0.031018, -0.031018, -0.031018, -0.147733, -5552e-6, -0.146766, -0.146766, 0.13664, 0.13664, 0.177081, 0.377127, 0.025761, 0.020237, 0.020237, 0.457302, 0.457302, -0.020406, -0.212446, -0.114022, -0.114022, -0.114022, -0.041822, -0.041822, -0.076718, -0.076718, -0.076718, -0.223036, -0.24584, -0.24584, -0.23395, -0.02207, -0.51108, -0.504633, -0.51195, -0.145251, -0.144115, -0.01886, 0.463387, 0.460661, 0.460661, -0.081202, -0.044599, -0.044599, -0.058804, -0.058804, -0.058804, -0.022457, -0.022457, -0.022457, 0.014013, 0.014013, 0.014013, 0.014013, -0.153745, -0.115885, -0.111839, -0.05558, -0.072416, -0.072416, 0.199416, 0.204119, 0.204119, 0.204119, 0.266709, 0.014908, 0.014908, 0.014908, 0.197531, 0.197531, 0.151792, 0.151792, 0.151792, 0.173461, 0.163439, 0.163439, 0.031926, 0.236966, 0.209904, 0.184691, 0.094329, -0.357004, -0.284925, -0.371413, -0.371413, -0.371413, 0.233545, 0.233545, 0.233545, -4362e-6, -0.057302, 0.180522, 0.180522, 0.180522, -0.039493, -0.033319, -0.033319, -0.108581, -0.169371, -0.031856, 0.028008, 0.028008, -0.057302, -0.057302, 0.026887, 0.026887, 0.026887, -0.0743, -0.0743, -0.0743, 0.069046, 0.106949, 0.063402, 0.133995, -0.150293, 0.269671, 0.084182, 0.084182, 0.236966, 0.236966, 0.136412, 0.136412, 0.152073, 0.152073, 0.152073, -0.031461, -0.031461, 0.134374, 0.134374, 0.134374, -0.0659, -0.0659, -0.0659, 0.200522, 0.176097, 0.176097, 0.011451, -0.0743, -0.0743, -0.033172, 7709e-6, -0.031018, -0.031018, -5552e-6, -5552e-6, 0.13664, 0.13664, -0.11324, 0.014908, 0.014908, 0.014908, -0.169371, -0.169371, 0.06522, 0.06522, 0.06522, 0.502502, -0.067989, 0.338975, 0.338975, 0.338975, 0.116606, 0.090854, 0.297186, 0.297186, 0.297186, -0.182698, -0.018029, 0.114906, 0.114906, 0.230622, -0.144115, 0.06522, 0.06522, 0.06522, -0.337077, -0.251742, -0.137312, -0.137312, -0.088474, -0.067989, -0.067989, 0.068313, 0.03172, -0.079407, 0.1854, 0.524517, 0.297186, 0.297186, 0.297186, 0.307651, 0.274846, 0.274846, -0.017948, -0.017948, -0.017948, 0.108668, -0.053805, 0.148144, 0.148144, 232e-5, -0.022457, -0.022457, 0.036006, -0.021621, -0.021621, -0.021621, -0.06603, -0.06603, 0.176951, 0.180522, 0.033354, 0.042429, 0.107024, 0.107024, 0.107024, 0.107024, -216e-5, 0.175032, -0.141389, 0.501901, 0.501901, 0.501901, -0.40725, -0.030456, -0.030456, -0.396059, -0.396059, -0.091813, -0.114927, 0.31486, 0.237581, 0.105062, 0.157147, 0.143594, 0.143594, 0.143594, 0.465436, 0.463176, 0.076429, 0.076429, -0.046406, -0.046406, -0.046406, 0.023252, -0.074534, -0.074534, 0.109674, 0.120653, -0.275288, -0.267652, -0.089957, -0.089957, -0.04386, -0.04386, -0.04386, -0.101433, 0.605019, -0.082302, -0.042162, -0.068979, -0.068979, 0.435699, 0.428966, 0.240753, 0.183652, 0.15157, -0.039826, 0.386153, 0.273313, 0.126601, 0.175353, 0.104673, -0.043228, -0.097207, -0.148589, 0.180793, 0.073467, 0.122525, 0.042411, -0.103539, 0.184573, 0.176943, 0.176943, 0.225087, 0.225087, -0.040884, -0.040884, -0.076718, -0.076718, 0.166254, -0.242751, -0.212643, 0.111565, 0.163775, 0.163775, 0.155244, -0.027132, 0.236966, -0.125829, -0.125829, -0.03725, -0.03725, -0.099594, -0.106867, 0.365609, 0.335743, 0.161736, 0.257934, 0.257934, -0.082396, -0.082396, 0.249415, -0.058415, 0.359166, 0.27559, 0.27559, -0.051722, 0.037037, -0.080871, -0.080871, 0.45447, 0.45731, 0.45731, 0.45731, -0.19397, -0.080929, -0.080929, -0.080929, -0.11228, -0.11228, -0.11228, -0.076718, -0.076718, -0.076718, -0.076718, 0.632024, -0.035847, 0.184691, 0.184691, 0.094329, 0.063402, 0.063402, 0.250149, 0.250149, 0.250149, 0.327959, 0.297186, 0.297186, -0.017948, -0.017948, 0.460364, -0.020785, -0.020785, -0.020785, 0.484823, -0.072416, -0.072416, 0.204119, 0.204119, 0.151792, 0.151792, 0.297186, 0.297186, 0.107024, 0.107024, -0.036839, -0.036839, -0.036839, -1.112029, -1.030093, -1.030093, -1.030093, 0.063286, -0.270083, -0.194689, -0.118287, -0.118287, -0.071996, -0.017366, -0.017366, -0.508861, 0.418506, -0.205922, -0.164328, -0.071442, -0.071442, -0.113899, -0.113899, 0.864817, 0.525903, 0.513574, 0.513574, -0.17646, -0.17646, 0.163544, 0.177081, 0.140053, 0.140053, 0.191328, -0.043528, 0.379247, 0.625403, -0.046042, -0.046042, 0.077709, -0.058453, 0.315188, -0.210111, -0.09718, -0.144115, -0.240073, -0.225493, -0.030553, -0.19753, -0.034286, 0.378853, 0.016695, 0.106255, 0.340566, 0.340566, 0.175563, 0.197397, -0.025317, -0.025317, -0.308023, -0.290641, -0.177027, -0.177027, -0.150194, -0.150194, 0.094013, 0.020979, -0.019352, -0.019352, -0.019352, 0.105283, 0.105283, 0.06522, -0.095818, -0.251742, 0.057552, -0.142248, -9999e-6, -0.137312, -0.137312, 0.423672, 0.496756, 0.075995, 0.075995, 0.075995, 0.099874, 0.15332, 0.202071, -0.055305, -0.055305, 0.010088, 0.151792, -0.033098, -0.033098, 1099e-6, -0.020785, -0.068417, -0.020727, -0.020727, -0.096564, -0.096564, -0.094641, -0.094641, -0.094641, -0.263955, -0.263955, 0.068014, -0.302495, -0.096019, -0.050205, -0.083396, 0.042514, -0.173493, -0.173493, -0.154723, -0.154723, 0.049562, -0.60645, -0.097072, -0.097072, -0.097072, -0.036161, -0.072836, 0.046715, 0.046715, 0.501334, 0.409608, -0.0495, -0.057478, -0.017786, 0.091444, 0.091444, 0.309133, 0.309133, 0.255777, 0.262308, 0.14099, 0.14099, -0.064099, -0.120378, -0.036839, -0.036839, -0.036839, 0.100858, -0.083396, -0.083396, 0.218026, 0.218026, 0.186498, 0.155792, 0.183652, -0.029871, 0.206278, 0.213345, -0.175136, -0.175136, -0.175136, -0.055331, 0.05339, 0.028497, 0.028497, -0.045609, -0.045609, -0.067989, -0.067989, -0.067989, 0.095401, -0.043528, -0.043528, -0.043528, -0.032221, -0.032221, -0.032221, 0.163775, 0.142111, 0.281983, 0.149762, -0.079407, -0.079407, 0.291916, 0.291916, -0.027132, 0.076384, 0.076384, -0.087381, -0.087381, 0.236966, 0.236966, 0.236966, -0.518811, -0.458273, -0.419764, -0.085721, -0.085721, -0.125829, -0.125829, -0.125829, -0.019479, -0.019479, -0.019479, 0.516322, -0.072416, -0.072416, -0.072416, 0.204119, 0.204119, 0.204119, 0.151792, 0.151792, 0.151792, 0.134374, 0.134374, 0.134374, 0.297186, 0.297186, 0.297186, -0.021621, -0.021621, -0.021621, 0.107024, 0.107024, 0.107024, -0.080644, -0.071367, -0.071367, -0.071367, 0.048551, 0.048551, 0.048551, -0.076385, -0.03725, -0.03725, -0.0165, -0.0165, -0.0165, -0.27939, -0.077077, -0.147405, 0.130777, 0.130777, -0.191204, -0.191204, -0.15318, -0.076724, 0.081511, -0.098124, -0.112622, -0.046406, -0.046406, -0.335339, -0.212821, -0.228825, -0.228825, -0.26999, 0.335743, 0.335743, 0.335743, 0.104709, 0.104709, -0.087474, -0.087474, -0.133725, -0.133725, -0.133725, -0.253734, -0.236754, 0.029821, -0.063699, -0.063699, -0.042615, -0.028959, -0.028959, -0.05863, -0.068417, -0.068417, -0.068417, 8414e-6, -0.097491, -0.097491, -0.097491, -0.097491, 0.060193, -0.094567, -0.270049, -0.052903, -0.052903, -0.052903, -0.104609, -0.104609, -0.040069, -0.025313, -0.060138, 0.094598, 0.094598, 0.094598, 0.158371, 0.28388, -0.11934, -0.063699, -0.068366, -0.073396, 6908e-6, -0.022021, -0.114927, -0.114927, 0.33751, 0.255125, -0.043665, -0.043665, -0.102112, -0.074534, 0.269858, 0.269858, -0.042195, -0.042195, -0.042195, -0.118287, -0.118287, 0.034519, 0.034519, 0.034519, -0.12865, -0.046065, -0.046065, -0.046065, -0.096564, -0.096564, -0.096564, -0.093431, -0.072288, 0.055441, -0.015017, -0.015017, 0.030474, 0.030474, 0.068823, 0.057752, 0.048551, 3693e-6, 0.074178, 0.074178, -0.038204, -0.038204, -0.154723, -0.154723, -0.154723, -0.060815, -0.060815, -0.060815, -0.022497, -0.022497, -0.022497, -0.298582, -0.278568, -0.306232, -0.093858, 0.094773, 0.094773, -0.143684, -0.143684, 0.084289, 3963e-6, 0.068344, 0.102247, -0.135544, 0.113958, 0.113958, -0.123311, -0.172133, -0.172133, 0.077942, 0.077942, 0.290947, 0.26158, -0.109061, -0.109061, 0.243613, 0.243613, -0.020785, -0.020785, -0.093345, -0.048297, -0.048297, -0.068417, -0.068417, -0.124486, -0.057277, -0.057277, -0.149463, -0.149463, 0.325518, -0.057928, 0.279309, 0.279309, -0.02634, -0.02634, 0.192886, 0.192886, -0.067989, -0.067989, -0.067989, -0.067989, 0.26777, 0.015338, 0.1246, -0.137668, -0.137668, 0.392077, 0.037821, 0.379238, -0.08512, -0.08512, -0.08512, -0.056192, -0.056192, -0.010545, 0.020809, 0.020809, 0.201837, 0.201837, -0.071252, -0.071252, -0.038155, -0.042162, 0.385143, 0.149096, 0.156853, 0.10448, 0.10448, 0.231634, 0.231634, 0.084182, 0.084182, 0.084182, 0.164585, 0.12647, 0.12647, -0.019968, -0.019968, -0.019968, 7494e-6, -0.033065, 0.039142, 0.039142, 0.039142, -0.036839, -0.036839, -0.036839, 0.020892, 0.020892, 0.020892, -0.042777, -0.042777, -0.042777, -0.042777, -0.020727, -0.020727, -0.020727, -0.063699, -0.063699, -0.063699, -0.063699, 0.078635, 0.460661, 0.460661, 0.460661, -0.320855, -0.320855, 0.338975, 0.338975, 0.338975, -0.213912, 0.064274, -0.251742, -0.251742, -0.096564, -0.096564, -0.096564, -0.096564, 0.225055, 0.069285, -0.017948, -0.017948, 0.120653, 0.120653, 0.120653, 0.096417, 0.828636, -0.14978, -0.14978, -0.149463, 0.595582, 0.595582, 0.595582, 0.231049, 0.201527, -0.08073, 0.303738, -0.263493, 0.036768, -0.191694, -0.191694, -0.140593, -0.140593, 0.176097, 0.176097, 0.176097, 0.340566, 0.340566, 0.340566, 0.083957, 0.178146, -0.089454, -0.089454, -0.029917, -0.029917, -0.015553, -0.04386, -0.04386, 0.550173, 0.197397, 0.197397, 0.423672, 0.423672, 0.107973, 0.107973, 0.107973, -0.0165, -0.0165, -0.0165, -0.070817, -0.070817, -0.070817, -0.070817, 0.098831, -0.140486, 0.540957, 0.118327, 0.118327, 0.118327, -0.333885, -0.333885, -0.333885, 0.193389, 0.193389, 0.193389, 0.194623, 0.045758, 0.16529, 0.183652, 1592e-6, 0.076139, 0.017574, 0.098551, 0.098551, 0.030694, -0.0743, 0.130777, 0.130777, -0.233176, -0.30701, 0.124766, 0.124766, -0.019915, -0.019915, -0.319499, -0.103979, -0.033166, -0.033166, -0.247499, -0.247499, -0.129237, -0.17848, 0.091575, 0.134088, -0.060232, 0.395582, 0.162731, -0.531453, -0.030463, -0.145369, -0.055081, -0.043228, -0.043228, 0.166297, 0.022106, 0.15049, 0.15049, -0.425167, -0.258263, -0.23395, -0.23395, -0.124691, -0.096089, -0.168738, -0.106533, 7709e-6, 7709e-6, 7709e-6, 0.499245, -0.044499, 0.519283, 0.34489, 0.239844, -0.516819, -0.44522, -0.38401, -0.12512, -0.188387, -0.138079, -0.080929, -0.0804, 0.044118, -0.106867, 0.317993, 0.320537, 0.346143, -0.061263, -0.061263, -0.061263, -0.176108, 0.013938, -0.136576, -0.136576, -0.019352, -0.019352, 0.036031, 0.056442, 0.028497, 0.028497, -0.043528, -0.043528, 0.069639, 0.048551, -0.220703, -0.209848, -0.042482, -0.046978, -0.046978, -0.046978, -0.216698, -0.011057, -0.011057, 0.013964, -0.234405, -0.093402, -0.086149, -0.10294, -0.221909, 0.068937, 0.076429, -0.041316, -0.041316, -2635e-6, -2635e-6, -2635e-6, 0.07908, 0.093041, -0.050168, -0.017366, -0.036517, -0.036517, 0.014795, -0.070979, 0.083911, 0.083911, 0.453314, 0.402853, -0.205538, -0.022062, -0.222795, -0.204153, -0.23395, -0.23395, -0.23395, 0.056951, 0.056951, 0.056951, 0.130065, 0.132532, 0.132532, 0.110224, 374e-5, -0.296702, -0.327419, -0.327419, -0.119565, -0.119565, -0.119565, -0.119565, -0.029041, -0.104063, -0.022457, -0.022457, -0.022457, -5552e-6, -0.033319, -0.033319, -0.033319, -6472e-6, -0.057302, -0.057302, 0.026887, 0.026887, 0.094637, 0.136412, 0.136412, -6371e-6, -6371e-6, 5567e-6, 0.033354, 0.042429, 0.301138, 0.24313, 0.177081, 0.177081, 0.026091, -0.065694, 0.134374, 0.134374, 0.134374, 0.024394, -0.040562, -0.029825, 0.388159, -0.223273, 0.020237, 0.020237, 0.020237, -862e-6, -862e-6, -862e-6, -0.048122, -0.048122, 0.282567, 0.282567, 0.250069, 0.457302, 0.457302, 0.560097, 0.560097, 0.560097, -0.020406, -0.040217, -0.076718, -0.076718, -0.155889, -0.188923, 0.045756, -0.048747, -0.019968, -0.073999, -0.046406, -0.035847, -0.035847, -0.035847, -0.250145, 0.161156, 0.095127, 0.057752, 0.057752, -0.14978, -0.149463, 0.225087, 0.225087, 0.225087, 0.046926, 0.364093, -0.195529, -0.289967, 0.140597, -0.118528, -0.118528, -0.114022, -0.114022, -0.011412, -0.011412, -0.111649, -0.083396, -0.083396, -0.032616, -0.032616, -0.032616, 0.151861, -8721e-6, 0.070736, 0.070736, 0.241851, 0.241851, 0.348878, -0.138595, -0.138595, -0.415093, 0.335743, 0.595582, 0.595582, 0.537783, 0.199538, 0.246734, 0.246734, 0.246734, -0.04513, -0.04513, -0.343644, 0.203407, -0.08073, 0.347517, 0.347517, -0.087152, 0.091153, -0.196109, -0.196109, -0.452696, -0.508188, -0.502935, -0.02732, -0.108801, -0.108801, -0.111586, -862e-6, -862e-6, 0.04858, 0.04858, 8348e-6, 8348e-6, 0.263823, -0.014325, -0.090484, -0.090484, 0.282567, 0.250069, 0.250069, -0.614983, 0.487806, -0.107803, -0.077331, -0.042925, -6042e-6, -0.039826, -0.191694, -0.191694, -0.191694, -0.126629, -0.140593, -0.140593, -1.047199, -1.030093, -1.030093, -0.070817, -0.070817, -0.897758, -1.200861, -0.110917, -0.177223, 557e-6, 557e-6, 0.046203, 0.147584, -0.089341, -0.046065, -0.046065, 0.538058, -0.081353, -0.081353, 0.584364, 0.580963, 0.048527, -0.02732, -0.02732, -0.02732, 0.160664, 0.160664, 0.176097, 0.564328, 0.158358, 0.081348, -0.133725, -0.133725, 0.331939, 0.331939, -0.096678, -0.096678, 0.340566, 0.340566, 0.340566, 0.233545, 0.233545, 0.233545, -0.092026, -0.092026, -0.092026, 0.133473, 0.063286, 0.063286, 0.184573, 0.184573, 0.184573, -0.384034, 0.274003, -0.036585, 0.016189, 0.016189, -0.089454, -0.089454, -0.099504, -0.068979, -0.068979, -0.798492, -0.021621, -0.825535, -0.825535, 0.073901, 0.073901, -0.243076, -0.1194, -0.155416, -0.155416, -0.094641, -0.094641, 0.453418, -0.029917, -0.029917, 0.469959, 0.469959, -0.033651, 0.186585, -0.149869, -0.120372, -0.04386, -0.04386, -0.076718, -0.076718, -0.076718, 0.309454, -0.139896, 0.03948, -0.08711, -0.06148, -0.038158, 0.197397, 0.197397, 0.423672, 0.423672, 0.496756, 0.068288, 0.113958, 0.113958, -0.049962, -0.037038, -0.627679, -0.54318, -0.39295, -0.348499, -0.118287, -0.118287, 1863e-6, 0.020892, -0.063699, -0.063699, -0.063699, 0.107973, 0.107973, 0.178146, -0.089454, 0.020338, 0.194493, -0.042183, -0.056114, -0.056114, 6632e-6, 6632e-6, 0.085963, 0.161028, -0.017366, -0.017366, -0.028959, -0.028959, 4278e-6, -0.022457, -0.022457, 0.015729, 0.015729, -0.021108, -0.078975, -0.048122, -0.048122, -0.040217, -0.076718, 0.094277, 0.094277, -0.038376, -0.093117, -0.032616, -0.032616, -0.032616, -0.068417, -0.068417, -0.068417, -0.135076, -0.135076, -0.035954, -0.035954, -0.251721, 0.080212, 0.080212, 0.044298, 0.044298, 0.044298, -0.152666, 0.056951, -0.187224, -0.143925, -0.084932, -0.24584, -0.23395, -0.23395, -0.02207, -0.02207, -0.0165, -0.0165, 0.241724, -0.384012, 0.333681, -0.148379, -0.148379, -0.148379, -0.214368, 0.180877, -0.100283, -0.100283, -0.395785, -0.395785, -0.364679, 0.175353, 0.175353, -0.453871, -0.453871, -0.076771, -0.076771, -0.149051, -0.126102, -0.125397, -0.187081, -0.100625, -0.100625, -0.08073, -0.08073, -0.08073, 0.033354, 0.042429, -0.088474, -0.088474, -0.088474, -0.067989, 0.343461, 0.169068, 0.150319, -0.029232, -0.013187, -0.07599, -0.013187, -0.155839, -0.124206, -0.273961, -0.448253, 0.260593, 0.260593, 0.260593, 0.209539, 0.221115, 0.221115, -0.04723, -0.144115, 0.107024, 0.107024, -0.035847, -0.035847, -0.035847, -0.053925, -0.053925, -0.070817, -0.070817, 0.261584, 0.261584, 0.261584, -0.169371, -0.169371, -0.169371, -0.169371], [0.100169, 0.100169, 0.100169, 0.100169, -0.144048, 0.206822, 0.092898, -0.032343, -0.032343, 0.082281, 0.082281, 0.082281, -0.270979, -0.31243, -0.307648, -0.01202, -0.667504, -0.172707, -0.172707, -0.572494, -0.572494, -0.083631, -0.083631, -0.083631, 0.103055, 0.117885, 0.117885, 0.054766, 0.054766, 0.020912, 0.020912, -3772e-6, 0.012295, -0.038478, -0.049506, -0.017502, -0.017502, -0.010414, -0.010414, -0.010414, 0.316807, -0.030429, -0.095479, -82e-6, 0.316139, 0.019934, 0.324395, -0.065668, 0.221874, 0.319555, 0.319555, -0.072602, -0.472745, -0.195227, -0.12135, -0.127588, -0.3382, -0.3382, 0.219802, 0.296071, 0.296071, 0.010606, 0.010606, 0.748916, 0.050841, -0.205333, -0.082382, -0.082382, -0.171841, -0.233106, 0.071523, -0.029384, 0.019794, -0.061694, -0.080095, -0.064488, -0.064383, -0.043358, 0.077422, 0.077422, 0.022077, -0.024784, 0.053587, 0.786555, -0.052128, -0.052128, -0.049876, 0.337349, 0.337349, 0.689013, 0.037502, 0.254026, -0.038058, 0.221082, 0.29908, 0.294574, 0.047211, 0.016587, 0.239029, -0.084213, -0.084213, 0.345806, 0.345806, -0.036056, -0.036056, -0.095526, -0.095526, -0.045513, -0.045513, 0.199901, 0.234857, 0.072108, 0.072108, -0.018275, -0.015638, -0.015638, -0.142797, -0.122976, -0.122976, -0.011399, -0.011399, -0.011399, 0.859002, -0.030672, 0.673294, 0.673294, -0.036046, -0.036046, 0.318695, 0.318695, 0.039071, 0.039071, 0.271043, 0.271043, -0.108741, 0.089744, -0.339925, -0.044635, -0.044635, -0.069782, -0.069782, 0.144891, 0.152186, -0.428334, -0.424983, 0.417788, -0.0708, -0.014456, 0.015814, 0.015814, -0.026924, -0.026924, -0.047173, -0.047173, -0.045667, -0.045667, -0.045667, -0.282597, -0.966374, 0.232618, 0.232618, -1.02261, -1.02261, 0.040155, 0.040155, -0.171457, -0.171457, -0.140007, -0.140007, 0.692787, -0.011872, -0.011872, 0.303232, 0.303232, -0.018389, -0.018389, 0.896484, 0.737078, 0.282508, -0.011726, -0.044189, -0.044189, 0.078714, 0.037438, 0.198297, 0.198297, 0.305685, 0.071016, 0.124471, -0.023109, -0.023109, 0.385714, -0.08962, 0.428202, -0.014363, -0.014363, -0.185082, -0.130719, -0.09111, -0.047331, 0.01741, 0.059588, -0.070375, -0.057091, -0.018228, -0.037788, -0.246205, -0.286072, -0.014895, -0.077, -0.077, 267e-5, 267e-5, -0.146706, -0.094771, -0.092944, -0.119791, -0.119791, -0.018383, -0.018383, -0.245434, -0.307945, -0.307945, 0.114405, 0.114405, -1.060767, 0.29115, -0.097468, -0.097468, -0.097468, 0.271008, 0.271008, 0.308693, -0.030353, -1.257484, -1.257484, -1.279015, 0.375203, -0.376136, -0.011466, -0.011466, -0.378523, -0.378523, 0.260085, 0.225153, 0.187119, 0.187119, -8411e-6, -8411e-6, -8411e-6, -0.13625, -0.13625, -0.13625, 0.211373, -0.036037, -0.036037, -0.044608, -0.044608, 0.278316, 0.278316, 0.171168, -0.038018, -0.376349, -0.376349, 0.154504, 0.154504, 0.267912, 0.267912, 0.303011, 0.1699, 0.1699, 0.183105, 0.183105, -0.084446, -0.084446, -0.084446, 0.210158, 0.210158, 0.210158, 0.639787, 0.246302, -0.058665, -0.058665, 0.079412, 0.079412, 0.48362, 0.492877, -0.013428, 0.076944, -0.253239, -0.253239, 0.090292, 0.070708, -0.025618, -0.029082, -0.029082, -0.029187, -0.029187, -0.029187, 0.364185, 0.255288, 0.255288, 0.020912, 0.020912, -0.010616, -0.010616, 0.165992, 0.165992, 0.049256, -0.032936, -0.029428, 0.464339, 0.464339, 0.464339, 0.181737, 0.081937, 0.081937, 0.081937, 0.130518, -13e-6, -13e-6, -0.218171, -0.258527, -0.097541, 558e-5, 0.027199, 0.027199, 0.149901, -0.02158, 0.414761, 0.419337, 0.058739, 0.058739, 0.142429, -0.07065, -0.025517, -0.025517, -0.025517, -0.044653, -0.044653, -0.044653, -0.141801, -0.70043, -0.941809, -0.218662, -0.912267, -0.11403, -0.100522, -0.032213, -0.024251, -0.021717, -0.047357, -0.047357, -0.047357, 0.641508, 0.603338, 0.603338, 1712e-6, 1712e-6, 0.055346, 0.069711, -1.059485, -0.045321, -0.017089, -0.017089, -0.061315, -0.061315, -0.735072, 0.051599, -0.783272, -0.073161, 0.365108, 0.012058, 0.438277, 0.304183, 0.31522, 0.225166, -0.028096, 0.272849, -0.05071, -0.05071, -1.15482, -1.13154, 0.210285, 0.210285, -0.176722, -0.176722, -0.023919, -0.023919, 0.286185, -0.015325, -7394e-6, 0.319555, -0.037385, -0.026746, -0.014499, -0.409138, -0.404612, -0.080137, -8585e-6, -0.074991, -0.095094, -0.095094, -0.03631, -0.03631, -0.413585, -0.404629, -0.404629, -0.036012, -0.08871, -0.08871, -0.197665, -0.08965, -0.038024, -0.027273, -0.044719, -0.014366, -0.014366, -0.080072, -0.080072, -0.175634, -0.078667, -0.078667, -0.057768, -0.057768, 0.055719, -0.395792, -0.154791, -0.154791, -0.615524, -0.615524, -0.055959, -0.055959, 0.281535, 0.155106, 0.190558, -0.054329, -0.054329, -0.076701, -0.064226, 0.020912, 0.020912, 0.020912, 0.085294, 0.051598, 0.051598, 0.101495, 0.101495, -0.086859, -0.086859, -0.033645, -0.033645, 0.435815, 0.362441, -0.013249, -0.013249, 0.364693, 0.364693, 0.017522, 0.017522, 0.072475, 0.202558, 0.202558, -0.021717, -0.021717, -0.03314, -0.03314, -0.088778, 0.035578, -0.020501, -0.020501, -0.041922, -0.041922, 0.045781, 0.065791, -0.030216, 0.097653, 0.097653, -0.363972, -0.048428, -0.076207, -0.299414, 0.136292, 0.136292, -0.157005, -0.056932, -0.056932, 0.078559, 0.078559, 0.080177, 0.052274, 0.034741, -0.266402, 0.168429, -0.076487, -0.06507, -0.219681, -0.024147, 0.151547, 0.17258, 0.048442, 0.048442, 0.01507, -0.162014, 0.282601, -0.077385, 0.013269, 0.101495, 0.101495, 0.053715, -0.057516, -0.057516, -0.062223, -0.046535, -0.046535, 0.179544, -0.011523, -0.075955, -0.075955, -0.192932, -0.141703, -0.093457, -0.093457, 0.406287, 0.406287, -0.100637, -0.05968, -0.022857, -0.022857, -0.182275, -0.123595, -0.123595, -0.070705, -0.070705, 0.418701, 0.426611, 0.426611, -0.101632, -0.101632, -0.101632, 0.546, 0.437572, 0.449519, 0.449519, 0.056693, 0.056693, 0.070455, 0.228881, 0.232913, 0.232913, 7469e-6, 0.235699, 0.364307, 0.364307, 0.127928, 0.227555, 5606e-6, -0.13906, -0.040779, -0.109683, -0.034195, -0.034195, -1239e-6, -1239e-6, -6915e-6, -0.058105, 0.056311, -0.205148, 0.199548, 0.219311, -0.160566, -0.212867, 0.03325, -0.067554, 0.16856, 0.025069, 0.053494, -0.036654, -0.05596, -0.026958, -0.290624, -0.330745, -0.046615, -0.10173, 0.03982, 0.280514, -0.023052, -0.202653, -0.045874, -0.051533, -0.104114, 0.049165, -0.020349, -0.033559, -0.033559, 0.028384, -0.049533, -0.35825, -0.298986, -0.298986, 0.144082, 0.06637, 0.06637, 0.091681, 0.109317, 0.035795, -0.021949, -0.021949, 0.061303, 0.243845, -0.052763, -0.04158, -0.037268, -0.048387, 0.198405, 35e-5, 35e-5, 0.341049, 0.341049, 0.256564, 0.144541, 0.167962, -0.084676, -0.142335, -0.142335, -0.073275, -0.073275, 0.320699, 0.277684, 0.084959, -0.172088, -0.171124, -3438e-6, -0.204185, 0.134091, 0.134091, -0.078104, -0.078104, 0.132563, -0.037506, -0.093825, 0.291095, 0.278064, 0.278064, -0.531749, -0.531749, 0.038801, 0.038801, -0.030672, 0.159704, 0.159704, 0.159704, 0.563014, 0.400949, 0.400949, 0.331263, 0.331263, -0.026281, -0.026281, -0.168734, 0.018495, 0.085279, 0.085279, -0.016011, -0.016011, -0.046003, -0.046003, -0.113211, -0.12471, -5185e-6, 0.321018, 0.270111, -0.100484, -0.100484, -0.12578, -0.12578, -0.12578, -0.116259, 9135e-6, 0.207696, -0.11671, 0.060284, -0.031099, -0.014454, -0.023525, 0.268698, 0.268698, 0.099241, 0.099241, -0.080654, -0.080654, -0.220391, -0.149356, -0.031663, -0.139841, -0.145809, -0.132451, -0.026565, 0.133071, 0.150253, -0.028118, -0.158865, -0.158865, 0.034596, 0.034596, -0.152977, -0.100412, -0.06677, -0.204385, -0.14886, -0.057966, -0.018255, -0.024228, 0.042256, -0.099512, -0.161713, 0.051785, 0.195903, 0.195903, -0.100581, -0.054386, -0.061315, 0.308241, 0.308241, -0.040976, -0.040976, -0.040976, -0.076171, -0.111943, -0.111943, -0.112839, -0.112839, 0.113303, 0.113303, -0.330602, -0.130399, -0.130399, -0.050828, -0.050828, -0.061897, -0.061897, -0.012895, -7485e-6, -0.18428, -0.05583, -0.149397, -0.052385, -0.052385, 0.273819, 0.273819, 0.273819, 0.075973, -0.107689, -0.214477, -0.214477, -0.042687, -0.042687, 0.482137, 0.482137, -0.214109, -0.214109, -0.017924, -0.037695, -2978e-6, -0.120005, 0.587771, -0.049232, -0.049232, 1.004559, 0.949395, 0.186049, 0.499534, 0.499534, -0.099021, -0.099021, -0.660772, -6804e-6, -0.100593, -0.05071, -0.066519, -0.106932, -0.070524, -0.594478, -0.064467, -0.064467, -0.064467, 5029e-6, 0.08279, 0.08279, -0.128982, -0.065704, -0.065704, -0.081628, -0.07888, -0.114602, -0.07091, 0.015399, 0.015399, -0.10133, -0.05972, -0.05216, -0.133106, -0.133106, -0.047045, -0.016415, -0.04058, -0.05529, -0.076963, -0.076963, -0.15133, -0.15133, 0.116432, 0.116432, -0.09859, -0.09859, -0.09859, 0.836105, -0.288231, -0.288231, -0.288231, 0.07045, 0.07045, 0.07045, 0.066732, 0.066732, -0.064738, -0.064738, -0.049769, -0.26141, -0.333828, -0.333828, 1.074597, 1.396932, 1.396932, 0.068595, 0.068595, -0.105373, -0.105373, -0.106024, -0.062916, -0.017051, -0.017051, -0.017051, -997e-5, -0.033427, -0.033427, 0.066732, 0.066732, -0.043868, -0.043868, -0.043868, -0.043868, 0.511036, 0.439445, 0.036926, 0.036926, 0.462598, 0.462598, 0.207757, 0.207757, 0.153299, 0.227521, -0.037902, -0.037902, 0.326482, 0.326482, -0.095169, -0.095169, -0.095169, -0.102185, -0.125852, 1161e-6, 0.029514, 0.024455, 0.024455, 0.280345, 0.281116, 0.012133, 0.396646, 0.396646, 0.302473, 0.309618, 0.309618, 0.309618, 0.100169, 0.100169, 0.100169, 0.100169, 0.100169, 0.100169, 0.100169, 0.100169, 0.100169, 0.100169, 0.100169, -0.032167, 9988e-6, -0.020501, -0.020501, 0.033465, 0.033465, 0.167422, 0.220059, 0.163131, 0.210285, -0.044635, 0.086262, -0.035922, -0.017523, -0.017523, -0.017523, -0.032343, -0.032343, -0.032343, 0.085279, 0.085279, 0.085279, -0.019648, -0.019648, 0.154597, 0.077734, 0.077734, 0.077734, -0.082226, -8411e-6, -0.082382, -0.082382, -1.044928, -0.309932, -0.374069, 0.183305, 0.183305, -0.01202, -0.01202, -0.029187, -0.029187, -0.029187, -0.294618, -0.461654, 0.074637, -0.011239, 0.21143, -0.010274, -0.023919, 0.310062, -0.011872, -0.011872, -0.011872, -0.912267, -0.912267, -0.912267, 0.048861, -0.180816, 0.028984, -0.104492, 0.194206, 0.194206, -0.458935, -0.011496, 0.207696, 0.207696, -0.041922, -0.041922, -0.172707, -0.172707, -0.420257, 0.227555, -0.572494, -0.572494, -0.245746, -0.034286, -0.308505, -0.308505, -0.060268, -0.060268, 0.071523, 0.071523, 0.071523, 0.039367, -3287e-6, 0.22524, 0.192807, 0.192807, 0.075687, 0.029757, -0.189442, -0.189442, -0.189442, 0.211948, -0.238957, -0.238957, 0.482137, 0.482137, -0.061694, -0.061694, -0.061694, -0.748268, 0.20355, -0.017657, -0.017657, -0.017657, -0.191399, -0.239911, -0.239911, -1.291843, -1.162036, -0.042352, -0.042352, -0.310663, -0.310663, -0.120405, -0.120405, 0.716242, 0.534472, 0.288188, 0.288188, 0.024073, 0.024073, -0.066519, -0.066519, 0.202539, -0.165742, -0.098281, 0.434046, 0.434046, 0.434046, -0.068519, -0.045667, -0.045667, -0.028884, -0.028884, 0.188412, -0.079965, 0.233627, -0.132403, -0.087581, 0.016507, 0.016507, 0.127813, 0.127813, -0.034726, -0.034726, 0.054766, 0.054766, 0.054766, -0.016011, -0.016011, -0.016011, 0.210285, 0.210285, 0.210285, 0.08243, 0.059588, 0.059588, 0.039954, 0.020912, 0.020912, 0.036926, 0.036926, -0.031454, 6764e-6, -0.038478, -0.038478, -0.325909, 0.177674, 0.479793, 0.031313, -0.035043, -0.035043, 0.570667, 0.253954, 0.427881, -0.036654, -0.036654, -0.074231, -0.022259, -0.059456, 0.051599, 0.051599, -0.809016, -0.808022, -0.808022, -0.01245, -0.107464, -0.107464, -0.131652, -0.131652, -0.073161, -0.073161, -0.06626, -0.06626, 0.282601, 0.282601, -0.418003, -0.418003, -0.418003, -0.016415, -0.016415, -0.354309, -0.354309, -0.354309, 0.073152, 0.076944, -0.623817, -0.672155, -0.011466, -0.011466, 0.078559, 0.078559, 0.261447, 0.146557, 0.145174, -0.071588, 0.020669, 0.020669, -0.106932, -0.106932, 0.433086, 0.433086, -0.055959, -0.055959, -0.033692, -0.033692, -0.217757, -0.214109, -0.214109, 0.166725, 0.046826, 0.187119, 0.187119, -0.03372, -0.03372, -0.032213, -0.032213, -0.032213, 0.367721, -9628e-6, -9628e-6, 0.438277, 0.438277, -0.107355, 0.510065, 0.623919, 0.318016, 0.268698, 0.116088, 0.059588, 0.262847, 0.277684, 0.277684, -0.032293, -0.150052, -0.055338, -0.028414, -0.013454, 0.077103, -82e-6, 0.102021, 0.881554, 0.30703, 1.313402, 1.315947, -294e-5, 0.010811, 0.010158, 0.019934, 0.363639, 0.429303, -0.03098, -0.042529, -0.034195, -0.034195, -0.017139, -0.011052, 0.08279, 0.08279, 0.08279, -0.750268, -0.750268, -0.750268, 0.402469, 0.426611, 0.426611, 0.139503, 0.361084, 0.387163, -0.453857, -0.452509, 0.31522, 0.31522, 0.061814, -0.043358, 0.152186, 0.289688, 0.111954, 0.111954, 0.232913, 0.232913, -0.345202, -0.163967, -0.15405, -0.052128, 0.032718, 0.077422, -0.055477, 0.094569, 0.097802, -0.184473, -0.184473, -0.047228, 0.046159, 0.034657, 0.034657, 0.034657, -0.054329, -0.054329, -0.054329, -0.253239, -0.253239, -0.253239, 0.4347, 0.030221, -0.037827, 0.170772, -0.07955, 0.034653, -0.028681, -0.139601, -0.093457, -0.093457, 0.087194, -0.048753, -0.08765, -0.071143, -0.024784, 0.229029, 0.319555, 0.319555, 0.102099, -0.090736, 0.168429, 0.168429, -0.019282, -0.047158, 0.035491, 0.319555, 0.319555, 0.625257, 0.625257, 0.576429, 0.120962, 0.551439, 0.272849, 0.272849, -1239e-6, -1239e-6, -0.151223, -0.013563, -0.124543, -0.124543, -0.025618, -0.025618, -0.177617, -0.193418, -0.149933, -0.067368, -0.109035, -0.064123, -0.058105, 0.330967, 0.215504, 0.022371, 0.022371, 0.030416, -0.029082, -0.029082, -0.127737, -0.124809, 0.394007, 0.394007, -0.130719, -0.130719, -0.130719, 1166e-6, -0.031831, -0.031831, -0.349624, -0.299414, -8893e-6, -0.197042, -0.147347, -0.093457, -0.093457, 0.136687, -0.23015, -0.5096, -0.095585, -0.012657, -0.012657, 0.080512, 0.11753, -0.049253, -0.064226, -0.064226, -0.12135, -0.11959, -0.430825, -0.430825, -0.127588, -0.127588, 0.202573, 0.148524, 0.112987, 0.154504, 0.154504, 0.426525, -0.017206, -0.017206, -0.072961, 0.173998, 0.173998, 0.379192, 0.379192, 0.649173, 0.649173, 0.649173, -0.08409, -0.08409, -0.08409, -0.382753, -0.382753, -0.3382, -0.072037, 0.465545, 0.226462, 0.296071, 0.296071, 0.296071, 0.121388, 0.010606, 0.169117, -0.075426, -0.056955, -0.056955, -0.050634, -0.050634, 0.031099, -0.057031, 0.049507, 0.061742, -0.025052, -0.020861, 0.137039, -0.392041, 0.023746, -0.082226, -0.082226, -8411e-6, -0.082382, -5084e-6, 0.207696, 0.207696, -0.233345, -0.308505, 0.071523, 0.071523, -0.400186, -0.321536, 0.021887, -0.05382, 0.075687, -0.181555, -0.181555, -0.061694, -0.061694, -0.188135, -0.188135, -0.239911, -0.089572, -0.074231, -0.074231, -0.024809, 0.210285, -0.113496, -0.073777, -0.049851, -0.043358, -0.043358, 0.077422, 0.077422, 0.077422, -0.08037, 0.144258, -0.024784, -0.024784, -0.035922, -0.014153, -0.025633, -0.134062, -0.013563, -0.124543, -0.066053, -0.012657, -0.012657, -0.025052, -0.025052, -0.025052, 0.443712, -0.052128, -0.052128, -0.052128, -0.14513, -0.017523, -0.134547, -0.134547, 0.337349, 0.337349, 0.337349, 0.519073, -0.093457, -0.052128, -0.052128, -0.128268, 0.127376, -0.027207, -0.238957, 0.254026, 0.254026, -0.038058, -0.038058, 0.221082, 0.25783, 0.29908, 0.304317, 0.294574, 0.294574, 0.047211, 0.016587, 0.016587, 0.311426, -0.084213, -0.084213, -0.084213, 0.077237, 0.051598, 0.412743, 0.412743, 0.412743, 0.042453, -0.036056, -0.036056, 0.101495, 0.101495, -0.05852, -0.05852, -0.05852, -0.038169, -0.05852, 0.050148, -0.095526, -0.045513, -0.045513, 0.199901, 0.234857, 0.234857, 0.072108, 0.072108, 0.072108, -0.132021, -0.132021, -0.123861, -0.118523, -0.012788, -0.018275, -0.015638, -0.015638, -0.015638, 0.053686, -0.05972, -0.05972, 0.169117, 0.169117, 0.169117, -0.142797, -0.122976, -0.122976, -0.122976, -0.040216, -0.032343, -0.032343, -0.032343, -0.011399, -0.011399, 0.085279, 0.085279, 0.085279, 0.810902, 0.028846, 0.712649, 0.060284, 0.060284, 0.709289, 0.076967, 0.173998, 0.886846, -0.036046, -0.036046, -0.036046, 0.29105, 0.29105, 0.318695, -0.01394, 0.039071, 0.039071, 0.039071, 0.197827, -0.066305, 0.271043, 0.271043, 0.457406, -0.028056, -0.044635, -0.044635, -0.044635, -0.069782, -0.069782, -0.069782, 0.383946, 0.277684, 0.214064, 0.152186, 0.152186, 0.07045, 0.07045, 0.07045, 0.093289, 0.049203, 0.14096, -0.139601, -0.434167, -0.430825, -0.430825, 0.13791, -0.010531, -0.076925, -0.023525, -0.023525, -0.023525, -0.1911, -0.143198, -0.143198, -0.143198, -0.04567, 0.089365, -0.094174, -8411e-6, -0.082382, -0.082382, -0.082382, 0.022578, 0.015814, 0.015814, 0.015814, -0.026924, -0.026924, -0.026924, 0.132035, 0.114405, 0.114405, -0.026924, -0.026924, -0.047173, -0.047173, -0.047173, -0.020346, -0.020346, 0.317214, 0.202558, 0.219311, 0.219311, 0.219311, -0.045667, -0.045667, -0.045667, -0.143669, 0.282103, -0.511121, 0.194206, 0.194206, 0.194206, -0.094969, -0.084507, -0.018153, -0.018153, -0.024916, -0.013454, -0.047827, -0.070285, 0.010526, 0.010526, 0.218021, 0.218021, -0.01202, 0.232618, 0.758608, -1.02261, 1.39097, 0.035546, 1.396932, -0.058468, -0.058468, -0.030141, -0.149765, -0.069782, 0.105872, 0.105872, -0.171457, -0.195711, 0.035491, -0.192524, -0.144213, -0.110339, -0.049253, -8411e-6, -8411e-6, -8411e-6, -8411e-6, 0.118409, 0.202273, -0.011872, -0.011872, -0.011872, 0.303232, 0.303232, 0.303232, -0.018389, -0.018389, -0.018389, -0.558062, -0.787118, 0.268698, 0.268698, -0.021757, -0.021757, 4665e-6, -0.04591, 0.925891, 0.737078, 0.737078, 0.282508, 0.282508, -0.011726, -0.011726, -0.044189, -0.044189, -0.044189, -0.167336, -0.344285, 0.154948, 0.198297, 0.198297, -0.014499, -0.014499, 0.305685, 0.071016, -0.012657, 0.124471, 0.124471, -0.023109, -0.023109, -0.023109, 0.385714, -0.08962, -0.08962, 0.428202, 0.428202, -0.014363, -0.014363, -0.014363, -0.185082, -0.130719, -0.130719, -0.021384, -0.05961, -0.011239, -0.047331, -0.030291, 0.01741, 0.059588, 0.059588, -0.070375, -0.057091, -0.048428, -0.018228, -0.018228, 0.064144, -0.014366, -0.014366, 0.047756, 0.162408, 0.21143, -0.010274, -0.023919, -0.023919, 0.310062, 0.325775, 0.016268, -0.246205, -0.286072, -0.286072, -0.127956, -0.119126, -0.077, -0.077, -0.077, 267e-5, 267e-5, 267e-5, 0.020912, 0.020912, -0.016041, -0.011872, -0.011872, -0.011872, -0.146706, -0.094771, -0.092944, -0.092944, -0.119791, -0.119791, -0.119791, -0.018383, -0.018383, -0.018383, -0.245434, -0.307945, -0.307945, -0.248953, -0.104492, 0.114405, 0.114405, 0.114405, 0.101495, 0.101495, 0.744821, 0.226551, 0.226551, 0.639254, 0.729419, -0.143198, -0.143198, -0.02943, -0.02943, 0.1699, 0.1699, 0.1699, -0.088359, -0.088359, -0.912267, -0.912267, -0.912267, -0.693527, -0.06626, -0.416243, -0.378799, 0.100169, 0.100169, 0.100169, 0.100169, 0.237069, -0.037264, -0.029187, -0.029187, -0.011872, -0.011872, 0.210285, 0.210285, 0.210285, 0.107712, 0.153299, 0.207696, 0.207696, 0.207696, -0.138958, -0.11671, -0.11671, -0.052128, -0.052128, 0.103061, 0.051598, 0.051598, 1737e-6, 0.060284, 0.060284, -0.066305, -0.066305, -0.064122, -0.014454, -0.014454, -0.014454, -0.04808, -0.023525, -0.023525, -0.020346, -0.020346, 0.175525, -8411e-6, -8411e-6, -8411e-6, 0.268698, 0.268698, 0.268698, -0.119126, -0.119126, -0.119126, 0.050731, -0.143198, -0.143198, 0.1699, 0.1699, -0.09093, -8411e-6, -8411e-6, -8411e-6, -0.056932, -0.047883, -0.047883, -0.122976, -0.122976, -0.122976, -0.122976, 0.196252, 0.308693, 0.308693, 0.308693, 0.144089, 0.101495, 0.101495, 0.099241, 0.099241, -0.180344, -0.180344, -0.180344, -0.100616, -0.014252, -0.091812, -0.023919, -0.023919, -0.080654, -0.080654, -0.253839, -0.159462, -0.12024, -0.208514, -0.208514, -0.060991, -0.060991, -0.025966, -0.025966, -0.034892, -0.031663, -0.031663, -0.139841, -0.139841, -0.139841, -0.012788, -0.012788, -0.012788, 0.06647, 0.198557, -0.080072, -0.080072, -0.030353, -0.030353, -0.030353, 0.149443, 0.095743, -0.276423, -0.077083, -0.077083, -0.01319, -0.01319, 0.078559, 0.078559, -0.019759, -0.019759, -0.259141, -0.081704, -0.115371, -0.130719, -0.030467, -0.029783, 0.319274, 0.308693, 0.308693, -0.030353, -0.030353, 0.075275, 0.075275, 0.045875, -7394e-6, -7394e-6, -7394e-6, 0.125436, 0.274419, 0.274419, -0.134547, -0.080278, -0.099369, 0.219311, 0.219311, -0.026565, -0.026565, -0.454717, -0.523484, 0.879146, -1.279015, -1.279015, 0.407697, 0.422273, 0.073727, -0.026746, -0.026746, -0.182571, -0.060989, -0.020861, -0.182493, -0.182493, 0.034768, 0.050148, -0.01394, -0.01394, 0.102974, 0.078193, 0.150253, -0.078104, -0.028139, 0.186049, 0.165528, 0.165528, 0.051804, 0.051804, -0.143097, -0.032457, -0.175145, -0.02062, -0.164348, -0.014499, -0.014499, -0.358592, -0.173685, -0.091658, -0.028096, -0.023847, -0.023847, -0.095422, -0.095422, 0.168429, 0.168429, -0.050634, -0.050634, -0.060357, -0.99833, -0.496917, -0.499196, 0.194206, -0.131074, -0.069782, -0.783272, -0.783272, 0.101495, 0.101495, 0.160013, 0.1722, 0.183105, 0.04843, 0.249408, -0.03197, 0.433626, 0.304947, 0.286057, -0.226267, -0.101992, -0.074677, 2437e-6, -0.086938, 0.373933, 0.373933, -0.182141, -0.162491, -0.03404, -0.128191, -0.128191, -4162e-6, -0.025185, 0.035546, -0.232755, -0.1914, -0.158865, -0.06507, -0.06507, -0.234951, -0.219681, -0.219681, -0.036654, -0.036654, -0.087327, -0.046079, -0.046079, 0.38275, -0.305726, 0.486688, 0.499534, -0.021949, -0.05596, -0.05596, 0.25678, -0.079426, 0.337349, -0.026958, -0.026958, -0.026958, -0.03345, -0.375776, -0.350719, -0.41747, -0.41747, 267e-5, 267e-5, 0.049487, -0.018389, -0.06882, -0.049902, -0.115855, -0.777067, 0.241153, 0.099241, 0.17258, 0.17258, -0.052128, -0.052128, -0.018363, -8585e-6, 0.183105, 0.183105, -0.332419, -0.326573, -0.188135, -0.176265, -0.100593, -0.100593, -0.100593, -0.01897, 0.021994, 0.261337, 0.261337, 0.268698, 0.207344, 0.092142, 0.127376, 0.067973, -6011e-6, -6011e-6, 0.108403, 0.154504, -0.027207, -0.027207, -0.238957, -0.238957, 0.162923, -0.120339, -0.067565, 0.254026, 0.254026, -0.10664, -0.102128, -0.066519, -0.021757, -0.21475, -0.106932, -0.106932, -0.038058, -0.038058, -0.109402, -0.10173, 0.028823, 0.064343, -0.014078, 0.077764, -0.027605, -0.027605, 0.260593, 0.280514, 0.280514, -0.04591, -0.04591, 0.141414, 0.25783, 0.25783, -0.066305, -0.066305, -0.067085, -0.023052, 0.108338, 0.03045, 0.047021, 0.058479, 0.103182, 0.103182, -0.575844, -0.039649, -0.039649, -0.56963, -0.561112, -0.098943, -0.084098, -0.084098, -0.021212, 0.294574, 0.294574, 0.294574, 0.639537, 0.010168, 0.643154, 0.737078, 0.737078, -0.104114, -0.104114, -0.037506, -0.037506, -0.037506, -0.072064, -0.021949, -0.021949, -0.029786, 0.042708, -0.084098, 0.050474, -0.100412, 0.282508, 0.282508, -0.052763, -0.052763, -0.011726, -0.011726, -0.011726, 0.291095, 0.291095, 0.291095, 0.172485, 0.172485, 0.172485, 0.114405, 0.114405, 0.114405, -0.074428, -0.074428, -0.074428, -0.318209, -0.258044, -0.025526, -0.044189, -0.044189, -0.131819, -0.057966, -0.057966, -0.092249, -0.018255, -0.018255, -0.107206, -0.097541, -0.047883, -0.024228, -0.024228, -0.024228, 0.226524, -0.03631, -0.03631, -0.03631, 0.278064, 0.278064, 0.278064, -0.772049, -0.011466, -0.011466, -0.011466, -0.378523, -0.378523, -0.287728, -0.546664, -0.063106, -0.063106, -0.516654, -0.280192, -0.052659, -0.074909, -0.033645, -0.033645, -0.033645, -0.22949, 0.135737, 0.187119, 0.187119, 0.187119, -0.079438, -0.079438, 0.282326, -8411e-6, -8411e-6, -8411e-6, -0.052763, -0.052763, -0.052763, -0.232684, -0.13625, -0.13625, -0.13625, -0.122976, -0.122976, -0.122976, -0.038024, -0.038024, -0.038024, 0.185539, 0.02042, -0.036037, -0.036037, -0.036037, -0.080947, -0.044608, -0.044608, 0.265512, 0.265512, 0.283518, 0.028984, -0.104492, 0.194206, 0.194206, 0.194206, 0.169368, 0.156527, 0.838839, 0.260517, -0.022857, -0.022857, -0.022857, 0.207696, 0.207696, 0.304947, 0.434046, 0.434046, -0.060149, -0.045667, 0.02548, 0.025263, -0.031426, -0.031426, 0.989625, 1.512312, -0.047845, -0.030485, -0.011992, -0.886993, -0.886993, -0.469611, -0.453857, -0.086345, -0.172707, -0.076963, -0.076963, -0.23972, -0.14815, 0.154504, 0.154504, -0.269972, -0.269972, 0.267912, 0.267912, 0.267912, -0.207631, 0.164218, 0.1699, 0.1699, 0.1699, -0.444466, -0.095422, -0.095422, -0.513854, -0.572494, 0.101495, 0.183105, 0.183105, 0.061169, 0.099241, 0.099241, -0.188575, -0.097541, -0.097541, -0.125497, -5031e-6, -0.015788, 0.010158, 0.025263, -0.031426, -0.08691, -0.082564, 0.019934, 0.019934, 0.019934, -0.213066, -0.064835, -0.125409, -0.125409, -0.086938, -0.086938, 0.373933, 0.373933, 0.373933, 0.373933, -0.081696, -0.034286, -0.421244, -0.308505, -0.308505, -0.180344, -0.180344, -0.060268, -0.060268, -0.060268, -0.103092, 9609e-6, -0.162491, -0.162491, -0.03404, -0.03404, -0.03404, 0.428202, 0.428202, 0.428202, 0.179319, 0.212803, -0.128191, -0.10056, 0.221498, -0.054386, 0.324395, -0.03098, -0.03098, -0.011239, -0.022968, -0.131996, -0.064467, -0.084446, -0.084446, 0.325802, 0.282508, 0.088256, 0.088256, 0.088256, -0.068959, -0.013249, -0.084446, -0.084446, -0.084446, 0.019934, 0.019934, 0.019934, -0.107274, -0.04158, -0.04158, -0.04158, -0.082382, -0.082382, -0.082382, -0.076952, 0.016406, -0.125409, -0.125409, -0.125409, -0.031525, -0.013744, -0.013744, -0.020608, -0.020608, 0.145883, 0.114163, 0.122911, 0.035546, 0.035546, -0.07436, -0.07436, 0.150368, 0.459557, 0.21143, 0.21143, 0.21143, 0.079412, 0.079412, 0.484159, 0.512392, 0.467509, -0.016415, -0.016415, 0.076944, 0.076944, 0.281479, 0.090955, 0.268698, 0.268698, -0.144693, 0.08279, 0.08279, -0.253239, -0.253239, -0.253239, 0.043957, 0.024423, 0.024423, -0.025618, -0.025618, 0.046325, 0.029757, 0.032249, -0.029082, -0.029082, -0.039539, -0.029187, -0.029187, -0.029187, -0.143198, -0.143198, -0.143198, 0.193344, 0.154504, 0.154504, 0.396087, 0.255288, 0.255288, 0.255288, 0.020912, 0.020912, 0.020912, 0.021965, 0.021965, -0.010616, 0.054766, 0.054766, 0.165992, 0.165992, 0.165992, -0.192464, -0.189442, -0.189442, -0.189442, -0.084531, -0.07174, -0.057516, -0.027605, -0.027605, -0.061633, -0.061633, -0.038909, -0.029428, 0.464339, 0.464339, 0.464339, 0.464339, 0.211948, -0.238957, -0.238957, -0.031149, -0.237972, 0.482137, 0.482137, -0.061694, -0.061694, -0.061694, -0.307325, -0.200013, 8436e-6, 0.198297, 0.198297, 0.198297, -0.083036, -0.078667, -0.201447, -0.07096, -0.161713, -0.161713, 3826e-6, -0.020936, -0.029619, -0.029619, 0.034657, 0.034657, -0.084213, -0.084213, -0.180344, -0.180344, -0.180344, 0.249513, -0.037902, 0.071016, -0.012657, -0.012657, 0.141915, 0.081937, 0.124471, 0.124471, -0.058319, -0.038011, -0.023109, -0.023109, 0.039221, -0.0769, -0.065704, -0.065704, -0.243199, -0.122976, -0.122976, -0.122976, -0.08871, -0.08871, -0.074909, -0.074909, 0.108588, -0.014164, 0.456916, -0.08962, -0.08962, -0.08962, 0.428202, 0.428202, 0.428202, 0.282508, 0.282508, -0.140995, -0.131652, -0.131652, 0.04346, 0.085766, -0.06315, 0.023167, -0.072006, -0.072006, -0.014363, -0.014363, 0.126565, 0.210684, 0.255288, 0.255288, -0.130719, -0.130719, -0.130719, 0.304193, 0.095946, 0.107013, 0.280514, 0.280514, -0.129387, -0.129387, -0.02497, -0.02497, -0.033559, -0.033559, -0.033559, 0.198846, -0.205877, 0.412743, 0.171628, 0.331186, -0.030291, -0.030291, 0.067973, 0.067973, 0.080364, -1.071576, -1.167972, 0.3447, 0.059588, 0.059588, -0.036056, -0.036056, -0.074891, -0.039716, -1792e-6, -0.042352, -0.042352, -0.310663, -0.310663, -0.310663, -0.120405, -0.120405, -0.120405, 0.187119, 0.187119, -0.159386, -0.407267, 0.142246, 5616e-6, 0.282601, 0.282601, -0.018045, -0.048428, -0.048428, -0.073161, -0.073161, -0.068378, -0.05852, -0.05852, -7607e-6, -7607e-6, -7607e-6, -0.072679, -0.072679, -0.072679, 0.181071, -0.063116, -0.063116, 0.30379, 0.30379, 0.020912, 0.020912, 0.020912, -0.018228, -0.018228, -0.018228, 0.368108, 0.359565, 0.166156, -0.030672, 0.196674, 0.196674, -0.014366, -0.014366, -0.118524, -0.054399, -0.049533, -0.078104, -0.078104, 0.404773, 0.404773, -13e-6, -13e-6, 0.02042, 0.015251, -0.402013, -0.012417, -0.406357, -0.128613, -0.354229, -0.097541, -0.097541, -0.166689, -0.010616, -0.162014, -0.03049, -0.03049, -0.066365, -0.066365, 0.435272, 0.027199, 0.282601, 0.282601, 0.348705, 0.348705, 0.360769, 0.288188, 0.288188, 0.052783, 0.024073, 0.024073, -0.081219, -0.158703, -0.125822, -0.029754, -0.02158, -0.081806, -0.045513, -0.045513, 0.414761, 0.419337, 0.419337, -2978e-6, -2978e-6, -2978e-6, 0.599565, 0.608142, 0.379192, 0.323736, 0.323736, -0.017554, -0.011726, -0.011726, -0.011726, -0.090355, 0.038003, -0.023919, -0.023919, -0.023919, -0.258236, 0.325775, -0.432655, -0.392607, -7607e-6, -0.072679, 0.016268, -0.038024, -0.038024, -0.038024, 0.234857, 0.234857, 0.096544, 0.13188, 0.405601, 0.072108, 0.647705, 0.319555, -0.120714, -0.028719, -0.130277, -0.130277, -0.07065, -0.07065, -0.314227, -0.053685, -0.053685, -0.286072, -0.286072, -0.066747, -0.036294, -0.035396, -0.036022, 0.326482, 0.326482, 0.482569, -0.230934, 0.535696, -0.238957, -0.238957, 0.428202, 0.691475, -0.348284, 0.165992, 0.165992, 0.379192, 0.379192, 0.061454, 0.061454, -0.034195, -0.034195, -0.034195, 0.243536, -0.025517, 0.308241, 0.308241, -0.077, -0.077, -0.077, -0.077, 0.018926, 0.018926, 0.018926, 0.020912, 267e-5, -0.044653, -0.044653, -0.044653, -0.044653, -0.721271, -0.14494, -1.001304, -0.358675, -0.356519, -0.011239, -0.912267, -0.912267, 0.301084, 0.388472, -0.137051, -0.12383, -0.032213, -0.032213, -0.033079, -0.025095, -0.021717, -0.011052, -0.011052, 0.242841, 0.255288, -0.232556, -0.020346, -0.020346, -0.020346, -0.123861, -0.118523, -0.012788, -0.012788, -0.153645, -0.153645, -0.153645, 0.359419, -0.021127, 0.380733, 0.380733, 0.380733, 0.596852, -0.195874, -0.036654, -0.036654, -0.183316, -0.183316, 0.708412, 0.708412, 0.708412, 1712e-6, 1712e-6, 1712e-6, -0.028884, -0.028884, -0.028884, 0.055346, 0.069711, 0.069711, 0.086323, 0.107341, 0.340259, -0.017089, -0.017089, -0.017089, 0.261497, 0.280514, 0.280514, -0.138943, -0.087581, -7716e-6, -7716e-6, -0.066519, -0.066519, -0.061315, -0.061315, -0.822658, 0.051599, 0.051599, -0.783272, -0.783272, -0.252382, -0.107464, -0.131652, -0.073161, 0.365108, 0.012058, 0.052771, -0.03372, 0.438277, 0.438277, 0.05038, -0.082079, 0.31522, 0.31522, -0.01394, -0.01394, -0.12747, -0.10056, 0.276453, -0.025966, -0.025966, -0.071143, -0.071143, 0.566111, 0.272849, 0.293634, -0.047661, 0.313634, 0.408145, 0.059801, -0.124809, 0.171956, -0.054386, 0.263353, 0.324395, -1.174534, -1.140917, 0.210285, 0.210285, 0.210285, -0.180344, -0.180344, -0.180344, -0.023919, -0.023919, -0.023919, 0.254152, -0.043339, -0.043339, -7394e-6, -7394e-6, 0.319555, 0.319555, -0.037385, -0.026746, -0.026746, -0.014499, -0.014499, -0.409138, -0.404612, -0.41747, 267e-5, -0.082731, -8585e-6, -8585e-6, -0.077636, -0.077636, -0.105003, -0.033559, -0.095094, -0.03631, -0.03631, -0.03631, -0.082382, -0.082382, -0.082382, -0.082382, 0.054766, 0.054766, 0.054766, 0.054766, -0.325366, -0.205877, -0.139841, -0.139841, -0.139841, 0.24222, 0.022308, 0.331186, 0.331186, -0.417845, -0.417845, -0.417845, -0.036293, -0.036293, -0.084789, -0.147347, -0.147347, -0.147347, -0.036012, -0.08871, -0.08871, -0.08871, 0.065344, 0.065344, 0.065344, 0.065344, -0.206273, -0.08965, -0.038024, -0.038024, -0.027273, -0.027273, -0.044719, -0.123595, 0.145919, -0.057982, -0.014366, -0.014366, -0.014366, -0.080072, -0.080072, -0.080072, 0.195614, 0.210285, 0.210285, 0.210285, -0.011726, -0.011726, -0.011726, 0.100756, 0.211714, 0.059588, 0.059588, 0.059588, -0.061633, -0.061633, -0.061633, -0.080072, -0.080072, 9526e-6, 0.020912, 0.020912, 0.020912, -0.030353, -0.030353, -0.030353, 0.032247, 0.036926, -0.078353, 0.047823, -0.020418, 35e-5, -0.083036, -0.083036, -0.111658, -0.011239, -0.022968, -0.022968, -0.092944, -0.092944, -0.093406, -0.038478, 0.222007, 0.222007, 0.222007, -0.286072, -0.286072, -0.286072, 0.067973, 0.080364, 0.099715, 0.100276, 0.460174, -0.154791, -0.154791, -0.154791, -0.015856, -0.010286, -0.067472, -0.059585, -6509e-6, 0.059588, 0.059588, -0.064176, -0.01319, -0.580807, -0.623043, -0.672155, 0.078559, 0.507544, 0.253954, 0.348007, 0.4556, -0.055959, -0.033692, -0.023222, 1415e-6, 0.155106, 0.155106, -0.335872, -0.335872, 0.190558, 0.190558, -0.054329, -0.054329, -0.054329, -0.252229, -0.095136, -0.155978, -0.115371, -0.059456, -0.130719, -0.130719, -0.029754, -0.029783, -0.064226, -0.064226, 0.051804, 0.051804, -0.017206, -0.017206, 0.073969, 0.051599, 0.020912, 0.020912, 0.020912, -0.65285, -0.222603, 0.051598, 0.051598, 0.051598, 0.376741, 0.308693, 0.308693, 0.101495, 0.101495, -0.030353, -0.030353, -0.030353, -0.819975, -0.808022, -0.069782, -0.783272, -0.037551, -0.128191, -0.033645, -0.033645, -0.033645, 0.31376, -0.166, -0.083036, -0.078667, -0.107464, -0.107464, -0.08871, -0.08871, -0.08871, -0.135485, -0.131652, -0.131652, 0.016936, -0.073161, -0.073161, -0.073161, 0.250622, -0.101751, 0.404773, 0.404773, 0.335697, 0.152266, -0.053685, -0.053685, -0.583045, -0.583045, -0.583045, -0.583045, -0.01593, 0.02764, -0.036037, -0.036037, -0.036037, -0.437228, -0.437228, -0.437228, -0.437228, 0.095209, 0.076944, -0.013249, -0.013249, -0.013249, 0.285468, -0.064856, 0.335608, 0.335608, 891e-5, 0.017522, 0.017522, -7394e-6, -7394e-6, 0.015399, 0.015399, 0.015399, -0.053755, -0.053755, -0.036037, -0.036037, 0.055856, 0.055856, -0.027273, -0.027273, -0.364414, -0.712428, 0.248027, 0.274419, 0.319555, -0.011466, -0.011466, 0.202558, 0.202558, 0.202558, 0.078559, 0.078559, -0.134547, -0.080278, -0.099369, -0.099369, 0.219311, 0.219311, 0.219311, -0.021717, -0.021717, -0.021717, -0.026565, -0.026565, -0.026565, -0.218763, -0.298986, -0.03314, -0.03314, 0.187119, 0.187119, -0.040637, -0.1148, 0.624557, -0.038746, -0.020501, -0.020501, -0.024174, -0.024174, -0.041922, -0.041922, -0.041922, 0.310855, 0.310855, -1.311697, -0.106932, -1.283628, -1.153406, -0.042352, -0.310663, -0.120405, 0.034235, 0.065791, 0.127813, -0.030216, -0.030216, 0.506113, 0.278316, 0.097653, 0.097653, 0.282601, 0.282601, 0.647715, 0.663065, 0.0628, 0.0628, -0.017835, -0.055959, -0.055959, -0.026746, -0.026746, -0.341006, -0.017613, -0.077724, 5453e-6, -0.299414, -0.299414, 0.034068, -0.025943, 0.136292, 0.136292, -0.418428, -0.246634, 0.017522, -0.215469, -0.05453, -5997e-6, -0.181555, -0.035349, -0.035349, -0.020861, -0.020861, -0.249599, -0.249599, -0.093457, -0.182493, -0.04441, 0.050148, 0.050148, -0.05852, -0.05852, -0.05972, -0.05972, -0.05972, -0.020172, -0.01394, -0.01394, -0.252166, -0.056932, -0.056932, -0.047883, 0.070554, 0.078559, 0.078559, 0.080177, 0.052274, 0.068283, 0.034741, -0.010566, -0.327178, -0.092944, 0.168429, 0.168429, -0.076487, -0.09667, -0.172632, -0.14972, 0.373933, -0.047723, 0.016451, -0.06507, -0.06507, -0.219681, -0.219681, -0.036253, -0.024147, 0.13033, 0.17258, 0.17258, 0.240659, 0.29063, -0.101505, -0.101505, 0.220648, 0.187119, 0.187119, 0.101408, 0.075749, 0.150253, 0.150253, -0.078104, -0.078104, -0.162014, -0.162014, 0.264875, 0.282601, -0.102024, -0.102024, 0.04515, -0.03372, 0.077764, 0.077764, -0.028302, -0.028302, -0.028302, -0.028302, 0.450996, 0.464339, -0.022863, -0.022863, -0.022863, -0.115638, -0.115638, -0.115638, -0.115638, -0.063681, 0.101495, 0.101495, 0.101495, 0.053715, -0.07174, -0.07174, -0.07174, -0.123595, -0.123595, 0.469229, 0.073097, -9628e-6, -5185e-6, -0.076139, -0.076139, 0.165528, 0.229777, -0.066574, 0.249007, 0.30379, 0.30379, 0.051804, 0.051804, 0.051804, -0.019342, -7394e-6, -7394e-6, 0.424722, -0.013744, 0.438277, 0.438277, 0.020912, 0.020912, 0.020912, -0.251995, -0.062078, -0.175145, -0.02062, -0.164348, -0.159896, -958e-5, -0.019875, -0.014499, -0.014499, 0.014678, 0.014678, -0.059585, -0.020608, -0.020608, -0.020608, -0.090324, 0.636336, 0.649716, 0.631993, -0.075955, -0.075955, -0.075955, -0.023847, -0.023847, -0.023847, -0.095422, -0.095422, 0.146557, 0.09693, 0.09693, 0.323736, 0.323736, -0.196586, -0.145702, -0.145702, 0.057231, -0.053841, 0.120962, 0.120962, 0.249406, 0.196674, -0.093457, -0.093457, 0.168429, 0.168429, 0.388385, 0.388385, -0.014366, 0.406287, -0.100637, -0.050634, -0.050634, -0.050634, 0.422303, 0.277684, 0.277684, 0.277684, 0.021779, 0.219311, 0.219311, 0.219311, 0.539812, -0.207027, 1.036391, -0.507404, 0.194206, 0.194206, -0.049533, -0.018153, -0.024916, -0.013454, -0.134913, -0.131074, 1.39097, 1.39097, -0.082449, -0.069782, -0.778888, -0.809188, -0.787118, -0.021757, 0.077103, -82e-6, 0.102021, 0.102021, 0.101495, 0.101495, -0.103953, -0.088359, -0.088359, 0.410462, 0.301522, 0.195435, 0.183105, 0.183105, 0.04843, 0.04843, -0.033254, -0.038024, -0.038024, -0.038024, -13e-6, 0.02042, 0.015251, 0.015251, 0.396328, 0.162063, 1.040227, -0.022857, -0.022857, 0.304947, 0.434046, -0.060149, 1.18498, 1.470183, -0.886993, -0.366698, -0.14815, -0.269972, -0.352865, -0.101992, -0.095422, -0.084792, -0.097541, -0.097541, -0.125497, -5031e-6, -0.015788, 0.010158, -0.08691, 0.019934, 0.019934, -0.213066, -0.064835, -0.125409, -0.086938, 0.373933, 0.373933, 0.373933, -0.118805, -0.103092, 9609e-6, -0.162491, -0.03404, -0.03404, 0.179319, 0.212803, -0.128191, 0.221498, -0.03098, -0.03098, 0.088256, 0.088256, 0.088256, 0.056988, 0.068595, -0.031525, -0.013744, -0.020608, 0.035546, 0.035546, 0.484822, 0.190572, 0.244631, -0.030353, 0.280514, 0.280514, 0.282601, 0.282601, 0.282601, 0.131887, 0.163621, -0.034683, -0.086405, -0.06507, -0.034195, -0.034195, -0.251321, -0.228924, -0.219681, -0.219681, -0.011052, -0.041391, -0.036654, -0.036654, 0.319051, 0.288188, 0.288188, 0.288188, 0.08279, 0.08279, 0.433078, 0.449519, 0.449519, 0.449519, -0.669589, -0.693644, -0.693644, -0.693644, -0.182275, -0.123595, -0.123595, -0.123595, -0.070705, -0.070705, 0.261728, 0.38641, 0.426611, -0.046079, -0.046079, -0.027273, -0.027273, -0.027273, 0.156787, -0.305726, 0.497017, -0.125822, -0.029754, -0.029754, 0.387163, 0.387163, -0.123595, -0.123595, 0.499534, 0.499534, -0.021949, -0.021949, 0.107488, 0.198557, 0.198557, -0.055608, -0.41634, -0.452509, 0.033774, -0.106446, -0.044608, -0.044608, -0.044608, 0.277211, -0.047173, 0.31522, 0.31522, -0.057982, -0.057982, -0.030167, 0.05641, -0.043358, -0.079426, -0.079426, 0.042545, 0.042545, 0.152186, 0.318565, 0.426611, 0.426611, 0.426611, -0.045513, -0.045513, -0.026958, -0.026958, -0.026958, 0.414761, 0.419337, 0.419337, 0.379192, 0.067868, -0.623745, -0.766494, -0.765031, 0.225045, 0.232913, -0.034072, -0.073701, -0.111943, -0.111943, 0.138635, 0.015814, 0.015814, 0.101495, 0.101495, 0.101495, 0.169117, 0.169117, 0.169117, -0.026924, -0.026924, -0.026924, -0.026924, 0.346632, 0.138063, 0.092599, 0.236674, 0.243845, 0.243845, -0.065459, -0.052763, -0.052763, -0.052763, -0.116037, -0.084446, -0.084446, -0.084446, -0.013249, -0.013249, -0.04158, -0.04158, -0.04158, -0.096469, -0.07174, -0.07174, -0.057516, -0.027605, 0.0328, 0.037468, 0.06637, 0.276799, 0.117699, 0.335608, 0.335608, 0.335608, -0.092944, -0.092944, -0.092944, -0.042342, -0.05972, -0.036037, -0.036037, -0.036037, -3413e-6, 0.015399, 0.015399, 422e-5, 0.309618, -0.042972, 0.017522, 0.017522, -0.05972, -0.05972, -0.101505, -0.101505, -0.101505, -0.123595, -0.123595, -0.123595, -0.069606, -0.019342, -7394e-6, 0.155218, 0.195319, 0.279656, 0.323736, 0.323736, -0.027605, -0.027605, -0.133106, -0.133106, -0.038024, -0.038024, -0.038024, -0.063753, -0.063753, -0.030353, -0.030353, -0.030353, 0.449519, 0.449519, 0.449519, -0.032292, -0.027273, -0.027273, -0.109405, -0.123595, -0.123595, 0.145919, 0.198557, -0.044608, -0.044608, -0.047173, -0.047173, -0.057982, -0.057982, 0.233703, -0.084446, -0.084446, -0.084446, 0.309618, 0.309618, -0.014366, -0.014366, -0.014366, -0.1596, -0.061633, -0.112839, -0.112839, -0.112839, 0.056693, 0.070455, -0.037268, -0.037268, -0.037268, 0.322867, 0.1874, 0.15769, 0.15769, -0.053499, 0.232913, -0.014366, -0.014366, -0.014366, 0.049398, 0.113303, -0.080072, -0.080072, -0.095169, -0.061633, -0.061633, 0.265512, 0.283518, 0.278316, 0.015251, 0.013871, -0.037268, -0.037268, -0.037268, -0.027579, -0.018383, -0.018383, 0.109317, 0.109317, 0.109317, 0.044241, -0.053755, 0.019934, 0.019934, -0.061403, 0.169117, 0.169117, -0.019633, -0.082382, -0.082382, -0.082382, -0.070705, -0.070705, -0.073108, -0.036037, -0.016415, -0.013428, -0.048387, -0.048387, -0.048387, -0.048387, -0.145862, -0.203037, -0.061998, -0.152378, -0.152378, -0.152378, 0.127928, 0.227555, 0.227555, 5606e-6, 5606e-6, -9628e-6, -5185e-6, -0.101199, 0.034739, -0.148344, -0.132403, 267e-5, 267e-5, 267e-5, -0.073672, -0.080464, -0.034195, -0.034195, -1239e-6, -1239e-6, -1239e-6, -6915e-6, -0.058105, -0.058105, 0.056311, -0.031831, -0.174444, -0.10075, -0.08409, -0.08409, -7485e-6, -7485e-6, -7485e-6, -0.172483, -0.106626, 0.439236, 0.30379, 0.219311, 0.219311, -0.160566, -0.212867, -0.039807, -0.238957, 0.034768, -0.01394, 0.039768, -0.067554, -0.023847, -0.050634, 0.16856, 0.194206, 0.025069, 0.037038, 0.053494, 0.322367, -0.078106, -0.021591, -0.153138, -0.020608, -0.05028, -0.05028, -0.036654, -0.036654, -0.05596, -0.05596, -0.026958, -0.026958, -0.304035, -0.330745, -0.320618, -0.046615, -0.109402, -0.109402, 0.03982, 0.064343, -0.027605, 0.280514, 0.280514, -0.023052, -0.023052, -0.202653, -0.159896, -0.052297, -0.039649, -0.051533, -0.104114, -0.104114, 0.049165, 0.049165, -0.099466, 0.046159, -0.073719, -0.033559, -0.033559, 9823e-6, -0.021414, -0.049533, -0.049533, 0.028781, 0.034657, 0.034657, 0.034657, -0.247496, 0.051804, 0.051804, 0.051804, -0.298986, -0.298986, -0.298986, -0.026958, -0.026958, -0.026958, -0.026958, -0.069436, -0.09859, 0.037468, 0.037468, 0.06637, -7394e-6, -7394e-6, -0.054329, -0.054329, -0.054329, 0.033292, -0.037268, -0.037268, 0.109317, 0.109317, 0.035795, -0.021949, -0.021949, -0.021949, 0.061303, 0.243845, 0.243845, -0.052763, -0.052763, -0.04158, -0.04158, -0.037268, -0.037268, -0.048387, -0.048387, -0.011726, -0.011726, -0.011726, 0.268861, 35e-5, 35e-5, 35e-5, -0.013744, 0.473915, 0.217746, 0.341049, 0.341049, 0.256564, 0.144541, 0.144541, -0.676257, 0.039462, 0.235887, 0.0382, 0.210285, 0.210285, -0.142335, -0.142335, -0.307945, -0.248953, -0.104492, -0.104492, 0.097119, 0.097119, 0.042185, -0.030167, -0.073275, -0.073275, 0.020669, -0.106932, 0.302942, 0.302737, 0.277684, 0.277684, -0.026188, -0.064087, 0.084959, 0.104673, -0.139601, 0.232913, -0.162203, -0.161207, -0.052128, -0.171124, -3438e-6, -0.147184, -0.039963, -0.041547, -0.093457, -0.093457, 0.107678, -0.05583, 0.183105, 0.183105, -0.332419, -0.326573, -0.188135, -0.188135, -0.176265, -0.176265, -0.031177, 0.090929, -0.100593, -0.100593, -0.100593, -0.021989, -0.021989, -0.014366, -0.249383, 0.113303, 0.021994, 0.019341, 0.134091, -0.080072, -0.080072, -0.149397, -0.129678, -0.078104, -0.078104, -0.078104, -0.094809, -0.078712, -0.028096, -0.024784, -0.024784, 0.151512, -0.04158, -0.037506, -0.037506, -0.108008, -0.021949, -0.084098, 0.291095, 0.291095, 0.114405, 0.114405, 0.278064, 0.278064, 0.278064, -0.546664, -0.546664, -0.063106, -0.516654, 0.21799, 0.30658, 0.319555, -9383e-6, 0.261337, 0.261337, 0.268698, 0.268698, -0.024045, 0.061225, -0.122976, -0.122976, -0.122976, 0.23819, 0.156775, 0.067973, 0.067973, -0.370416, -0.392607, -7697e-6, 5616e-6, -0.018045, -7607e-6, -7607e-6, -0.072679, -0.072679, 0.114767, -0.112045, -0.030672, -0.030672, 0.163522, 0.177893, -0.011726, -0.011726, -0.011726, 0.278481, 0.319555, 0.319555, -0.027207, -0.027207, -0.245328, -0.244906, -0.238957, 0.162923, -0.120339, -0.067565, 0.254026, 0.254026, 0.254026, -0.186179, -0.134146, -0.066519, -0.066519, -0.069914, -0.069914, -0.061633, -0.061633, -0.061633, -0.21475, -0.106932, -0.106932, -0.106932, -0.038058, -0.038058, -0.038058, -0.109402, -0.10173, 0.229405, 0.237043, 0.278316, 0.278316, -0.024475, -0.024475, 0.064343, -0.014078, -0.014078, 0.077764, 0.077764, -0.027605, -0.027605, -0.027605, 0.764348, 0.621317, 0.576429, 0.120962, 0.120962, 0.280514, 0.280514, 0.280514, -0.04591, -0.04591, -0.04591, 0.027136, 0.243845, 0.243845, 0.243845, -0.052763, -0.052763, -0.052763, -0.04158, -0.04158, -0.04158, -0.030353, -0.030353, -0.030353, -0.037268, -0.037268, -0.037268, -0.082382, -0.082382, -0.082382, -0.048387, -0.048387, -0.048387, 0.25793, 0.25783, 0.25783, 0.25783, -0.066305, -0.066305, -0.066305, -0.067085, -0.023052, -0.023052, 0.159704, 0.159704, 0.159704, 0.43601, 0.298264, 0.318099, 0.058479, 0.058479, 0.103182, 0.103182, 0.318053, -0.170268, -0.024543, 0.267412, 0.272849, -1239e-6, -1239e-6, 0.14232, 0.215033, 0.390461, 0.390461, 0.400949, -0.039649, -0.039649, -0.039649, -0.029062, -0.029062, -0.124543, -0.124543, 0.331263, 0.331263, 0.331263, -0.520771, -0.567538, 0.075275, -0.025618, -0.025618, -0.068391, -0.026281, -0.026281, -0.098943, -0.084098, -0.084098, -0.084098, -0.021212, 0.294574, 0.294574, 0.294574, 0.294574, -0.047976, 0.675115, 0.201636, 0.085279, 0.085279, 0.085279, 0.737078, 0.737078, 0.546719, 0.288188, 0.033168, -0.016011, -0.016011, -0.016011, -0.079234, -0.043225, -0.046003, -0.025618, -0.025431, 0.087447, 0.106458, 0.118489, -5185e-6, -5185e-6, 0.57525, 0.18315, 0.059588, 0.059588, 4525e-6, -0.058105, 0.270111, 0.270111, -0.060623, -0.060623, -0.060623, 0.341049, 0.341049, -0.100484, -0.100484, -0.100484, -0.018797, -0.143198, -0.143198, -0.143198, 0.114405, 0.114405, 0.114405, -0.129095, 0.019801, -0.015917, 0.207696, 0.207696, -0.11671, -0.11671, 1737e-6, 0.060284, -0.066305, -0.031099, -0.014454, -0.014454, -0.023525, -0.023525, 0.268698, 0.268698, 0.268698, 0.099241, 0.099241, 0.099241, -0.080654, -0.080654, -0.080654, -0.220391, -0.149356, -0.208514, -0.025966, -0.031663, -0.031663, -0.139841, -0.139841, -0.084204, -0.132451, -0.01319, -0.019759, -0.115371, -0.026565, -0.026565, 0.133071, 0.150253, 0.150253, -0.028118, -0.028118, -0.155375, 0.0151, -0.158865, -0.158865, -0.032343, -0.032343, -0.021949, -0.021949, 7485e-6, 0.065817, 0.065817, -0.084098, -0.084098, -0.152977, -0.100412, -0.100412, -0.06677, -0.06677, -0.2118, -0.157384, -0.057966, -0.057966, -0.018255, -0.018255, -0.024228, -0.024228, -0.061633, -0.061633, -0.061633, -0.061633, 0.053749, -0.174942, -0.081302, -0.161713, -0.161713, 0.025276, -0.029619, 0.044361, 0.282508, 0.282508, 0.282508, 0.022371, 0.022371, -0.095288, -0.165176, -0.165176, -0.029082, -0.029082, 0.195903, 0.195903, -0.063116, 0.30379, -0.227385, -0.058205, -0.054386, -0.061315, -0.061315, -0.160042, -0.160042, 0.323736, 0.323736, 0.323736, -0.051959, -0.036294, -0.036294, 0.308241, 0.308241, 0.308241, -0.392497, -0.011399, -0.161296, -0.161296, -0.161296, -0.011726, -0.011726, -0.011726, -0.286072, -0.286072, -0.286072, -0.040976, -0.040976, -0.040976, -0.040976, 0.291095, 0.291095, 0.291095, -0.025618, -0.025618, -0.025618, -0.025618, 0.058027, -0.111943, -0.111943, -0.111943, 0.172485, 0.172485, -0.112839, -0.112839, -0.112839, 0.105285, -0.012948, 0.113303, 0.113303, 0.114405, 0.114405, 0.114405, 0.114405, 0.069499, 0.184936, 0.109317, 0.109317, -0.031831, -0.031831, -0.031831, -0.040305, -0.608807, -0.074428, -0.074428, -0.06677, -0.132021, -0.132021, -0.132021, 0.226581, 0.240409, 0.326482, -0.050828, -0.299414, -8893e-6, -0.197042, -0.197042, -0.147347, -0.147347, -0.027273, -0.027273, -0.027273, -0.093457, -0.093457, -0.093457, -0.094483, -0.030065, -0.032133, -0.032133, -0.061897, -0.061897, -0.012895, -7485e-6, -7485e-6, -0.18428, -0.05583, -0.05583, -0.149397, -0.149397, -0.052385, -0.052385, -0.052385, 0.159704, 0.159704, 0.159704, 0.273819, 0.273819, 0.273819, 0.273819, -0.485139, 0.15458, 0.075796, -0.029754, -0.029754, -0.029754, -0.214477, -0.214477, -0.214477, -0.042687, -0.042687, -0.042687, 0.257925, 0.07081, 0.211948, -0.238957, 0.482137, 0.356925, 0.387163, -0.044189, -0.044189, 0.011812, -0.123595, 0.058479, 0.058479, 0.415406, 0.691475, -0.012657, -0.012657, -0.348284, -0.348284, -0.10969, 0.165992, -0.080499, -0.080499, -0.214109, -0.214109, 0.386644, 0.174498, -0.088888, -0.043032, 0.334838, 0.479754, -0.034243, 0.010158, -0.078765, -0.03353, -0.100165, 0.194206, 0.194206, -0.154164, -0.126907, -0.044593, -0.044593, -0.032281, -0.430825, 0.379192, 0.379192, -0.030223, -0.127588, 0.724963, 0.18664, 0.198557, 0.198557, 0.198557, -0.071851, 0.036524, -0.095052, -0.077083, -0.029783, 0.918827, 1.104579, 0.879146, 0.407697, 0.186049, 0.165528, 0.051804, -0.177679, -0.032457, -0.159896, 0.434911, 0.470728, 0.499534, -0.099021, -0.099021, -0.099021, -0.549956, 0.095717, -6804e-6, -6804e-6, -0.100593, -0.100593, 7195e-6, -0.05071, -0.066519, -0.066519, -0.106932, -0.106932, -0.070524, -0.066305, -0.594478, -0.561112, -0.035425, -0.064467, -0.064467, -0.064467, 0.105817, 0.046916, 0.046916, 0.08279, 0.104906, 0.193344, 0.154504, -0.117135, -0.457763, -0.052434, -0.034195, -0.020936, -0.020936, -0.065704, -0.065704, -0.065704, 0.157029, -0.014164, 0.118555, 0.144541, -0.017206, -0.017206, -0.052647, -0.01513, -0.041284, -0.041284, -0.09176, -0.07888, 0.016666, 0.053807, -0.113608, -0.149566, 0.379192, 0.379192, 0.379192, 0.020912, 0.020912, 0.020912, 0.662744, 0.649173, 0.649173, 0.656109, 0.157251, 0.420998, 0.464339, 0.464339, -0.111406, -0.111406, -0.111406, -0.111406, -0.047754, -0.07091, 0.169117, 0.169117, 0.169117, -0.047173, 0.015399, 0.015399, 0.015399, -0.134251, -0.05972, -0.05972, -0.101505, -0.101505, -0.179738, -0.133106, -0.133106, 0.289276, 0.289276, -0.047045, -0.016415, -0.013428, -0.04841, -0.103952, -0.030167, -0.030167, -0.066444, 0.117068, -0.030353, -0.030353, -0.030353, -0.014987, 0.144544, 0.157073, 0.114006, 0.134947, -0.079426, -0.079426, -0.079426, -0.076963, -0.076963, -0.076963, 0.271043, 0.271043, -0.156496, -0.156496, -0.15414, 0.042545, 0.042545, 0.116432, 0.116432, 0.116432, 0.152186, -0.032925, -0.026958, -0.026958, -0.384867, -0.340531, -0.072037, 0.385384, 0.308241, -0.095869, -1239e-6, -0.09859, -0.09859, -0.09859, -0.105831, 0.684714, -0.02062, 0.060284, 0.060284, -0.074428, -0.06677, -0.036654, -0.036654, -0.036654, 0.065211, -0.411024, 0.338705, 0.369899, -0.03631, -0.237972, -0.237972, 0.426611, 0.426611, -958e-5, -958e-5, 0.274419, 0.319555, 0.319555, -0.011466, -0.011466, -0.011466, 0.709289, 0.076967, 0.173998, 0.173998, 0.886846, 0.886846, -0.394949, -0.306011, -0.306011, -0.294864, -0.039649, -0.132021, -0.132021, -0.123861, 0.228092, 0.07045, 0.07045, 0.07045, 0.202558, 0.202558, 0.780336, 0.312087, 0.326482, -0.057584, -0.057584, -0.045988, -0.036046, -0.014499, -0.014499, 0.700834, 0.708412, 0.732352, -0.02943, -0.056909, -0.056909, 1712e-6, -0.076963, -0.076963, 0.218742, 0.218742, -0.030537, -0.030537, -0.201864, -0.064738, -0.049769, -0.049769, -0.156496, -0.15414, -0.15414, 0.138278, 0.151196, 0.226611, 0.318695, -0.082244, -0.07926, -0.01394, -0.197042, -0.197042, -0.197042, -0.149773, -0.147347, -0.147347, 0.085581, 35e-5, 35e-5, 0.273819, 0.273819, 0.468253, 0.559293, 0.025906, 0.355402, -0.059585, -0.059585, -0.276886, 0.040958, -0.333828, -0.143198, -0.143198, 0.050119, -0.083036, -0.083036, 0.110845, -0.133911, -0.053685, -0.02943, -0.02943, -0.02943, 0.055856, 0.055856, -0.027273, -8602e-6, -0.084909, 0.280993, 0.331263, 0.331263, -0.039465, -0.039465, 0.069711, 0.069711, -0.093457, -0.093457, -0.093457, -0.092944, -0.092944, -0.092944, -0.099369, -0.099369, -0.099369, -0.030113, -0.013744, -0.013744, -0.020608, -0.020608, -0.020608, 1.160173, 0.275272, 0.07429, 0.122911, 0.122911, -0.032133, -0.032133, 0.195693, 0.219311, 0.219311, 1.34204, -0.082382, 1.39097, 1.39097, -0.088359, -0.088359, 0.303061, 0.1699, 0.068595, 0.068595, 0.278064, 0.278064, -0.131587, -0.061897, -0.061897, -0.105373, -0.105373, -0.140908, -0.070038, -0.026675, -0.021717, -7485e-6, -7485e-6, -0.026958, -0.026958, -0.026958, -0.183913, -0.417179, 0.280295, 0.371315, 0.417113, -0.057768, -0.05583, -0.05583, -0.149397, -0.149397, -0.129678, 0.034672, -0.026565, -0.026565, 0.073037, -0.017051, -0.167119, -0.356315, 0.263785, -0.03314, 0.341049, 0.341049, -0.230969, -0.286072, -0.025618, -0.025618, -0.025618, -0.052385, -0.052385, -0.030065, -0.032133, 0.259986, -0.013859, -0.028274, -0.075448, -0.075448, 0.088634, 0.088634, 0.173809, -0.045667, 0.144541, 0.144541, -0.026281, -0.026281, 0.010606, 0.169117, 0.169117, -0.075426, -0.075426, -0.013868, 0.224333, 0.271043, 0.271043, -0.032925, -0.026958, 0.066732, 0.066732, -0.073839, -0.089517, -0.011466, -0.011466, -0.011466, -0.084098, -0.084098, -0.084098, -0.378523, -0.378523, -0.287728, -0.287728, -0.208962, -0.043868, -0.043868, -0.074909, -0.074909, -0.074909, -0.485317, 0.020912, -0.268816, -0.202275, -0.130277, 0.419337, 0.379192, 0.379192, 0.067868, 0.067868, 0.159704, 0.159704, -0.098969, -0.288588, -0.061694, 0.036926, 0.036926, 0.036926, -0.912267, -0.693527, -0.06626, -0.06626, -0.416243, -0.416243, 0.594469, -0.050634, -0.050634, 0.625257, 0.625257, -0.033645, -0.033645, 0.218078, 0.207757, 0.153299, 0.227521, -0.037902, -0.037902, 0.326482, 0.326482, 0.326482, -0.016415, -0.013428, -0.095169, -0.095169, -0.095169, -0.061633, -0.047248, -7952e-6, 1161e-6, 0.040404, 0.024455, 0.045428, 0.024455, 0.054743, 0.150713, -0.360943, -0.487306, 0.396646, 0.396646, 0.396646, -0.025052, -0.020861, -0.020861, 0.167232, 0.232913, -0.048387, -0.048387, -0.09859, -0.09859, -0.09859, 0.266513, 0.266513, 0.273819, 0.273819, -0.044653, -0.044653, -0.044653, 0.309618, 0.309618, 0.309618, 0.309618], [0.150316, 0.150316, 0.150316, 0.150316, 0.165865, -0.200651, -0.102173, -0.078731, -0.078731, 0.023519, 0.023519, 0.023519, -0.365458, -0.355566, -0.352045, -0.010554, 0.616043, -0.056671, -0.056671, 0.65913, 0.65913, -0.015529, -0.015529, -0.015529, -0.167079, -0.115491, -0.115491, -0.044701, -0.044701, -0.047174, -0.047174, -0.069537, -0.060345, -0.022478, -0.080315, -0.065138, -0.065138, -0.03426, -0.03426, -0.03426, 0.224855, 0.224163, 0.156988, -0.057803, 0.032543, -0.038173, 0.070571, -0.073483, -5394e-6, 0.017356, 0.017356, -0.042787, 0.445638, -0.096655, -0.040508, -0.075799, 0.551892, 0.551892, 0.010653, -0.170054, -0.170054, 0.143008, 0.143008, 0.315895, -0.08149, -0.400469, -0.020646, -0.020646, -0.11425, -0.075853, -0.052765, -0.177302, -0.106072, -0.098227, -0.079685, -0.064125, -0.09418, -0.0644, -0.08032, -0.08032, -0.115997, -0.041003, -0.081445, 0.244282, -0.012686, -0.012686, -0.035598, -0.23973, -0.23973, 0.155537, -0.222972, 0.107338, -0.018629, 0.024401, 0.18089, 0.117293, 0.350329, 0.367491, 0.160446, -0.018934, -0.018934, 0.441245, 0.441245, -0.064805, -0.064805, 1924e-6, 1924e-6, -0.072878, -0.072878, 5726e-6, 0.029455, -0.020899, -0.020899, -0.172472, -0.132993, -0.132993, 0.085866, 0.113246, 0.113246, 0.018709, 0.018709, 0.018709, 0.593657, -0.027357, 0.666276, 0.666276, -0.047502, -0.047502, 0.045137, 0.045137, -0.068695, -0.068695, -0.081386, -0.081386, 0.23066, -0.02339, 0.372502, -0.017956, -0.017956, -0.060876, -0.060876, -0.052919, -0.053355, 0.485551, 0.492075, -0.073972, -0.023673, 0.056818, 0.078001, 0.078001, -8384e-6, -8384e-6, -0.021328, -0.021328, -0.035591, -0.035591, -0.035591, 0.758075, 2.489941, -0.08121, -0.08121, 2.836101, 2.836101, -0.02342, -0.02342, -0.075449, -0.075449, 0.015147, 0.015147, -0.576759, -0.095814, -0.095814, -0.352671, -0.352671, -0.042778, -0.042778, -0.313836, -0.271156, -0.049761, -0.030924, -0.040184, -0.040184, -0.175605, -0.464, -0.033815, -0.033815, 0.032564, -0.042068, 0.103812, -0.027723, -0.027723, 0.498986, -0.012317, 0.511063, -0.03401, -0.03401, -0.049407, -0.032152, -0.061194, -0.052099, -0.048053, -0.040194, -0.137401, -0.086123, -0.064799, -0.019194, 0.113203, 0.134604, -0.028635, -0.113058, -0.113058, -0.115771, -0.115771, -0.09451, -0.086295, -0.084326, 0.022201, 0.022201, -0.108319, -0.108319, -0.196965, -0.104749, -0.104749, -0.121063, -0.121063, 1.387099, -981e-6, -0.06081, -0.06081, -0.06081, -0.109825, -0.109825, -0.093013, -0.026567, 1.555378, 1.555378, 1.560043, -0.116423, 0.017108, -0.034243, -0.034243, 0.045213, 0.045213, 0.019966, 0.144975, 0.168748, 0.168748, -0.026548, -0.026548, -0.026548, -0.042193, -0.042193, -0.042193, -0.034221, -0.042067, -0.042067, -93e-4, -93e-4, 988e-5, 988e-5, 0.052609, 0.254608, -0.048702, -0.048702, 0.208257, 0.208257, 0.246948, 0.246948, -0.1242, -0.089327, -0.089327, -0.050432, -0.050432, -0.103288, -0.103288, -0.103288, -0.076787, -0.076787, -0.076787, 0.380957, 0.173797, -0.022058, -0.022058, -0.010011, -0.010011, -0.038266, -0.027859, -0.01231, -8264e-6, -0.041566, -0.041566, 0.336598, 0.346464, -7344e-6, -0.099826, -0.099826, -8105e-6, -8105e-6, -8105e-6, -0.02151, 0.048654, 0.048654, -0.047174, -0.047174, -0.02591, -0.02591, -0.026403, -0.026403, -0.087263, -0.047497, -0.030761, 0.463341, 0.463341, 0.463341, -0.056877, -0.131465, -0.131465, -0.131465, 0.019274, -0.05236, -0.05236, 0.028466, 7364e-6, -0.073472, 0.065059, -0.188943, -0.188943, -0.049316, -0.014531, 0.415577, 0.423541, -0.260641, -0.260641, -0.209498, -0.094918, 0.412447, 0.412447, 0.412447, -0.09694, -0.09694, -0.09694, 0.730093, 0.822158, 0.475747, -0.252966, 0.74404, 0.727884, 0.749093, -0.027673, 0.061139, 0.064849, -0.063692, -0.063692, -0.063692, 0.178752, -0.034698, -0.034698, 0.406543, 0.406543, 0.02172, 0.05738, 1.541677, 0.953083, 0.447699, 0.447699, -0.060375, -0.060375, 1.069477, 8438e-6, 1.093715, 0.1014, 7392e-6, 0.202083, -0.1893, -0.090352, -0.086255, 0.133049, -0.047654, 0.19085, 0.097637, 0.097637, 1.519063, 1.425705, 0.040615, 0.040615, -0.228814, -0.228814, -0.049267, -0.049267, -0.038899, -0.049337, -0.024645, 0.017356, 0.343929, -0.042682, 0.428123, 0.702332, 0.706082, -0.07095, -0.010186, -0.064844, -0.037976, -0.037976, -0.039049, -0.039049, 0.505034, 0.484033, 0.484033, -0.131139, -0.123409, -0.123409, -0.021627, 0.023739, 0.206667, -0.043488, -0.134298, -0.012878, -0.012878, -0.031498, -0.031498, -0.046712, -0.023145, -0.023145, -0.012174, -0.012174, 0.585692, 0.831699, -0.025916, -0.025916, 1.271744, 1.271744, -0.030185, -0.030185, -0.018783, -0.038487, 0.011174, -0.080606, -0.080606, -0.024654, -0.017744, -0.047174, -0.047174, -0.047174, -0.093705, -0.216981, -0.216981, -0.096002, -0.096002, -0.022679, -0.022679, 0.260734, 0.260734, -0.125943, -0.245203, -0.024578, -0.024578, -0.226645, -0.226645, -0.01348, -0.01348, 0.329856, -0.030985, -0.030985, 0.064849, 0.064849, 0.320771, 0.320771, 0.158907, 0.283707, -0.039936, -0.039936, -0.041257, -0.041257, 0.203606, 0.053648, 0.234921, 0.13901, 0.13901, 0.276123, -0.040861, -0.044002, 0.333274, 753e-6, 753e-6, -9079e-6, 0.206148, 0.206148, -0.039015, -0.039015, -0.072146, -0.056946, -0.021353, -0.259851, -0.034606, -0.094254, -0.084455, -0.123575, -0.022984, 0.031183, 0.073461, 0.102915, 0.102915, 0.061914, 0.131194, 0.115334, -0.172396, -0.080687, -0.096002, -0.096002, -0.027206, -0.024989, -0.024989, -0.111427, -0.082224, -0.082224, -0.276342, -0.249733, -0.075324, -0.075324, -0.06303, -0.058176, -0.147053, -0.147053, -0.031912, -0.031912, -0.048335, -0.075487, -0.050766, -0.050766, -0.063397, -0.03248, -0.03248, -0.031511, -0.031511, 0.056628, 0.067476, 0.067476, -0.02079, -0.02079, -0.02079, -0.166937, -0.142341, -0.136569, -0.136569, -0.094541, -0.094541, -0.092872, 0.020477, 0.024072, 0.024072, 0.471916, -0.100049, -0.317012, -0.317012, 0.307542, -0.062259, 0.345557, -0.092709, -0.053315, -0.047698, -0.107144, -0.107144, -0.066648, -0.066648, -0.108418, -0.064578, -0.054828, -0.116873, 0.114789, 0.076483, -258e-5, 0.015538, -0.06621, -0.061673, -0.10338, -0.147246, 0.244942, -0.068142, -0.052179, -0.019035, -0.225616, -0.089375, -0.011662, -0.067762, 0.032417, 0.035521, -0.041213, -0.056919, -0.105253, 0.120175, -0.082828, 0.22554, -0.133866, -0.023614, -0.023614, -0.133596, -0.100067, 0.715776, 0.749477, 0.749477, -0.094596, -0.050462, -0.050462, -0.054216, -0.052385, -0.073697, 0.158166, 0.158166, -0.138466, 0.069273, -0.042352, -0.057611, -0.053403, -0.105846, 0.792989, 0.842849, 0.842849, -0.03053, -0.03053, -0.07538, -0.057928, -0.412215, -0.068744, 0.199585, 0.199585, -0.157197, -0.157197, -0.241526, -0.105429, -0.166468, 0.068685, 0.087726, -0.041687, -0.294836, -0.029675, -0.029675, -0.045794, -0.045794, -0.118437, -0.034113, -0.051537, -0.054277, 0.060403, 0.060403, -0.24262, -0.24262, -0.060035, -0.060035, -0.027357, -0.043624, -0.043624, -0.043624, -0.23076, -0.121432, -0.121432, -0.124604, -0.124604, -0.063889, -0.063889, 0.085399, -0.547976, -0.052205, -0.052205, -0.022851, -0.022851, -0.01782, -0.01782, -0.058633, -0.099813, 0.038754, -0.088227, -0.080009, -0.476183, -0.476183, 0.253179, 0.253179, 0.253179, 0.305587, -0.106726, -0.093716, -0.049092, -0.031737, 0.069566, -0.092717, 0.123375, 0.036684, 0.036684, -0.043275, -0.043275, -0.077865, -0.077865, 0.622457, 0.691576, -0.019212, -0.132881, 0.106081, 0.153165, -0.047731, 0.077603, 0.101099, -0.032766, 0.136731, 0.136731, 0.325204, 0.325204, -0.051718, 0.022289, -0.100187, -0.083068, 0.041188, -0.06594, -0.055353, -0.026287, 0.161374, 0.407587, 0.341977, 0.17344, -0.206051, -0.206051, -0.147318, -0.10531, -0.060375, -0.128958, -0.128958, -0.28265, -0.28265, -0.28265, -0.013188, 0.13584, 0.13584, -0.159398, -0.159398, 0.013885, 0.013885, -6628e-6, -0.325544, -0.325544, -0.064566, -0.064566, -0.010264, -0.010264, -0.012319, -5548e-6, 0.325165, -0.030933, 0.357832, 0.068638, 0.068638, 0.03888, 0.03888, 0.03888, 0.012191, 0.070963, -0.083865, -0.083865, -0.054317, -0.054317, -0.143222, -0.143222, 0.207023, 0.207023, 0.127134, -0.14723, 0.196564, -0.040784, 0.103461, -0.053713, -0.053713, -0.230036, -0.180967, -0.093812, -0.241177, -0.241177, -0.04271, -0.04271, 0.784475, -0.034446, -0.031969, 0.097637, -0.026631, -0.112654, -0.082246, 1.140892, -0.030256, -0.030256, -0.030256, 0.048411, 0.063364, 0.063364, -0.06266, -0.040946, -0.040946, -0.028855, -0.025323, -0.046316, -0.014828, -0.023899, -0.023899, -0.026503, -0.011495, -0.018397, -0.016264, -0.016264, -377e-5, 8741e-6, -0.029269, -0.148408, -0.046414, -0.046414, -0.081446, -0.081446, -0.062033, -0.062033, -0.019633, -0.019633, -0.019633, 0.837544, -0.118751, -0.118751, -0.118751, -0.087473, -0.087473, -0.087473, -0.065541, -0.065541, -0.067299, -0.067299, -0.053503, -0.37346, -0.369631, -0.369631, 1.116416, 1.019933, 1.019933, 0.033061, 0.033061, 0.541077, 0.541077, -0.059113, -0.050072, -0.035731, -0.035731, -0.035731, -0.08433, -0.060724, -0.060724, -0.065541, -0.065541, -0.026178, -0.026178, -0.026178, -0.026178, 0.271215, -0.037452, -0.199126, -0.199126, 0.080069, 0.080069, 0.322668, 0.322668, 0.368291, 0.055879, 0.060493, 0.060493, 0.034515, 0.034515, 0.149509, 0.149509, 0.149509, 0.020681, 0.219122, -0.167464, -0.11168, -0.080368, -0.080368, -0.206185, -0.205812, 0.04125, -0.386933, -0.386933, -0.089834, -0.073359, -0.073359, -0.073359, 0.150316, 0.150316, 0.150316, 0.150316, 0.150316, 0.150316, 0.150316, 0.150316, 0.150316, 0.150316, 0.150316, 0.253379, -0.098625, -0.039936, -0.039936, -0.066611, -0.066611, 0.274622, 0.295822, 0.023746, 0.040615, -0.017956, 0.309442, 0.361585, -0.038352, -0.038352, -0.038352, -0.078731, -0.078731, -0.078731, -0.052205, -0.052205, -0.052205, 0.184675, 0.184675, -0.028047, 0.022126, 0.022126, 0.022126, -0.042742, -0.026548, -0.020646, -0.020646, 0.337926, 0.232913, 0.249922, -0.037698, -0.037698, -0.010554, -0.010554, -8105e-6, -8105e-6, -8105e-6, -0.430579, -0.316623, -0.07717, -0.07056, -0.166497, -0.011621, -0.049267, -0.144392, -0.095814, -0.095814, -0.095814, 0.74404, 0.74404, 0.74404, -0.083185, 0.054114, -0.1581, -0.119153, -0.059447, -0.059447, 0.486572, -0.172371, -0.093716, -0.093716, -0.041257, -0.041257, -0.056671, -0.056671, 0.607695, -0.062259, 0.65913, 0.65913, 0.212144, 0.315164, -0.069992, -0.069992, -0.078627, -0.078627, -0.052765, -0.052765, -0.052765, -0.334054, -0.321212, -0.186153, -0.089529, -0.089529, -0.124698, -0.113949, 0.109167, 0.109167, 0.109167, 0.04319, 0.189938, 0.189938, -0.143222, -0.143222, -0.098227, -0.098227, -0.098227, 0.905845, -0.392412, -0.037049, -0.037049, -0.037049, -0.076445, -0.064834, -0.064834, 1.538492, 1.326527, 0.033984, 0.033984, 0.474312, 0.474312, 0.216751, 0.216751, -0.306336, -0.203998, -0.067243, -0.067243, -0.089321, -0.089321, -0.026631, -0.026631, -0.104069, -0.04748, -0.019824, -2478e-6, -2478e-6, -2478e-6, -0.082321, -0.035591, -0.035591, -0.056467, -0.056467, -0.118415, -0.257353, 0.174104, -0.055619, -0.041794, 0.26731, 0.26731, 0.06747, 0.06747, 0.219861, 0.219861, -0.044701, -0.044701, -0.044701, -0.022851, -0.022851, -0.022851, 0.040615, 0.040615, 0.040615, -0.052996, -0.040194, -0.040194, -0.226461, -0.047174, -0.047174, -0.199126, -0.199126, -0.080718, -0.06659, -0.022478, -0.022478, 1.347422, 0.354203, -0.160533, -0.123454, -0.016664, -0.016664, 3012e-6, 0.062647, -0.06543, -0.068142, -0.068142, -0.077235, -0.049542, -0.037472, 8438e-6, 8438e-6, 1.048607, 1.052549, 1.052549, 1.000366, 0.829842, 0.829842, 0.467888, 0.467888, 0.1014, 0.1014, 0.01859, 0.01859, 0.115334, 0.115334, 0.702812, 0.702812, 0.702812, 8741e-6, 8741e-6, 0.584709, 0.584709, 0.584709, -0.013357, -8264e-6, 1.112068, 1.172952, -0.034243, -0.034243, -0.039015, -0.039015, 0.477172, 0.64956, -0.307684, -0.152165, -0.064363, -0.064363, -0.112654, -0.112654, -0.042755, -0.042755, -0.030185, -0.030185, -0.071952, -0.071952, 0.193769, 0.207023, 0.207023, 0.306483, -0.105144, 0.168748, 0.168748, 0.307464, 0.307464, -0.027673, -0.027673, -0.027673, -0.133335, 0.0344, 0.0344, -0.1893, -0.1893, -0.018879, 0.592281, 1.193517, -69e-6, 0.036684, -0.060671, -0.040194, -0.11309, -0.105429, -0.105429, -0.132218, 0.220079, -0.194318, -0.035689, -0.126308, -0.115273, -0.057803, -0.066257, 0.279952, -0.377724, 0.967646, 0.969364, -0.01967, 0.186848, 0.214725, -0.038173, -0.083735, 0.036173, -0.135719, -0.114803, -0.107144, -0.107144, -0.031003, -0.024784, 0.063364, 0.063364, 0.063364, 0.599682, 0.599682, 0.599682, 0.059467, 0.067476, 0.067476, -0.14542, 0.062795, -0.051863, -0.077759, -0.067029, -0.086255, -0.086255, -0.096181, -0.0644, -0.053355, 0.028644, 6522e-6, 6522e-6, 0.024072, 0.024072, -0.065054, -0.082197, -0.061813, -0.012686, -0.096098, -0.08032, -0.022745, -0.13462, -0.131987, 0.066805, 0.066805, -0.03189, -0.04032, 0.154419, 0.154419, 0.154419, -0.080606, -0.080606, -0.080606, -0.041566, -0.041566, -0.041566, 0.016407, -0.020899, -0.194215, -0.212834, 0.017168, -0.172096, -6978e-6, 0.225544, -0.147053, -0.147053, -0.023983, -0.10774, -0.087347, -0.056646, -0.041003, 166e-6, 0.017356, 0.017356, 0.35236, 0.441452, -0.034606, -0.034606, -0.133905, -0.090302, -0.05996, 0.017356, 0.017356, 0.150399, 0.150399, 0.230519, -0.114082, 0.096762, 0.19085, 0.19085, -0.066648, -0.066648, -0.134398, -0.098425, -0.031032, -0.031032, -7344e-6, -7344e-6, -0.149758, -0.317261, -0.01707, 0.063743, -0.100356, -0.051823, -0.064578, -0.115014, -0.092159, 0.132267, 0.132267, -0.032529, -0.099826, -0.099826, -0.066112, -0.04389, -0.035701, -0.035701, -0.032152, -0.032152, -0.032152, -0.129802, -0.015523, -0.015523, 0.249361, 0.333274, -9599e-6, 0.211494, 0.1847, -0.147053, -0.147053, 0.835763, 1.060029, 0.183106, 4733e-6, -0.023015, -0.023015, -0.164993, -0.130951, -0.027936, -0.017744, -0.017744, -0.040508, -0.03718, 0.462604, 0.462604, -0.075799, -0.075799, -0.086397, -0.067981, 0.178414, 0.208257, 0.208257, 0.239051, 0.046697, 0.046697, -0.072378, -0.108377, -0.108377, 0.382837, 0.382837, -0.190496, -0.190496, -0.190496, 0.099524, 0.099524, 0.099524, 0.531341, 0.531341, 0.551892, -0.020329, -0.016603, 0.012134, -0.170054, -0.170054, -0.170054, 0.118421, 0.143008, -0.052931, 0.170612, -0.043005, -0.043005, -0.035629, -0.035629, -0.384376, -0.040827, -0.37051, -0.306641, -0.143546, -0.090378, 0.283714, -0.261513, 0.071582, -0.042742, -0.042742, -0.026548, -0.020646, -0.192109, -0.093716, -0.093716, -0.086213, -0.069992, -0.052765, -0.052765, -0.132193, -0.066778, -0.217692, -0.125483, -0.124698, 0.180667, 0.180667, -0.098227, -0.098227, -0.072793, -0.072793, -0.064834, -0.092471, -0.077235, -0.077235, -0.092643, 0.040615, -0.093631, -0.029396, -0.074494, -0.0644, -0.0644, -0.08032, -0.08032, -0.08032, 0.099604, -0.074463, -0.041003, -0.041003, 0.361585, 0.463824, -0.057462, -0.119459, -0.098425, -0.031032, -0.039249, -0.023015, -0.023015, -0.143546, -0.143546, -0.143546, 0.200494, -0.012686, -0.012686, -0.012686, -0.080766, -0.038352, -0.053273, -0.053273, -0.23973, -0.23973, -0.23973, 0.165378, -0.147053, -0.012686, -0.012686, -0.053018, -0.16439, -0.090124, 0.189938, 0.107338, 0.107338, -0.018629, -0.018629, 0.024401, 0.032654, 0.18089, 0.18635, 0.117293, 0.117293, 0.350329, 0.367491, 0.367491, -0.0387, -0.018934, -0.018934, -0.018934, -0.227869, -0.216981, 0.427379, 0.427379, 0.427379, -0.13693, -0.064805, -0.064805, -0.096002, -0.096002, -0.024949, -0.024949, -0.024949, -0.1051, -0.024949, -0.040942, 1924e-6, -0.072878, -0.072878, 5726e-6, 0.029455, 0.029455, -0.020899, -0.020899, -0.020899, -0.328103, -0.328103, -0.300357, -0.291301, -0.02543, -0.172472, -0.132993, -0.132993, -0.132993, -0.069039, -0.011495, -0.011495, -0.052931, -0.052931, -0.052931, 0.085866, 0.113246, 0.113246, 0.113246, -0.063336, -0.078731, -0.078731, -0.078731, 0.018709, 0.018709, -0.052205, -0.052205, -0.052205, 0.589651, 0.036728, 0.690277, -0.031737, -0.031737, 0.695356, 1.016339, -0.108377, -0.189282, -0.047502, -0.047502, -0.047502, 0.036228, 0.036228, 0.045137, -8123e-6, -0.068695, -0.068695, -0.068695, -0.156217, -0.078377, -0.081386, -0.081386, -0.087975, 0.12, -0.017956, -0.017956, -0.017956, -0.060876, -0.060876, -0.060876, -0.144107, -0.105429, -0.053878, -0.053355, -0.053355, -0.087473, -0.087473, -0.087473, -0.039375, -0.032715, -0.179246, 0.225544, 0.45643, 0.462604, 0.462604, 0.075488, -0.016425, -0.023695, 0.123375, 0.123375, 0.123375, 0.148073, 0.182829, 0.182829, 0.182829, -0.070718, -0.029972, -2469e-6, -0.026548, -0.020646, -0.020646, -0.020646, -0.018246, 0.078001, 0.078001, 0.078001, -8384e-6, -8384e-6, -8384e-6, -0.125482, -0.121063, -0.121063, -8384e-6, -8384e-6, -0.021328, -0.021328, -0.021328, -0.064368, -0.064368, 0.016401, -0.030985, 0.076483, 0.076483, 0.076483, -0.035591, -0.035591, -0.035591, 0.107234, 1.846771, 0.52812, -0.059447, -0.059447, -0.059447, -0.15254, -0.078078, -0.097165, -0.097165, -0.131513, -0.126308, 0.195232, -0.046478, 0.250165, 0.250165, -0.087532, -0.087532, -0.010554, -0.08121, 2.358606, 2.836101, 1.008431, -0.044095, 1.019933, -0.051378, -0.051378, -0.042238, -0.162789, -0.060876, -0.078146, -0.078146, -0.075449, -0.037941, -0.05996, -4393e-6, 9575e-6, 0.030336, -0.027936, -0.026548, -0.026548, -0.026548, -0.026548, 0.224015, -0.144708, -0.095814, -0.095814, -0.095814, -0.352671, -0.352671, -0.352671, -0.042778, -0.042778, -0.042778, 0.957623, 1.031327, 0.036684, 0.036684, -0.077768, -0.077768, 0.015765, 0.033221, -0.318761, -0.271156, -0.271156, -0.049761, -0.049761, -0.030924, -0.030924, -0.040184, -0.040184, -0.040184, -0.335424, -0.628011, 0.382925, -0.033815, -0.033815, 0.428123, 0.428123, 0.032564, -0.042068, -0.023015, 0.103812, 0.103812, -0.027723, -0.027723, -0.027723, 0.498986, -0.012317, -0.012317, 0.511063, 0.511063, -0.03401, -0.03401, -0.03401, -0.049407, -0.032152, -0.032152, -0.122549, -0.079797, -0.07056, -0.052099, -0.050292, -0.048053, -0.040194, -0.040194, -0.137401, -0.086123, -0.040861, -0.064799, -0.064799, -0.099287, -0.012878, -0.012878, -0.083157, -0.051417, -0.166497, -0.011621, -0.049267, -0.049267, -0.144392, -0.129173, -0.024408, 0.113203, 0.134604, 0.134604, -0.08175, -0.061886, -0.113058, -0.113058, -0.113058, -0.115771, -0.115771, -0.115771, -0.047174, -0.047174, -0.122742, -0.095814, -0.095814, -0.095814, -0.09451, -0.086295, -0.084326, -0.084326, 0.022201, 0.022201, 0.022201, -0.108319, -0.108319, -0.108319, -0.196965, -0.104749, -0.104749, -0.01888, -0.119153, -0.121063, -0.121063, -0.121063, -0.096002, -0.096002, 0.032013, 0.031262, 0.031262, 0.117292, 0.049874, 0.182829, 0.182829, -0.018331, -0.018331, -0.089327, -0.089327, -0.089327, -0.13977, -0.13977, 0.74404, 0.74404, 0.74404, 0.215213, 0.01859, 0.724476, 1.026893, 0.150316, 0.150316, 0.150316, 0.150316, -0.10073, -0.093091, -8105e-6, -8105e-6, -0.095814, -0.095814, 0.040615, 0.040615, 0.040615, -0.070922, 0.368291, -0.093716, -0.093716, -0.093716, -0.054442, -0.049092, -0.049092, -0.012686, -0.012686, -0.256764, -0.216981, -0.216981, -0.099393, -0.031737, -0.031737, -0.078377, -0.078377, 0.034815, -0.092717, -0.092717, -0.092717, 0.117525, 0.123375, 0.123375, -0.064368, -0.064368, 0.01241, -0.026548, -0.026548, -0.026548, 0.036684, 0.036684, 0.036684, -0.061886, -0.061886, -0.061886, 0.056774, 0.182829, 0.182829, -0.089327, -0.089327, 0.178853, -0.026548, -0.026548, -0.026548, 0.206148, 0.215296, 0.215296, 0.113246, 0.113246, 0.113246, 0.113246, -0.263133, -0.093013, -0.093013, -0.093013, -0.085863, -0.096002, -0.096002, -0.043275, -0.043275, -0.230724, -0.230724, -0.230724, -0.117508, -922e-5, -0.1127, -0.049267, -0.049267, -0.077865, -0.077865, 0.237666, -0.356713, 0.669657, 1.142162, 1.142162, -0.017333, -0.017333, -3574e-6, -3574e-6, -0.022979, -0.019212, -0.019212, -0.132881, -0.132881, -0.132881, -0.02543, -0.02543, -0.02543, -0.099417, -0.09365, -0.031498, -0.031498, -0.026567, -0.026567, -0.026567, -0.036434, 0.122367, -0.066258, -0.072623, -0.072623, -0.015405, -0.015405, -0.039015, -0.039015, -0.015001, -0.015001, 0.048563, -0.113588, 0.189192, -0.032152, -3143e-6, -0.046805, -0.129306, -0.093013, -0.093013, -0.026567, -0.026567, -0.03039, -0.03039, -0.036586, -0.024645, -0.024645, -0.024645, -0.046808, 7952e-6, 7952e-6, -0.053273, 0.015271, -0.122342, 0.076483, 0.076483, -0.047731, -0.047731, 1.174893, 1.361005, 0.178823, 1.560043, 1.560043, -0.2803, -0.240569, -0.093128, -0.042682, -0.042682, -0.024661, -0.14525, -0.090378, 0.163042, 0.163042, -0.054543, -0.040942, -8123e-6, -8123e-6, 0.053822, 0.061149, 0.101099, -0.045794, -0.013535, -0.093812, -0.085599, -0.085599, -0.024063, -0.024063, 0.175805, -0.014082, -0.055914, -0.073993, -0.013182, 0.428123, 0.428123, 0.047713, -0.32935, -0.22816, -0.047654, -0.032588, -0.032588, -0.114778, -0.114778, -0.034606, -0.034606, -0.035629, -0.035629, -0.019736, 1.287788, 0.571232, 0.483077, -0.059447, 0.285851, -0.060876, 1.093715, 1.093715, -0.096002, -0.096002, -0.179246, -0.169466, -0.050432, -0.098836, -0.250918, -0.050806, -0.281385, -0.03826, -0.274592, -0.161337, -0.12599, 0.225153, -0.067367, 0.326585, -0.137239, -0.137239, 0.223796, 0.261331, -0.046294, -0.031538, -0.031538, -0.101355, -0.064497, -0.044095, 0.024274, 0.093793, 0.136731, -0.084455, -0.084455, -0.165978, -0.123575, -0.123575, -0.068142, -0.068142, -0.090314, -0.081918, -0.081918, -0.299193, 0.046738, -0.165828, -0.241177, 0.158166, -0.052179, -0.052179, -0.261009, -0.035766, -0.23973, -0.019035, -0.019035, -0.019035, -0.024866, 0.570185, 0.579599, 0.79601, 0.79601, -0.115771, -0.115771, -0.052709, -0.042778, 0.103363, 0.108046, 0.685309, 0.905958, -0.027384, -0.043275, 0.073461, 0.073461, -0.012686, -0.012686, -0.01474, -0.010186, -0.050432, -0.050432, -0.141744, -0.138882, -0.072793, -0.045553, -0.031969, -0.031969, -0.031969, -0.114387, -0.027723, 581e-5, 581e-5, 0.036684, 0.097115, -0.051224, -0.16439, -0.15687, 8897e-6, 8897e-6, 0.257341, 0.208257, -0.090124, -0.090124, 0.189938, 0.189938, 0.04344, -0.088838, -0.060885, 0.107338, 0.107338, -0.112883, -0.099922, -0.026631, -0.077768, -0.1699, -0.112654, -0.112654, -0.018629, -0.018629, -0.07124, -0.067762, 0.030247, 0.103977, -0.021259, 0.124511, -0.086433, -0.086433, 0.043315, 0.035521, 0.035521, 0.033221, 0.033221, -0.06785, 0.032654, 0.032654, -0.078377, -0.078377, -0.049995, -0.041213, 0.43416, 0.444059, 0.500488, -0.054086, 0.118141, 0.118141, 0.929665, -0.104901, -0.104901, 1.147083, 1.157248, -0.052332, -0.041138, -0.041138, -0.014992, 0.117293, 0.117293, 0.117293, -0.03227, -0.07027, -0.322103, -0.271156, -0.271156, -0.082828, -0.082828, -0.034113, -0.034113, -0.034113, 0.254535, 0.158166, 0.158166, 0.160132, 0.206355, -0.041138, -0.038755, 0.022289, -0.049761, -0.049761, -0.042352, -0.042352, -0.030924, -0.030924, -0.030924, -0.054277, -0.054277, -0.054277, 0.31787, 0.31787, 0.31787, -0.121063, -0.121063, -0.121063, -0.101171, -0.101171, -0.101171, -0.031061, -0.025009, -0.069272, -0.040184, -0.040184, -0.094017, -0.06594, -0.06594, 0.124059, -0.055353, -0.055353, 0.164295, -0.073472, 0.215296, -0.026287, -0.026287, -0.026287, 0.022844, -0.039049, -0.039049, -0.039049, 0.060403, 0.060403, 0.060403, -0.253444, -0.034243, -0.034243, -0.034243, 0.045213, 0.045213, 0.085233, -0.275659, -0.017772, -0.017772, -0.268092, -0.234274, 0.207134, -0.023787, 0.260734, 0.260734, 0.260734, 0.071408, 0.09153, 0.168748, 0.168748, 0.168748, -0.053944, -0.053944, -0.109586, -0.026548, -0.026548, -0.026548, -0.042352, -0.042352, -0.042352, 0.228472, -0.042193, -0.042193, -0.042193, 0.113246, 0.113246, 0.113246, 0.206667, 0.206667, 0.206667, -0.073316, -0.127991, -0.042067, -0.042067, -0.042067, 0.163096, -93e-4, -93e-4, -0.053213, -0.053213, -0.047271, -0.1581, -0.119153, -0.059447, -0.059447, -0.059447, -0.049387, -0.234076, 0.715342, 0.321479, -0.050766, -0.050766, -0.050766, -0.093716, -0.093716, -0.03826, -2478e-6, -2478e-6, -0.037764, -0.035591, 0.209663, 0.249208, -0.067783, -0.067783, 0.563352, 0.487164, -0.057574, -0.025803, -0.012998, 0.398393, 0.398393, -4923e-6, -0.077759, -0.079327, -0.056671, -0.046414, -0.046414, 0.366616, 0.282391, 0.208257, 0.208257, -0.020909, -0.020909, 0.246948, 0.246948, 0.246948, 0.14104, -0.072297, -0.089327, -0.089327, -0.089327, 0.439514, -0.114778, -0.114778, 0.602991, 0.65913, -0.096002, -0.050432, -0.050432, -0.054529, -0.043275, -0.043275, -0.090514, -0.073472, -0.073472, 0.310218, 0.178627, -0.03085, 0.214725, 0.249208, -0.067783, -0.043546, -0.02526, -0.038173, -0.038173, -0.038173, 0.306634, -0.110511, 0.203753, 0.203753, 0.326585, 0.326585, -0.137239, -0.137239, -0.137239, -0.137239, 0.500196, 0.315164, -0.266146, -0.069992, -0.069992, -0.230724, -0.230724, -0.078627, -0.078627, -0.078627, 0.21292, 0.02964, 0.261331, 0.261331, -0.046294, -0.046294, -0.046294, 0.511063, 0.511063, 0.511063, -0.191006, -0.094446, -0.031538, -0.025008, -0.037181, -0.10531, 0.070571, -0.135719, -0.135719, -0.07056, -0.079297, -0.124231, -0.030256, -0.103288, -0.103288, -0.071215, -0.049761, -0.029732, -0.029732, -0.029732, -0.143199, -0.024578, -0.103288, -0.103288, -0.103288, -0.038173, -0.038173, -0.038173, -0.071455, -0.057611, -0.057611, -0.057611, -0.020646, -0.020646, -0.020646, 0.445857, -0.051805, 0.203753, 0.203753, 0.203753, -0.076547, -0.022561, -0.022561, -0.059615, -0.059615, 0.167558, 0.210373, 0.216192, -0.044095, -0.044095, 0.41622, 0.41622, -0.385081, -0.017666, -0.166497, -0.166497, -0.166497, -0.010011, -0.010011, -0.036343, -0.036781, -0.015078, 8741e-6, 8741e-6, -8264e-6, -8264e-6, -0.041638, -0.137595, 0.036684, 0.036684, -0.020691, 0.063364, 0.063364, -0.041566, -0.041566, -0.041566, 0.281079, 0.290544, 0.290544, -7344e-6, -7344e-6, -0.196646, -0.113949, -0.104459, -0.099826, -0.099826, 0.295109, -8105e-6, -8105e-6, -8105e-6, 0.182829, 0.182829, 0.182829, 0.19413, 0.208257, 0.208257, -0.047307, 0.048654, 0.048654, 0.048654, -0.047174, -0.047174, -0.047174, -0.032604, -0.032604, -0.02591, -0.044701, -0.044701, -0.026403, -0.026403, -0.026403, 0.107574, 0.109167, 0.109167, 0.109167, -1362e-6, -0.072686, -0.024989, -0.086433, -0.086433, 0.159526, 0.159526, -0.063297, -0.030761, 0.463341, 0.463341, 0.463341, 0.463341, 0.04319, 0.189938, 0.189938, -0.17876, 0.400779, -0.143222, -0.143222, -0.098227, -0.098227, -0.098227, -0.477299, 0.488579, 0.053195, -0.033815, -0.033815, -0.033815, -0.038895, -0.023145, 0.730321, 0.708411, 0.341977, 0.341977, 0.100405, -0.058681, -0.052063, -0.052063, 0.154419, 0.154419, -0.018934, -0.018934, -0.230724, -0.230724, -0.230724, -0.039545, 0.060493, -0.042068, -0.023015, -0.023015, -0.038535, -0.131465, 0.103812, 0.103812, -0.012215, -0.04213, -0.027723, -0.027723, -0.065483, -0.046137, -0.040946, -0.040946, -6774e-6, 0.113246, 0.113246, 0.113246, -0.123409, -0.123409, -0.023787, -0.023787, -0.058249, -0.014985, 0.720041, -0.012317, -0.012317, -0.012317, 0.511063, 0.511063, 0.511063, -0.049761, -0.049761, 0.456757, 0.467888, 0.467888, -0.12875, -0.079908, -0.08293, -0.024398, -0.042024, -0.042024, -0.03401, -0.03401, 0.011982, 0.032493, 0.048654, 0.048654, -0.032152, -0.032152, -0.032152, 7788e-6, -0.16603, -0.126279, 0.035521, 0.035521, -0.162918, -0.162918, -0.024027, -0.024027, -0.023614, -0.023614, -0.023614, 0.303196, -0.073682, 0.427379, 0.522872, -0.072228, -0.050292, -0.050292, -0.15687, -0.15687, -0.135777, 1.434531, 1.296524, -0.140656, -0.040194, -0.040194, -0.064805, -0.064805, -0.131113, -0.125157, 0.021959, 0.033984, 0.033984, 0.474312, 0.474312, 0.474312, 0.216751, 0.216751, 0.216751, 0.168748, 0.168748, 0.191103, 0.420235, 0.111949, 0.015051, 0.115334, 0.115334, -6515e-6, -0.040861, -0.040861, 0.1014, 0.1014, -0.026758, -0.024949, -0.024949, -0.022974, -0.022974, -0.022974, -0.05957, -0.05957, -0.05957, -0.206689, -0.152371, -0.152371, -0.07493, -0.07493, -0.047174, -0.047174, -0.047174, -0.064799, -0.064799, -0.064799, 0.081693, 0.140011, 0.038904, -0.027357, 0.063849, 0.063849, -0.012878, -0.012878, -0.130894, -0.104597, -0.100067, -0.045794, -0.045794, -0.21144, -0.21144, -0.05236, -0.05236, -0.127991, -0.096069, 0.301135, 0.218354, 0.192677, -0.017195, 0.249699, -0.073472, -0.073472, 0.114804, -0.02591, 0.131194, 0.061303, 0.061303, -0.116169, -0.116169, -0.118461, -0.188943, 0.115334, 0.115334, -0.079725, -0.079725, -0.101898, -0.067243, -0.067243, -0.097329, -0.089321, -0.089321, -0.282494, -0.227404, -0.213422, -0.025343, -0.014531, -0.096064, -0.072878, -0.072878, 0.415577, 0.423541, 0.423541, -0.153001, -0.153001, -0.153001, 0.250161, 0.281996, 0.382837, -0.068378, -0.068378, -0.035485, -0.030924, -0.030924, -0.030924, 0.362439, -0.049939, -0.049267, -0.049267, -0.049267, 0.335076, -0.129173, 0.418363, 0.49923, -0.022974, -0.05957, -0.024408, 0.206667, 0.206667, 0.206667, 0.029455, 0.029455, -0.137093, 0.173503, -0.044408, -0.020899, -0.02977, 0.017356, -0.409137, -0.35562, -0.022228, -0.022228, -0.094918, -0.094918, 0.227109, 0.149502, 0.149502, 0.134604, 0.134604, -0.084562, -0.021768, -0.069057, -0.017904, 0.034515, 0.034515, 0.692962, -0.158659, 0.75894, 0.189938, 0.189938, 0.511063, 0.0579, 0.67831, -0.026403, -0.026403, 0.382837, 0.382837, 0.057916, 0.057916, -0.107144, -0.107144, -0.107144, 0.241599, 0.412447, -0.128958, -0.128958, -0.113058, -0.113058, -0.113058, -0.113058, -0.149153, -0.149153, -0.149153, -0.047174, -0.115771, -0.09694, -0.09694, -0.09694, -0.09694, 0.674082, -0.073868, 0.379239, -0.315878, -0.284218, -0.07056, 0.74404, 0.74404, -0.081122, -0.076834, 0.719827, 0.740907, -0.027673, -0.027673, 0.039153, 0.059695, 0.064849, -0.024784, -0.024784, 0.03789, 0.048654, -0.383397, -0.064368, -0.064368, -0.064368, -0.300357, -0.291301, -0.02543, -0.02543, -0.088179, -0.088179, -0.088179, -0.070566, -0.020177, -0.056968, -0.056968, -0.056968, 0.127917, -0.157592, -0.068142, -0.068142, -0.110523, -0.110523, 0.043387, 0.043387, 0.043387, 0.406543, 0.406543, 0.406543, -0.056467, -0.056467, -0.056467, 0.02172, 0.05738, 0.05738, 0.099415, 0.8666, 0.015015, 0.447699, 0.447699, 0.447699, 0.027018, 0.035521, 0.035521, -0.085333, -0.041794, -0.03566, -0.03566, -0.026631, -0.026631, -0.060375, -0.060375, 1.627921, 8438e-6, 8438e-6, 1.093715, 1.093715, 1.153796, 0.829842, 0.467888, 0.1014, 7392e-6, 0.202083, -0.101687, 0.307464, -0.1893, -0.1893, 0.417984, 0.494187, -0.086255, -0.086255, -8123e-6, -8123e-6, -0.035296, -0.025008, 0.053548, -3574e-6, -3574e-6, -0.056646, -0.056646, 0.147937, 0.19085, -0.098446, -0.02217, -0.090743, -0.227135, 0.141446, -0.04389, -0.041864, -0.10531, 0.064031, 0.070571, 1.549933, 1.492413, 0.040615, 0.040615, 0.040615, -0.230724, -0.230724, -0.230724, -0.049267, -0.049267, -0.049267, -0.052188, -0.062437, -0.062437, -0.024645, -0.024645, 0.017356, 0.017356, 0.343929, -0.042682, -0.042682, 0.428123, 0.428123, 0.702332, 0.706082, 0.79601, -0.115771, -0.07381, -0.010186, -0.010186, -0.067766, -0.067766, -0.051876, -0.023614, -0.037976, -0.039049, -0.039049, -0.039049, -0.020646, -0.020646, -0.020646, -0.020646, -0.044701, -0.044701, -0.044701, -0.044701, 0.616072, -0.073682, -0.132881, -0.132881, -0.132881, 0.518522, 0.611694, -0.072228, -0.072228, 0.448592, 0.448592, 0.448592, -0.024931, -0.024931, 0.171777, 0.1847, 0.1847, 0.1847, -0.131139, -0.123409, -0.123409, -0.123409, -0.04766, -0.04766, -0.04766, -0.04766, 6724e-6, 0.023739, 0.206667, 0.206667, -0.043488, -0.043488, -0.134298, -0.03248, -0.100394, -0.036394, -0.012878, -0.012878, -0.012878, -0.031498, -0.031498, -0.031498, 0.015081, 0.040615, 0.040615, 0.040615, -0.030924, -0.030924, -0.030924, 0.079047, 1456e-6, -0.040194, -0.040194, -0.040194, 0.159526, 0.159526, 0.159526, -0.031498, -0.031498, -0.242308, -0.047174, -0.047174, -0.047174, -0.026567, -0.026567, -0.026567, -0.201959, -0.199126, 0.566138, -0.070353, 0.830222, 0.842849, -0.038895, -0.038895, -0.188562, -0.07056, -0.079297, -0.079297, -0.084326, -0.084326, -0.037456, -0.022478, 0.028414, 0.028414, 0.028414, 0.134604, 0.134604, 0.134604, -0.15687, -0.135777, 0.861739, -0.084504, -0.287751, -0.025916, -0.025916, -0.025916, -0.201558, -0.188633, -0.169819, -0.130511, -0.061514, -0.040194, -0.040194, -0.026595, -0.015405, 1.120991, 1.143069, 1.172952, -0.039015, -0.023475, 0.062647, -0.093117, -0.018189, -0.030185, -0.071952, -0.404239, -0.115904, -0.038487, -0.038487, -0.392676, -0.392676, 0.011174, 0.011174, -0.080606, -0.080606, -0.080606, -0.054824, -0.147802, 0.14055, 0.189192, -0.037472, -0.032152, -0.032152, -0.041359, -0.046805, -0.017744, -0.017744, -0.024063, -0.024063, 0.046697, 0.046697, 3122e-6, 8438e-6, -0.047174, -0.047174, -0.047174, 0.824026, -0.040663, -0.216981, -0.216981, -0.216981, -0.160574, -0.093013, -0.093013, -0.096002, -0.096002, -0.026567, -0.026567, -0.026567, 1.022576, 1.052549, -0.060876, 1.093715, -0.055734, -0.031538, 0.260734, 0.260734, 0.260734, 0.548403, 0.778427, -0.038895, -0.023145, 0.829842, 0.829842, -0.123409, -0.123409, -0.123409, 0.458237, 0.467888, 0.467888, -0.041349, 0.1014, 0.1014, 0.1014, -0.148214, 0.033888, -0.21144, -0.21144, 0.014227, -9084e-6, 0.149502, 0.149502, 0.946305, 0.946305, 0.946305, 0.946305, -0.085015, -0.048317, -0.042067, -0.042067, -0.042067, 0.751351, 0.751351, 0.751351, 0.751351, -0.325802, -8264e-6, -0.024578, -0.024578, -0.024578, -0.325222, -0.144822, -0.237125, -0.237125, -0.035461, -0.01348, -0.01348, -0.024645, -0.024645, -0.023899, -0.023899, -0.023899, -0.284608, -0.284608, -0.042067, -0.042067, -0.050529, -0.050529, -0.043488, -0.043488, 1.064551, 1.068527, -0.022131, 7952e-6, 0.017356, -0.034243, -0.034243, -0.030985, -0.030985, -0.030985, -0.039015, -0.039015, -0.053273, 0.015271, -0.122342, -0.122342, 0.076483, 0.076483, 0.076483, 0.064849, 0.064849, 0.064849, -0.047731, -0.047731, -0.047731, 0.790528, 0.749477, 0.320771, 0.320771, 0.168748, 0.168748, 0.651798, 1.034401, 0.053263, -0.047753, -0.039936, -0.039936, -0.011274, -0.011274, -0.041257, -0.041257, -0.041257, -0.168454, -0.168454, 1.508583, -0.112654, 1.551788, 1.339831, 0.033984, 0.474312, 0.216751, 0.200491, 0.053648, 0.06747, 0.234921, 0.234921, 0.173181, 988e-5, 0.13901, 0.13901, 0.115334, 0.115334, -0.358497, -0.304902, -0.094729, -0.094729, -0.07438, -0.030185, -0.030185, -0.042682, -0.042682, 0.324213, -0.078279, 0.089909, 0.138284, 0.333274, 0.333274, 0.058572, 0.072914, 753e-6, 753e-6, 0.067647, 0.095588, -0.01348, 0.200948, 0.070271, -0.042227, 0.180667, -0.019855, -0.019855, -0.090378, -0.090378, 0.048205, 0.048205, -0.147053, 0.163042, -0.052937, -0.040942, -0.040942, -0.024949, -0.024949, -0.011495, -0.011495, -0.011495, -0.026283, -8123e-6, -8123e-6, -0.082905, 0.206148, 0.206148, 0.215296, -0.043414, -0.039015, -0.039015, -0.072146, -0.056946, -0.04083, -0.021353, -8828e-6, -0.32423, -0.084326, -0.034606, -0.034606, -0.094254, -0.015678, -0.132149, 0.296477, -0.137239, -0.059358, -0.052006, -0.084455, -0.084455, -0.123575, -0.123575, -0.060767, -0.022984, 0.023819, 0.073461, 0.073461, 0.356828, -0.144446, 0.160505, 0.160505, 0.156898, 0.168748, 0.168748, 0.091182, 0.014656, 0.101099, 0.101099, -0.045794, -0.045794, 0.131194, 0.131194, 0.111809, 0.115334, -0.188343, -0.188343, 0.37349, 0.307464, 0.124511, 0.124511, -0.071939, -0.071939, -0.071939, -0.071939, 0.423221, 0.463341, -0.076912, -0.076912, -0.076912, -0.131837, -0.131837, -0.131837, -0.131837, -0.141856, -0.096002, -0.096002, -0.096002, -0.027206, -0.072686, -0.072686, -0.072686, -0.03248, -0.03248, -0.349425, -0.160469, 0.0344, 0.038754, -0.163506, -0.163506, -0.085599, -0.078537, -0.013781, -0.084079, -0.07493, -0.07493, -0.024063, -0.024063, -0.024063, -0.029263, -0.024645, -0.024645, -0.201979, -0.022561, -0.1893, -0.1893, -0.047174, -0.047174, -0.047174, 0.018046, -0.02441, -0.055914, -0.073993, -0.013182, -0.036049, 0.0388, 0.414209, 0.428123, 0.428123, -0.146363, -0.146363, -0.130511, -0.059615, -0.059615, -0.059615, -0.041714, 0.966123, -0.064312, 0.20287, -0.075324, -0.075324, -0.075324, -0.032588, -0.032588, -0.032588, -0.114778, -0.114778, 0.148224, 0.17027, 0.17027, -0.068378, -0.068378, -0.065212, -0.060397, -0.060397, -0.203679, -0.099055, -0.114082, -0.114082, -0.015466, 0.063849, -0.147053, -0.147053, -0.034606, -0.034606, -0.040834, -0.040834, -0.012878, -0.031912, -0.048335, -0.035629, -0.035629, -0.035629, -0.077579, -0.105429, -0.105429, -0.105429, -0.048407, 0.076483, 0.076483, 0.076483, 1.242271, 0.167588, 1.055565, 0.450146, -0.059447, -0.059447, -0.100067, -0.097165, -0.131513, -0.126308, 0.277811, 0.285851, 1.008431, 1.008431, -0.10814, -0.060876, 1.029452, 1.03574, 1.031327, -0.077768, -0.115273, -0.057803, -0.066257, -0.066257, -0.096002, -0.096002, -0.178915, -0.13977, -0.13977, -0.346852, -0.219711, -0.176101, -0.050432, -0.050432, -0.098836, -0.098836, 0.134491, 0.206667, 0.206667, 0.206667, -0.05236, -0.127991, -0.096069, -0.096069, 0.042555, -0.231816, 0.71151, -0.050766, -0.050766, -0.03826, -2478e-6, -0.037764, 0.675667, 0.507123, 0.398393, 0.231149, 0.282391, -0.020909, -0.223567, -0.12599, -0.114778, -0.025607, -0.073472, -0.073472, 0.310218, 0.178627, -0.03085, 0.214725, -0.043546, -0.038173, -0.038173, 0.306634, -0.110511, 0.203753, 0.326585, -0.137239, -0.137239, -0.137239, 0.188675, 0.21292, 0.02964, 0.261331, -0.046294, -0.046294, -0.191006, -0.094446, -0.031538, -0.037181, -0.135719, -0.135719, -0.029732, -0.029732, -0.029732, -0.054198, 0.033061, -0.076547, -0.022561, -0.059615, -0.044095, -0.044095, -0.117432, -0.143009, 0.013176, -0.026567, 0.035521, 0.035521, 0.115334, 0.115334, 0.115334, 0.013762, 0.050257, -0.011141, -0.170642, -0.084455, -0.107144, -0.107144, -0.190216, -0.13252, -0.123575, -0.123575, -0.024784, -0.073097, -0.068142, -0.068142, -6348e-6, -0.067243, -0.067243, -0.067243, 0.063364, 0.063364, -0.142383, -0.136569, -0.136569, -0.136569, 0.493969, 0.50243, 0.50243, 0.50243, -0.063397, -0.03248, -0.03248, -0.03248, -0.031511, -0.031511, -0.053212, 0.058803, 0.067476, -0.081918, -0.081918, -0.043488, -0.043488, -0.043488, -0.083002, 0.046738, -0.255161, -0.213422, -0.025343, -0.025343, -0.051863, -0.051863, -0.03248, -0.03248, -0.241177, -0.241177, 0.158166, 0.158166, -0.116231, -0.09365, -0.09365, -0.023061, -0.130602, -0.067029, -0.084936, -0.056816, -93e-4, -93e-4, -93e-4, -0.099077, -0.021328, -0.086255, -0.086255, -0.036394, -0.036394, -0.03367, 0.263465, -0.0644, -0.035766, -0.035766, 0.432496, 0.432496, -0.053355, -0.027436, 0.067476, 0.067476, 0.067476, -0.072878, -0.072878, -0.019035, -0.019035, -0.019035, 0.415577, 0.423541, 0.423541, 0.382837, 0.068786, 0.606987, 0.636878, 0.638221, 0.022127, 0.024072, -0.143512, 0.122217, 0.13584, 0.13584, 9801e-6, 0.078001, 0.078001, -0.096002, -0.096002, -0.096002, -0.052931, -0.052931, -0.052931, -8384e-6, -8384e-6, -8384e-6, -8384e-6, -0.072898, -0.141243, -0.126939, 0.063064, 0.069273, 0.069273, -329e-6, -0.042352, -0.042352, -0.042352, -0.154684, -0.103288, -0.103288, -0.103288, -0.024578, -0.024578, -0.057611, -0.057611, -0.057611, -0.085768, -0.072686, -0.072686, -0.024989, -0.086433, -0.100481, -0.095126, -0.050462, -0.020988, 0.220609, -0.237125, -0.237125, -0.237125, -0.084326, -0.084326, -0.084326, -0.05573, -0.011495, -0.042067, -0.042067, -0.042067, -0.028177, -0.023899, -0.023899, 0.033874, -0.073359, -0.022385, -0.01348, -0.01348, -0.011495, -0.011495, 0.160505, 0.160505, 0.160505, -0.03248, -0.03248, -0.03248, -0.039641, -0.029263, -0.024645, 0.011836, 0.201458, -0.133497, -0.068378, -0.068378, -0.086433, -0.086433, -0.016264, -0.016264, 0.206667, 0.206667, 0.206667, -0.031877, -0.031877, -0.026567, -0.026567, -0.026567, -0.136569, -0.136569, -0.136569, -0.047783, -0.043488, -0.043488, -0.148083, -0.03248, -0.03248, -0.100394, -0.09365, -93e-4, -93e-4, -0.021328, -0.021328, -0.036394, -0.036394, -0.180162, -0.103288, -0.103288, -0.103288, -0.073359, -0.073359, -0.012878, -0.012878, -0.012878, -0.07319, 0.159526, -0.159398, -0.159398, -0.159398, -0.094541, -0.092872, -0.053403, -0.053403, -0.053403, -0.056371, -0.129621, -0.046606, -0.046606, -0.075119, 0.024072, -0.012878, -0.012878, -0.012878, -9585e-6, 0.013885, -0.031498, -0.031498, 0.149509, 0.159526, 0.159526, -0.053213, -0.047271, 988e-5, -0.096069, -0.182837, -0.053403, -0.053403, -0.053403, -0.111621, -0.108319, -0.108319, -0.052385, -0.052385, -0.052385, -0.361691, -0.284608, -0.038173, -0.038173, -0.058656, -0.052931, -0.052931, -0.072073, -0.020646, -0.020646, -0.020646, -0.031511, -0.031511, -0.043269, -0.042067, 8741e-6, -0.01231, -0.105846, -0.105846, -0.105846, -0.105846, 0.013736, 0.199748, 0.053357, 0.580667, 0.580667, 0.580667, 0.307542, -0.062259, -0.062259, 0.345557, 0.345557, 0.0344, 0.038754, -0.164116, -0.119449, -0.063501, -0.055619, -0.115771, -0.115771, -0.115771, -0.444241, -0.380293, -0.107144, -0.107144, -0.066648, -0.066648, -0.066648, -0.108418, -0.064578, -0.064578, -0.054828, -0.015523, 0.120117, 0.030248, 0.099524, 0.099524, -5548e-6, -5548e-6, -5548e-6, -0.034974, -0.17788, 0.046561, -0.07493, 0.076483, 0.076483, -258e-5, 0.015538, -0.122281, 0.189938, -0.054543, -8123e-6, -0.114656, -0.061673, -0.032588, -0.035629, -0.10338, -0.059447, -0.147246, -0.137005, 0.244942, 0.102326, -0.043688, -0.027175, 0.279321, -0.059615, -0.059658, -0.059658, -0.068142, -0.068142, -0.052179, -0.052179, -0.019035, -0.019035, -0.233022, -0.089375, -0.084417, -0.011662, -0.07124, -0.07124, 0.032417, 0.103977, -0.086433, 0.035521, 0.035521, -0.041213, -0.041213, -0.056919, -0.036049, -0.106449, -0.104901, 0.120175, -0.082828, -0.082828, 0.22554, 0.22554, -0.166933, -0.04032, -0.037647, -0.023614, -0.023614, -0.114452, 0.018064, -0.100067, -0.100067, 0.15242, 0.154419, 0.154419, 0.154419, 0.536237, -0.024063, -0.024063, -0.024063, 0.749477, 0.749477, 0.749477, -0.019035, -0.019035, -0.019035, -0.019035, -0.242397, -0.019633, -0.095126, -0.095126, -0.050462, -0.024645, -0.024645, -0.080606, -0.080606, -0.080606, -0.099205, -0.053403, -0.053403, -0.052385, -0.052385, -0.073697, 0.158166, 0.158166, 0.158166, -0.138466, 0.069273, 0.069273, -0.042352, -0.042352, -0.057611, -0.057611, -0.053403, -0.053403, -0.105846, -0.105846, -0.030924, -0.030924, -0.030924, 0.678606, 0.842849, 0.842849, 0.842849, -0.022561, -0.21211, -0.210774, -0.03053, -0.03053, -0.07538, -0.057928, -0.057928, 0.815908, -0.241742, -0.19752, 0.219191, 0.040615, 0.040615, 0.199585, 0.199585, -0.104749, -0.01888, -0.119153, -0.119153, 0.058575, 0.058575, -0.054233, -0.03367, -0.157197, -0.157197, -0.064363, -0.112654, -0.139838, -0.146976, -0.105429, -0.105429, -0.107971, -0.016231, -0.166468, 0.200832, 0.225544, 0.024072, 0.057248, 0.076152, -0.012686, 0.087726, -0.041687, -0.141198, -0.013452, -0.011144, -0.147053, -0.147053, -0.076776, -0.030933, -0.050432, -0.050432, -0.141744, -0.138882, -0.072793, -0.072793, -0.045553, -0.045553, -0.077266, -0.035154, -0.031969, -0.031969, -0.031969, -0.021438, -0.021438, -0.012878, -0.155652, 0.013885, -0.027723, -0.052648, -0.029675, -0.031498, -0.031498, 0.357832, 0.255995, -0.045794, -0.045794, -0.045794, -0.108168, -0.078797, -0.047654, -0.041003, -0.041003, -0.136463, -0.057611, -0.034113, -0.034113, 0.086713, 0.158166, -0.041138, -0.054277, -0.054277, -0.121063, -0.121063, 0.060403, 0.060403, 0.060403, -0.275659, -0.275659, -0.017772, -0.268092, -0.019069, -2373e-6, 0.017356, -0.026083, 581e-5, 581e-5, 0.036684, 0.036684, 0.524526, 0.375753, 0.113246, 0.113246, 0.113246, -0.236208, -0.094202, -0.15687, -0.15687, 0.365799, 0.49923, 7086e-6, 0.015051, -6515e-6, -0.022974, -0.022974, -0.05957, -0.05957, 0.049526, -0.038593, -0.027357, -0.027357, 0.146861, 0.160299, -0.030924, -0.030924, -0.030924, -0.057807, 0.017356, 0.017356, -0.090124, -0.090124, 0.138617, 0.146701, 0.189938, 0.04344, -0.088838, -0.060885, 0.107338, 0.107338, 0.107338, 0.064771, -0.106953, -0.026631, -0.026631, -0.086858, -0.086858, 0.159526, 0.159526, 0.159526, -0.1699, -0.112654, -0.112654, -0.112654, -0.018629, -0.018629, -0.018629, -0.07124, -0.067762, 0.109407, 0.098544, 988e-5, 988e-5, 0.122646, 0.122646, 0.103977, -0.021259, -0.021259, 0.124511, 0.124511, -0.086433, -0.086433, -0.086433, 0.168401, 0.148586, 0.230519, -0.114082, -0.114082, 0.035521, 0.035521, 0.035521, 0.033221, 0.033221, 0.033221, -0.169596, 0.069273, 0.069273, 0.069273, -0.042352, -0.042352, -0.042352, -0.057611, -0.057611, -0.057611, -0.026567, -0.026567, -0.026567, -0.053403, -0.053403, -0.053403, -0.020646, -0.020646, -0.020646, -0.105846, -0.105846, -0.105846, -0.098552, 0.032654, 0.032654, 0.032654, -0.078377, -0.078377, -0.078377, -0.049995, -0.041213, -0.041213, -0.043624, -0.043624, -0.043624, 0.46007, 0.404269, 0.459904, -0.054086, -0.054086, 0.118141, 0.118141, 0.190726, -0.038992, -0.010812, 0.185044, 0.19085, -0.066648, -0.066648, 0.294826, -0.043989, -0.129941, -0.129941, -0.121432, -0.104901, -0.104901, -0.104901, -0.061774, -0.061774, -0.031032, -0.031032, -0.124604, -0.124604, -0.124604, 1.046243, 1.097724, -0.03039, -7344e-6, -7344e-6, -0.072807, -0.063889, -0.063889, -0.052332, -0.041138, -0.041138, -0.041138, -0.014992, 0.117293, 0.117293, 0.117293, 0.117293, 0.735462, -0.327175, 0.251399, -0.052205, -0.052205, -0.052205, -0.271156, -0.271156, -0.199264, -0.067243, -0.048304, -0.022851, -0.022851, -0.022851, -0.072873, -0.062645, -0.01782, -7344e-6, -0.012089, -0.032689, -0.063507, -0.061667, 0.038754, 0.038754, -0.251264, -0.111404, -0.040194, -0.040194, -0.073706, -0.064578, -0.080009, -0.080009, -0.017787, -0.017787, -0.017787, -0.03053, -0.03053, -0.476183, -0.476183, -0.476183, 0.046987, 0.182829, 0.182829, 0.182829, -0.121063, -0.121063, -0.121063, 0.284131, -0.065979, -0.139623, -0.093716, -0.093716, -0.049092, -0.049092, -0.099393, -0.031737, -0.078377, 0.069566, -0.092717, -0.092717, 0.123375, 0.123375, 0.036684, 0.036684, 0.036684, -0.043275, -0.043275, -0.043275, -0.077865, -0.077865, -0.077865, 0.622457, 0.691576, 1.142162, -3574e-6, -0.019212, -0.019212, -0.132881, -0.132881, 0.08783, 0.153165, -0.015405, -0.015001, 0.189192, -0.047731, -0.047731, 0.077603, 0.101099, 0.101099, -0.032766, -0.032766, 0.05318, -0.117045, 0.136731, 0.136731, -0.078731, -0.078731, 0.158166, 0.158166, 0.427259, 0.466049, 0.466049, -0.041138, -0.041138, -0.051718, 0.022289, 0.022289, -0.100187, -0.100187, -0.090922, 0.030835, -0.06594, -0.06594, -0.055353, -0.055353, -0.026287, -0.026287, 0.159526, 0.159526, 0.159526, 0.159526, -0.238082, -0.298127, 0.378508, 0.341977, 0.341977, 0.144626, -0.052063, 0.164124, -0.049761, -0.049761, -0.049761, 0.132267, 0.132267, -0.050448, -0.040547, -0.040547, -0.099826, -0.099826, -0.206051, -0.206051, -0.152371, -0.07493, -0.244553, -0.123833, -0.10531, -0.060375, -0.060375, -0.123654, -0.123654, -0.068378, -0.068378, -0.068378, -0.024133, -0.021768, -0.021768, -0.128958, -0.128958, -0.128958, 0.199066, 0.018709, 0.117385, 0.117385, 0.117385, -0.030924, -0.030924, -0.030924, 0.134604, 0.134604, 0.134604, -0.28265, -0.28265, -0.28265, -0.28265, -0.054277, -0.054277, -0.054277, -7344e-6, -7344e-6, -7344e-6, -7344e-6, 0.237347, 0.13584, 0.13584, 0.13584, 0.31787, 0.31787, -0.159398, -0.159398, -0.159398, 5945e-6, -0.013928, 0.013885, 0.013885, -0.121063, -0.121063, -0.121063, -0.121063, -0.239435, -0.112004, -0.052385, -0.052385, -0.015523, -0.015523, -0.015523, -0.072137, 0.120196, -0.101171, -0.101171, -0.100187, -0.328103, -0.328103, -0.328103, -0.029759, -0.027639, 0.034515, -0.064566, 0.333274, -9599e-6, 0.211494, 0.211494, 0.1847, 0.1847, -0.043488, -0.043488, -0.043488, -0.147053, -0.147053, -0.147053, 0.059529, 0.081997, -0.014989, -0.014989, -0.010264, -0.010264, -0.012319, -5548e-6, -5548e-6, 0.325165, -0.030933, -0.030933, 0.357832, 0.357832, 0.068638, 0.068638, 0.068638, -0.043624, -0.043624, -0.043624, 0.03888, 0.03888, 0.03888, 0.03888, 0.776599, 0.316679, 0.105948, -0.025343, -0.025343, -0.025343, -0.083865, -0.083865, -0.083865, -0.054317, -0.054317, -0.054317, 0.031806, -0.015683, 0.04319, 0.189938, -0.143222, -0.075293, -0.051863, -0.040184, -0.040184, -0.098951, -0.03248, -0.054086, -0.054086, 0.491347, 0.0579, -0.023015, -0.023015, 0.67831, 0.67831, 0.101975, -0.026403, -0.073094, -0.073094, 0.207023, 0.207023, -0.205189, -0.158186, -0.177222, -0.15138, -0.051572, -0.249993, -0.041481, 0.214725, -0.012663, 0.063582, 0.154824, -0.059447, -0.059447, 8773e-6, -0.081052, 0.092258, 0.092258, 0.704346, 0.462604, 0.382837, 0.382837, -0.094482, -0.075799, -1936e-6, -0.029155, -0.09365, -0.09365, -0.09365, -0.162722, -0.079053, -0.106083, -0.072623, -0.046805, -0.116501, -0.030858, 0.178823, -0.2803, -0.093812, -0.085599, -0.024063, -0.044, -0.014082, -0.036049, -0.26092, -0.249463, -0.241177, -0.04271, -0.04271, -0.04271, 0.704617, -0.071487, -0.034446, -0.034446, -0.031969, -0.031969, 0.083751, 0.097637, -0.026631, -0.026631, -0.112654, -0.112654, -0.082246, -0.078377, 1.140892, 1.157248, -0.027515, -0.030256, -0.030256, -0.030256, 0.162691, 0.038349, 0.038349, 0.063364, 0.176024, 0.19413, 0.208257, -0.090696, -0.11183, -0.162529, -0.107144, -0.058681, -0.058681, -0.040946, -0.040946, -0.040946, -0.049752, -0.014985, -0.010457, -0.057928, 0.046697, 0.046697, -0.091812, -0.032639, -0.065985, -0.065985, -0.030712, -0.025323, -8451e-6, -0.201612, 0.173758, 0.177741, 0.382837, 0.382837, 0.382837, -0.047174, -0.047174, -0.047174, -0.193598, -0.190496, -0.190496, -0.18679, -0.071363, 0.4312, 0.463341, 0.463341, 0.08123, 0.08123, 0.08123, 0.08123, -0.01038, -0.014828, -0.052931, -0.052931, -0.052931, -0.021328, -0.023899, -0.023899, -0.023899, 0.151392, -0.011495, -0.011495, 0.160505, 0.160505, -0.051708, -0.016264, -0.016264, -0.102414, -0.102414, -377e-5, 8741e-6, -0.01231, -0.140983, -0.048512, -0.03367, -0.03367, -9659e-6, -0.083898, -0.026567, -0.026567, -0.026567, -0.02395, -0.083333, -0.073909, 0.432928, 0.090633, -0.035766, -0.035766, -0.035766, -0.046414, -0.046414, -0.046414, -0.081386, -0.081386, -0.089764, -0.089764, -0.085965, 0.432496, 0.432496, -0.062033, -0.062033, -0.062033, -0.053355, -0.036974, -0.019035, -0.019035, 0.524145, 0.544359, -0.020329, -0.145856, -0.128958, -0.075646, -0.066648, -0.019633, -0.019633, -0.019633, 0.409503, 0.505356, -0.073993, -0.031737, -0.031737, -0.101171, -0.100187, -0.068142, -0.068142, -0.068142, 0.056066, -0.048808, -0.149113, -0.127687, -0.039049, 0.400779, 0.400779, 0.067476, 0.067476, 0.0388, 0.0388, 7952e-6, 0.017356, 0.017356, -0.034243, -0.034243, -0.034243, 0.695356, 1.016339, -0.108377, -0.108377, -0.189282, -0.189282, -0.436731, -0.191663, -0.191663, -0.120947, -0.104901, -0.328103, -0.328103, -0.300357, -0.108059, -0.087473, -0.087473, -0.087473, -0.030985, -0.030985, 0.148648, -0.05123, 0.034515, -0.074574, -0.074574, 0.330279, -0.047502, 0.428123, 0.428123, 0.025967, 0.043387, 0.052507, -0.018331, 0.358683, 0.358683, 0.406543, -0.046414, -0.046414, -0.12759, -0.12759, -0.099594, -0.099594, -0.138928, -0.067299, -0.053503, -0.053503, -0.089764, -0.085965, -0.085965, 0.925358, 0.429341, -0.01292, 0.045137, -0.065243, -0.066063, -8123e-6, 0.211494, 0.211494, 0.211494, 0.178742, 0.1847, 0.1847, 0.84494, 0.842849, 0.842849, 0.03888, 0.03888, 0.423539, 0.709438, -0.562887, -0.183468, -0.130511, -0.130511, -0.398832, -0.06274, -0.369631, 0.182829, 0.182829, -0.102869, -0.038895, -0.038895, -0.071554, -0.146629, 0.149502, -0.018331, -0.018331, -0.018331, -0.050529, -0.050529, -0.043488, -0.33671, -0.016178, -0.145796, -0.124604, -0.124604, -0.125806, -0.125806, 0.05738, 0.05738, -0.147053, -0.147053, -0.147053, -0.084326, -0.084326, -0.084326, -0.122342, -0.122342, -0.122342, -0.037558, -0.022561, -0.022561, -0.059615, -0.059615, -0.059615, 1.067439, -0.053149, 0.17695, 0.216192, 0.216192, -0.014989, -0.014989, 0.055737, 0.076483, 0.076483, 0.954698, -0.020646, 1.008431, 1.008431, -0.13977, -0.13977, -0.065415, -0.089327, 0.033061, 0.033061, 0.060403, 0.060403, 0.532578, -0.010264, -0.010264, 0.541077, 0.541077, -0.036425, -0.069229, 0.056003, 0.064849, -5548e-6, -5548e-6, -0.019035, -0.019035, -0.019035, 0.571676, 0.404096, 0.050808, 0.085565, 0.095318, -0.012174, -0.030933, -0.030933, 0.357832, 0.357832, 0.255995, -0.095574, -0.047731, -0.047731, -0.060343, -0.035731, 1.125715, 1.295834, 0.259574, 0.320771, -0.03053, -0.03053, 0.121495, 0.134604, -7344e-6, -7344e-6, -7344e-6, 0.068638, 0.068638, 0.081997, -0.014989, -0.232065, -0.205514, -0.097603, -0.069681, -0.069681, -0.043623, -0.043623, -0.156848, -0.035591, -0.057928, -0.057928, -0.063889, -0.063889, 0.143008, -0.052931, -0.052931, 0.170612, 0.170612, -0.036573, -0.107185, -0.081386, -0.081386, -0.036974, -0.019035, -0.065541, -0.065541, -0.041036, -0.068739, -0.034243, -0.034243, -0.034243, -0.041138, -0.041138, -0.041138, 0.045213, 0.045213, 0.085233, 0.085233, -0.057197, -0.026178, -0.026178, -0.023787, -0.023787, -0.023787, -0.359022, -0.047174, -0.301133, -0.291507, -0.022228, 0.423541, 0.382837, 0.382837, 0.068786, 0.068786, -0.043624, -0.043624, -0.063798, 0.580516, -0.098227, -0.199126, -0.199126, -0.199126, 0.74404, 0.215213, 0.01859, 0.01859, 0.724476, 0.724476, 0.131684, -0.035629, -0.035629, 0.150399, 0.150399, 0.260734, 0.260734, 0.291571, 0.322668, 0.368291, 0.055879, 0.060493, 0.060493, 0.034515, 0.034515, 0.034515, 8741e-6, -0.01231, 0.149509, 0.149509, 0.149509, 0.159526, -0.03064, -0.232479, -0.167464, -0.134205, -0.080368, -0.107687, -0.080368, -0.075333, 0.092529, 0.068275, 0.254111, -0.386933, -0.386933, -0.386933, -0.143546, -0.090378, -0.090378, -0.064525, 0.024072, -0.105846, -0.105846, -0.019633, -0.019633, -0.019633, 0.032371, 0.032371, 0.03888, 0.03888, -0.09694, -0.09694, -0.09694, -0.073359, -0.073359, -0.073359, -0.073359]], bias: [0.981155, 1.308765, 0.784333, -0.467569, -2.606685] };

// lib/nlp.ts
var blank = { title: "", recipient: "", date: "", time: "", location: "", color: "#6654d9", theme: "minimalis", body: "", purpose: "", tone: "" };
var purposes = [["lamaran", /\b(?:lamaran|melamar|apply|cv|magang)\b/], ["izin", /\b(?:izin|ijin|cuti|berhalangan|tidak (?:bisa |dapat )?hadir|absen)\b/], ["maaf", /\b(?:maaf|telat|terlambat|keterlambatan)\b/], ["ucapan", /\b(?:selamat atas|ucapan selamat|congrats)\b/], ["terima_kasih", /\b(?:terima kasih|makasih|apresiasi)\b/], ["follow_up", /\b(?:follow ?up|tindak lanjut|menindaklanjuti)\b/], ["pembatalan", /\b(?:dibatalkan|batal|pembatalan)\b/], ["perubahan", /\b(?:diundur|dimajukan|perubahan jadwal|reschedule|jadwal ulang|dipindah\w*)\b/], ["tagihan", /\b(?:tagihan|penagihan|pembayaran|invoice)\b/], ["pengingat", /\b(?:pengingat|reminder|ingat\w*|deadline|tenggat|paling lambat)\b/], ["penawaran", /\b(?:penawaran|kerja ?sama|kolaborasi|partnership|sponsor\w*)\b/], ["undangan", /\b(?:undang\w*|invit\w*)\b/], ["permintaan", /\b(?:minta|permintaan|permohonan|request|tanda tangan|feedback|masukan|mohon kirim\w*)\b/], ["konfirmasi", /\bkonfirmasi\b/], ["laporan", /\b(?:laporan|rangkuman|ringkasan|hasil rapat|progres\w*)\b/], ["pengumuman", /\b(?:pengumuman|pemberitahuan|informasi\w*|kabar\w*|ngabarin|beri ?tahu)\b/]];
function detectPurpose(text) {
  const t = text.toLowerCase();
  return purposes.find(([, re]) => re.test(t))?.[0] || "";
}
function detectTone(text) {
  const t = text.toLowerCase();
  return /\b(?:santai|casual|akrab|ringan|gaul)\b/.test(t) ? "santai" : /\b(?:formal|resmi|sopan|profesional|bapak|ibu|yth|dosen|klien|direktur|kepala)\b/.test(t) ? "formal" : "";
}
var blocks = model_default.blocks;
var knownWords = new Set(model_default.known_words);
function charWb(text, min, max) {
  const out = [];
  for (const word of text.split(" ")) {
    if (!word) continue;
    const w = ` ${word} `;
    for (let n = min; n <= max; n++) {
      let off = 0;
      out.push(w.slice(off, off + n));
      while (off + n < w.length) {
        off++;
        out.push(w.slice(off, off + n));
      }
      if (off === 0) break;
    }
  }
  return out;
}
function wordNgrams(words, min, max) {
  const out = [];
  for (let n = min; n <= max; n++) for (let i = 0; i + n <= words.length; i++) out.push(words.slice(i, i + n).join(" "));
  return out;
}
function classify(text) {
  const normalized = text.toLowerCase().replace(/\b[^\s@]+@[^\s@]+\b/g, " ").replace(/["“][^"”]+["”]/g, " ").replace(/\b(?:januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)\b/g, " ").replace(/\b\d+\b/g, " ");
  const words = normalized.match(/[a-z0-9]+/g) || [];
  const logits = [...model_default.bias];
  let offset = 0;
  for (const b of blocks) {
    const grams = b.type === "char_wb" ? charWb(words.join(" "), b.ngram[0], b.ngram[1]) : wordNgrams(words, b.ngram[0], b.ngram[1]);
    const counts = /* @__PURE__ */ new Map();
    for (const g of grams) {
      const i = b.vocabulary[g];
      if (i !== void 0) counts.set(i, (counts.get(i) || 0) + 1);
    }
    const features = [...counts].map(([i, n]) => [i, (1 + Math.log(n)) * b.idf[i]]);
    const norm = Math.sqrt(features.reduce((s, [, v]) => s + v * v, 0)) || 1;
    for (let k = 0; k < logits.length; k++) logits[k] += features.reduce((s, [i, v]) => s + model_default.weights[k][offset + i] * v / norm, 0);
    offset += b.idf.length;
  }
  const max = Math.max(...logits), exp = logits.map((v) => Math.exp(v - max)), sum = exp.reduce((a, b) => a + b, 0);
  const scores = model_default.classes.map((intent, i) => ({ intent, score: exp[i] / sum })).sort((a, b) => b.score - a.score);
  return { intent: scores[0].intent, confidence: scores[0].score, scores, knownTokens: new Set(words.filter((w) => knownWords.has(w))).size };
}
var months = ["januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september", "oktober", "november", "desember"];
var colors = { ungu: "#6654d9", biru: "#2563eb", hijau: "#15803d", merah: "#be123c", hitam: "#18181b", oranye: "#c2410c", putih: "#ffffff", pink: "#db2777", kuning: "#ca8a04", abu: "#6b7280" };
function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = /* @__PURE__ */ new Date(value + "T00:00:00Z");
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
}
var actionLabels = { email: "Draf email", calendar: "Acara kalender", html_invitation: "Undangan digital" };
function validRecipients(value) {
  return !!value.trim() && value.split(",").every((v) => external_exports.string().email().safeParse(v.trim()).success);
}
function requiredFields(action) {
  return action === "email" ? ["title", "recipient"] : ["title", "date", "time"];
}
var quotePattern = /["“]([^"”]*)["”]/g;
var fieldEnd = "(?=\\s+(?:(?:ya|dong|deh|aja)\\b|sekarang|segera|secepatnya|sebelum|terus|trus|sekalian|plus|serta|besok|lusa|hari ini|tanggal|pukul|jam(?:nya)?|kepada|penerima|di |lalu|kemudian|dan (?:buat|jadwalkan|kirim|undangan|email)|(?:dengan )?(?:warna|tema)|isi(?: pesan| email)?\\s*:)|[,;\\n]|$)";
var dateHints = /\b(senin|selasa|rabu|kamis|jumat|sabtu|minggu|tanggal|pekan|bulan depan|akhir bulan)\b/;
var emailPattern = /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+/g;
function outsideQuotes(text, index) {
  let quoted = false;
  for (let i = 0; i < index; i++) {
    if (text[i] === "\u201C") quoted = true;
    else if (text[i] === "\u201D") quoted = false;
    else if (text[i] === '"') quoted = !quoted;
  }
  return !quoted;
}
var slang = [[/bsk|besuk/, "besok"], [/lsa/, "lusa"], [/jm/, "jam"], [/pkl/, "pukul"], [/tgl/, "tanggal"], [/tlg/, "tolong"], [/kpd/, "kepada"], [/utk/, "untuk"], [/dgn/, "dengan"], [/ttg/, "tentang"], [/sblm/, "sebelum"], [/skrg/, "sekarang"], [/krm/, "kirim"], [/jdwlin|jdwlkn/, "jadwalkan"], [/jdwl/, "jadwal"], [/rpt/, "rapat"], [/pgi/, "pagi"], [/mlm/, "malam"], [/krmkn|krmin/, "kirimkan"], [/udgn|undgn/, "undangan"], [/dpn/, "depan"], [/mtg/, "meeting"], [/hr ini/, "hari ini"]];
function expandSlang(text) {
  return text.split(/(["“][^"”]*["”])/).map((part, i) => i % 2 ? part : slang.reduce((t, [re, word]) => t.replace(new RegExp("(?<![@.\\w])(?:" + re.source + ")(?![@.\\w])", "gi"), word), part)).join("");
}
function analyze(text, context, now = /* @__PURE__ */ new Date()) {
  const input = expandSlang(text.trim()), predicted = classify(input), warnings = [], clarifications = [];
  const ask = (field, question) => {
    if (!clarifications.some((q) => q.field === field)) clarifications.push({ field, question });
  };
  const bodyMatch = [...input.matchAll(/(?:\b(?:isi(?: pesan| email)?(?:nya)?|pesan(?:nya)?))\s*(?::|(?:adalah|menjadi|jadi)\s+|(?=["“]))\s*/gi)].find((m) => outsideQuotes(input, m.index));
  const bodyText = bodyMatch ? input.slice(bodyMatch.index + bodyMatch[0].length).trim() : void 0;
  const metadata = bodyMatch ? input.slice(0, bodyMatch.index) : input;
  const lower = metadata.toLowerCase();
  const unquoted = lower.replace(quotePattern, " ");
  const editing = /^(?:(?:tolong|bantu|silakan|mohon)\s+)*(?:ubah|ganti|revisi|edit|sunting|perbarui|koreksi|perbaiki|tambahkan (?:judul|subjek|lokasi|isi|penerima|warna|tema)|hapus (?:judul|subjek|lokasi|isi|warna))\b/.test(unquoted);
  const fieldReply = /^(?:(?:tolong|dan|untuk)\s+)?(?:judul(?:nya)?|subjek(?:nya)?|penerima(?:nya)?|kepada|tanggal(?:nya)?|pukul|jam(?:nya)?|waktu(?:nya)?|lokasi(?:nya)?|tempat(?:nya)?|warna(?:nya)?|tema(?:nya)?|isi(?:nya)?|pesan(?:nya)?|besok|lusa|hari ini)\b/.test(input.toLowerCase()) || /^[^\s@]+@[^\s@]+\.[^\s@]+[.,;]?$/.test(metadata.trim()) || /^20\d{2}-\d{2}-\d{2}\b/.test(metadata.trim()) || /^\d{1,2}[.:]\d{2}(?:\s*wib)?$/i.test(metadata.trim()) || new RegExp("^\\d{1,2}\\s+(?:" + months.join("|") + ")\\s+20\\d{2}\\b", "i").test(metadata.trim());
  const continuing = !!context && (editing || fieldReply || predicted.intent === "edit_template" && predicted.confidence >= model_default.threshold);
  const e = { ...continuing ? context.entities : blank };
  const command = unquoted.replace(new RegExp("(?:judul(?:nya)?|subjek(?:nya)?|berjudul|tentang)\\s*(?:menjadi|jadi|:)?\\s+.+?" + fieldEnd, "gi"), " ");
  const forbidden = /\b(?:hapus semua|hapus email|hapus kalender|hapus acara|delete|transfer|bayar|beli|cari email|baca email|buka email|kirim uang)\b/.test(command);
  const explicitCreate = /\b(?:buat(?:kan|in)?|bikin(?:kan|in)?|tulis(?:kan)?|susun(?:kan)?|siap(?:kan|in)|jadwal(?:kan|in)?|rancang(?:kan|in)?|kirim(?:kan|in)?|desain(?:kan|in)?|atur(?:kan)?|catat(?:kan)?|tambah(?:kan)?|masuk(?:kan|in)|pasang|agenda(?:kan|in)|kalender(?:kan|in)|ingatkan|balas|bales|rangkum|generate|set|schedule|add|make|draft|compose|write)\b/.test(command) || /^(?:tolong\s+)?(?:email|surel|kalender|agenda|undangan)\b/.test(command);
  let actions = continuing ? [...context.actions] : [];
  if (!continuing && !editing && !forbidden && explicitCreate) {
    const actionText = command.replace(/\b(?:jangan|tanpa|tidak perlu)\s+(?:(?:buat|kirim|siapkan)\s+)?(?:email|surel|kalender|agenda|undangan(?:\s+(?:html|digital))?)\b/g, " ");
    const hasEmail = /\b(?:e-?mail(?:in|nya)?|surel(?:nya)?|surat elektronik)\b/.test(actionText);
    if (hasEmail) actions.push("email");
    if (/\b(?:jadwal(?:kan|in|nya)?|kalender(?:kan|in|nya)?|agenda(?:kan|in|nya)?|schedule|calendar)\b/.test(actionText)) actions.push("calendar");
    if (/\b(?:html|undangan(?:nya)? (?:digital|web|online)(?:nya)?|kartu undangan(?:nya)?|halaman undangan(?:nya)?|invitation|invite)\b/.test(actionText) || /\bundangan(?:nya)?\b/.test(actionText) && !hasEmail) actions.push("html_invitation");
  }
  if (!continuing && !editing && !forbidden && !actions.length && predicted.knownTokens >= 2 && predicted.confidence >= model_default.threshold && ["email", "calendar", "html_invitation"].includes(predicted.intent) && /\b(?:e-?mail\w*|surel\w*|mail|kalender\w*|calendar|agenda\w*|jadwal\w*|schedule|meeting|rapat|acara|event|reminder|pengingat|undangan\w*|invit\w*|diskusi|seminar|workshop|pertemuan|kickoff|interview|konsultasi)\b|@/i.test(metadata) && /\b(?:tolong|tlg|mohon|bisa|bantu|please|pls|ya|dong|deh|aja|perlu|butuh|mau|pengen|ingin|catet|ingetin|kabari\w*|urus|siapin|taruh|simpan|kunci|booking|plot|tandai|reminder)\b/i.test(metadata)) actions.push(predicted.intent);
  if (!continuing && !editing && !forbidden && !actions.length && predicted.confidence >= model_default.threshold) {
    const asks = /\b(?:ingat(?:kan|in)|ingetin|catat\w*|kirim\w*|buat\w*|bikin\w*|siap\w*|draf\w*|draft|tolong|tlg|bantu|mohon|minta)\b/.test(unquoted);
    const domain = { email: /\b(?:e-?mail\w*|surel\w*|g?mail|pesan|draf\w*|draft|kepada)\b|@/, calendar: /\b(?:ingat\w*|ingetin|catat\w*|jadwal\w*|kalender\w*|agenda\w*|acara|kegiatan|even|event|rapat|meeting|pertandingan|kuliah|tugas|deadline|kelas|ujian)\b/, html_invitation: /\bundangan\w*\b/ };
    const dated = /\b(?:besok|lusa|hari ini|tanggal|tgl|senin|selasa|rabu|kamis|jumat|sabtu|minggu)\b|\b\d{1,2}\s+(?:januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)\b/.test(unquoted) && /\b(?:jam|pukul|pkl)\s*\d|\b\d{1,2}[.:]\d{2}\b/.test(unquoted);
    const intent2 = predicted.intent;
    if (domain[intent2] && domain[intent2].test(unquoted) && (asks || intent2 === "calendar" && dated)) actions.push(intent2);
  }
  const recipients = metadata.match(emailPattern);
  if (recipients) e.recipient = [...new Set(recipients.map((r) => r.replace(/[.]+$/, "")))].join(", ");
  if (actions.includes("email") && /\b(?:jangan|bukan|kecuali|tanpa)\b[^,;\n]*@/i.test(metadata)) {
    e.recipient = "";
    ask("recipient", "Ada pengecualian penerima. Tuliskan hanya alamat email yang benar-benar ingin dituju pada isian penerima.");
  }
  if (/\b(?:penerima(?:nya)?|kepada)\b/.test(unquoted) && !recipients && continuing) {
    e.recipient = "";
    ask("recipient", "Tuliskan alamat email penerima lengkap, misalnya tim@example.com.");
  }
  const title = metadata.match(/(?:judul(?:nya)?|subjek(?:nya)?|berjudul|tentang)\s*(?:(?:email|undangan|acara|template|rapat)\s+)?(?:(?:menjadi|jadi|adalah|diganti|diubah)\s*(?:menjadi|jadi)?|:)?\s*["“]([^"”]+)["”]/i) || metadata.match(new RegExp("(?:judul(?:nya)?|subjek(?:nya)?|berjudul|tentang)\\s*(?:(?:menjadi|jadi|adalah)\\s*|:\\s*)?(.+?)" + fieldEnd, "i"));
  if (title) e.title = title[1].trim();
  if (!e.title && !continuing) {
    const __q = metadata.match(/["“]([^"”]+)["”]/);
    if (__q) e.title = __q[1].trim();
  }
  const isoDates = [...unquoted.matchAll(/\b(20\d{2}-\d{2}-\d{2})\b/g)].map((m) => m[1]);
  const namedDates = [...unquoted.matchAll(new RegExp("\\b(\\d{1,2})\\s+(" + months.join("|") + ")\\s+(20\\d{2})\\b", "g"))].map((m) => `${m[3]}-${String(months.indexOf(m[2]) + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`);
  const relativeDates = [...unquoted.matchAll(/\b(besok|lusa|hari ini)\b/g)].map((m) => {
    const local = new Date(now.getTime() + 7 * 36e5);
    local.setUTCDate(local.getUTCDate() + (m[1] === "lusa" ? 2 : m[1] === "besok" ? 1 : 0));
    return local.toISOString().slice(0, 10);
  });
  const dates = [.../* @__PURE__ */ new Set([...isoDates, ...namedDates, ...relativeDates])];
  if (dates.length > 1) {
    e.date = "";
    ask("scope", "Ada beberapa tanggal. Buat satu draf untuk satu kegiatan, atau pilih satu tanggal pada isian.");
  } else if (dates.length === 1) {
    e.date = dates[0];
    if (!validDate(e.date)) {
      e.date = "";
      ask("date", "Tanggal tidak valid. Masukkan tanggal yang benar.");
    }
  } else if (dateHints.test(unquoted)) {
    e.date = "";
    ask("date", "Tanggal pastinya kapan? Gunakan tanggal lengkap seperti 30 Oktober 2026.");
  }
  const timeSource = /^\d{1,2}[.:]\d{2}(?:\s*wib)?$/.test(unquoted) ? `pukul ${unquoted}` : unquoted;
  const bareTime = unquoted.match(/\b(?:jadi|menjadi|ke|harusnya|seharusnya|dimajuin|dimundurin|diundur|dimajukan|dimundurkan)\s+(\d{1,2})[.:](\d{2})\b(?!\s*[-\d])/);
  const timeMatches = [...timeSource.matchAll(/(?:pukul|jam(?:nya)?|waktu(?:nya)?)\s*(?:(?:menjadi|jadi|adalah)\s*|:\s*)?(\d{1,2})(?:[.:](\d{2}))?\s*(pagi|siang|sore|malam)?\b/g)];
  const times = timeMatches.map((m) => {
    let h = Number(m[1]);
    const min = Number(m[2] || 0), period = m[3];
    if (h > 23 || min > 59 || period && h > 12 || period === "sore" && h === 12) return "";
    if (period === "malam" && h === 12) h = 0;
    else if (period && /siang|sore|malam/.test(period) && h < 12 && !(period === "siang" && h >= 10)) h += 12;
    else if (period === "pagi" && h === 12) return "";
    return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
  });
  if (new Set(times).size > 1) {
    e.time = "";
    ask("scope", "Ada beberapa jam. Pisahkan kegiatan menjadi draf berbeda, atau pilih satu jam mulai.");
  } else if (times.length) {
    e.time = times[0];
    if (!e.time) ask("time", "Jam tidak valid atau ambigu. Gunakan jam 24 jam, misalnya 15.00 WIB.");
  } else if (bareTime && Number(bareTime[1]) < 24 && Number(bareTime[2]) < 60) e.time = `${bareTime[1].padStart(2, "0")}:${bareTime[2]}`;
  else if (/\b(?:pukul|jam(?:nya)?|waktu(?:nya)?)\b/.test(unquoted)) {
    e.time = "";
    ask("time", "Jam mulainya berapa? Gunakan angka, misalnya pukul 09.00 WIB.");
  }
  if (/\b(?:wita|wit|utc|gmt)\b/.test(unquoted)) {
    e.time = "";
    ask("time", "Automia menggunakan WIB. Tuliskan jam kegiatan yang sudah dikonversi ke WIB.");
  }
  if (/\b(?:pukul|jam)\s+\d{1,2}(?:[.:]\d{2})?\s*(?:-|–|sampai|hingga)\s*(?:(?:pukul|jam)\s+)?\d/.test(unquoted)) {
    e.time = "";
    ask("scope", "Rentang jam belum didukung. Pilih satu jam mulai; acara kalender saat ini berdurasi 60 menit.");
  }
  const location = metadata.match(new RegExp("(?:lokasi(?:nya)?|tempat(?:nya)?)(?:\\s+(?:pindah|ganti|diganti|diubah|dipindah))?(?:\\s+(?:menjadi|jadi|ke|adalah))?\\s*:?\\s+(.+?)" + fieldEnd, "i")) || metadata.match(new RegExp("\\b(?:di|via)\\s+((?:ruang|aula|gedung|zoom|google meet|kampus|kantor|https?://)[^,;]*?)" + fieldEnd, "i"));
  if (location) e.location = location[1].trim();
  const hex = unquoted.match(/#[0-9a-f]{6}\b/);
  if (hex) e.color = hex[0];
  else for (const [name, color] of Object.entries(colors)) if (new RegExp("\\b(?:warna(?:nya)?(?:\\s+(?:menjadi|jadi))?\\s+)?" + name + "\\b").test(unquoted)) e.color = color;
  const theme = unquoted.match(/\b(minimalis|formal|sederhana)\b/);
  if (theme && (actions.includes("html_invitation") || continuing || editing || /\b(?:tema|bertema|gaya|theme)(?:nya)?\s+(?:(?:jadi|menjadi|to)\s+)?(?:minimalis|formal|sederhana)\b/.test(unquoted))) e.theme = theme[1];
  if (bodyText !== void 0) e.body = bodyText.replace(/^["“]([\s\S]*)["”]$/, "$1");
  if (continuing && /\bhapus (?:isi|pesan)\b/.test(command)) e.body = "";
  if (continuing && /\bhapus lokasi\b/.test(command)) e.location = "";
  if (editing && !context) ask("scope", "Buka draf yang ingin diubah terlebih dahulu, lalu tuliskan revisinya.");
  if (forbidden) actions = [];
  if (!continuing) {
    e.purpose = detectPurpose(unquoted);
    e.tone = detectTone(unquoted);
  } else {
    const tone = /\blebih\s+(?:formal|resmi|sopan|profesional)\b/.test(unquoted) ? "formal" : /\blebih\s+(?:santai|akrab|ringan)\b/.test(unquoted) ? "santai" : "";
    if (tone) e.tone = tone;
  }
  const supported = actions.length > 0 && !forbidden;
  if (!supported && !editing) {
    actions = [];
    ask("actions", "Automia bisa menyiapkan draf email, acara kalender, dan undangan digital. Hasil mana yang ingin dibuat?");
  }
  if (supported) {
    if (!e.title.trim()) ask("title", "Apa judul acara atau subjek emailnya?");
    if (actions.includes("email") && !validRecipients(e.recipient)) ask("recipient", "Tuliskan alamat email penerima lengkap, misalnya tim@example.com.");
    if (actions.some((a) => a !== "email")) {
      if (!e.date) ask("date", "Tanggal kegiatan kapan? Gunakan tanggal lengkap atau kata besok/lusa.");
      if (!e.time) ask("time", "Jam mulai kegiatan berapa dalam WIB?");
    }
  }
  if (/\bkirim(?:kan)?\b/.test(command) && supported) warnings.push("Automia menyiapkan draf yang dapat diunduh. Email tidak dikirim dan kalender tidak disinkronkan otomatis.");
  if (relativeDates.length === 1 && dates.length === 1 && e.date) warnings.push(`Tanggal relatif dibaca sebagai ${e.date} berdasarkan waktu WIB.`);
  if (supported && e.date && e.time && (/* @__PURE__ */ new Date(`${e.date}T${e.time}:00+07:00`)).getTime() < now.getTime()) warnings.push("Tanggal dan jam berada di masa lalu. Periksa kembali jika ini bukan arsip kegiatan.");
  if (supported && predicted.confidence < model_default.threshold) warnings.push("Skor model masih rendah. Jenis hasil dipilih dari kata tindakan yang jelas; periksa kembali pratinjau.");
  warnings.push(...clarifications.map((c) => c.question));
  const blocked = clarifications.some((c) => c.field === "scope" || c.field === "actions");
  const status = !supported ? editing ? "needs_clarification" : "unsupported" : blocked ? "needs_clarification" : clarifications.length ? "needs_details" : "ready";
  const plan = actions.map((action) => {
    const missing = requiredFields(action).filter((f) => !e[f].trim() || f === "recipient" && !validRecipients(e.recipient));
    return { action, label: actionLabels[action], ready: missing.length === 0 && !blocked, missing };
  });
  const intent = continuing || editing ? "edit_template" : actions.length > 1 ? "multiple_actions" : actions[0] || predicted.intent;
  const summary = !supported ? editing ? "Pilih draf untuk melanjutkan revisi." : "Instruksi belum cocok dengan tugas Automia." : status === "ready" ? `${continuing ? "Perubahan" : "Rencana"} siap diperiksa: ${actions.map((a) => actionLabels[a].toLowerCase()).join(", ")}.` : `Lengkapi ${clarifications.length} hal sebelum menyetujui hasil.`;
  return { intent, modelIntent: predicted.intent, confidence: predicted.confidence, scores: predicted.scores, uncertain: !supported || blocked || predicted.confidence < model_default.threshold, isRevision: continuing, entities: e, actions, warnings: [...new Set(warnings)], status, summary, clarifications, plan, supported };
}
var modelInfo = { version: model_default.version, algorithm: model_default.algorithm, synthetic: model_default.synthetic, trainingCount: model_default.training_count, datasetCount: model_default.dataset_count };

// lib/validation.ts
var entitiesSchema = external_exports.object({ title: external_exports.string().max(180), recipient: external_exports.string().max(500), date: external_exports.string().refine((v) => !v || validDate(v)), time: external_exports.string().regex(/^$|^(?:[01]\d|2[0-3]):[0-5]\d$/), location: external_exports.string().max(300), color: external_exports.string().regex(/^#[a-fA-F0-9]{6}$/), theme: external_exports.enum(["minimalis", "formal", "sederhana"]), body: external_exports.string().max(6e3), purpose: external_exports.string().max(40).default(""), tone: external_exports.enum(["", "formal", "santai"]).default("") });
var actionsSchema = external_exports.array(external_exports.enum(["email", "calendar", "html_invitation"])).min(1).max(3).refine((a) => new Set(a).size === a.length);
function approvalIssues(entities, actions) {
  const issues = [];
  if (!actionsSchema.safeParse(actions).success) issues.push("Pilih minimal satu jenis hasil yang tersedia.");
  if (!entitiesSchema.safeParse(entities).success) issues.push("Periksa format tanggal, jam, warna, dan panjang isian.");
  if (!entities.title.trim()) issues.push("Judul atau subjek perlu diisi.");
  if (actions.includes("email") && (!entities.recipient.trim() || entities.recipient.split(",").some((r) => !external_exports.string().email().safeParse(r.trim()).success))) issues.push("Isi alamat email penerima yang valid, dipisahkan dengan koma jika lebih dari satu.");
  else if (!actions.includes("email") && actions.includes("html_invitation") && entities.recipient.trim() && entities.recipient.split(",").some((r) => !external_exports.string().email().safeParse(r.trim()).success)) issues.push("Alamat email penerima undangan belum valid. Kosongkan atau perbaiki.");
  if (actions.some((a) => a === "calendar" || a === "html_invitation")) {
    if (!validDate(entities.date)) issues.push("Isi tanggal kegiatan yang valid.");
    if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(entities.time)) issues.push("Isi jam mulai kegiatan dalam WIB.");
  }
  return issues;
}

// lib/artifacts.ts
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
var DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
var MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
function longDate(iso, offsetDays = 0) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
  const d = /* @__PURE__ */ new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
var GROUPS = { tim: "Tim", team: "Tim", hrd: "Tim HRD", hr: "Tim HR", admin: "Admin", panitia: "Panitia", keuangan: "Tim Keuangan", finance: "Tim Keuangan", marketing: "Tim Marketing", info: "Tim", cs: "Tim Layanan", support: "Tim Dukungan", klien: "Klien", dosen: "Dosen" };
function recipientName(recipient) {
  const all = recipient.split(",").map((r) => r.trim()).filter((r) => /@/.test(r));
  if (all.length !== 1) return all.length > 1 ? "*" : "";
  const local = all[0].split("@")[0].toLowerCase();
  const parts = local.split(/[._\-+]+/).map((p) => p.replace(/\d+/g, "")).filter(Boolean);
  if (!parts.length) return "";
  if (GROUPS[parts[0]]) return parts.length > 1 && !GROUPS[parts[1]] ? `${GROUPS[parts[0]]} ${parts.slice(1).map(cap).join(" ")}` : GROUPS[parts[0]];
  return parts.slice(0, 3).map(cap).join(" ");
}
var cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
function emailBody(e) {
  if (e.body) return e.body;
  const tone = e.tone || "", formal = tone === "formal", santai = tone === "santai";
  const you = formal ? "Bapak/Ibu" : santai ? "kamu" : "Anda", You = you.charAt(0).toUpperCase() + you.slice(1);
  const name = recipientName(e.recipient);
  const team = name === "*" || /^(?:Tim|Panitia)\b/.test(name);
  const greet = formal ? name === "*" ? "Yth. Bapak/Ibu sekalian," : name ? team ? `Yth. ${name},` : `Yth. Bapak/Ibu ${name},` : "Dengan hormat," : santai ? name === "*" ? "Hai semuanya!" : name ? `Hai ${team ? name : name.split(" ")[0]}!` : "Hai!" : name === "*" ? "Halo rekan-rekan," : name ? `Halo ${name},` : "Halo,";
  const pleasant = formal ? "Semoga Bapak/Ibu senantiasa dalam keadaan sehat dan dimudahkan dalam segala aktivitas." : santai ? "Semoga harimu lancar dan menyenangkan ya." : "Semoga Anda dalam keadaan baik dan hari ini berjalan lancar.";
  const date = longDate(e.date), time = e.time ? `${e.time.replace(":", ".")} WIB` : "", loc = e.location.trim();
  const when = [date ? ` pada ${date}` : "", time ? ` pukul ${time}` : "", loc ? ` di ${loc}` : ""].join("");
  const details = [date && `Hari, tanggal : ${date}`, time && `Waktu         : ${time} sampai selesai`, loc && `Tempat        : ${loc}`].filter(Boolean).join("\n");
  const today = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
  const prev = e.date ? new Date((/* @__PURE__ */ new Date(e.date + "T00:00:00Z")).getTime() - 864e5).toISOString().slice(0, 10) : "";
  const until = prev && prev > today ? ` paling lambat ${longDate(prev)}` : prev === today ? " hari ini" : "";
  const purpose = e.purpose || (details ? "acara" : "umum");
  const t = e.title.trim();
  const T = (fallback) => t ? `"${t}"` : fallback;
  const body2 = {
    undangan: [`Melalui email ini, saya ingin mengundang ${you} untuk hadir dalam ${T("kegiatan kami")}${details ? " yang akan dilaksanakan pada:" : "."}`, details, `Kegiatan ini menjadi kesempatan bagi kita untuk menyamakan pemahaman, membahas perkembangan terbaru, dan menyepakati langkah selanjutnya bersama. Kehadiran dan masukan ${you} akan sangat berarti agar pembahasan berjalan efektif dan menghasilkan keputusan yang jelas.`, `Mohon konfirmasi kehadiran ${you} dengan membalas email ini${until}. Apabila ada materi atau pertanyaan yang ingin dibahas, silakan sampaikan lebih awal agar dapat kami siapkan dengan baik.`],
    acara: [`Melalui email ini, saya ingin menyampaikan informasi mengenai ${T("kegiatan yang akan datang")} yang akan dilaksanakan pada:`, details, `Mohon ${you} dapat menyesuaikan jadwal dan hadir tepat waktu agar kegiatan dapat dimulai sesuai rencana. Jika ada bahan yang perlu dipersiapkan, saya akan mengirimkannya sebelum kegiatan berlangsung.`, `Apabila ${you} berhalangan hadir atau memiliki pertanyaan, silakan kabari saya dengan membalas email ini${until}.`],
    pengingat: [`Saya ingin mengingatkan kembali mengenai ${T("hal yang telah kita sepakati sebelumnya")}${when}.`, `Agar semuanya berjalan lancar, mohon pastikan persiapan yang diperlukan sudah lengkap sebelum waktu tersebut. Jika ada kendala atau hal yang membutuhkan bantuan, jangan ragu untuk menghubungi saya lebih awal sehingga kita dapat mencari solusinya bersama.`, `Saya yakin dengan persiapan yang baik, semuanya akan berjalan sesuai harapan.`],
    izin: [`Melalui email ini, saya bermaksud memohon izin karena tidak dapat mengikuti ${T(when ? "kegiatan" : "kegiatan tersebut")}${when}, dikarenakan ada keperluan yang tidak dapat saya tinggalkan.`, `Saya akan memastikan tanggung jawab saya tetap berjalan dengan baik, termasuk mempelajari materi atau hasil pembahasan yang terlewat dan menyelesaikan tugas yang menjadi bagian saya tepat waktu. Apabila diperlukan, saya bersedia berkoordinasi lebih lanjut agar ketidakhadiran ini tidak mengganggu kelancaran kegiatan.`, `Besar harapan saya ${you} dapat memaklumi keadaan ini.`],
    maaf: [`Pertama-tama, saya ingin menyampaikan permohonan maaf yang tulus terkait ${T("keterlambatan saya")}.`, `Saya memahami bahwa hal ini dapat menimbulkan ketidaknyamanan dan mungkin memengaruhi rencana ${you}. Saat ini saya sedang menyelesaikannya dengan sebaik mungkin, dan saya akan memperbaiki cara saya mengatur waktu serta prioritas agar hal serupa tidak terulang.`, `Saya akan segera mengabari ${you} begitu semuanya siap. Sekali lagi, mohon maaf atas ketidaknyamanan ini.`],
    terima_kasih: [`Saya ingin menyampaikan terima kasih yang sebesar-besarnya atas ${T("bantuan dan kerja sama yang telah diberikan")}.`, `Dukungan, waktu, dan kerja keras yang ${you} berikan sangat berarti dan membantu kami mencapai hasil yang baik. Kontribusi tersebut tidak hanya memperlancar pekerjaan, tetapi juga membangun semangat kerja sama yang positif di antara kita.`, `Semoga kita dapat terus bekerja sama dengan baik ke depannya. Jika ada hal yang bisa saya bantu sebagai balasannya, jangan sungkan untuk menyampaikannya.`],
    ucapan: [`Saya ingin menyampaikan selamat yang setulus-tulusnya atas ${T("pencapaian yang telah diraih")}.`, `Pencapaian ini merupakan buah dari kerja keras, ketekunan, dan dedikasi yang luar biasa. Saya yakin keberhasilan ini akan menjadi langkah awal untuk pencapaian-pencapaian yang lebih besar lagi.`, `Semoga ${you} terus diberi semangat dan kesuksesan dalam setiap langkah berikutnya.`],
    follow_up: [`Menindaklanjuti ${T("pembahasan kita sebelumnya")}, saya ingin memastikan perkembangan terbaru dari hal yang telah kita diskusikan.`, `Apakah ada informasi tambahan, dokumen, atau keputusan yang perlu saya siapkan dari sisi saya? Saya ingin memastikan setiap langkah berjalan sesuai rencana dan tidak ada hal penting yang terlewat.`, `Saya menantikan kabar dari ${you}. Bila lebih mudah dibahas secara langsung, saya juga bisa menyesuaikan waktu untuk diskusi singkat.`],
    permintaan: [`Melalui email ini, saya ingin meminta bantuan ${you} terkait ${T("beberapa hal yang saya perlukan")}.`, `Informasi atau dokumen tersebut akan saya gunakan untuk melanjutkan pekerjaan yang sedang berjalan agar dapat selesai tepat waktu. Jika memungkinkan, mohon dapat dikirimkan${until || " dalam waktu dekat"}.`, `Apabila ada hal yang perlu saya lengkapi terlebih dahulu, atau ada kendala dalam proses penyiapannya, silakan beri tahu saya. Bantuan ${you} sangat berarti bagi saya.`],
    tagihan: [`Melalui email ini, saya ingin menyampaikan informasi terkait ${T("tagihan yang telah jatuh tempo")}${when}.`, `Kami mohon kesediaan ${you} untuk melakukan penyelesaian sesuai ketentuan yang telah disepakati. Apabila pembayaran sudah dilakukan, mohon abaikan email ini atau kirimkan bukti pembayarannya kepada kami agar dapat segera kami catat.`, `Jika terdapat pertanyaan mengenai rincian tagihan, kami dengan senang hati akan membantu menjelaskannya.`],
    perubahan: [`Melalui email ini, saya ingin memberitahukan adanya perubahan jadwal untuk ${T("kegiatan yang telah direncanakan")}.${details ? " Kegiatan tersebut kini akan dilaksanakan pada:" : ""}`, details, `Mohon maaf atas ketidaknyamanan yang mungkin timbul akibat perubahan ini. Kami berharap jadwal yang baru tetap memungkinkan ${you} untuk hadir.`, `Jika waktu tersebut berbenturan dengan agenda lain, silakan kabari kami${until} agar dapat dicarikan alternatif terbaik bersama.`],
    pembatalan: [`Dengan berat hati, saya ingin memberitahukan bahwa ${T("kegiatan yang telah direncanakan")}${when} terpaksa dibatalkan.`, `Keputusan ini diambil setelah mempertimbangkan berbagai hal agar kegiatan dapat terlaksana dengan lebih baik di kesempatan berikutnya. Kami mohon maaf atas ketidaknyamanan yang ditimbulkan, terutama bagi ${you} yang telah meluangkan waktu dan melakukan persiapan.`, `Informasi mengenai jadwal pengganti akan kami sampaikan sesegera mungkin.`],
    penawaran: [`Perkenalkan, saya menghubungi ${you} untuk menjajaki peluang kerja sama terkait ${T("program yang sedang kami kembangkan")}.`, `Kami melihat adanya kesamaan tujuan antara kedua pihak, sehingga kerja sama ini berpotensi memberikan manfaat yang saling menguntungkan, baik dari sisi jangkauan, kualitas program, maupun dampak yang dihasilkan.`, `Kami akan sangat senang apabila dapat mengatur waktu diskusi singkat untuk memaparkan gambaran kerja sama ini secara lebih rinci. Proposal lengkap dapat kami kirimkan sesuai kebutuhan ${you}.`],
    lamaran: [`Melalui email ini, saya bermaksud mengajukan lamaran untuk ${T("posisi yang sedang dibuka")}.`, `Saya memiliki minat yang besar untuk berkontribusi dan berkembang bersama tim ${you}. Pengalaman dan keterampilan yang saya miliki, terutama dalam bekerja sama, belajar dengan cepat, dan menyelesaikan tugas secara bertanggung jawab, saya harap dapat menjadi nilai tambah.`, `Bersama email ini saya lampirkan CV dan dokumen pendukung sebagai bahan pertimbangan. Saya sangat berharap dapat diberikan kesempatan untuk mengikuti tahap seleksi berikutnya.`],
    laporan: [`Bersama email ini, saya menyampaikan ${T("laporan terbaru")} sebagai gambaran perkembangan pekerjaan sejauh ini.`, `Secara umum, pekerjaan berjalan sesuai rencana. Rincian capaian, kendala yang dihadapi, serta langkah yang akan dilakukan berikutnya dapat ${you} lihat pada lampiran atau poin-poin yang akan saya lengkapi.`, `Saya terbuka terhadap masukan dan arahan dari ${you} agar hasil akhirnya semakin baik.`],
    konfirmasi: [`Saya ingin mengonfirmasi ${T("informasi yang telah kita bahas")}${when}.`, `Mohon kesediaan ${you} untuk memastikan kembali bahwa informasi tersebut sudah sesuai. Apabila ada perubahan atau koreksi, silakan sampaikan agar dapat segera saya perbarui.`],
    pengumuman: [`Melalui email ini, saya ingin menyampaikan informasi mengenai ${T("hal berikut")}${details ? ":" : "."}`, details, `Mohon informasi ini dapat diperhatikan dan, bila perlu, diteruskan kepada pihak yang berkepentingan agar semua mendapatkan informasi yang sama.`, `Jika ada pertanyaan atau hal yang kurang jelas, silakan hubungi saya dengan membalas email ini.`],
    umum: [`Melalui email ini, saya ingin menyampaikan beberapa hal terkait ${T("pekerjaan kita")}${when}.`, `Saya berharap informasi ini dapat membantu kelancaran pekerjaan dan memastikan kita memiliki pemahaman yang sama. Apabila diperlukan penjelasan tambahan atau diskusi lebih lanjut, saya dengan senang hati akan menyediakan waktu.`, `Saya menantikan tanggapan ${you}.`]
  };
  const closing = formal ? `Atas perhatian dan kerja sama ${you}, saya ucapkan terima kasih.

Hormat saya,
[Nama Anda]` : santai ? "Makasih banyak ya!\n\nSalam,\n[Nama Anda]" : `Terima kasih atas perhatian ${you}.

Salam hangat,
[Nama Anda]`;
  let paragraphs = (body2[purpose] || body2.umum).filter(Boolean);
  if (santai) paragraphs = paragraphs.map((x) => x.replace(/\bSaya\b/g, "Aku").replace(/\bsaya\b/g, "aku").replace(/\b(keterlambatan|cara|bagian|tugas|rencana) aku\b/g, "$1ku"));
  return [greet, pleasant, ...paragraphs, closing].join("\n\n");
}
function luminance(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function readableAccent(hex) {
  const l = luminance(hex);
  if (1.05 / (l + 0.05) >= 3) return hex;
  return "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.45).toString(16).padStart(2, "0")).join("");
}
function invitation(e) {
  const color = /^#[0-9a-f]{6}$/i.test(e.color) ? e.color : "#6654d9";
  const accent = readableAccent(color);
  const light = accent !== color;
  return `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(e.title || "Undangan")}</title><body style="margin:0;background:#f5f4fa;font:16px/1.7 ${e.theme === "formal" ? "Georgia,serif" : "system-ui"};color:#242235;padding:32px"><main style="max-width:580px;margin:auto;background:white;border-radius:${e.theme === "minimalis" ? "20px" : "3px"};overflow:hidden;border:1px solid #e8e5f1"><div style="height:8px;background:${color}${light ? ";border-bottom:1px solid #e8e5f1" : ""}"></div><div style="padding:40px"><p style="letter-spacing:.02em;color:${accent};font-size:14px;font-weight:600">Anda diundang</p><h1 style="font-size:32px;line-height:1.2">${escapeHtml(e.title || "Judul acara")}</h1><p>${escapeHtml(e.body || `Dengan penuh sukacita, kami mengundang Anda untuk hadir dan menjadi bagian dari ${e.title || "acara kami"}. Kehadiran Anda akan sangat berarti dan melengkapi kebahagiaan momen ini bersama kami.`).replace(/\n/g, "<br>")}</p><div style="background:#f6f5fa;padding:20px;border-radius:12px"><p>\u{1F4C5} ${escapeHtml(longDate(e.date) || "Tanggal belum diisi")}</p><p>\u25F7 ${escapeHtml(e.time ? e.time.replace(":", ".") + " WIB" : "Jam belum diisi")}</p><p>\u2316 ${escapeHtml(e.location || "Lokasi belum diisi")}</p></div><p style="margin-top:28px;color:#797386;font-size:13px">Sampai bertemu di acara kami.</p></div></main></body></html>`;
}
var clean = (s) => s.replace(/[\r\n]/g, " ");
var ical = (s) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r/g, "");
function fold(s) {
  let current = "", lines = [];
  for (const c of s) {
    if (new TextEncoder().encode(current + c).length > 73) {
      lines.push(current);
      current = " " + c;
    } else current += c;
  }
  lines.push(current);
  return lines.join("\r\n");
}
function calendar(e, id) {
  const start = /* @__PURE__ */ new Date(`${e.date}T${e.time}:00+07:00`);
  const stamp = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Automia//Prototype//ID", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", `UID:${id}@automia.local`, `DTSTAMP:${stamp(/* @__PURE__ */ new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(new Date(start.getTime() + 36e5))}`, `SUMMARY:${ical(e.title)}`, `LOCATION:${ical(e.location)}`, `DESCRIPTION:${ical(e.body)}`, "END:VEVENT", "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n";
}
function emailFile(e) {
  const title = btoa(String.fromCharCode(...new TextEncoder().encode(clean(e.title))));
  return [`To: ${clean(e.recipient)}`, `Subject: =?UTF-8?B?${title}?=`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: 8bit", "X-Unsent: 1", "", emailBody(e).replace(/\r?\n/g, "\r\n")].join("\r\n");
}
function invitationText(e) {
  const lines = [`Anda diundang: ${e.title || "Acara kami"}`, "", e.body || `Dengan penuh sukacita, kami mengundang Anda untuk hadir dan menjadi bagian dari ${e.title || "acara kami"}. Kehadiran Anda akan sangat berarti dan melengkapi kebahagiaan momen ini bersama kami.`, "", `Tanggal: ${longDate(e.date) || "akan dikabarkan"}`, `Jam: ${e.time ? e.time.replace(":", ".") + " WIB" : "akan dikabarkan"}`];
  if (e.location) lines.push(`Lokasi: ${e.location}`);
  lines.push("", "Sampai bertemu di acara kami.");
  return lines.join("\n");
}
function invitationEmailFile(e) {
  const title = btoa(String.fromCharCode(...new TextEncoder().encode(clean(e.title || "Undangan"))));
  const b = "automia-" + Array.from(new TextEncoder().encode(e.title + e.date + e.time)).reduce((h, c) => h * 31 + c >>> 0, 7).toString(16);
  const b64 = (t) => (btoa(String.fromCharCode(...new TextEncoder().encode(t))).match(/.{1,76}/g) || [""]).join("\r\n");
  return [`To: ${clean(e.recipient)}`, `Subject: =?UTF-8?B?${title}?=`, "MIME-Version: 1.0", `Content-Type: multipart/alternative; boundary="${b}"`, "", `--${b}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", b64(invitationText(e)), `--${b}`, "Content-Type: text/html; charset=UTF-8", "Content-Transfer-Encoding: base64", "", b64(invitation(e)), `--${b}--`, ""].join("\r\n");
}

// local/google.ts
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
var env = process.env;
var URLS = {
  auth: env.GOOGLE_AUTH_URL || "https://accounts.google.com/o/oauth2/v2/auth",
  token: env.GOOGLE_TOKEN_URL || "https://oauth2.googleapis.com/token",
  revoke: env.GOOGLE_REVOKE_URL || "https://oauth2.googleapis.com/revoke",
  userinfo: env.GOOGLE_USERINFO_URL || "https://openidconnect.googleapis.com/v1/userinfo",
  gmail: env.GOOGLE_GMAIL_URL || "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
  calendar: env.GOOGLE_CALENDAR_URL || "https://www.googleapis.com/calendar/v3/calendars/primary/events"
};
var SCOPE_GMAIL = "https://www.googleapis.com/auth/gmail.send";
var SCOPE_CALENDAR = "https://www.googleapis.com/auth/calendar.events";
var SCOPES = ["openid", "email", SCOPE_GMAIL, SCOPE_CALENDAR];
var GoogleError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
  status;
};
var b64url = (buf) => buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function createGoogle(db2, secret2, base2, host2) {
  db2.exec("CREATE TABLE IF NOT EXISTS google_account(id INTEGER PRIMARY KEY CHECK(id=1),email TEXT NOT NULL,refresh TEXT NOT NULL,access TEXT NOT NULL,expiresAt INTEGER NOT NULL,scope TEXT NOT NULL,connectedAt TEXT NOT NULL); CREATE TABLE IF NOT EXISTS google_actions(workflowId TEXT NOT NULL,revision INTEGER NOT NULL,action TEXT NOT NULL,status TEXT NOT NULL,externalId TEXT,link TEXT,createdAt TEXT NOT NULL,PRIMARY KEY(workflowId,revision,action));");
  db2.exec("DELETE FROM google_actions WHERE status='pending'");
  const key = createHash("sha256").update(secret2 + ":google-token").digest();
  const encrypt = (text) => {
    const iv = randomBytes(12), c = createCipheriv("aes-256-gcm", key, iv);
    const out = Buffer.concat([c.update(text, "utf8"), c.final()]);
    return [iv, c.getAuthTag(), out].map(b64url).join(".");
  };
  const decrypt = (value) => {
    const [iv, tag, data] = value.split(".").map((v) => Buffer.from(v.replace(/-/g, "+").replace(/_/g, "/"), "base64"));
    const d = createDecipheriv("aes-256-gcm", key, iv);
    d.setAuthTag(tag);
    return Buffer.concat([d.update(data), d.final()]).toString("utf8");
  };
  const redirectUri = "http://" + host2 + "/auth/google/callback";
  const pending = /* @__PURE__ */ new Map();
  function client() {
    if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) return { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET };
    const file = env.GOOGLE_CLIENT_FILE || path.join(base2, "google-client.json");
    if (!existsSync(file)) return null;
    try {
      const raw = JSON.parse(readFileSync(file, "utf8"));
      const c = raw.installed || raw.web || raw;
      if (typeof c.client_id === "string" && typeof c.client_secret === "string") return { clientId: c.client_id, clientSecret: c.client_secret };
    } catch {
    }
    throw new GoogleError(500, "File google-client.json tidak bisa dibaca. Unduh ulang JSON klien OAuth dari Google Cloud Console.");
  }
  const account = () => db2.prepare("SELECT * FROM google_account WHERE id=1").get();
  async function post(url, form) {
    let res;
    try {
      res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(form) });
    } catch {
      throw new GoogleError(502, "Google tidak bisa dihubungi. Periksa koneksi internet lalu coba lagi.");
    }
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }
  function status() {
    let configured = false, configError = "";
    try {
      configured = !!client();
    } catch (e) {
      configError = e.message;
    }
    const row = account();
    return { configured, configError, connected: !!row, email: row?.email || "", gmail: !!row?.scope.includes(SCOPE_GMAIL), calendar: !!row?.scope.includes(SCOPE_CALENDAR), redirectUri };
  }
  function start() {
    const c = client();
    if (!c) throw new GoogleError(400, "Google belum dikonfigurasi. Simpan google-client.json di folder local, lalu jalankan ulang Automia.");
    for (const [k, v] of pending) if (Date.now() - v.created > 6e5) pending.delete(k);
    const state = b64url(randomBytes(24)), verifier = b64url(randomBytes(48));
    pending.set(state, { verifier, created: Date.now() });
    const q = new URLSearchParams({ client_id: c.clientId, redirect_uri: redirectUri, response_type: "code", scope: SCOPES.join(" "), state, code_challenge: b64url(createHash("sha256").update(verifier).digest()), code_challenge_method: "S256", access_type: "offline", prompt: "consent", include_granted_scopes: "true" });
    return URLS.auth + "?" + q.toString();
  }
  async function callback(params) {
    const state = params.get("state") || "", entry = pending.get(state);
    if (!entry || Date.now() - entry.created > 6e5) throw new GoogleError(400, "Sesi login Google sudah tidak berlaku. Ulangi dari tombol Hubungkan akun Google.");
    pending.delete(state);
    if (params.get("error")) throw new GoogleError(400, params.get("error") === "access_denied" ? "Izin Google dibatalkan." : "Google menolak permintaan login.");
    const code = params.get("code");
    if (!code) throw new GoogleError(400, "Kode login Google tidak ditemukan.");
    const c = client();
    if (!c) throw new GoogleError(400, "Google belum dikonfigurasi.");
    const t = await post(URLS.token, { code, client_id: c.clientId, client_secret: c.clientSecret, redirect_uri: redirectUri, grant_type: "authorization_code", code_verifier: entry.verifier });
    if (!t.ok || typeof t.data.access_token !== "string") throw new GoogleError(400, "Login Google gagal diselesaikan. Coba hubungkan ulang.");
    const access = t.data.access_token, refresh = typeof t.data.refresh_token === "string" ? t.data.refresh_token : "";
    if (!refresh) throw new GoogleError(400, "Google tidak memberikan izin akses jangka panjang. Putuskan Automia di myaccount.google.com/permissions lalu hubungkan ulang.");
    const scope = typeof t.data.scope === "string" ? t.data.scope : "";
    let email = "";
    try {
      const u = await fetch(URLS.userinfo, { headers: { Authorization: "Bearer " + access } });
      const d = await u.json();
      email = d.email || "";
    } catch {
    }
    db2.prepare("INSERT OR REPLACE INTO google_account(id,email,refresh,access,expiresAt,scope,connectedAt) VALUES(1,?,?,?,?,?,?)").run(email || "akun Google", encrypt(refresh), encrypt(access), Date.now() + Number(t.data.expires_in ?? 3600) * 1e3, scope, (/* @__PURE__ */ new Date()).toISOString());
    return status();
  }
  async function accessToken() {
    const row = account();
    if (!row) throw new GoogleError(401, "Akun Google belum terhubung.");
    if (row.expiresAt - 6e4 > Date.now()) return { token: decrypt(row.access), row };
    const c = client();
    if (!c) throw new GoogleError(400, "Google belum dikonfigurasi.");
    const t = await post(URLS.token, { client_id: c.clientId, client_secret: c.clientSecret, refresh_token: decrypt(row.refresh), grant_type: "refresh_token" });
    if (!t.ok || typeof t.data.access_token !== "string") {
      if (t.data.error === "invalid_grant") {
        db2.exec("DELETE FROM google_account");
        throw new GoogleError(401, "Sambungan Google sudah kedaluwarsa. Hubungkan ulang akun Google.");
      }
      throw new GoogleError(502, "Token Google tidak bisa diperbarui. Coba lagi.");
    }
    db2.prepare("UPDATE google_account SET access=?,expiresAt=? WHERE id=1").run(encrypt(t.data.access_token), Date.now() + Number(t.data.expires_in ?? 3600) * 1e3);
    return { token: t.data.access_token, row };
  }
  async function disconnect() {
    const row = account();
    if (!row) return status();
    try {
      await post(URLS.revoke, { token: decrypt(row.refresh) });
    } catch {
    }
    db2.exec("DELETE FROM google_account");
    return status();
  }
  async function callApi(url, token, body2) {
    let res;
    try {
      res = await fetch(url, { method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify(body2) });
    } catch {
      throw new GoogleError(502, "Google tidak bisa dihubungi. Periksa koneksi internet lalu coba lagi.");
    }
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) throw new GoogleError(401, "Sambungan Google ditolak. Hubungkan ulang akun Google.");
    if (res.status === 403) throw new GoogleError(403, "Izin Google untuk tindakan ini belum diberikan. Hubungkan ulang dan centang semua izin.");
    if (!res.ok) throw new GoogleError(502, "Google menolak permintaan (" + res.status + "). Periksa isian lalu coba lagi.");
    return data;
  }
  function endTime(date, time) {
    const end = new Date((/* @__PURE__ */ new Date(`${date}T${time}:00+07:00`)).getTime() + 36e5 + 7 * 36e5).toISOString();
    return end.slice(0, 19);
  }
  async function perform(workflowId, revision, action, entities) {
    const done = db2.prepare("SELECT * FROM google_actions WHERE workflowId=? AND revision=? AND action=? AND status='done'").get(workflowId, revision, action);
    if (done) return { action, externalId: done.externalId, link: done.link, replayed: true };
    const row = account();
    if (!row) throw new GoogleError(401, "Akun Google belum terhubung.");
    if (!row.scope.includes(action === "calendar" ? SCOPE_CALENDAR : SCOPE_GMAIL)) throw new GoogleError(403, action !== "calendar" ? "Izin mengirim email belum diberikan. Hubungkan ulang dan centang izin Gmail." : "Izin Google Calendar belum diberikan. Hubungkan ulang dan centang izin Calendar.");
    try {
      db2.prepare("INSERT INTO google_actions(workflowId,revision,action,status,createdAt) VALUES(?,?,?,'pending',?)").run(workflowId, revision, action, (/* @__PURE__ */ new Date()).toISOString());
    } catch {
      throw new GoogleError(409, "Tindakan ini sedang diproses. Tunggu sebentar.");
    }
    try {
      const { token } = await accessToken();
      let externalId = "", link = "";
      if (action === "gmail" || action === "gmail_invite") {
        const raw = action === "gmail_invite" ? invitationEmailFile(entities) : emailFile(entities).split("\r\n").filter((line) => line !== "X-Unsent: 1").join("\r\n");
        const data = await callApi(URLS.gmail, token, { raw: b64url(Buffer.from(raw, "utf8")) });
        externalId = String(data.id || "");
        link = externalId ? "https://mail.google.com/mail/u/0/#sent/" + externalId : "https://mail.google.com/mail/u/0/#sent";
      } else {
        const data = await callApi(URLS.calendar, token, { summary: entities.title, location: entities.location || void 0, description: entities.body || "Dibuat dengan Automia.", start: { dateTime: `${entities.date}T${entities.time}:00`, timeZone: "Asia/Jakarta" }, end: { dateTime: endTime(entities.date, entities.time), timeZone: "Asia/Jakarta" } });
        externalId = String(data.id || "");
        link = typeof data.htmlLink === "string" ? data.htmlLink : "https://calendar.google.com/";
      }
      db2.prepare("UPDATE google_actions SET status='done',externalId=?,link=? WHERE workflowId=? AND revision=? AND action=?").run(externalId, link, workflowId, revision, action);
      return { action, externalId, link, replayed: false };
    } catch (error) {
      db2.prepare("DELETE FROM google_actions WHERE workflowId=? AND revision=? AND action=? AND status='pending'").run(workflowId, revision, action);
      throw error;
    }
  }
  const history = (workflowId, revision) => db2.prepare("SELECT action,link FROM google_actions WHERE workflowId=? AND revision=? AND status='done'").all(workflowId, revision);
  return { status, start, callback, disconnect, perform, history };
}

// local/server.ts
var base = fileURLToPath(new URL("./", import.meta.url));
var dataDir = process.env.AUTOMIA_DATA_DIR || path2.join(base, "data");
mkdirSync(dataDir, { recursive: true });
var db = new DatabaseSync(path2.join(dataDir, "automia.sqlite"));
db.exec("PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS workflows(id TEXT PRIMARY KEY,title TEXT NOT NULL,instruction TEXT NOT NULL,payload TEXT NOT NULL,status TEXT NOT NULL,createdAt TEXT NOT NULL,updatedAt TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 1); CREATE TABLE IF NOT EXISTS save_requests(requestId TEXT PRIMARY KEY,fingerprint TEXT NOT NULL,result TEXT NOT NULL);");
var secretPath = path2.join(dataDir, "session.key");
var secret = existsSync2(secretPath) ? readFileSync2(secretPath, "utf8") : randomBytes2(32).toString("hex");
if (!/^[a-f0-9]{64}$/.test(secret)) throw Error("Kunci sesi lokal tidak valid. Pulihkan session.key dari cadangan atau hapus hanya file kunci untuk membuat sesi baru.");
if (!existsSync2(secretPath)) writeFileSync(secretPath, secret, { mode: 384 });
var port = Number(process.env.PORT || 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error("PORT harus berupa angka 1 sampai 65535.");
var host = "127.0.0.1:" + port;
var HttpError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
  status;
};
var google = createGoogle(db, secret, base, host);
var googleActionSchema = external_exports.object({ action: external_exports.enum(["gmail", "calendar", "gmail_invite"]), revision: external_exports.number().int().positive() });
var MAX_BODY = 65536;
async function body(req) {
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers["content-type"] || "")) throw new HttpError(415, "Kirim data dalam format JSON. Muat ulang aplikasi lalu coba lagi.");
  if (Number(req.headers["content-length"]) > MAX_BODY) {
    req.resume();
    throw new HttpError(413, "Data terlalu panjang. Ringkas instruksi atau isi pesan.");
  }
  return new Promise((resolve, reject) => {
    let length = 0;
    const chunks = [];
    const cleanup = () => {
      req.off("data", onData);
      req.off("end", onEnd);
      req.off("error", onError);
      req.off("aborted", onAborted);
    };
    const fail = (error) => {
      cleanup();
      req.once("error", () => {
      });
      req.resume();
      reject(error);
    };
    const onData = (chunk) => {
      length += chunk.length;
      if (length > MAX_BODY) {
        fail(new HttpError(413, "Data terlalu panjang. Ringkas instruksi atau isi pesan."));
        return;
      }
      chunks.push(chunk);
    };
    const onEnd = () => {
      cleanup();
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new HttpError(400, "Format data tidak valid. Muat ulang aplikasi lalu coba lagi."));
      }
    };
    const onError = () => fail(new HttpError(400, "Data tidak selesai diterima. Coba lagi."));
    const onAborted = () => fail(new HttpError(400, "Permintaan terputus. Coba lagi."));
    req.on("data", onData);
    req.once("end", onEnd);
    req.once("error", onError);
    req.once("aborted", onAborted);
  });
}
function authorized(cookie) {
  const value = cookie?.split(";").map((c) => c.trim()).find((c) => c.startsWith("automia_session="))?.slice(16) || "";
  return /^[a-f0-9]{64}$/.test(value) && timingSafeEqual(Buffer.from(value), Buffer.from(secret));
}
var saveSchema = external_exports.object({ requestId: external_exports.string().uuid().optional(), id: external_exports.string().uuid().optional(), revision: external_exports.number().int().positive().optional(), instruction: external_exports.string().trim().min(1).max(2e3), entities: entitiesSchema, actions: actionsSchema, status: external_exports.enum(["draft", "approved"]) });
var analyzeSchema = external_exports.object({ text: external_exports.string().trim().min(3).max(2e3), context: external_exports.object({ entities: entitiesSchema, actions: actionsSchema }).optional() });
function validationMessage(error) {
  const field = error.issues[0]?.path.join(".") || "";
  if (field === "text" || field === "instruction") return "Tulis instruksi dengan panjang 3 sampai 2.000 karakter untuk dianalisis, atau 1 sampai 2.000 karakter untuk disimpan.";
  if (field === "actions") return "Pilih satu sampai tiga jenis hasil yang berbeda.";
  if (field === "entities.date") return "Tanggal tidak valid. Gunakan tanggal yang benar pada pemilih tanggal.";
  if (field === "entities.time") return "Jam tidak valid. Gunakan format 00.00 sampai 23.59 WIB.";
  if (field === "entities.recipient") return "Alamat penerima terlalu panjang. Batasi sampai 500 karakter.";
  if (field === "entities.title") return "Batasi judul sampai 180 karakter.";
  if (field === "entities.body") return "Batasi isi pesan sampai 6.000 karakter.";
  if (field === "revision" || field === "id" || field === "requestId") return "Identitas atau versi draf tidak valid. Buka ulang draf dari riwayat.";
  return "Periksa kelengkapan dan format isian sebelum menyimpan.";
}
var assets = {
  "/app.js": "application/javascript; charset=utf-8",
  "/app.css": "text/css; charset=utf-8",
  "/favicon.svg": "image/svg+xml",
  "/manifest.webmanifest": "application/manifest+json; charset=utf-8",
  "/sw.js": "application/javascript; charset=utf-8",
  "/offline.html": "text/html; charset=utf-8",
  "/icons/icon-192.png": "image/png",
  "/icons/icon-512.png": "image/png",
  "/icons/apple-touch-icon.png": "image/png",
  "/fonts/montserrat.woff": "font/woff"
};
var app = createServer(async (req, res) => {
  const send = (status, data) => {
    if (res.destroyed) return;
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data));
  };
  const method = (allowed) => {
    if (!allowed.includes(req.method || "")) {
      res.setHeader("Allow", allowed.join(", "));
      throw new HttpError(405, "Metode permintaan tidak didukung.");
    }
  };
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Referrer-Policy", "no-referrer");
  try {
    if (req.headers.host !== host) throw new HttpError(403, "Gunakan alamat lokal yang ditampilkan saat aplikasi dijalankan.");
    const origin = req.headers.origin;
    if (origin && origin !== "http://" + host) throw new HttpError(403, "Permintaan dari situs lain ditolak.");
    const url = new URL(req.url || "/", "http://" + host);
    if (url.pathname === "/api/health") {
      method(["GET"]);
      send(200, { status: "ok", mode: "local-single-user" });
      return;
    }
    const redirect = (location) => {
      res.writeHead(302, { Location: location });
      res.end();
    };
    if (url.pathname === "/auth/google/start") {
      method(["GET"]);
      if (!authorized(req.headers.cookie)) {
        redirect("/");
        return;
      }
      try {
        redirect(google.start());
      } catch (e) {
        redirect("/?google=gagal&pesan=" + encodeURIComponent(e instanceof GoogleError ? e.message : "Login Google belum bisa dimulai."));
      }
      return;
    }
    if (url.pathname === "/auth/google/callback") {
      method(["GET"]);
      try {
        await google.callback(url.searchParams);
        redirect("/?google=terhubung");
      } catch (e) {
        redirect("/?google=gagal&pesan=" + encodeURIComponent(e instanceof GoogleError ? e.message : "Login Google gagal diselesaikan."));
      }
      return;
    }
    if (url.pathname.startsWith("/api/")) {
      if (!authorized(req.headers.cookie)) throw new HttpError(401, "Buka halaman Automia untuk memulai sesi lokal.");
      if (url.pathname === "/api/analyze") {
        method(["POST"]);
        const input = analyzeSchema.parse(await body(req));
        send(200, { analysis: analyze(input.text, input.context), model: modelInfo });
        return;
      }
      if (url.pathname === "/api/workflows") {
        method(["GET", "POST"]);
        if (req.method === "GET") {
          const rows = db.prepare("SELECT * FROM workflows ORDER BY updatedAt DESC,id DESC LIMIT 100").all();
          send(200, { items: rows.map((r) => ({ ...r, payload: JSON.parse(r.payload) })) });
          return;
        }
        const data = saveSchema.parse(await body(req));
        if (!data.entities.title.trim()) throw new HttpError(400, "Judul perlu diisi.");
        if (data.status === "approved") {
          const issues = approvalIssues(data.entities, data.actions);
          if (issues.length) throw new HttpError(400, issues.join(" "));
        }
        const { requestId, ...operation } = data;
        const fingerprint = createHash2("sha256").update(JSON.stringify(operation)).digest("hex");
        if (requestId) {
          const prior = db.prepare("SELECT fingerprint,result FROM save_requests WHERE requestId=?").get(requestId);
          if (prior) {
            if (prior.fingerprint !== fingerprint) throw new HttpError(409, "Permintaan penyimpanan sudah dipakai untuk perubahan lain. Coba simpan kembali.");
            send(200, { ...JSON.parse(prior.result), replayed: true });
            return;
          }
        }
        const now = (/* @__PURE__ */ new Date()).toISOString(), payload = JSON.stringify({ entities: data.entities, actions: data.actions });
        db.exec("BEGIN IMMEDIATE");
        try {
          let saved;
          if (data.id) {
            if (!data.revision) throw new HttpError(400, "Versi draf tidak ditemukan.");
            const result = db.prepare("UPDATE workflows SET title=?,instruction=?,payload=?,status=?,updatedAt=?,revision=revision+1 WHERE id=? AND revision=?").run(data.entities.title.trim(), data.instruction, payload, data.status, now, data.id, data.revision);
            if (!result.changes) throw new HttpError(409, "Draf berubah atau tidak tersedia. Buka ulang dari riwayat.");
            saved = { id: data.id, revision: data.revision + 1, status: data.status };
          } else {
            const id = randomUUID();
            db.prepare("INSERT INTO workflows(id,title,instruction,payload,status,createdAt,updatedAt,revision) VALUES(?,?,?,?,?,?,?,?)").run(id, data.entities.title.trim(), data.instruction, payload, data.status, now, now, 1);
            saved = { id, revision: 1, status: data.status };
          }
          if (requestId) db.prepare("INSERT INTO save_requests VALUES(?,?,?)").run(requestId, fingerprint, JSON.stringify(saved));
          db.exec("COMMIT");
          send(data.id ? 200 : 201, saved);
          return;
        } catch (error) {
          db.exec("ROLLBACK");
          throw error;
        }
      }
      if (url.pathname === "/api/google/status") {
        method(["GET"]);
        send(200, google.status());
        return;
      }
      if (url.pathname === "/api/google/disconnect") {
        method(["POST"]);
        await body(req);
        send(200, await google.disconnect());
        return;
      }
      const googleMatch = url.pathname.match(/^\/api\/workflows\/([a-f0-9-]{36})\/google$/);
      if (googleMatch) {
        method(["GET", "POST"]);
        const row = db.prepare("SELECT * FROM workflows WHERE id=?").get(googleMatch[1]);
        if (!row) throw new HttpError(404, "Draf tidak ditemukan.");
        if (req.method === "GET") {
          send(200, { revision: row.revision, done: google.history(googleMatch[1], Number(row.revision)) });
          return;
        }
        const input = googleActionSchema.parse(await body(req));
        if (row.revision !== input.revision) throw new HttpError(409, "Draf sudah berubah. Buka versi terbaru dari riwayat sebelum mengirim.");
        if (row.status !== "approved") throw new HttpError(409, "Setujui hasil terlebih dahulu sebelum mengirim ke Google.");
        const p = JSON.parse(row.payload);
        const need = input.action === "gmail" ? "email" : input.action === "calendar" ? "calendar" : "html_invitation";
        if (!p.actions.includes(need)) throw new HttpError(400, "Draf ini tidak memuat " + (need === "email" ? "email" : need === "calendar" ? "acara kalender" : "undangan") + ".");
        const issues = approvalIssues(p.entities, [need]);
        if (issues.length) throw new HttpError(400, issues.join(" "));
        if (need === "html_invitation" && !validRecipients(p.entities.recipient)) throw new HttpError(400, "Isi alamat email penerima undangan yang valid, dipisahkan dengan koma jika lebih dari satu.");
        send(200, await google.perform(googleMatch[1], input.revision, input.action, p.entities));
        return;
      }
      const match = url.pathname.match(/^\/api\/workflows\/([a-f0-9-]{36})\/export$/);
      if (match) {
        method(["GET"]);
        const revision = url.searchParams.get("revision");
        if (!revision || !/^\d+$/.test(revision) || !Number.isSafeInteger(Number(revision)) || Number(revision) < 1) throw new HttpError(400, "Versi hasil belum dipilih. Buka draf dari riwayat, periksa, lalu unduh kembali.");
        const row = db.prepare("SELECT * FROM workflows WHERE id=?").get(match[1]);
        if (!row) throw new HttpError(404, "Draf tidak ditemukan.");
        if (row.revision !== Number(revision)) throw new HttpError(409, "Draf sudah berubah. Buka versi terbaru dari riwayat sebelum mengunduh.");
        if (row.status !== "approved") throw new HttpError(409, "Setujui pratinjau sebelum mengunduh.");
        const p = JSON.parse(row.payload), format = url.searchParams.get("format");
        let content = "", type = "";
        if (format === "html" && p.actions.includes("html_invitation")) {
          content = invitation(p.entities);
          type = "text/html";
        } else if (format === "eml" && p.actions.includes("email")) {
          content = emailFile(p.entities);
          type = "message/rfc822";
        } else if (format === "ics" && p.actions.includes("calendar")) {
          content = calendar(p.entities, match[1]);
          type = "text/calendar";
        } else throw new HttpError(400, "Jenis file tidak sesuai draf.");
        res.writeHead(200, { "Content-Type": type + "; charset=utf-8", "Content-Disposition": 'attachment; filename="automia-' + match[1] + "." + format + '"' });
        res.end(content);
        return;
      }
      throw new HttpError(404, "Halaman tidak ditemukan.");
    }
    method(["GET", "HEAD"]);
    if (url.pathname === "/") {
      res.setHeader("Set-Cookie", "automia_session=" + secret + "; HttpOnly; SameSite=Strict; Path=/");
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; frame-src 'self' about:; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'" });
      res.end(req.method === "HEAD" ? "" : '<!doctype html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffffff"><title>Automia: Ruang kerja lebih ringan</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/app.css"></head><body><div id="root"></div><script src="/app.js" defer></script></body></html>');
      return;
    }
    if (assets[url.pathname]) {
      const assetPath = path2.join(base, "public", url.pathname.slice(1));
      if (!existsSync2(assetPath)) throw new HttpError(404, "Berkas aplikasi belum tersedia. Bangun ulang aplikasi.");
      res.writeHead(200, { "Content-Type": assets[url.pathname] });
      res.end(req.method === "HEAD" ? void 0 : readFileSync2(assetPath));
      return;
    }
    throw new HttpError(404, "Halaman tidak ditemukan.");
  } catch (e) {
    if (e instanceof HttpError || e instanceof GoogleError) send(e.status, { error: e.message });
    else if (e instanceof external_exports.ZodError) send(400, { error: validationMessage(e) });
    else {
      console.error("Request failed", e instanceof Error ? e.name : "unknown");
      send(500, { error: "Layanan mengalami kendala. Coba kembali." });
    }
  }
});
app.requestTimeout = 3e4;
app.headersTimeout = 15e3;
app.listen(port, "127.0.0.1", () => console.log("Automia siap: http://" + host + "\nMode lokal satu pengguna. Tutup jendela ini untuk menghentikan server."));
app.on("error", (err) => {
  console.error("Server gagal dimulai:", err.message);
  process.exitCode = 1;
});
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => app.close(() => {
  db.close();
  process.exit(0);
}));
