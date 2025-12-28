import * as p from "./primitives";
import { TaggedFieldsSection } from "./taggedFieldsSection";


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

interface ResponseHeaderV0Map extends p.PrimitiveMap {
    correlationId: p.UInt32B;
}

const responseV0HeaderSchema = {
    correlationId: p.UInt32B
}

export class ResponseHeaderV0 extends p.PrimitiveStruct<ResponseHeaderV0Map> {
    constructor(input: Buffer | p.StructInput<ResponseHeaderV0Map>) {
        super(input, responseV0HeaderSchema)
    }
}

interface ResponseHeaderV1Map extends p.PrimitiveMap {
    correlationId: p.UInt32B;
    tagBuffer: TaggedFieldsSection; // Mandatory for Flexible Responses
}

const responseV1HeaderSchema = {
    correlationId: p.UInt32B,
    tagBuffer: TaggedFieldsSection
}
export class ResponseHeaderV1 extends p.PrimitiveStruct<ResponseHeaderV1Map> {
    constructor(input: Buffer | p.StructInput<ResponseHeaderV1Map>) {
        super(input, responseV1HeaderSchema)
    }
}