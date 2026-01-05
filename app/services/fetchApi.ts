import * as pt from "../protocol";
import { CLUSTER_METADATA } from "./clusterMetadata";

export function fetchApi(
  request: pt.RequestV2<pt.FetchRequestV16>,
): pt.FetchResponseV16 {
  const reqTopics = request.value.body.value.topics.value;
  let resTopics: pt.FResTopic[] = [];
  for (const reqTopic of reqTopics) {
    const reqTopicId = reqTopic.value.topicId.value;
    const errorCode = (reqTopicId && CLUSTER_METADATA.getTopicById(reqTopicId))
      ? 0
      : 100; 

    resTopics.push(
      new pt.FResTopic({
        topicId: reqTopic.value.topicId,
        partitions: [
          new pt.FResPartition({
            partitionIndex: 0,
            errorCode: errorCode,
            highWaterMark: BigInt(0),
            lastStableOffset: BigInt(0),
            logStartOffset: BigInt(0),
            abortedTransactions: [],
            preFerredReadReplica: 0,
            records: [],
            tagBuffer: [],
          }),
        ],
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
