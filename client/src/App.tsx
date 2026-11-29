import { useEffect } from "react";
import socket from "./services/socket";

function App() {

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from server");
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <h1 className="text-3xl font-bold">
        Socket.IO Connected!
      </h1>
    </div>
  );
}

export default App;