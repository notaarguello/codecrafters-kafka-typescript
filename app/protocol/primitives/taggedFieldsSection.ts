import * as p from ".";

export const TaggedField = p.StructOf({
    tag: p.UnsignedVarInt,
    data: p.CompactBytes
});
export type TaggedField = InstanceType<typeof TaggedField>;

export class TaggedFieldsSection extends p.CompactArray<TaggedField> {
    constructor(input: Buffer | p.ArrayInput<TaggedField>) {
        super(input, TaggedField);
    }
    // ToDo: try to add support for value = null here
    public override toBuffer(): Buffer {
        if (this.value.length === 0) {
            return p.Varint.encode(0);
        }
        return super.toBuffer();
    }
}