import * as pt from "../protocol"

export function fetchApi(request: pt.RequestV2<pt.ApiVersionsRequestV4>):  pt.FetchResponseV16 {

    return new pt.FetchResponseV16({
        throttleTimeMs: 0,
        errorCode: 0,
        sessionId: 0,
        topics: [new pt.RawRemainder(Buffer.alloc(1))]
    })
}