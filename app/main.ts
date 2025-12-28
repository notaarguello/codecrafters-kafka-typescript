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

const apiKeys = new e.ApiKeys(
    [apiVersionsKey]
)

const server: net.Server = net.createServer((connection: net.Socket) => {
  // Handle connection
  connection.on("data", (data: Buffer) => {
    console.log(`Received data: ${data.toString()}`);
    const request = new e.RequestV2(data);
    const requestHeader = request.value.header
    const requestApiKey = requestHeader.value.requestApiKey.value
    const requestCorrelationId = requestHeader.value.correlationId
    console.log("Requested Key:", requestApiKey);
    console.log("Allowed Key:", apiKeys.value[0].value.apiKey.value);
    console.log("Method returns:", apiKeys.isValidKey(requestApiKey));
    const isEq = apiKeys.value[0].value.apiKey.value === requestApiKey;
    console.log("isEq returns:", isEq);
    const errorCode = apiKeys.isValidKey(requestApiKey)? 0: 39;
    const responseMessage = new e.ApiVersionsResponseV4({
      errorCode: errorCode,
      apiKeys: apiKeys,
      throttleTimeMs: 0,
      tagBuffer: []
    })
    
    const response = new e.ResponseV0({
      header:  new e.ResponseHeaderV0({correlationId: requestCorrelationId}),
      message: responseMessage
    })

    connection.write(response.toBuffer());
  });
});

server.listen(9092, "127.0.0.1");
