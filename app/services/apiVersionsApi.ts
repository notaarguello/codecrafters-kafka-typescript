import * as pt from "../protocol";
import { supportedApis } from "./apiRegistry";

export function apiVersionsApi(
  request: pt.RequestV2<pt.ApiVersionsRequestV4>,
): pt.ApiVersionsResponseV4 {
  const requestApiKey = request.value.header.value.requestApiKey.value;
  const requestApiVersion = request.value.header.value.requestApiVersion.value;
  const errorCode = supportedApis.isSupportedKey(
    requestApiKey,
    requestApiVersion,
  )
    ? 0
    : 35;

  return new pt.ApiVersionsResponseV4({
    errorCode: errorCode,
    apiKeys: supportedApis,
    throttleTimeMs: 0,
    tagBuffer: [],
  });
}
