import { ScalarPrimitive, FixedLengthPrimitive, Varint } from "./primitive";


export class UInt16B extends FixedLengthPrimitive<number> {
    protected get fixedByteLength(): number {
        return 2;
    }
    protected serializer(buf: Buffer): number {
        return buf.readInt16BE(0)
    };
    protected deserializer(buf: Buffer): Buffer {
        buf.writeUint16BE(this.value, 0);
        return buf
    }
};

export class UInt32B extends FixedLengthPrimitive<number> {
    protected get fixedByteLength(): number {
        return 4;
    }
    protected serializer(buf: Buffer): number {
        return buf.readInt32BE(0)
    };
    protected deserializer(buf: Buffer): Buffer {
        buf.writeUint32BE(this.value, 0);
        return buf
    }
};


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

    protected serializer(buf: Buffer): string | null {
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
    protected _byteLength!: number;
    
    public get byteLength(): number {
        if (this._byteLength === undefined) {
             return this.calculateSize(this.value);
        }
        return this._byteLength;
    }

    public calculateSize(buf: Buffer): number {
        const header = Varint.decode(buf, 0);
        return header['bytes'] + header['value'];
    }

    protected inputSlicer(buf: Buffer): Buffer {
        this._byteLength = this.calculateSize(buf);
        return buf.subarray(0, this._byteLength);
    }

    protected serializer(buf: Buffer): Buffer {
        return buf
    }

    public toBuffer(): Buffer {
        return this.value
    }
};


export class UsignedVarInt extends ScalarPrimitive<number> {
    protected _byteLength!: number;
    
    public get byteLength(): number {
        if (this._byteLength === undefined) {
             return this.calculateSize(Varint.encode(this.value));
        }
        return this._byteLength;
    }

    public calculateSize(buf: Buffer): number {
        const header = Varint.decode(buf, 0);
        return header['bytes'];
    }

    protected inputSlicer(buf: Buffer): Buffer {
        return buf;
    }

    protected serializer(buf: Buffer): number {
        return Varint.decode(buf, 0)['value']
    }

    public toBuffer(): Buffer {
        return Varint.encode(this.value)
    }
};