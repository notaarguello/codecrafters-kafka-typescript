import * as p from "./primitives";


interface RequestHeaderV2Map extends p.PrimitiveMap {
    requestApiKey: p.UInt16B;
    requestApiVersion: p.UInt16B;
    correlationId: p.UInt16B;
    clientId: p.NullableString;
};

const requestHeaderV2Schema = {
    requestApiKey: p.UInt16B,
    requestApiVersion: p.UInt16B,
    correlationId: p.UInt16B,
    clientId: p.NullableString
}

export class RequestHeaderV2 extends p.PrimitiveStruct<RequestHeaderV2Map> {
    constructor(input: Buffer | p.StructInput<RequestHeaderV2Map>) {
        super(input, requestHeaderV2Schema)
    }
}

interface ResponseHeaderV0Map extends p.PrimitiveMap {
    correlationId: p.UInt16B;
}

const responseV0HeaderSchema = {
    correlationId: p.UInt16B
}

export class ResponseHeaderV0 extends p.PrimitiveStruct<ResponseHeaderV0Map> {
    constructor(input: Buffer | p.StructInput<ResponseHeaderV0Map>) {
        super(input, responseV0HeaderSchema)
    }
}