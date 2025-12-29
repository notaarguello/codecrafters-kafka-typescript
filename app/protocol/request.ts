import * as p from "./primitives";
import * as apis from  "./apiMessages"

interface RequestHeaderV2Map extends p.PrimitiveMap {
    requestApiKey: p.UInt16B;
    requestApiVersion: p.UInt16B;
    correlationId: p.UInt32B;
    clientId: p.NullableString;
    tagBuffer: p.TaggedFieldsSection
};

const requestHeaderV2Schema = {
    requestApiKey: p.UInt16B,
    requestApiVersion: p.UInt16B,
    correlationId: p.UInt32B,
    clientId: p.NullableString,
    tagBuffer: p.TaggedFieldsSection
}

export class RequestHeaderV2 extends p.PrimitiveStruct<RequestHeaderV2Map> {
    constructor(input: Buffer | p.StructInput<RequestHeaderV2Map>) {
        super(input, requestHeaderV2Schema)
    }
}
export type RequestBodyConstructor<T extends apis.RequestBody<any>> = p.PrimitiveConstructor<T>;

export class RequestV2<T extends apis.RequestBody<any>> extends p.Message<RequestHeaderV2, T> {
    constructor(
        input: p.MessageInput<RequestHeaderV2, T>,
        BodyClass: RequestBodyConstructor<T> 
    ) {
        super(input, RequestHeaderV2, BodyClass);
    }
}