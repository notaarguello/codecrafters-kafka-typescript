import net from "net";


abstract class Primitive<T = any> {
    public value!: T;

    constructor(input: Buffer | T) {
        if (Buffer.isBuffer(input)) {
            const len = this.getByteLength(input);
            this.value = this.readFromBuffer(input.subarray(0, len));
        } else {
            // Direct logical value
            this.value = input;
        }
    }

    public abstract getByteLength(buf: Buffer): number;
    protected abstract readFromBuffer(buf: Buffer): T;
    public abstract toBuffer(): Buffer;
}

class UInt16BE extends Primitive<number> {
    public getByteLength(buf: Buffer): number {
        return 2;
    }
    protected readFromBuffer(buf: Buffer): number {
        return buf.readInt16BE(0)
    }
    public toBuffer(): Buffer {
        const buf = Buffer.alloc(2);
        buf.writeUint16BE(this.value, 0)
        return buf
    }
}

class UInt32BE extends Primitive<number> {
    public getByteLength(buf: Buffer): number {
        return 4;
    }
    protected readFromBuffer(buf: Buffer): number {
        return buf.readInt32BE(0)
    }
    public toBuffer(): Buffer {
        const buf = Buffer.alloc(4);
        buf.writeUint32BE(this.value, 0)
        return buf
    }
}

type PrimitiveArray<T extends Primitive> = Array<Primitive<T>>;
type PrimitiveMap = Record<string, Primitive<any>>;
type PrimitiveConstructor<P extends Primitive> = new (input: Buffer | any) => P;

abstract class PrimitiveRecord<T extends PrimitiveMap> extends Primitive<T> {
  protected abstract schema: { [K in keyof T]: PrimitiveConstructor<T[K]> };
  constructor(fields: T | Buffer) {
    // If it's a Buffer, the super(Primitive) constructor will call 
    // this.readFromBuffer() automatically.
    super(fields);
  }

  public getByteLength(buf: Buffer): number {
    let total = 0;
    for (const key in this.value) {
      total += (this.value[key] as Primitive).getByteLength(buf.subarray(total));
    }
    return total;
  }

  public toBuffer(): Buffer {
    const buffers = Object.values(this.value).map(p => p.toBuffer());
    return Buffer.concat(buffers);
  }

  protected readFromBuffer(buf: Buffer): T {
    const result = {} as T;
    let offset = 0;

    for (const key in this.schema) {
      const Constructor = this.schema[key];
      const instance = new Constructor(buf.subarray(offset));
      result[key] = instance;
      offset += instance.getByteLength(buf.subarray(offset));
    }

    return result;
  }
}

console.log("Logs from your program will appear here!");

class RequestHeaderV2 extends PrimitiveRecord<{
    requestApiKey: UInt16BE,
    requestApiVersion: UInt16BE,
    correlationId: UInt32BE
    }> {
    protected schema = {
        requestApiKey: UInt16BE,
        requestApiVersion: UInt16BE,
        correlationId: UInt32BE
    }
};

class CompactArray extends PrimitiveRecord<{
    arrayLength: UInt16BE,
    arrayValues: 
}>
}

interface ApiKey {
    apiKey: number;
    minVersion: number;
    maxVersion: number;
}


class ApiVersionsResponseBody {
    public errorCode: number;
    public apiKey: number = 18

    constructor(
        requestHeader: RequestHeaderV2
    ) {
        this.errorCode = this.apiKeys.includes(requestHeader.requestApiVersion)
            ? 0 
            : 35;
    }
}

/*
abstract class KafkaMessageComponent {
    [key: string ]:  string | number | KafkaMessageComponent;

}
class KafkaMessage {
    constructor(
        public messageSize: Buffer,
        public header: RequestHeader,
        public body: Buffer,
    ) {}
}
*/
const server: net.Server = net.createServer((connection: net.Socket) => {
  // Handle connection
  connection.on("data", (data: Buffer) => {
    console.log(`Received data: ${data.toString()}`);
    const requestHeader = new RequestHeaderV2(data);
    const responseBody = new ApiVersionsResponseBody(requestHeader);
    
    const messageSize = Buffer.alloc(4);
    messageSize.writeInt32BE(4);
    
    const correlationId = requestHeader.value.correlationId.toBuffer();
    
    const errorCode = Buffer.alloc(2);
    errorCode.writeInt16BE(responseBody.errorCode)

    const response = Buffer.concat([messageSize, correlationId, errorCode]);
    connection.write(response);
  });
});

server.listen(9092, "127.0.0.1");
