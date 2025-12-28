import * as p from "./primitives";


interface TaggedFieldMap extends p.PrimitiveMap {
    tag: p.UnsignedVarInt;
    data: p.CompactBytes;
};

const taggedFieldSchema = {
    tag: p.UnsignedVarInt,
    data: p.CompactBytes
};

export class TaggedField extends p.PrimitiveStruct<TaggedFieldMap> {
    constructor(input: Buffer | p.StructInput<TaggedFieldMap>) {
        super(input, taggedFieldSchema);
    }
};

export class TaggedFieldsSection extends p.CompactArray<TaggedField> {
    constructor(input: Buffer | p.ArrayInput<TaggedField>) {
        super(input, TaggedField);
    }
}