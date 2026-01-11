import * as pt from "../protocol";
import { CLUSTER_METADATA } from "./clusterMetadata";

export const produceApi = (request: pt.RequestV2<pt.ProduceRequestV11>) => {
  /* 
    In this stage, you'll implement the Produce response for valid topics and partitions.

    Produce API Response for Valid Topics
    When a Kafka broker receives a Produce request, it needs to validate that both the topic and partition exist. If either the topic or partition doesn't exist, it returns an appropriate error code and response.

    The broker performs validation in this order:

    - Topic validation: Check if the topic exists by reading the __cluster_metadata topic's log file
    - Partition validation: If the topic exists, check if the partition exists within that topic
    
    ## Topic Validation
    To validate that a topic exists, 
    the broker reads the __cluster_metadata topic's log file, 
    located at /tmp/kraft-combined-logs/__cluster_metadata-0/00000000000000000000.log. Inside the log file, 
    the broker finds the topic's metadata, 
    which is a record (inside a RecordBatch) with a payload of type TOPIC_RECORD. 
    If there exists a TOPIC_RECORD with the given topic name and the topic ID, the topic exists.

    ## Partition Validation
    To validate that a partition exists, 
    the broker reads the same __cluster_metadata topic's log file and finds the partition's metadata, 
    which is a record (inside a RecordBatch) with a payload of type PARTITION_RECORD. 
    If there exists a PARTITION_RECORD with the given partition index, 
    the UUID of the topic it is associated with, 
    and the UUID of the directory it is associated with, 
    the partition exists.

        const topic = reqTopicId
        ? CLUSTER_METADATA.getTopicById(reqTopicId)
        : undefined;
  */
  const reqBody = request.value.body.value;
  let topics = [];
  for (const reqTopic of reqBody.topicsData.value) {
    const reqTopicName = reqTopic.value.name.value;
    const topic = CLUSTER_METADATA.getTopicById(reqTopicName);
    const validPartitions = CLUSTER_METADATA.getPartitions(topic?.topicId);
    let patitions = [];

    for (const partition of reqTopic.value.patitionsData.value) {
      const partitionId = partition.value.index.value;
      if (
        topic &&
        validPartitions.some((p) => p.value.partitionId.value == partitionId)
      ) {
        patitions.push(
          new pt.PResPartitionResponse({
            index: partition.value.index.value,
            errorCode: 0,
            baseOffset: BigInt(0),
            logAppendTimeMs: BigInt(-1),
            logStartOffset: BigInt(0),
            recordErrors: [],
            errorMessage: null,
            tagBuffer: [],
          }),
        );
      } else {
        patitions.push(
          new pt.PResPartitionResponse({
            index: partition.value.index.value,
            errorCode: 3,
            baseOffset: BigInt(-1),
            logAppendTimeMs: BigInt(-1),
            logStartOffset: BigInt(-1),
            recordErrors: [],
            errorMessage: null,
            tagBuffer: [],
          }),
        );
      }
    }
    topics.push(
      new pt.PResResponse({
        name: reqTopicName,
        partitionResponses: patitions,
        tagBuffer: [],
      }),
    );
  }
  return new pt.ProduceResponseV11({
    throttleTimeMs: 0,
    responses: topics,
    tagBuffer: [],
  });
};
