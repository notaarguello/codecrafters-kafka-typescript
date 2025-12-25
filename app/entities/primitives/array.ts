import { Primitive, Varint } from "./primitive";
import type { PrimitiveConstructor } from "./primitive";


export class CompactArray<T extends Primitive> extends Primitive<T[]> {

    public get byteLength(): number {
        let sum = 0;
        for (const val of this.value) {
            sum += val.byteLength;
        }
        sum += Varint.encode(this.length + 1).byteLength
        return sum;
    }

    constructor(
        private itemType: PrimitiveConstructor<T>,
        input: T[] | Buffer
    ) {
        super(input);
    };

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
}