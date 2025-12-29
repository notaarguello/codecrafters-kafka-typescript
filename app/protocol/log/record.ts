import * as p from "../primitives";

export const Record = p.StructOf({
    length: p.SignedVarint,
    attributes: p.Int8B,
    timestampDelta: p.SignedVarint,
    offsetDelta: p.SignedVarint,
    key: p.VarBytes,
    value: p.VarBytes,
    headersCount: p.SignedVarint
    // Note: headers parsing skipped for now
});
export type Record = InstanceType<typeof Record>;
