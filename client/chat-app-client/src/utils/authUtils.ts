import { cookies } from "next/headers";

export const isLoggedIn = async () => {
  const cookieStore = await cookies();
  const isLoggedInresponse = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/auth/checkLoginStatus",
    {
      method: "GET",
      credentials: "include",
      headers: { Cookie: cookieStore.toString() },
    }
  );
  const isLoggedInData = await isLoggedInresponse.json();

  if (isLoggedInData.isLogged === true) {
    return true;
  }
  return false;
};
