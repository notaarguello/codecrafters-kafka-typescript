
export interface PrimitiveConstructor<P extends Primitive<any, any, any>> {
    new (input: Buffer | any): P;
};


export abstract class Primitive<T = any, Ctx = void, Input = T>{
    public value!: T;

    constructor(input: Buffer | Input, protected context?: Ctx) {
        if (Buffer.isBuffer(input)) {
            this.value = this.readFromBuffer(input, context);
        } else {
            // We know 'input' is 'Input', passing it to cast
            this.value = this.cast(input, context);
        };
    };
    public abstract get byteLength(): number;
    protected abstract readFromBuffer(buf: Buffer, context?: Ctx): T;
    protected cast(input: Input, context?: Ctx): T {
        return input as unknown as T;
    }
    public abstract toBuffer(): Buffer;
    public toJSON(): any {
        return this.value;
    }
};


export const Varint = {
    decode: (buf: Buffer, offset: number) => {
        let result = 0;
        let shift = 0;
        let pos = offset;
        while (true) {
            const byte = buf[pos++];
            result |= (byte & 0x7f) << shift;
            if (!(byte & 0x80)) break;
            shift += 7;
        }
        return { value: result, bytes: pos - offset };
    },
    encode: (value: number): Buffer => {
        const parts = [];
        let v = value;
        while (v >= 0x80) {
            parts.push((v & 0x7f) | 0x80);
            v >>>= 7;
        }
        parts.push(v);
        return Buffer.from(parts);
    }
};


export abstract class ScalarPrimitive<T = any> extends Primitive<T> {
    protected abstract inputSlicer(buf: Buffer): Buffer;
    
    protected abstract deserializer(buf: Buffer): T;
    protected readFromBuffer(buf: Buffer): T {
        return this.deserializer(this.inputSlicer(buf));
    };
};


export abstract class FixedLengthPrimitive<T = any> extends ScalarPrimitive<T> {
    protected abstract get fixedByteLength(): number;

    public get byteLength(): number {
        return this.fixedByteLength;
    }

    protected inputSlicer(buf: Buffer): Buffer {
        return buf.subarray(0, this.fixedByteLength)
    };
    protected readFromBuffer(buf: Buffer): T {
        return this.deserializer(this.inputSlicer(buf));
    };
    protected abstract serializer(buf: Buffer): Buffer;
    public toBuffer(): Buffer {
        const buf = Buffer.alloc(this.fixedByteLength);
        return this.serializer(buf);
    };
};