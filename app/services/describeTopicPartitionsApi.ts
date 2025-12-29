import * as pt from "../protocol"


export function describeTopicPartitionsApi(request: pt.RequestV2<pt.DescribeTopicPartitionsRequestV0>):  pt.DescribeTopicPartitionsResponseV0 {
    
    const requestTopics = request.value.body.value.topics.value
    const errorCode = 3;
    const topicId = '00000000-0000-0000-0000-000000000000';
    const isInternal = false;
    const partitionsArray = new pt.Partitions([]);
    const topicAuthorizedOperations = 0
    const topics = requestTopics.map(
        (topic: pt.TopicRequest) => {
            return new pt.TopicResponse(
                {
                    errorCode: errorCode,
                    topicName: topic.value.topicName,
                    topicId: topicId,
                    isInternal: isInternal,
                    partitions: partitionsArray,
                    topicAuthorizedOperations: topicAuthorizedOperations,
                    tagBuffer: []
                }
            )
        }
    )
    const throttleTimeMs = 0;
    const nextCursor = -1;

    return new pt.DescribeTopicPartitionsResponseV0({
        throttleTimeMs: throttleTimeMs,
        topics: topics,
        nextCursor: nextCursor,
        tagBuffer: []
    })
}