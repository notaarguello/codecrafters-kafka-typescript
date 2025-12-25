import * as p from "./primitives";


interface RequestHeaderV1Map extends p.PrimitiveMap {
    requestApiKey: p.UInt16B;
    requestApiVersion: p.UInt16B;
    correlationId: p.UInt16B;
    clientId: p.NullableString;
};


export class RequestHeaderV1 extends p.PrimitiveStruct<RequestHeaderV1Map> {
    protected get schema(): p.StructSchema<RequestHeaderV1Map> {
        return {
            requestApiKey: p.UInt16B,
            requestApiVersion: p.UInt16B,
            correlationId: p.UInt16B,
            clientId: p.NullableString
        }
    }
}


interface ResponseHeaderV0Map extends p.PrimitiveMap {
    correlationId: p.UInt16B;
}


export class ResponseHeaderV0 extends p.PrimitiveStruct<ResponseHeaderV0Map> {
    protected get schema(): p.StructSchema<ResponseHeaderV0Map> {
        return {
            correlationId: p.UInt16B
        }
    }
}