import * as p from "../primitives";
import { Record } from "../records";
// import * as b from "./bases"
// import { UnknownRequest } from "./unknown"

// Request
export const FetchRequestV16 = p.StructOf({
  topicName: p.CompactString,
  tagBuffer: p.TaggedFieldsSection,
});
export type FetchRequestV16 = InstanceType<typeof FetchRequestV16>;

// Response

//const FResTopic = any
//const FResPartition = any
//const FResPartitionAbortedTx = any

const FResPartitionAbortedTx = p.StructOf({
  producerId: p.Int64B,
  firstOffset: p.Int64B,
  tagBuffer: p.TaggedFieldsSection,
});

const FResPartition = p.StructOf({
  partitionIndex: p.Int32B,
  errorCode: p.Int32B,
  highWaterMark: p.Int64B,
  lastStableOffset: p.Int64B,
  logStartOffset: p.Int64B,
  abortedTransactions: p.ArrayOf(FResPartitionAbortedTx),
  preFerredReadReplica: p.Int32B,
  records: p.ArrayOf(Record),
  tagBuffer: p.TaggedFieldsSection,
});

const FResTopic = p.StructOf({
  topicId: p.UUID,
  partitions: p.ArrayOf(FResPartition),
  tagBuffer: p.TaggedFieldsSection,
});

export const FetchResponseV16 = p.StructOf({
  throttleTimeMs: p.UInt32B,
  errorCode: p.UInt16B,
  sessionId: p.UInt32B,
  topics: p.ArrayOf(FResTopic),
  tagBuffer: p.TaggedFieldsSection,
});
export type FetchResponseV16 = InstanceType<typeof FetchResponseV16>;
