import * as p from "../primitives";

// Request
export const DTReqTopic = p.StructOf({
  topicName: p.CompactString,
  tagBuffer: p.TaggedFieldsSection,
});
export type DTReqTopic = InstanceType<typeof DTReqTopic>;

export const DescribeTopicPartitionsRequestV0 = p.StructOf({
  topics: p.ArrayOf(DTReqTopic),
  tagBuffer: p.TaggedFieldsSection,
});
export type DescribeTopicPartitionsRequestV0 = InstanceType<
  typeof DescribeTopicPartitionsRequestV0
>;

// Response
export const DTResPartition = p.StructOf({
  errorCode: p.UInt16B,
  partitionIndex: p.UInt32B,
  leaderId: p.UInt32B,
  leaderEpoch: p.UInt32B,
  replicaNodes: p.ArrayOf(p.UInt32B),
  isrNodes: p.ArrayOf(p.UInt32B),
  eligibleLeaderReplicas: p.ArrayOf(p.UInt32B),
  lastKnownElr: p.ArrayOf(p.UInt32B),
  offlineReplicas: p.ArrayOf(p.UInt32B),
  tagBuffer: p.TaggedFieldsSection,
});
export type DTResPartition = InstanceType<typeof DTResPartition>;

export const DTResTopic = p.StructOf({
  errorCode: p.UInt16B,
  topicName: p.CompactString,
  topicId: p.UUID,
  isInternal: p.Bool,
  partitions: p.ArrayOf(DTResPartition),
  topicAuthorizedOperations: p.UInt32B,
  tagBuffer: p.TaggedFieldsSection,
});
export type DTResTopic = InstanceType<typeof DTResTopic>;

export const DescribeTopicPartitionsResponseV0 = p.StructOf({
  throttleTimeMs: p.UInt32B,
  topics: p.ArrayOf(DTResTopic),
  nextCursor: p.Int8B,
  tagBuffer: p.TaggedFieldsSection,
});
export type DescribeTopicPartitionsResponseV0 = InstanceType<
  typeof DescribeTopicPartitionsResponseV0
>;
