import * as pt from "./protocol"
import { RequestFactory } from "./services/requestFactory"
import { describeTopicPartitionsApi } from "./services/describeTopicPartitionsApi"
import { apiVersionsApi } from "./services/apiVersionsApi"


export function router(request: Buffer): pt.ResponseV1<pt.ResponseBody<any>> {
    
    const parsedRequest = RequestFactory.fromBuffer(request);
    const apiKey = parsedRequest.value.header.value.requestApiKey.value
    const requestHeader = parsedRequest.value.header;
    const requestCorrelationId = requestHeader.value.correlationId;
    const header = new pt.ResponseHeaderV1({
            correlationId: requestCorrelationId,
            tagBuffer: []
            })
    let BodyCtor: pt.ResponseBodyConstructor<any>;
    let body: pt.ResponseBody<any>;
    switch (apiKey) {
        case 75:
            BodyCtor = pt.DescribeTopicPartitionsResponseV0
            body = describeTopicPartitionsApi(parsedRequest)
            break;
        default:
            // Use ApiKey as default (unknown should go here)
            BodyCtor = pt.ApiVersionsResponseV4
            body = apiVersionsApi(parsedRequest)
            break;
    }
    return new pt.ResponseV1({
        header: header,
        body: body
    }, BodyCtor);
}