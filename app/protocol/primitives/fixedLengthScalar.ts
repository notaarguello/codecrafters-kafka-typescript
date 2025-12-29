import { FixedLengthPrimitive } from "./primitive";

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

export class Int16B extends FixedLengthPrimitive<number> {
    protected get fixedByteLength(): number {
        return 2;
    }

    protected deserializer(buf: Buffer): number {
        return buf.readInt16BE(0);
    }

    protected serializer(buf: Buffer): Buffer {
        buf.writeInt16BE(this.value, 0);
        return buf;
    }
}

export class Int32B extends FixedLengthPrimitive<number> {
    protected get fixedByteLength(): number {
        return 4;
    }

    protected deserializer(buf: Buffer): number {
        return buf.readInt32BE(0);
    }

    protected serializer(buf: Buffer): Buffer {
        buf.writeInt32BE(this.value, 0);
        return buf;
    }
}

export class Int64B extends FixedLengthPrimitive<bigint> {
    protected get fixedByteLength(): number {
        return 8;
    }

    protected deserializer(buf: Buffer): bigint {
        return buf.readBigInt64BE(0);
    }

    protected serializer(buf: Buffer): Buffer {
        buf.writeBigInt64BE(this.value, 0);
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
