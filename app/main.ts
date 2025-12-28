import net from "net";
import * as e from "./entities"


console.log("Logs from your program will appear here!");

const apiVersionsKey = new e.ApiKey({
    apiKey: 18,
    minVersion: 0,
    maxVersion: 4,
    tagBuffer: []
  }
)
const DescribeTopicPartitionsKey = new e.ApiKey({
    apiKey: 75,
    minVersion: 0,
    maxVersion: 0,
    tagBuffer: []
  }
)

const apiKeys = new e.ApiKeys(
    [apiVersionsKey, DescribeTopicPartitionsKey]
)

const server: net.Server = net.createServer((connection: net.Socket) => {
  // Handle connection
  connection.on("data", (data: Buffer) => {
    console.log(`Received data: ${data.toString()}`);
    const request = new e.RequestV2(data);

    const requestHeader = request.value.header
    const requestApiKey = requestHeader.value.requestApiKey.value
    const requestApiVersion = requestHeader.value.requestApiVersion.value
    const requestCorrelationId = requestHeader.value.correlationId

    const errorCode = apiKeys.isValidKey(requestApiKey, requestApiVersion)? 0: 35;
    
    const responseMessage = new e.ApiVersionsResponseV4({
      errorCode: errorCode,
      apiKeys: apiKeys,
      throttleTimeMs: 0,
      tagBuffer: []
    })
    
    const response = new e.ResponseV0({
      header:  new e.ResponseHeaderV1({
        correlationId: requestCorrelationId,
        tagBuffer: []
      }),
      message: responseMessage
    })

    connection.write(response.toBuffer());
  });
});

server.listen(9092, "127.0.0.1");
