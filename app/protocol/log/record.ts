import * as p from "../primitives";
import { RecordValueHeader } from "./recordValueHeader";
import { RecordValue } from "./bases";

interface RecordMap<T extends RecordValue<any>> extends p.PrimitiveMap {
    length: p.SignedVarint;
    attributes: p.Int8B;
    timestampDelta: p.SignedVarint;
    offsetDelta: p.SignedVarint;
    key: p.VarBytes;
    valueLength: p.SignedVarint;
    valueHeader: RecordValueHeader;
    value: T;
    headersCount: p.SignedVarint;
}

export class Record<T extends RecordValue<any>> extends p.PrimitiveStruct<RecordMap<T>> {
    constructor(
        input: Buffer | p.StructInput<RecordMap<T>>,
        ValueClass: p.PrimitiveConstructor<T>
    ) {
        const schema = {
            length: p.SignedVarint,
            attributes: p.Int8B,
            timestampDelta: p.SignedVarint,
            offsetDelta: p.SignedVarint,
            key: p.VarBytes,
            valueLength: p.SignedVarint,
            valueHeader: RecordValueHeader,
            value: ValueClass,
            headersCount: p.SignedVarint
        };
        super(input, schema as p.StructSchema<RecordMap<T>>);
    }
}
