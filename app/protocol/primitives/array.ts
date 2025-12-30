import { Primitive, Varint } from "./primitive";
import type { PrimitiveConstructor } from "./primitive";


export function ArrayOf<T extends Primitive<any, any, any>>(ItemType: PrimitiveConstructor<T>) {
    return class BoundCompactArray extends CompactArray<T> {
        constructor(input: Buffer | ArrayInput<T>) {
            // Pass the input AND the bound ItemType to the super constructor
            super(input, ItemType);
        }
    };
}

export type ArrayInput<T extends Primitive<any, any, any>> = T[] | T['value'][];

export class CompactArray<T extends Primitive<any, any, any>> extends Primitive<T[], PrimitiveConstructor<T>, ArrayInput<T>> {

    constructor(
        input: Buffer | ArrayInput<T>,
        itemType: PrimitiveConstructor<T>
    ) {
        super(input, itemType);
    };

    protected get itemType(): PrimitiveConstructor<T> {
            return this.context!;
    };

    public get byteLength(): number {
        let sum = 0;
        for (const val of this.value) {
            sum += val.byteLength;
        }
        sum += Varint.encode(this.length + 1).byteLength
        return sum;
    }

    protected cast(input: ArrayInput<T>, itemType: PrimitiveConstructor<T>): T[] {
        return (input).map((item) => {
            if (item instanceof Primitive) return item;
            return new itemType(item);
        });
    }

    public get length(): number {
        return this.value.length;
    };

    public calculateSize(buf: Buffer): number {
        const header = Varint.decode(buf, 0);
        return header['bytes'] + header['value'];
    }

    protected readFromBuffer(buf: Buffer): T[] {
        const header = Varint.decode(buf, 0);
        const count = header.value - 1; // N+1 Rule: Count is (Value - 1)

        if (count === 0) return [];
        
        const result: T[] = [];
        let offset = header.bytes;
        for (let i = 0; i < count; i++) {
            const item = new this.itemType(buf.subarray(offset));
            result.push(item);
            offset += item.byteLength;
        }
        return result;
    }

    public toBuffer(): Buffer {
        const header = Varint.encode(this.length + 1); // Encode Count + 1
        const items = this.value.map(v => v.toBuffer());
        return Buffer.concat([header, ...items]);
    }
    public toJSON(): T[] {
        return this.value.map(v => v.toJSON());
    }
}


// Int32Array: Like CompactArray but with Int32BE length prefix (no N+1 rule)
export class Int32Array<T extends Primitive<any, any, any>> extends Primitive<T[], PrimitiveConstructor<T>, ArrayInput<T>> {
    constructor(input: Buffer | ArrayInput<T>, itemType: PrimitiveConstructor<T>) {
        super(input, itemType);
    }

    protected get itemType(): PrimitiveConstructor<T> {
        return this.context!;
    }

    public get byteLength(): number {
        let sum = 4; // Int32 header
        for (const val of this.value) {
            sum += val.byteLength;
        }
        return sum;
    }

    protected cast(input: ArrayInput<T>, itemType: PrimitiveConstructor<T>): T[] {
        return input.map((item) => {
            if (item instanceof Primitive) return item;
            return new itemType(item);
        });
    }

    public get length(): number {
        return this.value.length;
    }

    protected readFromBuffer(buf: Buffer): T[] {
        const count = buf.readInt32BE(0);
        if (count <= 0) return [];

        const result: T[] = [];
        let offset = 4;
        for (let i = 0; i < count; i++) {
            const item = new this.itemType(buf.subarray(offset));
            result.push(item);
            offset += item.byteLength;
        }
        return result;
    }

    public toBuffer(): Buffer {
        const header = Buffer.alloc(4);
        header.writeInt32BE(this.length, 0);
        const items = this.value.map(v => v.toBuffer());
        return Buffer.concat([header, ...items]);
    }

    public toJSON(): T[] {
        return this.value.map(v => v.toJSON());
    }
}

// Factory function for Int32Array
export function Int32ArrayOf<T extends Primitive<any, any, any>>(ItemType: PrimitiveConstructor<T>) {
    return class BoundInt32Array extends Int32Array<T> {
        constructor(input: Buffer | ArrayInput<T>) {
            super(input, ItemType);
        }
    };
}