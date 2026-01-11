import net from "net";
import { router } from "./router";

console.log("Logs from your program will appear here!");

const server: net.Server = net.createServer((connection: net.Socket) => {
  // Handle connection
  connection.on("data", async (data: Buffer) => {
    console.log(`Received data: ${data.toString()}`);
    const response = await router(data);

    connection.write(response.toBuffer());
  });
});

server.listen(9092, "127.0.0.1");
