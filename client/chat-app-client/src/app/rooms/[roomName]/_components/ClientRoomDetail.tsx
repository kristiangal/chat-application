"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/app/_components";
import type { Room, Message, User } from "@/types";
import { socket } from "@/socket";

const ClientRoomDetail = ({ user }: { user: User }) => {
  const { roomName } = useParams();
  const [messageText, setMessageText] = useState("");
  const [room, setRoom] = useState<Room | undefined>(undefined);
  const router = useRouter();

  useEffect(() => {
    const fetchRoom = async (): Promise<Room | undefined> => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/rooms/get-one-room/${roomName}`,
          {
            credentials: "include",
            method: "GET",
          }
        );
        const data: { status: string; room: Room } = await response.json();

        if (data.status === "error") {
          throw new Error("Error fetching room");
        }
        socket.emit("joined-room", {
          roomName: roomName,
          user,
          time: new Date(),
        });
        return data.room;
      } catch (error) {
        console.error(error);
      }
    };
    if (room === undefined) {
      fetchRoom()
        .then((room) => {
          setRoom(room);
        })
        .catch((error) => {
          console.error(error);
        });
    }

    socket.on("room-updated", (room: Room) => {
      setRoom(room);
    });

    return () => {
      socket.off("room-updated");
    };
  }, []);

  const handleLeaveRoom = () => {
    socket.emit("leave-room", { roomName, user });
    router.push("/rooms");
  };

  const handleSendMessage = () => {
    if (messageText === "") {
      return;
    }
    socket.emit("message-sent", {
      roomName,
      user,
      message: messageText,
      time: new Date(),
    });
    setMessageText("");
  };

  return (
    <main className="h-screen flex flex-col">
      <header className="flex justify-between items-center px-10 py-5">
        <Button onClick={() => handleLeaveRoom()}>Leave Room</Button>
        <div>
          <p>Owner: {room?.owner.name}</p>
          <p>Number of users: {room?.users.length}</p>
        </div>
      </header>
      <h1 className="text-2xl font-bold text-center">{roomName}</h1>
      <div
        id="message-container"
        className="flex-grow flex flex-col gap-3 bg-gray-500 overflow-scroll mb-[40px] px-5 py-5"
      >
        {room?.messages.map((message: Message, index) => (
          <div key={index} className="flex gap-2">
            <p>{`[${new Date(
              message.sent.toString()
            ).toLocaleTimeString()}]`}</p>
            <p
              className={`font-bold ${
                message.sender.name === "System" ? "text-red-500" : ""
              }`}
            >
              {message.sender.name}
              <span className="text-white font-normal">:</span>
            </p>
            <p>{message.content}</p>
          </div>
        ))}
      </div>
      <div className="input-group flex w-full fixed bottom-0 left-0">
        <input
          className="text-black p-2 flex-1"
          type="text"
          placeholder="Message"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
        />
        <Button onClick={() => handleSendMessage()}>Send</Button>
      </div>
    </main>
  );
};

export default ClientRoomDetail;
