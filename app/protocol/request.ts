import * as p from "./primitives";
import * as apis from  "./apiMessages"

export const RequestHeaderV2 = p.StructOf({
    requestApiKey: p.UInt16B,
    requestApiVersion: p.UInt16B,
    correlationId: p.UInt32B,
    clientId: p.NullableString,
    tagBuffer: p.TaggedFieldsSection
});
export type RequestHeaderV2 = InstanceType<typeof RequestHeaderV2>;
export type RequestBodyConstructor<T extends apis.RequestBody<any>> = p.PrimitiveConstructor<T>;

export class RequestV2<T extends apis.RequestBody<any>> extends p.Message<RequestHeaderV2, T> {
    constructor(
        input: p.MessageInput<RequestHeaderV2, T>,
        BodyClass: RequestBodyConstructor<T> 
    ) {
        super(input, RequestHeaderV2, BodyClass);
    }
}