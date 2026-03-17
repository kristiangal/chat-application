import { redirect } from "next/navigation";
import { LoginForm } from "./_components";
import { isLoggedIn } from "@/utils/authUtils";

export default async function Home() {
  const userIsLogged = await isLoggedIn();
  if (userIsLogged === true) {
    redirect("/rooms");
  }

  return (
    <main className="w-full h-full flex items-center justify-center">
      <div className="login-wrapper bg-gray-700 text-center rounded-2xl px-3 py-3 flex flex-col gap-5">
        <section>
          <h1 className="text-2xl font-bold mb-2">Chat App</h1>
          <p>
            This is a chat app using Socket.IO. It is a simple example of how to
            use Socket.IO to create a chat app.
          </p>
        </section>
        <LoginForm />
      </div>
    </main>
  );
}
