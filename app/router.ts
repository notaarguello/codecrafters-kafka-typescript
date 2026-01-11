import * as pt from "./protocol";
import { RequestFactory } from "./services/requestFactory";
import { describeTopicPartitionsApi } from "./services/describeTopicPartitionsApi";
import { apiVersionsApi } from "./services/apiVersionsApi";
import { fetchApi } from "./services/fetchApi";
import { produceApi } from "./services/produceApi";

export async function router(request: Buffer): Promise<pt.ResponseV1<pt.ResponseBody<any>>> {
  const parsedRequest = RequestFactory.fromBuffer(request);
  const apiKey = parsedRequest.value.header.value.requestApiKey.value;
  const requestHeader = parsedRequest.value.header;
  const requestCorrelationId = requestHeader.value.correlationId;
  let header: pt.ResponseHeaderV0 | pt.ResponseHeaderV1;
  let BodyCtor: pt.ResponseBodyConstructor<any>;
  let body: pt.ResponseBody<any>;
  switch (apiKey) {
    case 0:
      BodyCtor = pt.ProduceResponseV11;
      body = await produceApi(parsedRequest);
      header = new pt.ResponseHeaderV1({
        correlationId: requestCorrelationId,
        tagBuffer: [],
      });
      break;
    case 1:
      BodyCtor = pt.FetchResponseV16;
      body = fetchApi(parsedRequest);
      header = new pt.ResponseHeaderV1({
        correlationId: requestCorrelationId,
        tagBuffer: [],
      });
      break;
    case 75:
      BodyCtor = pt.DescribeTopicPartitionsResponseV0;
      body = describeTopicPartitionsApi(parsedRequest);
      header = new pt.ResponseHeaderV1({
        correlationId: requestCorrelationId,
        tagBuffer: [],
      });
      break;
    default:
      // Use ApiKey as default (unknown should go here)
      BodyCtor = pt.ApiVersionsResponseV4;
      body = apiVersionsApi(parsedRequest);
      header = new pt.ResponseHeaderV0({
        correlationId: requestCorrelationId,
      });
      break;
  }
  return new pt.ResponseV1(
    {
      header: header,
      body: body,
    },
    BodyCtor,
  );
}
