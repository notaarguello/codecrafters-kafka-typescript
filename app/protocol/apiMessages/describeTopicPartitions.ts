import * as p from "../primitives";

// Request
export const TopicRequest = p.StructOf({
    topicName: p.CompactString,
    tagBuffer: p.TaggedFieldsSection
});
export type TopicRequest = InstanceType<typeof TopicRequest>;

export const DescribeTopicPartitionsRequestV0 = p.StructOf({
    topics: p.ArrayOf(TopicRequest),
    tagBuffer: p.TaggedFieldsSection
});
export type DescribeTopicPartitionsRequestV0 = InstanceType<typeof DescribeTopicPartitionsRequestV0>;


// Response
export const Partition = p.StructOf({
    errorCode: p.UInt16B,
    partitionIndex: p.UInt32B,
    leaderId: p.UInt32B,
    leaderEpoch: p.UInt32B,
    replicaNodes: p.ArrayOf(p.UInt32B),
    isrNodes: p.ArrayOf(p.UInt32B),
    eligibleLeaderReplicas: p.ArrayOf(p.UInt32B),
    lastKnownElr: p.ArrayOf(p.UInt32B),
    offlineReplicas: p.ArrayOf(p.UInt32B),
    tagBuffer: p.TaggedFieldsSection
});
export type Partition = InstanceType<typeof Partition>;

export const TopicResponse = p.StructOf({
    errorCode: p.UInt16B,
    topicName: p.CompactString,
    topicId: p.UUID,
    isInternal: p.Bool,
    partitions: p.ArrayOf(Partition),
    topicAuthorizedOperations: p.UInt32B,
    tagBuffer: p.TaggedFieldsSection
});
export type TopicResponse = InstanceType<typeof TopicResponse>;

export const DescribeTopicPartitionsResponseV0 = p.StructOf({
    throttleTimeMs: p.UInt32B,
    topics: p.ArrayOf(TopicResponse),
    nextCursor: p.Int8B,
    tagBuffer: p.TaggedFieldsSection
});
export type DescribeTopicPartitionsResponseV0 = InstanceType<typeof DescribeTopicPartitionsResponseV0>;
