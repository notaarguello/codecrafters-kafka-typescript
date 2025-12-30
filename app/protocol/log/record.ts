import * as p from "../primitives";
import { RecordValueHeader } from "./recordValueHeader";
import { RecordValue } from "./bases";
import { UnknownRecordValue } from "./unknown";


interface RecordMap extends p.PrimitiveMap {
    length: p.SignedVarint;
    attributes: p.Int8B;
    timestampDelta: p.SignedVarint;
    offsetDelta: p.SignedVarint;
    key: p.VarBytes;
    valueLength: p.SignedVarint;
    valueHeader: RecordValueHeader;
    value: RecordValue<any>;
    headersCount: p.SignedVarint;
}

const recordSchema = {
    length: p.SignedVarint,
    attributes: p.Int8B,
    timestampDelta: p.SignedVarint,
    offsetDelta: p.SignedVarint,
    key: p.VarBytes,
    valueLength: p.SignedVarint,
    valueHeader: RecordValueHeader,
    value: UnknownRecordValue, 
    headersCount: p.SignedVarint,
};
// Input type: accepts Primitive instances OR raw values (like StructInput)
type RecordInput = {
    length?: number | p.SignedVarint;
    attributes: number | p.Int8B;
    timestampDelta: number | p.SignedVarint;
    offsetDelta: number | p.SignedVarint;
    key: Buffer | null | p.VarBytes;
    valueLength?: number | p.SignedVarint;
    valueHeader: RecordValueHeader | { frameVersion: number; type: number; version: number };
    value: RecordValue<any>;
    headersCount: number | p.SignedVarint;
};

export class Record extends p.PrimitiveStruct<RecordMap> {
    
    constructor(input: Buffer | p.StructInput<RecordMap>) {
        super(input, recordSchema);
    }

    protected resolveConstructor(key: keyof RecordMap, context: p.StructInput<RecordMap> | Partial<RecordMap>): p.PrimitiveConstructor<any> | undefined {
        if (key === 'value') {
            const header = context.valueHeader;

            let typeCode: number;
            if (header instanceof p.Primitive) {
                typeCode = header.value.type.value;
            } else {
                const typeVal = (header as any).type;
                typeCode = (typeVal instanceof p.Primitive) ? typeVal.value : typeVal;
            }
            return RecordValue.resolve(typeCode);
        }
        return undefined
    }

    protected onBeforeSerialize(): void {
        const valueHeaderLen = this.value.valueHeader.byteLength;
        const valueBodyLen = this.value.value.byteLength;
        this.value.valueLength.value = valueHeaderLen + valueBodyLen;

        // Compute length = all fields except length itself
        let contentLen = 0;
        for (const key in this.value) {
            if (key !== 'length') {
                contentLen += (this.value as any)[key].byteLength;
            }
        }
        this.value.length.value = contentLen;
    }
}
