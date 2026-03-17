"use client";

import { useState } from "react";
import { Button } from ".";
import { useRouter } from "next/navigation";
import { ButtonTypes } from "./Button";

const LoginForm = () => {
  const [name, setName] = useState<string>("");
  const router = useRouter();

  const handleLogin = async (
    name: string,
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    if (!name) {
      alert("Please enter a name");
      return;
    }
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username: name }),
      }
    );
    const data = await response.json();
    if (data.status !== "ok") {
      alert("Error logging in");
      return;
    }
    router.push("/rooms");
  };

  return (
    <form
      className="flex flex-col justify-center items-center gap-4"
      onSubmit={(e) => handleLogin(name, e)}
    >
      <h2 className="text-xl">Type in your name, and start chatting!</h2>
      <div className="input-group flex gap-2 justify-center items-center">
        <label htmlFor="name">Username</label>
        <input
          className="rounded-md px-2 py-1 text-black"
          value={name}
          onChange={(e) => setName(e.currentTarget.value)}
          id="name"
          name="name"
          type="text"
          placeholder="Username"
        />
      </div>
      <Button type={ButtonTypes.SUBMIT}>Login</Button>
    </form>
  );
};

export default LoginForm;
