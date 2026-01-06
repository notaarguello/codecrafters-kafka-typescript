import * as p from "../primitives";
import { RecordBatchArray } from "../records";
// import * as b from "./bases"
// import { UnknownRequest } from "./unknown"

// Request

/*
Fetch Request (Version: 16) => max_wait_ms min_bytes max_bytes isolation_level session_id session_epoch [topics] [forgotten_topics_data] rack_id _tagged_fields
  max_wait_ms => INT32
  min_bytes => INT32
  max_bytes => INT32
  isolation_level => INT8
  session_id => INT32
  session_epoch => INT32
  topics => topic_id [partitions] _tagged_fields
    topic_id => UUID
    partitions => partition current_leader_epoch fetch_offset last_fetched_epoch log_start_offset partition_max_bytes _tagged_fields
      partition => INT32
      current_leader_epoch => INT32
      fetch_offset => INT64
      last_fetched_epoch => INT32
      log_start_offset => INT64
      partition_max_bytes => INT32
  forgotten_topics_data => topic_id [partitions] _tagged_fields
    topic_id => UUID
    partitions => INT32
  rack_id => COMPACT_STRING
*/

const FReqPartition = p.StructOf({
  partition: p.Int32B,
  currentLeaderEpoch: p.Int32B,
  fetchOffset: p.Int64B,
  lastFetchedEpoch: p.Int32B,
  logStartOffset: p.Int64B,
  partitionMaxBytes: p.Int32B,
  tagBuffer: p.TaggedFieldsSection,
});

const FReqTopic = p.StructOf({
  topicId: p.UUID,
  partitions: p.ArrayOf(FReqPartition),
  tagBuffer: p.TaggedFieldsSection,
});

const FReqForgottenTopicData = p.StructOf({
  topicId: p.UUID,
  partitions: p.ArrayOf(p.Int32B),
  tagBuffer: p.TaggedFieldsSection,
});

export const FetchRequestV16 = p.StructOf({
  maxWaitMs: p.Int32B,
  minBytes: p.Int32B,
  maxBytes: p.Int32B,
  isolationLevel: p.Int8B,
  sessionId: p.Int32B,
  sessionEpoch: p.Int32B,
  topics: p.ArrayOf(FReqTopic),
  forgottenTopicsData: p.ArrayOf(FReqForgottenTopicData),
  rackId: p.CompactString,
  tagBuffer: p.TaggedFieldsSection,
});
export type FetchRequestV16 = InstanceType<typeof FetchRequestV16>;

// Response

const FResPartitionAbortedTx = p.StructOf({
  producerId: p.Int64B,
  firstOffset: p.Int64B,
  tagBuffer: p.TaggedFieldsSection,
});

export const FResPartition = p.StructOf({
  partitionIndex: p.Int32B,
  errorCode: p.Int16B,
  highWaterMark: p.Int64B,
  lastStableOffset: p.Int64B,
  logStartOffset: p.Int64B,
  abortedTransactions: p.ArrayOf(FResPartitionAbortedTx),
  preFerredReadReplica: p.Int32B,
  records: RecordBatchArray,
  tagBuffer: p.TaggedFieldsSection,
});

export type FResPartition = InstanceType<typeof FResPartition>;
export const FResTopic = p.StructOf({
  topicId: p.UUID,
  partitions: p.ArrayOf(FResPartition),
  tagBuffer: p.TaggedFieldsSection,
});
export type FResTopic = InstanceType<typeof FResTopic>;

export const FetchResponseV16 = p.StructOf({
  throttleTimeMs: p.UInt32B,
  errorCode: p.UInt16B,
  sessionId: p.UInt32B,
  topics: p.ArrayOf(FResTopic),
  tagBuffer: p.TaggedFieldsSection,
});
export type FetchResponseV16 = InstanceType<typeof FetchResponseV16>;
