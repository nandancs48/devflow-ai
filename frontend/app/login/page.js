"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LogIn } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Logo from "@/components/ui/Logo";
import { loginUser } from "@/services/authService";
import { useAuth } from "@/context/AuthContext";

import { useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();
  const { user, login } = useAuth();

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await loginUser(data);

      login(response.token, response.user);

      toast.success("Login successful");

      router.push("/dashboard");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Unable to login";

      toast.error(message);
    }
  };

  return (
    <main className="flex min-h-screen">

      <section className="hidden flex-1 flex-col justify-between bg-slate-950 p-12 lg:flex">

        <Logo />

        <div className="max-w-xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Build. Collaborate. Ship.
          </p>

          <h2 className="text-5xl font-bold leading-tight text-white">
            Manage development workflows with AI.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Plan projects, manage Kanban tasks,
            collaborate in real time and use AI to
            improve your development workflow.
          </p>

        </div>

        <p className="text-sm text-slate-600">
          DevFlow AI
        </p>

      </section>

      <section className="flex flex-1 items-center justify-center bg-slate-900 px-6 py-12">

        <div className="w-full max-w-md">

          <div className="mb-10 lg:hidden">
            <Logo />
          </div>

          <h1 className="text-3xl font-bold">
            Welcome back
          </h1>

          <p className="mt-2 text-slate-400">
            Sign in to continue to your workspace.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-5"
          >

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              registration={register("email", {
                required: "Email is required",
              })}
              error={errors.email?.message}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              registration={register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message:
                    "Password must contain at least 6 characters",
                },
              })}
              error={errors.password?.message}
            />

            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Signing in..."
              ) : (
                <>
                  <LogIn
                    size={18}
                    className="mr-2"
                  />
                  Sign in
                </>
              )}
            </Button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-400">

            Don't have an account?{" "}

            <Link
              href="/register"
              className="font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Create account
            </Link>

          </p>

        </div>

      </section>

    </main>
  );
}