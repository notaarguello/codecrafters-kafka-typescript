import * as p from "./primitives";
import { ResponseHeaderV0, RequestHeaderV1 } from "./messageHeader";
import { ApiVersionsResponseV4 } from "./apiVersion";


interface ResponseMessageV0Map extends p.PrimitiveMap {
    errorCode: p.UInt16B;
    apiVersions: ApiVersionsResponseV4;
}


class ResponseMessageV0 extends p.PrimitiveStruct<ResponseMessageV0Map> {
    protected get schema(): p.StructSchema<ResponseMessageV0Map> {
        return {
            errorCode: p.UInt16B,
            apiVersions: ApiVersionsResponseV4
        }
    }
};


interface ResponseV0Map extends p.PrimitiveMap {
    messageSize: p.UInt32B;
    responseHeader: ResponseHeaderV0;
    responseMessage: ResponseMessageV0;
};


export class ResponseV0 extends p.PrimitiveStruct<ResponseV0Map> {
    protected get schema(): p.StructSchema<ResponseV0Map> {
        return {
            messageSize: p.UInt32B,
            responseHeader: ResponseHeaderV0,
            responseMessage: ResponseMessageV0
        }
    }
}