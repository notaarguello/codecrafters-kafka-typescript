import * as p from "../primitives";

export abstract class RequestBody<
  T extends p.PrimitiveMap,
> extends p.PrimitiveStruct<T> {}
export abstract class ResponseBody<
  T extends p.PrimitiveMap,
> extends p.PrimitiveStruct<T> {}
