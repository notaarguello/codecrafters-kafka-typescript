import { Primitive } from "./primitive"
import type { PrimitiveConstructor } from "./primitive"


// Given PrimitiveMap (instances), produce constructor types
export type PrimitiveMap = Record<string, Primitive<any, any, any>>;

export type StructSchema<T extends PrimitiveMap> = {
    [K in keyof T]: PrimitiveConstructor<T[K]>
};

export type StructInput<T extends PrimitiveMap> = {
    [K in keyof T]: T[K] | T[K]['value']
};

export abstract class PrimitiveStruct<T extends PrimitiveMap> extends Primitive<T, StructSchema<T>, StructInput<T>> {
    
    constructor(input: Buffer | StructInput<T>, schema: StructSchema<T>) {
        super(input, schema);
    }

    protected get schema(): StructSchema<T> {
        return this.context!;
    }

    // Hook: Allows subclasses to dynamically override the constructor for a specific field
    protected resolveConstructor(key: keyof T, context: Partial<T> | StructInput<T>): PrimitiveConstructor<any> | undefined {
        return undefined;
    }
    
    // Hook 2: Allows subclasses to update fields (like lengths) right before serialization
    protected onBeforeSerialize(): void {
        // Default: do nothing
    }
    protected cast(input: StructInput<T>, schema: StructSchema<T>): T {
        const populated: any = {};
        
        for (const key in schema) {
            // TS knows 'val' is Primitive | Raw Value
            const val = input[key];

            if (val instanceof Primitive) {
                populated[key] = val;
            } else {
                const DefaultCtor = schema[key];
                const DynamicCtor = this.resolveConstructor(key, input);
                const Constructor = DynamicCtor ?? DefaultCtor;
                populated[key] = new Constructor(val);
            }
        }
        return populated;
    }
    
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
        for (const [key, DefaultCtor] of Object.entries(this.schema)) {
            const DynamicCtor = this.resolveConstructor(key, result);
            const Constructor = DynamicCtor ?? DefaultCtor;
            const item = new Constructor(buf.subarray(offset));
            result[key] = item;
            offset += item.byteLength;
            // console.log(`Decoded key ${key}, value: ${item.value}`)
        }

        return result as T;
    }

    public toBuffer(): Buffer {
        this.onBeforeSerialize();
        const buffers: Buffer[] = [];
        
        // Iterate schema to ensure strict ordering
        for (const key in this.schema) {
            buffers.push(this.value[key].toBuffer());
        }
        
        return Buffer.concat(buffers);
    }
    public toJSON(): StructInput<T> {
        const result: any = {};
        for (const key in this.value) {
            result[key] = this.value[key].toJSON()
        }
        return result
    }
};


// Given constructors, produce instance types 
export type SchemaRecord = Record<string, PrimitiveConstructor<any>>;

type InferMap<S extends SchemaRecord> = {
    [K in keyof S]: InstanceType<S[K]>
};

export function StructOf<S extends SchemaRecord>(schema: S) {
    return class BoundStruct extends PrimitiveStruct<InferMap<S>> {
        constructor(input: Buffer | StructInput<InferMap<S>>) {
            super(input, schema as StructSchema<InferMap<S>>);
        }
    };
}