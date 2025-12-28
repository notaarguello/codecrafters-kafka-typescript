import * as p from "./primitives";

interface RequestHeaderV2Map extends p.PrimitiveMap {
    requestApiKey: p.UInt16B;
    requestApiVersion: p.UInt16B;
    correlationId: p.UInt32B;
    clientId: p.NullableString;
};

const requestHeaderV2Schema = {
    requestApiKey: p.UInt16B,
    requestApiVersion: p.UInt16B,
    correlationId: p.UInt32B,
    clientId: p.NullableString
}

export class RequestHeaderV2 extends p.PrimitiveStruct<RequestHeaderV2Map> {
    constructor(input: Buffer | p.StructInput<RequestHeaderV2Map>) {
        super(input, requestHeaderV2Schema)
    }
}

// We are not parsing the body for now (using p.RawRemainder instead)
export class RequestV2 extends p.Message<RequestHeaderV2, p.RawRemainder> {
    constructor(input: Buffer | p.MessageInput<RequestHeaderV2, p.RawRemainder>) {
        super(input, RequestHeaderV2, p.RawRemainder);
    }
}