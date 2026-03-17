"use client";
import React, { useState } from "react";
import Button from "@/app/_components/Button";

const AddRoomInput = ({
  onAddRoom,
}: {
  onAddRoom: (roomName: string) => void;
}) => {
  const [roomName, setRoomName] = useState("");
  return (
    <div className="input-group flex flex-col items-center gap-3">
      <input
        className="text-black p-2 rounded-lg"
        type="text"
        placeholder="Room name"
        value={roomName}
        onChange={(e) => setRoomName(e.target.value)}
      />
      <Button
        onClick={() => {
          onAddRoom(roomName);
          setRoomName("");
        }}
      >
        Create room
      </Button>
    </div>
  );
};

export default AddRoomInput;
