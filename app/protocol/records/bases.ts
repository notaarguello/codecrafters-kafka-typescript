import * as p from "../primitives";

export abstract class RecordValue<
  T extends p.PrimitiveMap,
> extends p.PrimitiveStruct<T> {
  private static registry = new Map<
    number,
    p.PrimitiveConstructor<RecordValue<any>>
  >();
  private static unknownCtor: p.PrimitiveConstructor<RecordValue<any>>;

  public static register(
    typeCode: number,
    ctor: p.PrimitiveConstructor<RecordValue<any>>,
  ): void {
    RecordValue.registry.set(typeCode, ctor);
  }

  public static resolve(
    typeCode: number,
  ): p.PrimitiveConstructor<RecordValue<any>> {
    return RecordValue.registry.get(typeCode) ?? RecordValue.unknownCtor;
  }

  public static setUnknownType(
    ctor: p.PrimitiveConstructor<RecordValue<any>>,
  ): void {
    RecordValue.unknownCtor = ctor;
  }
}
