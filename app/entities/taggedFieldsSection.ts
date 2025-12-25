import * as p from "./primitives";


interface TaggedFieldMap extends p.PrimitiveMap {
    tag: p.UnsignedVarInt;
    data: p.CompactBytes;
};


export class TaggedField extends p.PrimitiveStruct<TaggedFieldMap> {
    protected get schema(): p.StructSchema<TaggedFieldMap> {
        return {
            tag: p.UnsignedVarInt,
            data: p.CompactBytes
        }
    };
};


export class TaggedFieldsSection extends p.CompactArray<TaggedField> {
    constructor(input: TaggedField[] | Buffer) {
        super(TaggedField, input);
    }
}