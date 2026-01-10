import { ScalarPrimitive, Varint, Primitive } from "./primitive";

export class CompactString extends ScalarPrimitive<string> {
  protected _byteLength!: number;

  public get byteLength(): number {
    if (this._byteLength === undefined) {
      return this.calculateSize(this.value);
    }
    return this._byteLength;
  }

  private calculateSize(val: string): number {
    const len = Buffer.byteLength(val, "utf8");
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
    return buf.toString("utf8", header.bytes, header.bytes + len);
  }

  public toBuffer(): Buffer {
    const sBuf = Buffer.from(this.value, "utf8");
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
    return 2 + Buffer.byteLength(val, "utf8");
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
    return buf.toString("utf8", 2, 2 + len);
  }

  public toBuffer(): Buffer {
    const lBuf = Buffer.alloc(2);
    if (this.value === null) {
      lBuf.writeInt16BE(-1);
      return lBuf;
    } else {
      const sBuf = Buffer.from(this.value, "utf8");
      lBuf.writeInt16BE(sBuf.length, 0);
      return Buffer.concat([lBuf, sBuf]);
    }
  }
}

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
    const dataLen = header.value === 0 ? 0 : header.value - 1;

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
    return Varint.decode(buf, 0)["value"];
  }

  public toBuffer(): Buffer {
    return Varint.encode(this.value);
  }
}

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

export class SignedVarint extends ScalarPrimitive<number> {
  protected _byteLength!: number;

  public get byteLength(): number {
    this._byteLength = Varint.encode(this.zigzagEncode(this.value)).length;
    return this._byteLength;
  }

  private zigzagEncode(n: number): number {
    return (n << 1) ^ (n >> 31);
  }

  private zigzagDecode(n: number): number {
    return (n >>> 1) ^ -(n & 1);
  }

  protected inputSlicer(buf: Buffer): Buffer {
    const header = Varint.decode(buf, 0);
    this._byteLength = header.bytes;
    return buf.subarray(0, this._byteLength);
  }

  protected deserializer(buf: Buffer): number {
    const unsigned = Varint.decode(buf, 0).value;
    return this.zigzagDecode(unsigned);
  }

  public toBuffer(): Buffer {
    return Varint.encode(this.zigzagEncode(this.value));
  }
}

export class VarBytes extends ScalarPrimitive<Buffer | null> {
  protected _byteLength!: number;

  public get byteLength(): number {
    if (this._byteLength !== undefined) return this._byteLength;
    if (this.value === null) {
      return Varint.encode(this.zigzagEncode(-1)).length;
    }
    const lenBytes = Varint.encode(this.zigzagEncode(this.value.length)).length;
    return lenBytes + this.value.length;
  }

  private zigzagEncode(n: number): number {
    return (n << 1) ^ (n >> 31);
  }

  private zigzagDecode(n: number): number {
    return (n >>> 1) ^ -(n & 1);
  }

  protected inputSlicer(buf: Buffer): Buffer {
    const header = Varint.decode(buf, 0);
    const len = this.zigzagDecode(header.value);
    if (len < 0) {
      this._byteLength = header.bytes;
    } else {
      this._byteLength = header.bytes + len;
    }
    return buf.subarray(0, this._byteLength);
  }

  protected deserializer(buf: Buffer): Buffer | null {
    const header = Varint.decode(buf, 0);
    const len = this.zigzagDecode(header.value);
    if (len < 0) return null;
    return buf.subarray(header.bytes, header.bytes + len);
  }

  public toBuffer(): Buffer {
    if (this.value === null) {
      return Varint.encode(this.zigzagEncode(-1));
    }
    const lenBuf = Varint.encode(this.zigzagEncode(this.value.length));
    return Buffer.concat([lenBuf, this.value]);
  }
}

export abstract class CompactNullablePrimitive<
  T,
> extends ScalarPrimitive<T | null> {
  protected _byteLength!: number;

  // --- Abstract Hooks (Child classes must implement these) ---
  protected abstract getContentLength(value: T): number;
  protected abstract toValueBuffer(value: T): Buffer;
  protected abstract fromValueBuffer(buf: Buffer): T;

  // --- Shared Logic (N+1 Protocol) ---

  public get byteLength(): number {
    if (this._byteLength === undefined) {
      if (this.value === null) return 1; // Varint(0) takes 1 byte

      const contentLen = this.getContentLength(this.value);
      const headerLen = Varint.encode(contentLen + 1).length;
      return headerLen + contentLen;
    }
    return this._byteLength;
  }

  protected inputSlicer(buf: Buffer): Buffer {
    const header = Varint.decode(buf, 0);
    const dataLen = header.value === 0 ? 0 : header.value - 1;

    this._byteLength = header.bytes + dataLen;
    return buf.subarray(0, this._byteLength);
  }

  public toBuffer(): Buffer {
    if (this.value === null) return Varint.encode(0);

    const contentLen = this.getContentLength(this.value);
    const header = Varint.encode(contentLen + 1);
    return Buffer.concat([header, this.toValueBuffer(this.value)]);
  }

  protected deserializer(buf: Buffer): T | null {
    const header = Varint.decode(buf, 0);
    if (header.value === 0) return null;

    const start = header.bytes;
    const end = start + (header.value - 1);
    return this.fromValueBuffer(buf.subarray(start, end));
  }
}

export class CompactNullableBytes extends CompactNullablePrimitive<Buffer> {
  protected getContentLength(value: Buffer): number {
    return value.length;
  }
  protected toValueBuffer(value: Buffer): Buffer {
    return value;
  }
  protected fromValueBuffer(buf: Buffer): Buffer {
    return buf;
  }
}

export class CompactNullableString extends CompactNullablePrimitive<string> {
  protected getContentLength(value: string): number {
    return Buffer.byteLength(value, "utf8");
  }
  protected toValueBuffer(value: string): Buffer {
    return Buffer.from(value, "utf8");
  }
  protected fromValueBuffer(buf: Buffer): string {
    return buf.toString("utf8");
  }
}
