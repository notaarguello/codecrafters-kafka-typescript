import * as pt from "../protocol"
import { CLUSTER_METADATA } from "./clusterMetadata";

// Error codes
const NONE = 0;
const UNKNOWN_TOPIC_OR_PARTITION = 3;

export function describeTopicPartitionsApi(request: pt.RequestV2<pt.DescribeTopicPartitionsRequestV0>): pt.DescribeTopicPartitionsResponseV0 {
    const requestTopics = request.value.body.value.topics.value;

    const topics = requestTopics.map((topic: pt.TopicRequest) => {
        const topicName = topic.value.topicName.value;
        const topicInfo = CLUSTER_METADATA.getTopic(topicName);

        if (!topicInfo) {
            // Topic not found
            return new pt.TopicResponse({
                errorCode: UNKNOWN_TOPIC_OR_PARTITION,
                topicName: topicName,
                topicId: '00000000-0000-0000-0000-000000000000',
                isInternal: false,
                partitions: [],
                topicAuthorizedOperations: 0,
                tagBuffer: []
            });
        }

        // Topic found - build partitions
        const partitionRecords = CLUSTER_METADATA.getPartitions(topicInfo.topicId);
        const partitions = partitionRecords.map((pr) => {
            const replicas = pr.value.replicas.value.map(r => r.value);
            const isr = pr.value.isr.value.map(r => r.value);
            return new pt.Partition({
                errorCode: NONE,
                partitionIndex: pr.value.partitionId.value,
                leaderId: pr.value.leader.value,
                leaderEpoch: pr.value.leaderEpoch.value,
                replicaNodes: replicas as any,
                isrNodes: isr as any,
                eligibleLeaderReplicas: [],
                lastKnownElr: [],
                offlineReplicas: [],
                tagBuffer: []
            });
        });

        return new pt.TopicResponse({
            errorCode: NONE,
            topicName: topicName,
            topicId: topicInfo.topicId,
            isInternal: false,
            partitions: partitions,
            topicAuthorizedOperations: 0,
            tagBuffer: []
        });
    }).sort((t1, t2) => t1.value.topicName.value.localeCompare(t2.value.topicName.value));

    return new pt.DescribeTopicPartitionsResponseV0({
        throttleTimeMs: 0,
        topics: topics,
        nextCursor: -1,
        tagBuffer: []
    });
}
