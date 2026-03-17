import { cookies } from "next/headers";
import Link from "next/link";
import Button from "./Button";

const Nav = async () => {
  const isLoggedIn = (await cookies()).get("username")?.value;
  return (
    <nav className="bg-gray-700 py-5 px-3">
      <Link
        className="font-bold text-lg flex justify-between items-center"
        href={"/"}
      >
        ChatApp
        {isLoggedIn ? <button>Logout</button> : null}
      </Link>
    </nav>
  );
};

export default Nav;
