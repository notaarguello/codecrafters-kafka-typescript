import { UsignedVarInt, CompactBytes } from "./primitives/scalar";
import { PrimitiveStruct } from "./primitives/struct";
import type { PrimitiveMap, StructSchema } from "./primitives/struct";


export interface TaggedFieldMap extends PrimitiveMap {
    tag: UsignedVarInt;
    data: CompactBytes;
};


export class TaggedField extends PrimitiveStruct<TaggedFieldMap> {
    protected get schema(): StructSchema<TaggedFieldMap> {
        return {
            tag: UsignedVarInt,
            data: CompactBytes
        }
    };
};