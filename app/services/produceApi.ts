import * as pt from "../protocol";

export const produceApi = (request: pt.RequestV2<pt.ProduceRequestV11>) => {
  /* Response
        Produce Response (Version: 11) => [responses] throttle_time_ms _tagged_fields
        responses => name [partition_responses] _tagged_fields
            name => COMPACT_STRING
            partition_responses => index error_code base_offset log_append_time_ms log_start_offset [record_errors] error_message _tagged_fields
            index => INT32
            error_code => INT16
            base_offset => INT64
            log_append_time_ms => INT64
            log_start_offset => INT64
            record_errors => batch_index batch_index_error_message _tagged_fields
                batch_index => INT32
                batch_index_error_message => COMPACT_NULLABLE_STRING
            error_message => COMPACT_NULLABLE_STRING
        throttle_time_ms => INT32
        The topics field has 1 element, and in that element:
        The name field matches the topic name in the request.
        The partitions field has 1 element, and in that element:
        The error_code is 3 (UNKNOWN_TOPIC_OR_PARTITION).
        The index field matches the partition in the request.
        The base_offset field is -1.
        The log_append_time_ms field is -1.
        The log_start_offset field is -1.

    */
  const reqBody = request.value.body.value;
  let topics = [];
  for (const topic of reqBody.topicsData.value) {
    const topicName = topic.value.name.value;
    let patitions = [];
    for (const partition of topic.value.patitionsData.value) {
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
    topics.push(
      new pt.PResResponse({
        name: topic.value.name.value,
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
