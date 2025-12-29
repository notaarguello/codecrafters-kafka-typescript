import * as p from "./primitives";
import * as apis from  "./apiMessages"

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
    tagBuffer: p.TaggedFieldsSection;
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

export type ResponseBodyConstructor<T extends apis.ResponseBody<any>> = p.PrimitiveConstructor<T>;

export class ResponseV1<T extends apis.ResponseBody<any>> extends p.Message<ResponseHeaderV1, T> {
    constructor(
        input: p.MessageInput<ResponseHeaderV1, T> | { header: ResponseHeaderV1, body: T },
        BodyClass: ResponseBodyConstructor<T> 
    ) {
        super(input, ResponseHeaderV1, BodyClass);
    }
}

