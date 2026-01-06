import * as pt from "../protocol";
import { loadToBuffer, hexDump } from "./utils";
import { CLUSTER_METADATA } from "./clusterMetadata";
import { LOG_DIR } from "./constants";


const readTopic = (topicName: string, partitionIndex: number) => {
  const fileName = `${LOG_DIR}/${topicName}-${partitionIndex}/00000000000000000000.log`;
  const buff = loadToBuffer(fileName);
  hexDump(buff, `TOPIC_FILE: ${fileName}`);
  return buff
};

export function fetchApi(
  request: pt.RequestV2<pt.FetchRequestV16>,
): pt.FetchResponseV16 {
  const reqTopics = request.value.body.value.topics.value;
  const resTopics: pt.FResTopic[] = [];
  for (const reqTopic of reqTopics) {
    const reqTopicId = reqTopic.value.topicId.value;
    const topic = reqTopicId
      ? CLUSTER_METADATA.getTopicById(reqTopicId)
      : undefined;
    const reqPartitions = reqTopic.value.partitions.value;
    const resPartitions: pt.FResPartition[] = [];
    for (const reqPartition of reqPartitions) {
      const partitionIndex = reqPartition.value.partition.value;
      const logBuffer =
        (topic && partitionIndex !== undefined)
          ? readTopic(topic.name, partitionIndex)
          : undefined;

      if (logBuffer && logBuffer.length != 0) {
        resPartitions.push(
          new pt.FResPartition({
            partitionIndex: partitionIndex,
            errorCode: 0,
            highWaterMark: BigInt(0),
            lastStableOffset: BigInt(0),
            logStartOffset: BigInt(0),
            abortedTransactions: [],
            preferredReadReplica: 0,
            records: Buffer.concat([
              pt.Varint.encode(logBuffer.length + 1),
              logBuffer
            ]),
            tagBuffer: [],
          }),
        );
      } else {
        resPartitions.push(
          new pt.FResPartition({
            partitionIndex: partitionIndex,
            errorCode: 100,
            highWaterMark: BigInt(0),
            lastStableOffset: BigInt(0),
            logStartOffset: BigInt(0),
            abortedTransactions: [],
            preferredReadReplica: 0,
            records: Buffer.concat([
              pt.Varint.encode(0 + 1),
              Buffer.alloc(0)
            ]),
            tagBuffer: [],
          }),
        );
      }
    }
    resTopics.push(
      new pt.FResTopic({
        topicId: reqTopic.value.topicId,
        partitions: resPartitions,
        tagBuffer: [],
      }),
    );
  }
  return new pt.FetchResponseV16({
    throttleTimeMs: 0,
    errorCode: 0,
    sessionId: 0,
    topics: resTopics,
    tagBuffer: [],
  });
}
