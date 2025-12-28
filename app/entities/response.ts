import * as p from "./primitives";
import * as apis from  "./apis"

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
    tagBuffer: p.TaggedFieldsSection; // Mandatory for Flexible Responses
}

const responseV1HeaderSchema = {
    correlationId: p.UInt32B,
    tagBuffer: p.TaggedFieldsSection
}
export class ResponseHeaderV1 extends p.PrimitiveStruct<ResponseHeaderV1Map> {
    constructor(input: Buffer | p.StructInput<ResponseHeaderV1Map>) {
        super(input, responseV1HeaderSchema)
    }
}


export class ResponseV0 extends p.Message<ResponseHeaderV0, apis.ResponseBody> {
    constructor(input: p.MessageInput<ResponseHeaderV0, apis.ResponseBody>) {
        // if input = apiVersions then apiVersions if input = describeTopicPartitions then ...
        super(input, ResponseHeaderV0, apis.ApiVersionsResponseV4);
    }
}

