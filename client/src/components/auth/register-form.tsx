"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { apiClient } from "@/lib/api/client";
import { toast } from "sonner";
import Link from "next/link";
import { HoverBorderGradientDemo } from "../accertainity/HoverbuttonGradient";

function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleOnSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);

    try {
      const res = await apiClient.post("/api/auth/register", {
        name,
        email,
        password,
      });

      if (res?.data?.ok) {
        toast.success(
          res?.data?.message || "Account created. Please log in...",
        );
        router.push("/login");
        router.refresh();
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="border-0 bg-transparent shadow-none text-white ">
      <h1 className="text-center font-bold text-xl">Sign Up</h1>
      <form onSubmit={handleOnSubmit} className="space-y-4 ">
        <fieldset className="space-y-2 ">
          <legend className="text-sm font-medium ">Name</legend>
          <Input
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 border-zinc-300 text-[15px] placeholder:text-zinc-400"
          />
        </fieldset>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium ">Email</legend>
          <Input
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 border-zinc-300 text-[15px] placeholder:text-zinc-400"
          />
        </fieldset>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium ">
            Password
          </legend>
          <Input
            required
            type="password"
            autoComplete="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11 border-zinc-300 text-[15px] placeholder:text-zinc-400"
          />
        </fieldset>
        <Button
          disabled={loading}
          className="h-11 w-full bg-zinc-950 hover:bg-black text-white shadow-sm "
        >
          {loading ? "Creating..." : "Create Account"}
        </Button>

        <Link className="font-medium " href={"/login"}>
          <HoverBorderGradientDemo text="Already have an account? Sign In" />
        </Link>
      </form>
    </Card>
  );
}

export default RegisterForm;
