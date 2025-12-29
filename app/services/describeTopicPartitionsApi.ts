import * as pt from "../protocol"
import { responseHeader } from "./responseHeader"

export function describeTopicPartitionsApi(request: pt.RequestV2<pt.DescribeTopicPartitionsRequestV0>):  pt.DescribeTopicPartitionsResponseV0 {
    const errorCode = 3;
    const topicId = '00000000-0000-0000-0000-000000000000';
    const topicName = 'foo'
    const isInternal = false;
    const partitionsArray = new pt.Partitions([]);
    const topicAuthorizedOperations = 0
    const topics = [new pt.TopicResponse(
        {
            errorCode: errorCode,
            topicName: topicName,
            topicId: topicId,
            isInternal: isInternal,
            partitions: partitionsArray,
            topicAuthorizedOperations: topicAuthorizedOperations,
            tagBuffer: []
        }
    )]
    const throttleTimeMs = 0;
    const nextCursor = -1;

    return new pt.DescribeTopicPartitionsResponseV0({
        throttleTimeMs: throttleTimeMs,
        topics: topics,
        nextCursor: nextCursor,
        tagBuffer: []
    })
}