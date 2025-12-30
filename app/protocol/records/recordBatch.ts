import * as p from "../primitives";
import { Record } from "./record";

export const RecordBatchHeader = p.StructOf({
    baseOffset: p.Int64B,
    batchLength: p.Int32B,
    partitionLeaderEpoch: p.Int32B,
    magic: p.Int8B,
    crc: p.UInt32B,
    attributes: p.Int16B,
    lastOffsetDelta: p.Int32B,
    baseTimestamp: p.Int64B,
    maxTimestamp: p.Int64B,
    producerId: p.Int64B,
    producerEpoch: p.Int16B,
    baseSequence: p.Int32B,
    // recordCount moved to records array prefix (Int32Array)
});
export type RecordBatchHeader = InstanceType<typeof RecordBatchHeader>;

interface RecordBatchMap extends p.PrimitiveMap {
    header: RecordBatchHeader;
    records: p.Int32Array<Record>;
}

const recordBatchSchema = {
    header: RecordBatchHeader,
    records: p.Int32ArrayOf(Record),
};

export class RecordBatch extends p.PrimitiveStruct<RecordBatchMap> {
    constructor(input: Buffer | p.StructInput<RecordBatchMap>) {
        super(input, recordBatchSchema);
    }
}

export class RecordBatchArray extends p.Primitive<RecordBatch[], p.PrimitiveConstructor<RecordBatch>, p.ArrayInput<RecordBatch>> {
    constructor(
        input: Buffer | p.ArrayInput<RecordBatch>
    ) {
        super(input, RecordBatch);
    };
    public get byteLength(): number {
        let sum = 0;
        for (const val of this.value) {
            sum += val.byteLength;
        }
        return sum;
    };
    protected cast(input: p.ArrayInput<RecordBatch>, itemType: p.PrimitiveConstructor<RecordBatch>): RecordBatch[] {
        return (input).map((item) => {
            if (item instanceof p.Primitive) return item;
            return new itemType(item);
        });
    }
    protected readFromBuffer(buf: Buffer): RecordBatch[] {
        if (buf.byteLength === 0) {
            return []
        }
        let offset =  0;
        const result: RecordBatch[] = [];
        while (offset < buf.byteLength) {
            try {
                const item = new RecordBatch(buf.subarray(offset));
                result.push(item);
                offset += item.byteLength;
            } catch {
                console.log(`Unable to parse record at offset: ${offset}`)
                break;
            }
        }
        return result;
    }
    public toBuffer(): Buffer {
        return Buffer.concat(this.value.map(v => v.toBuffer()))
    }
    public toJSON(): any[] {
        return this.value.map(v => v.toJSON());
    }
}
