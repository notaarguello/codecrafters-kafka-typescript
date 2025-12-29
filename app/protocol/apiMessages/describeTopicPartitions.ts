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

export class TopicsRequest extends p.CompactArray<TopicRequest> {
    constructor(input: Buffer | p.ArrayInput<TopicRequest>) {
        super(input, TopicRequest)
    }
}

interface DescribeTopicPartitionsRequestV0Map extends p.PrimitiveMap {
    topics: TopicsRequest;
    tagBuffer: p.TaggedFieldsSection;
}

const describeTopicPartitionsRequestV0Schema = {
    topics: TopicsRequest,
    tagBuffer: p.TaggedFieldsSection
}

export class DescribeTopicPartitionsRequestV0 extends p.PrimitiveStruct<DescribeTopicPartitionsRequestV0Map> {
    constructor(input: Buffer | p.StructInput<DescribeTopicPartitionsRequestV0Map>) {
        super(input, describeTopicPartitionsRequestV0Schema)
    }
}


// Response

// Just a dumb stub for now
export class Partitions extends p.CompactArray<p.UInt32B> {
    constructor(input: Buffer | p.ArrayInput<p.UInt32B>) {
        super([], p.UInt32B)
    }
}


interface TopicResponseMap extends p.PrimitiveMap {
    errorCode: p.UInt16B;
    topicName: p.CompactString;
}

const topicResponseSchema = {
    errorCode: p.UInt16B,
    topicName: p.CompactString,
    topicId: p.UUID,
    isInternal: p.Bool,
    partitions: Partitions,
    topicAuthorizedOperations: p.UInt32B,
    tagBuffer: p.TaggedFieldsSection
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
    tagBuffer: p.TaggedFieldsSection;
}

const DescribeTopicPartitionsResponseV0Schema = {
    throttleTimeMs: p.UInt32B,
    topics: TopicsResponse,
    nextCursor: p.Int8B,
    tagBuffer: p.TaggedFieldsSection
}

export class DescribeTopicPartitionsResponseV0 extends p.PrimitiveStruct<DescribeTopicPartitionsResponseV0Map> {
    constructor(input: Buffer | p.StructInput<DescribeTopicPartitionsResponseV0Map>) {
        super(input, DescribeTopicPartitionsResponseV0Schema)
    }
}

export const DescribeTopicPartitionsKey = new ApiKey({
    apiKey: 75,
    minVersion: 0,
    maxVersion: 0,
    tagBuffer: []
  }
)