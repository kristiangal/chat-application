"use server";

import type { Room } from "@/types";

export const fetchAllRooms = async (): Promise<Room[]> => {
  const roomsResponse = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/rooms/get-all-rooms`
  );
  const roomsData = await roomsResponse.json();
  if (roomsData.status === "error") {
    throw new Error(roomsData.message);
  }
  return roomsData.rooms;
};
