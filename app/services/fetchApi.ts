import * as pt from "../protocol"

export function fetchApi(request: pt.RequestV2<pt.ApiVersionsRequestV4>):  pt.FetchResponseV16 {

    return new pt.FetchResponseV16({
        throttleTimeMs: new pt.UInt32B(0),
        data: new pt.RawRemainder(Buffer.alloc(1))
    })
}