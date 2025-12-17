import net from "net";

console.log("Logs from your program will appear here!");

const server: net.Server = net.createServer((connection: net.Socket) => {
  // Handle connection
  connection.on("data", (data: Buffer) => {
    console.log(`Received data: ${data.toString()}`);
    const messageSize = Buffer.alloc(4);
    messageSize.writeInt32BE(4);
    const correlationId = Buffer.alloc(4);
    correlationId.writeInt32BE(7);
    const response = Buffer.concat([messageSize, correlationId]);
    connection.write(response);
  });
});

server.listen(9092, "127.0.0.1");
