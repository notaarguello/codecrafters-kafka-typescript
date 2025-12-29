import { ScalarPrimitive, FixedLengthPrimitive, Varint, Primitive} from "./primitive";


export class Int8B extends FixedLengthPrimitive<number> {
    protected get fixedByteLength(): number {
        return 1;
    }

    protected deserializer(buf: Buffer): number  {
        const val = buf.readInt8(0);
        return val;
    }

    protected serializer(buf: Buffer): Buffer {
        buf.writeInt8(this.value, 0);
        return buf;
    }
}

export class UInt16B extends FixedLengthPrimitive<number> {
    protected get fixedByteLength(): number {
        return 2;
    }
    protected deserializer(buf: Buffer): number {
        return buf.readInt16BE(0)
    };
    protected serializer(buf: Buffer): Buffer {
        buf.writeUint16BE(this.value, 0);
        return buf
    }
};

export class UInt32B extends FixedLengthPrimitive<number> {
    protected get fixedByteLength(): number {
        return 4;
    }
    protected deserializer(buf: Buffer): number {
        return buf.readInt32BE(0)
    };
    protected serializer(buf: Buffer): Buffer {
        buf.writeUint32BE(this.value, 0);
        return buf
    }
};

export class Bool extends FixedLengthPrimitive<boolean> {
    protected get fixedByteLength(): number {
        return 1;
    }

    protected deserializer(buf: Buffer): boolean {
        return buf.readUInt8(0) !== 0;
    }

    protected serializer(buf: Buffer): Buffer {
        buf.writeUInt8(this.value ? 1 : 0, 0);
        return buf;
    }
};

// Define the Zero Buffer constant for comparison
const UUID_ZERO = Buffer.alloc(16); // 16 bytes of zeros

export class UUID extends FixedLengthPrimitive<string | null> {
    protected get fixedByteLength(): number {
        return 16;
    }

    protected deserializer(buf: Buffer): string | null {
        if (buf.equals(UUID_ZERO)) {
            return null;
        }

        const hex = buf.toString('hex');
        // Format as 8-4-4-4-12
        return [
            hex.substring(0, 8),
            hex.substring(8, 12),
            hex.substring(12, 16),
            hex.substring(16, 20),
            hex.substring(20)
        ].join('-');
    }

    protected serializer(buf: Buffer): Buffer {
        if (this.value === null) {
            UUID_ZERO.copy(buf);
            return buf;
        }

        // Remove dashes and write hex
        const hex = this.value.replace(/-/g, '');
        const uuidBuf = Buffer.from(hex, 'hex');
        uuidBuf.copy(buf);
        return buf;
    }
};

export class CompactString extends ScalarPrimitive<string> {
    protected _byteLength!: number;
    
    public get byteLength(): number {
        if (this._byteLength === undefined) {
             return this.calculateSize(this.value);
        }
        return this._byteLength;
    }

    private calculateSize(val: string): number {
        const len = Buffer.byteLength(val, 'utf8');
        // N+1 Rule: We store (Length + 1)
        const headerLen = Varint.encode(len + 1).length; 
        return headerLen + len;
    }

    protected inputSlicer(buf: Buffer): Buffer {
        const header = Varint.decode(buf, 0);
        // N+1 Rule: Actual length is (Value - 1)
        const len = Math.max(0, header.value - 1);
        
        this._byteLength = header.bytes + len;
        return buf.subarray(0, this._byteLength);
    }

    protected deserializer(buf: Buffer): string {
        const header = Varint.decode(buf, 0);
        const len = header.value - 1;
        
        if (len <= 0) return "";
        
        // Read string after the varint header
        return buf.toString('utf8', header.bytes, header.bytes + len);
    }

    public toBuffer(): Buffer {
        const sBuf = Buffer.from(this.value, 'utf8');
        // N+1 Rule: Encode (Length + 1)
        const header = Varint.encode(sBuf.length + 1);
        
        return Buffer.concat([header, sBuf]);
    }
}


export class NullableString extends ScalarPrimitive<string | null> {
    protected _byteLength!: number;
    
    public get byteLength(): number {
        if (this._byteLength === undefined) {
             return this.calculateSize(this.value);
        }
        return this._byteLength;
    }

    private calculateSize(val: string | null): number {
        if (val === null) return 2;
        return 2 + Buffer.byteLength(val, 'utf8');
    }

    protected inputSlicer(buf: Buffer): Buffer {
        const len = buf.readInt16BE(0);

        if (len === -1) {
            this._byteLength = 2; // Only the 2 bytes for length
            return buf.subarray(0, 2);
        }
        this._byteLength = 2 + len;
        return buf.subarray(0, this._byteLength);
    }

    protected deserializer(buf: Buffer): string | null {
        const len = buf.readInt16BE(0);
        if (len === -1) return null;
        if (len === 0) return "";
        return buf.toString('utf8', 2, 2 + len);
    }

    public toBuffer(): Buffer {
        const lBuf = Buffer.alloc(2)
        if (this.value === null) {
            lBuf.writeInt16BE(-1);
            return lBuf
        } else {
            const sBuf = Buffer.from(this.value, 'utf8');
            lBuf.writeInt16BE(sBuf.length, 0)
            return Buffer.concat([lBuf, sBuf])
        }
    }
};


export class CompactBytes extends ScalarPrimitive<Buffer> {
    // N+1 Rule:
    // 0 = null
    // 1 = empty buffer (size 0)
    // >1 = (Value - 1) bytes
    protected _byteLength!: number;
    
    public get byteLength(): number {
        if (this._byteLength === undefined) {
             const contentLen = this.value.length;
             const headerLen = Varint.encode(contentLen + 1).length; // Length is (Length + 1)
             return headerLen + contentLen;
        }
        return this._byteLength;
    }

    protected inputSlicer(buf: Buffer): Buffer {
        const header = Varint.decode(buf, 0);
        const dataLen = (header.value === 0) ? 0 : header.value - 1;
        
        this._byteLength = header.bytes + dataLen;
        return buf.subarray(0, this._byteLength);
    }

    protected deserializer(buf: Buffer): Buffer {
        const header = Varint.decode(buf, 0);
        const start = header.bytes;
        const end = start + (header.value - 1);
        return buf.subarray(start, end);
    }

    public toBuffer(): Buffer {
        // We must write the prefix!
        const header = Varint.encode(this.value.length + 1); 
        return Buffer.concat([header, this.value]);
    }
}


export class UnsignedVarInt extends ScalarPrimitive<number> {
    protected _byteLength!: number;
    
    public get byteLength(): number {
        if (this._byteLength === undefined) {
             return Varint.encode(this.value).length;
        }
        return this._byteLength;
    }

    protected inputSlicer(buf: Buffer): Buffer {
        const header = Varint.decode(buf, 0);
        this._byteLength = header.bytes;
        return buf.subarray(0, this._byteLength);
    }

    protected deserializer(buf: Buffer): number {
        return Varint.decode(buf, 0)['value']
    }

    public toBuffer(): Buffer {
        return Varint.encode(this.value)
    }
};

export class RawRemainder extends Primitive<Buffer> {
    public get byteLength(): number {
        return this.value.length;
    }

    protected readFromBuffer(buf: Buffer): Buffer {
        // Just take everything that is left!
        return buf; 
    }

    public toBuffer(): Buffer {
        return this.value;
    }
}