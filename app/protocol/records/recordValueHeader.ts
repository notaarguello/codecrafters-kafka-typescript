import * as p from "../primitives";

export const RecordValueHeader = p.StructOf({
    frameVersion: p.Int8B,
    type: p.Int8B,
    version: p.Int8B
});
export type RecordValueHeader = InstanceType<typeof RecordValueHeader>;
