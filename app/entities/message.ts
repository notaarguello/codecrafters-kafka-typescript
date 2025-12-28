import * as p from "./primitives";
import { ResponseHeaderV0, RequestHeaderV2 } from "./messageHeader";
import { ApiVersionsResponseV4 } from "./apiVersions";


interface MessageMap<
    TH extends p.Primitive<any, any, any>, 
    TM extends p.Primitive<any, any, any>
> extends p.PrimitiveMap {
    messageSize: p.UInt32B;
    header: TH;
    body: TM;
}

// Makes messageSize optional...
type MessageInput<TH extends p.Primitive<any, any, any>, TM extends p.Primitive<any, any, any>> 
    = Buffer | Omit<p.StructInput<MessageMap<TH, TM>>, 'messageSize'> & { messageSize?: number };

export abstract class body<
        TH extends p.Primitive<any, any, any>, 
        TM extends p.Primitive<any, any, any>
    > extends p.PrimitiveStruct<MessageMap<TH, TM>> {
    constructor(
        input: Buffer | MessageInput<TH, TM>, 
        HeaderClass: p.PrimitiveConstructor<TH>,
        MessageClass: p.PrimitiveConstructor<TM>
    ) {
        const schema = {
            messageSize: p.UInt32B,
            header: HeaderClass,
            body: MessageClass
        };
        if (!Buffer.isBuffer(input) && (input).messageSize === undefined) {
            (input).messageSize = 0;
        }
        // Cast input to standard `StructInput` now that we added messageSize
        super(input as p.StructInput<MessageMap<TH, TM>>, schema)
    }

    public toBuffer(): Buffer {
        // Override toBuffer to automatically update messageSize before serialization.
        const contentSize = this.value.header.byteLength + this.value.body.byteLength ;
        this.value.messageSize.value = contentSize;
        return super.toBuffer();
    }
}

export class ResponseV0 extends body<ResponseHeaderV0, ApiVersionsResponseV4> {
    constructor(input: MessageInput<ResponseHeaderV0, ApiVersionsResponseV4>) {
        super(input, ResponseHeaderV0, ApiVersionsResponseV4);
    }
}

// We are not parsing the body for now (using p.RawRemainder instead)
export class RequestV2 extends body<RequestHeaderV2, p.RawRemainder> {
    constructor(input: Buffer | MessageInput<RequestHeaderV2, p.RawRemainder>) {
        super(input, RequestHeaderV2, p.RawRemainder);
    }
}