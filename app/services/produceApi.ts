import * as pt from "../protocol";
import { CLUSTER_METADATA } from "./clusterMetadata";
import { LOG_DIR } from "./constants";
import { promises as fs } from "fs";

export const writeRecordBatch = async (topicName: string, data: pt.PReqPartitionData) => {
    const partitionIndex = data.value.index.value;
    const fileName = `${LOG_DIR}/${topicName}-${partitionIndex}/00000000000000000000.log`;
    const content = data.value.records.value; // Raw bytes without compact length prefix
    if (content) {
        try {
            await fs.writeFile(fileName, content);
        } catch (e) {
            console.error('Error writing to file', e);
        }
    }
};

export const produceApi = async (request: pt.RequestV2<pt.ProduceRequestV11>) => {
  const reqBody = request.value.body.value;
  let topics = [];
  for (const reqTopic of reqBody.topicsData.value) {
    const reqTopicName = reqTopic.value.name.value;
    const topic = CLUSTER_METADATA.getTopic(reqTopicName);
    const validPartitions = CLUSTER_METADATA.getPartitions(topic?.topicId);
    let partitions = [];

    for (const partition of reqTopic.value.patitionsData.value) {
      const partitionId = partition.value.index.value;
      if (
        topic &&
        validPartitions.some((p) => p.value.partitionId.value == partitionId)
      ) {
        // Write record batch to disk for valid partition
        await writeRecordBatch(reqTopicName, partition);
        partitions.push(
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
        partitions.push(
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
        partitionResponses: partitions,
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
