import net from "net";

console.log("Logs from your program will appear here!");

const server: net.Server = net.createServer((connection: net.Socket) => {
  // Handle connection
  connection.on("data", (data: Buffer) => {
    console.log(`Received data: ${data.toString()}`);
    connection.write(`Echo: ${data.toString()}`);
  });
});

server.listen(9092, "127.0.0.1");
