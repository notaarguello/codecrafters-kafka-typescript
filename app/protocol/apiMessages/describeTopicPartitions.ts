import * as p from "../primitives";
import { ApiKey } from "./apiVersions";


// Request
interface TopicRequestMap extends p.PrimitiveMap {
    topicName: p.CompactString;
    tagBuffer: p.TaggedFieldsSection
}

const topicRequestSchema = {
    topicName: p.CompactString,
    tagBuffer: p.TaggedFieldsSection
}

export class TopicRequest extends p.PrimitiveStruct<TopicRequestMap> {
    constructor(input: Buffer | p.StructInput<TopicRequestMap>) {
        super(input, topicRequestSchema)
    }
}

interface DescribeTopicPartitionsRequestV0Map extends p.PrimitiveMap {
    topics: p.CompactArray<TopicRequest>;
    tagBuffer: p.TaggedFieldsSection;
}

const describeTopicPartitionsRequestV0Schema = {
    topics: p.ArrayOf(TopicRequest),
    tagBuffer: p.TaggedFieldsSection
}

export class DescribeTopicPartitionsRequestV0 extends p.PrimitiveStruct<DescribeTopicPartitionsRequestV0Map> {
    constructor(input: Buffer | p.StructInput<DescribeTopicPartitionsRequestV0Map>) {
        super(input, describeTopicPartitionsRequestV0Schema)
    }
}


// Response

// Just a dumb stub for now
interface PartitionMap extends p.PrimitiveMap {
    errorCode: p.UInt16B;
    partitionIndex: p.UInt32B;
    leaderId: p.UInt32B;
    leaderEpoch: p.UInt32B;
    replicaNodes: p.CompactArray<p.UInt32B>;
    isrNodes: p.CompactArray<p.UInt32B>;
    eligibleLeaderReplicas: p.CompactArray<p.UInt32B>;
    lastKnownElr: p.CompactArray<p.UInt32B>;
    offlineReplicas: p.CompactArray<p.UInt32B>;
    tagBuffer: p.TaggedFieldsSection;
}

const PartitionSchema = {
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
}

export class Partition extends p.PrimitiveStruct<PartitionMap> {
    constructor(input: Buffer | p.StructInput<PartitionMap>) {
        super(input, PartitionSchema)
    }
}

interface TopicResponseMap extends p.PrimitiveMap {
    errorCode: p.UInt16B;
    topicName: p.CompactString;
    topicId: p.UUID;
    isInternal: p.Bool;
    partitions: p.CompactArray<Partition>;
    topicAuthorizedOperations: p.UInt32B;
    tagBuffer: p.TaggedFieldsSection
}

const topicResponseSchema = {
    errorCode: p.UInt16B,
    topicName: p.CompactString,
    topicId: p.UUID,
    isInternal: p.Bool,
    partitions: p.ArrayOf(Partition),
    topicAuthorizedOperations: p.UInt32B,
    tagBuffer: p.TaggedFieldsSection
}

export class TopicResponse extends p.PrimitiveStruct<TopicResponseMap> {
    constructor(input: Buffer | p.StructInput<TopicResponseMap>) {
        super(input, topicResponseSchema)
    }
}

interface DescribeTopicPartitionsResponseV0Map extends p.PrimitiveMap {
    throttleTimeMs: p.UInt32B;
    topics: p.CompactArray<TopicResponse>;
    nextCursor: p.Int8B;
    tagBuffer: p.TaggedFieldsSection;
}

const DescribeTopicPartitionsResponseV0Schema = {
    throttleTimeMs: p.UInt32B,
    topics: p.ArrayOf(TopicResponse),
    nextCursor: p.Int8B,
    tagBuffer: p.TaggedFieldsSection
}

export class DescribeTopicPartitionsResponseV0 extends p.PrimitiveStruct<DescribeTopicPartitionsResponseV0Map> {
    constructor(input: Buffer | p.StructInput<DescribeTopicPartitionsResponseV0Map>) {
        super(input, DescribeTopicPartitionsResponseV0Schema)
    }
}
