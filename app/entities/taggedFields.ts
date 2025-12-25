import { UnsignedVarInt, CompactBytes } from "./primitives/scalar";
import { PrimitiveStruct } from "./primitives/struct";
import type { PrimitiveMap, StructSchema } from "./primitives/struct";
import { CompactArray } from "./primitives/array";


export interface TaggedFieldMap extends PrimitiveMap {
    tag: UnsignedVarInt;
    data: CompactBytes;
};


export class TaggedField extends PrimitiveStruct<TaggedFieldMap> {
    protected get schema(): StructSchema<TaggedFieldMap> {
        return {
            tag: UnsignedVarInt,
            data: CompactBytes
        }
    };
};
export type TaggedFieldsSection = CompactArray<TaggedField>;