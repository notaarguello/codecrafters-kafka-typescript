import * as pt from "../protocol"

export function responseHeader(request: pt.RequestV2<pt.DescribeTopicPartitionsRequestV0>):  pt.ResponseHeaderV1 {
    const requestHeader = request.value.header;
    const requestCorrelationId = requestHeader.value.correlationId;
    return new pt.ResponseHeaderV1({
            correlationId: requestCorrelationId,
            tagBuffer: []
          })
}