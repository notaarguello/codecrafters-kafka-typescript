import * as p from "./primitives";
import { TaggedFieldsSection } from "./taggedFieldsSection";

interface TopicRequestMap extends p.PrimitiveMap {
    topicName: p.String;
    tagBuffer: TaggedFieldsSection
}

const topicRequestSchema = {
    topicName: p.String,
    tagBuffer: TaggedFieldsSection
}

export class TopicRequest extends p.PrimitiveStruct<TopicRequestMap> {
    constructor(input: Buffer | p.StructInput<TopicRequestMap>) {
        super(input, topicRequestSchema)
    }
}

export class TopicsRequest extends p.CompactArray<TopicRequest> {
    constructor(input: Buffer | p.ArrayInput<TopicRequest>) {
        super(input, TopicRequest)
    }
}

interface DescribeTopicPartitionsRequestV0Map extends p.PrimitiveMap {
    topics: TopicsRequest;
    tagBuffer: TaggedFieldsSection;
}

const describeTopicPartitionsRequestV0Schema = {
    topics: TopicsRequest,
    tagBuffer: TaggedFieldsSection
}

export class DescribeTopicPartitions extends p.PrimitiveStruct<DescribeTopicPartitionsRequestV0Map> {
    constructor(input: Buffer | p.StructInput<DescribeTopicPartitionsRequestV0Map>) {
        super(input, describeTopicPartitionsRequestV0Schema)
    }
}

export class Partitions extends p.CompactArray<p.UInt32B> {
    constructor(input: Buffer | p.ArrayInput<p.UInt32B>) {
        super([], p.UInt32B)
    }
}


interface TopicResponseMap extends p.PrimitiveMap {
    errorCode: p.UInt16B;
    topicName: p.String;
}

const topicResponseSchema = {
    errorCode: p.UInt16B,
    topicName: p.String,
    topicId: p.UUID,
    isInternal: p.Bool,
    partitions: Partitions,
    topicAuthorizedOperations: p.UInt32B,
    tagBuffer: TaggedFieldsSection
}

export class TopicResponse extends p.PrimitiveStruct<TopicResponseMap> {
    constructor(input: Buffer | p.StructInput<TopicResponseMap>) {
        super(input, topicResponseSchema)
    }
}

export class TopicsResponse extends p.CompactArray<TopicResponse> {
    constructor(input: Buffer | p.ArrayInput<TopicResponse>) {
        super(input, TopicResponse)
    }
}

interface DescribeTopicPartitionsResponseV0Map extends p.PrimitiveMap {
    throttleTimeMs: p.UInt32B;
    topics: TopicsResponse;
    nextCursor: p.Int8B;
    tagBuffer: TaggedFieldsSection;
}

const DescribeTopicPartitionsResponseV0Schema = {
    throttleTimeMs: p.UInt32B,
    topics: TopicsResponse,
    nextCursor: p.Int8B,
    tagBuffer: TaggedFieldsSection
}

export class DescribeTopicPartitionsResponseV0 extends p.PrimitiveStruct<DescribeTopicPartitionsResponseV0Map> {
    constructor(input: Buffer | p.StructInput<DescribeTopicPartitionsResponseV0Map>) {
        super(input, DescribeTopicPartitionsResponseV0Schema)
    }
}