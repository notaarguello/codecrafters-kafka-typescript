import { Primitive, Varint } from "./primitive";
import type { PrimitiveConstructor } from "./primitive";


export class CompactArray<T extends Primitive> extends Primitive<T[]> {

    public get byteLength(): number {
        let sum = 0;
        for (const val of this.value) {
            sum += val.byteLength;
        }
        sum += Varint.encode(sum).byteLength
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
        const header = Varint.decode(buf, 0); // Read directly from buf
        let offset = header['bytes'];
        
        const result: T[] = [];
        for (let i = 0; i < header['value']; i++) {
            const item = new this.itemType(buf.subarray(offset));
            result.push(item);
            offset += item.byteLength;
        }
        return result;
    };

    public toBuffer(): Buffer {
        // Always use the actual array length for the buffer
        const header = Varint.encode(this.length);
        const items = this.value.map(v => v.toBuffer());
        return Buffer.concat([header, ...items]);
    }
}