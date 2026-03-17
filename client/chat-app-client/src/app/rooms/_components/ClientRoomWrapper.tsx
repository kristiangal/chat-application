"use client";

import React, { useEffect, useState } from "react";
import type { Room, User } from "@/types";
import Link from "next/link";
import AddRoomInput from "./AddRoomInput";
import { socket } from "@/socket";

const ClientRoomWrapper = ({
  initialRooms,
  loggedInUser,
}: {
  initialRooms: Room[];
  loggedInUser: string | undefined;
}) => {
  const [rooms, setRooms] = useState(initialRooms);

  useEffect(() => {
    socket.on("room-created", (rooms: Room[]) => {
      setRooms(rooms);
    });

    socket.on("room-global-update", (rooms: Room[]) => {
      setRooms(rooms);
    });

    return () => {
      socket.off("room-created");
      socket.off("room-global-update");
    };
  });

  const handleAddRoomWS = (roomName: string) => {
    if (!loggedInUser) {
      return;
    }
    const user: User = { name: loggedInUser };
    socket.emit("room-created", {
      roomName: roomName,
      owner: user,
    });
  };

  return (
    <main className="flex justify-center h-full">
      <div className="main-wrapper w-2/3 mx-auto">
        <header className="text-center py-5 flex flex-col gap-4 justify-between items-center">
          <h1 className="text-3xl">Rooms</h1>
          <AddRoomInput onAddRoom={handleAddRoomWS} />
        </header>
        <div className="room-container grid grid-cols-4 gap-3">
          {rooms.map((room) => (
            <div
              className="room bg-gray-600 hover:bg-gray-700 rounded-xl p-3"
              key={room.id}
            >
              <Link href={`/rooms/${room.name}`}>
                <h2 className="text-2xl font-bold">{room.name}</h2>
                <p>Number of users: {room.users.length}</p>
                <p>Owner: {room.owner.name}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ClientRoomWrapper;
