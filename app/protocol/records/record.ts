import * as p from "../primitives";
import { RecordValueField } from "./recordValueField";

interface RecordMap extends p.PrimitiveMap {
    length: p.SignedVarint;
    attributes: p.Int8B;
    timestampDelta: p.SignedVarint;
    offsetDelta: p.SignedVarint;
    key: p.VarBytes;
    recordValue: RecordValueField;
    headersCount: p.SignedVarint;
}

const recordSchema = {
    length: p.SignedVarint,
    attributes: p.Int8B,
    timestampDelta: p.SignedVarint,
    offsetDelta: p.SignedVarint,
    key: p.VarBytes,
    recordValue: RecordValueField,
    headersCount: p.SignedVarint,
};

export class Record extends p.PrimitiveStruct<RecordMap> {
    constructor(input: Buffer | p.StructInput<RecordMap>) {
        super(input, recordSchema);
    }

    protected onBeforeSerialize(): void {
        // Compute record length = all fields except length itself
        let contentLen = 0;
        for (const key in this.value) {
            if (key !== 'length') {
                contentLen += (this.value as any)[key].byteLength;
            }
        }
        this.value.length.value = contentLen;
    }
}
