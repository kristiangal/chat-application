import { isLoggedIn } from "@/utils/authUtils";
import { redirect } from "next/navigation";
import React from "react";
import { fetchAllRooms } from "./actions";
import ClientRoomWrapper from "./_components/ClientRoomWrapper";
import { cookies } from "next/headers";

export default async function RoomPage() {
  const userIsLogged = await isLoggedIn();
  if (userIsLogged === false) {
    redirect("/");
  }
  const loggedInUser = (await cookies()).get("username")?.value;

  // initial fetch on the server
  const rooms = await fetchAllRooms();

  return <ClientRoomWrapper initialRooms={rooms} loggedInUser={loggedInUser} />;
}
