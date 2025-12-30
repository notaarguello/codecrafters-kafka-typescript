import * as p from "../primitives";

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
    recordCount: p.Int32B
});
export type RecordBatchHeader = InstanceType<typeof RecordBatchHeader>;
