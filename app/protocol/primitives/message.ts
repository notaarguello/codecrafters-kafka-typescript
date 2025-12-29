import * as p from ".";
import { ApiVersionsResponseV4 } from "../apiMessages/apiVersions";

interface MessageMap<
    TH extends p.Primitive<any, any, any>, 
    TB extends p.Primitive<any, any, any>
> extends p.PrimitiveMap {
    messageSize: p.UInt32B;
    header: TH;
    body: TB;
}

// Makes messageSize optional...
export type MessageInput<TH extends p.Primitive<any, any, any>, TB extends p.Primitive<any, any, any>> 
    = Buffer | Omit<p.StructInput<MessageMap<TH, TB>>, 'messageSize'> & { messageSize?: number };

export abstract class Message<
        TH extends p.Primitive<any, any, any>, 
        TB extends p.Primitive<any, any, any>
    > extends p.PrimitiveStruct<MessageMap<TH, TB>> {
    constructor(
        input: Buffer | MessageInput<TH, TB>, 
        HeaderClass: p.PrimitiveConstructor<TH>,
        MessageClass: p.PrimitiveConstructor<TB>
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
        super(input as p.StructInput<MessageMap<TH, TB>>, schema)
    }

    public toBuffer(): Buffer {
        // Override toBuffer to automatically update messageSize before serialization.
        const contentSize = this.value.header.byteLength + this.value.body.byteLength ;
        this.value.messageSize.value = contentSize;
        return super.toBuffer();
    }
}