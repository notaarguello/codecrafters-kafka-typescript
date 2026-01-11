import * as p from "../primitives";

/* Request

Produce Request (Version: 11) => transactional_id acks timeout_ms [topic_data] _tagged_fields 
  transactional_id => COMPACT_NULLABLE_STRING
  acks => INT16
  timeout_ms => INT32
  topic_data => name [partition_data] _tagged_fields 
    name => COMPACT_STRING
    partition_data => index records _tagged_fields 
      index => INT32
      records => COMPACT_RECORDS
*/

export const PReqPartitionData = p.StructOf({
  index: p.Int32B,
  records: p.CompactNullableBytes,
  tagBuffer: p.TaggedFieldsSection,
});
export type PReqPartitionData = InstanceType<typeof PReqPartitionData>;

export const PReqTopicData = p.StructOf({
  name: p.CompactString,
  patitionsData: p.ArrayOf(PReqPartitionData),
  tagBuffer: p.TaggedFieldsSection,
});
export type PReqTopicData = InstanceType<typeof PReqTopicData>;

export const ProduceRequestV11 = p.StructOf({
  transactionalId: p.CompactNullableString,
  acks: p.Int16B,
  timeoutMs: p.Int32B,
  topicsData: p.ArrayOf(PReqTopicData),
  tagBuffer: p.TaggedFieldsSection,
});
export type ProduceRequestV11 = InstanceType<typeof ProduceRequestV11>;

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
*/

export const PResRecordError = p.StructOf({
  batchIndex: p.Int32B,
  batchIndexErrorMessage: p.CompactNullableString,
  tagBuffer: p.TaggedFieldsSection,
});

export const PResPartitionResponse = p.StructOf({
  index: p.Int32B,
  errorCode: p.Int16B,
  baseOffset: p.Int64B,
  logAppendTimeMs: p.Int64B,
  logStartOffset: p.Int64B,
  recordErrors: p.ArrayOf(PResRecordError),
  errorMessage: p.CompactNullableString,
  tagBuffer: p.TaggedFieldsSection,
});

export const PResResponse = p.StructOf({
  name: p.CompactString,
  partitionResponses: p.ArrayOf(PResPartitionResponse),
  tagBuffer: p.TaggedFieldsSection,
});

export const ProduceResponseV11 = p.StructOf({
  responses: p.ArrayOf(PResResponse),
  throttleTimeMs: p.Int32B,
  tagBuffer: p.TaggedFieldsSection,
});
export type ProduceResponseV11 = InstanceType<typeof ProduceResponseV11>;
