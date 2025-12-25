import { Primitive } from "./primitive"
import type { PrimitiveConstructor } from "./primitive"


export type PrimitiveMap = Record<string, Primitive<any>>;
export type StructSchema<T extends PrimitiveMap> = {
    [K in keyof T]: PrimitiveConstructor<T[K]>
};

export abstract class PrimitiveStruct<T extends PrimitiveMap> extends Primitive<T> {
    protected abstract get schema(): StructSchema<T>;
    public get byteLength(): number {
        let sum = 0;
        for (const key in this.schema) {
            sum += this.value[key].byteLength;
        }
        return sum;
    }
    protected readFromBuffer(buf: Buffer): T {
        const result: any = {};
        let offset = 0;
        for (const [key, Constructor] of Object.entries(this.schema)) {
            const item = new Constructor(buf.subarray(offset));
            result[key] = item;
            offset += item.byteLength;
        }

        return result as T;
    }

    public toBuffer(): Buffer {
        const buffers: Buffer[] = [];
        
        // Iterate schema to ensure strict ordering
        for (const key in this.schema) {
            buffers.push(this.value[key].toBuffer());
        }
        
        return Buffer.concat(buffers);
    }
};