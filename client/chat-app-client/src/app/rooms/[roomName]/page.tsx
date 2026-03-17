import React from "react";
import { redirect } from "next/navigation";
import ClientRoomDetail from "./_components/ClientRoomDetail";
import { cookies } from "next/headers";
import { isLoggedIn } from "@/utils/authUtils";

const RoomDetail = async () => {
  const userIsLogged = await isLoggedIn();
  if (userIsLogged === false) {
    redirect("/");
  }
  const loggedInUserName = (await cookies()).get("username")?.value;
  const loggedInUser = { name: loggedInUserName ?? "" };
  return <ClientRoomDetail user={loggedInUser} />;
};

export default RoomDetail;
