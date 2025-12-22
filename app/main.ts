import net from "net";

console.log("Logs from your program will appear here!");



class RequestHeaderV2 {
    public requestApiKey: number;
    public requestApiVersion: number;
    public correlationId: number;
    constructor(
        buffer: Buffer
    ) {
        this.requestApiKey = buffer.readInt16BE(4+0)
        this.requestApiVersion = buffer.readInt16BE(4+2)
        this.correlationId = buffer.readInt32BE(4+4)
    }
}

const supportedVersions = [0, 1, 2, 4]
class ResponseBody {
    public errorCode: number;
    constructor(
        requestHeader: RequestHeaderV2
    ) {
        this.errorCode = supportedVersions.includes(requestHeader.requestApiVersion)
            ? 0 
            : 35;
    }
}

/*
abstract class KafkaMessageComponent {
    [key: string ]:  string| number | KafkaMessageComponent;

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
    const responseBody = new ResponseBody(requestHeader);
    
    const messageSize = Buffer.alloc(4);
    messageSize.writeInt32BE(4);
    
    const correlationId = Buffer.alloc(4);
    correlationId.writeInt32BE(requestHeader.correlationId);
    
    const errorCode = Buffer.alloc(2);
    errorCode.writeInt16BE(responseBody.errorCode)

    const response = Buffer.concat([messageSize, correlationId, errorCode]);
    connection.write(response);
  });
});

server.listen(9092, "127.0.0.1");
