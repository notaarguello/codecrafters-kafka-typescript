import * as p from "./primitives";
import * as apis from  "./apiMessages"

export const ResponseHeaderV0 = p.StructOf({
    correlationId: p.UInt32B
});
export type ResponseHeaderV0 = InstanceType<typeof ResponseHeaderV0>;

export const ResponseHeaderV1 = p.StructOf({
    correlationId: p.UInt32B,
    tagBuffer: p.TaggedFieldsSection
});
export type ResponseHeaderV1 = InstanceType<typeof ResponseHeaderV1>;

export type ResponseBodyConstructor<T extends apis.ResponseBody<any>> = p.PrimitiveConstructor<T>;

export class ResponseV1<T extends apis.ResponseBody<any>> extends p.Message<ResponseHeaderV1, T> {
    constructor(
        input: p.MessageInput<ResponseHeaderV1, T> | { header: ResponseHeaderV1, body: T },
        BodyClass: ResponseBodyConstructor<T> 
    ) {
        super(input, ResponseHeaderV1, BodyClass);
    }
}

