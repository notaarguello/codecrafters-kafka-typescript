import * as pt from "../protocol";
import { CLUSTER_METADATA } from "./clusterMetadata";
import { LOG_DIR } from "./constants";
import { promises as fs } from "fs";

export const writeRecordBatch = async (topicName: string, data: pt.PReqPartitionData) => {
    const partitionIndex = data.value.index.value;
    const fileName = `${LOG_DIR}/${topicName}-${partitionIndex}/00000000000000000000.log`;
    const content = data.value.records.toBuffer()
    try {
        await fs.writeFile(fileName, content)
    } catch (e) {
        console.error('Error writing to file', e);
    }
};

export const produceApi = (request: pt.RequestV2<pt.ProduceRequestV11>) => {
  /* 
    in this stage, you'll implement producing a single record to disk.

    Producing records
    When a Kafka broker receives a Produce request, it needs to validate that the topic and partition exist (using the __cluster_metadata topic's log file), store the record in the appropriate log file using Kafka's on-disk format, and return a successful response.

    The record must be persisted to the topic's log file at <log-dir>/<topic-name>-<partition-index>/00000000000000000000.log using Kafka's RecordBatch format.

    Tests
    The tester will execute your program like this:

    $ ./your_program.sh /tmp/server.properties
    It'll then connect to your server on port 9092 and send a Produce (v11) request with a single recordBatch containing a single record.

    The tester will validate that:

    The first 4 bytes of your response (the "message length") are valid.
    The correlation ID in the response header matches the correlation ID in the request header.
    The throttle_time_ms field in the response is 0.
    The topics field has 1 element, and in that element:
    The name field matches the topic name in the request.
    The partitions field has 1 element, and in that element:
    The error_code is 0 (NO_ERROR).
    The index field matches the partition in the request.
    The base_offset field is 0 (signifying that this is the first record in the partition).
    The log_append_time_ms field is -1 (signifying that the timestamp is the latest).
    The log_start_offset field is 0.
    The record is persisted to the appropriate log file on disk at <log-dir>/<topic-name>-<partition-index>/00000000000000000000.log.
    Notes
    The on-disk log files must be stored in RecordBatch (https://kafka.apache.org/41/implementation/message-format/#record-batch) format. You should write each RecordBatch from the request directly to the log file of the appropriate topic's partition.
    The official docs for the Produce API can be found here. Make sure to scroll down to the "(Version: 11)" section.


  */
  const reqBody = request.value.body.value;
  let topics = [];
  for (const reqTopic of reqBody.topicsData.value) {
    const reqTopicName = reqTopic.value.name.value;
    const topic = CLUSTER_METADATA.getTopic(reqTopicName);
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
