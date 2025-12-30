import * as p from "../primitives";
import { RecordValueHeader } from "./recordValueHeader";
import { RecordValue } from "./bases";
import { UnknownRecordValue } from "./unknown";

interface RecordValueFieldMap extends p.PrimitiveMap {
    length: p.SignedVarint;
    header: RecordValueHeader;
    body: RecordValue<any>;
}

const recordValueFieldSchema = {
    length: p.SignedVarint,
    header: RecordValueHeader,
    body: UnknownRecordValue,
};

export class RecordValueField extends p.PrimitiveStruct<RecordValueFieldMap> {
    constructor(input: Buffer | p.StructInput<RecordValueFieldMap>) {
        super(input, recordValueFieldSchema);
    }

    // Polymorphic dispatch: resolve body type based on header.type
    protected resolveConstructor(
        key: keyof RecordValueFieldMap,
        context: p.StructInput<RecordValueFieldMap> | Partial<RecordValueFieldMap>
    ): p.PrimitiveConstructor<any> | undefined {
        if (key === 'body') {
            const header = context.header;
            let typeCode: number;
            if (header instanceof p.Primitive) {
                typeCode = header.value.type.value;
            } else {
                const typeVal = (header as any).type;
                typeCode = (typeVal instanceof p.Primitive) ? typeVal.value : typeVal;
            }
            return RecordValue.resolve(typeCode);
        }
        return undefined;
    }

    // Auto-compute length before serialization
    protected onBeforeSerialize(): void {
        const headerLen = this.value.header.byteLength;
        const bodyLen = this.value.body.byteLength;
        this.value.length.value = headerLen + bodyLen;
    }

    // Override readFromBuffer to slice buffer based on length
    protected readFromBuffer(buf: Buffer): RecordValueFieldMap {
        // 1. Read length first to know the content size
        const length = new p.SignedVarint(buf);
        const lengthBytes = length.byteLength;
        const contentLen = length.value;

        // 2. Slice buffer to exact size (length field + content)
        const slicedBuf = buf.subarray(0, lengthBytes + contentLen);

        // 3. Let parent handle the rest (will use resolveConstructor for body)
        return super.readFromBuffer(slicedBuf);
    }
}
