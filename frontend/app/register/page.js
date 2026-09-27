"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { UserPlus } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Logo from "@/components/ui/Logo";
import { useEffect } from "react";
import { registerUser } from "@/services/authService";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { user } = useAuth();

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
      await registerUser(data);

      toast.success(
        "Account created successfully"
      );

      router.push("/login");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Unable to create account";

      toast.error(message);
    }
  };

  return (
    <main className="flex min-h-screen">

      <section className="hidden flex-1 flex-col justify-between bg-slate-950 p-12 lg:flex">

        <Logo />

        <div className="max-w-xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            DevFlow AI
          </p>

          <h2 className="text-5xl font-bold leading-tight">
            One workspace for your entire development flow.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Projects, tasks, collaboration, GitHub
            activity and AI-powered planning in one
            place.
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
            Create your account
          </h1>

          <p className="mt-2 text-slate-400">
            Start managing your development workflow.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-5"
          >

            <Input
              label="Name"
              placeholder="Your name"
              registration={register("name", {
                required: "Name is required",
              })}
              error={errors.name?.message}
            />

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
              placeholder="Minimum 6 characters"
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
                "Creating account..."
              ) : (
                <>
                  <UserPlus
                    size={18}
                    className="mr-2"
                  />
                  Create account
                </>
              )}
            </Button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-400">

            Already have an account?{" "}

            <Link
              href="/login"
              className="font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Sign in
            </Link>

          </p>

        </div>

      </section>

    </main>
  );
}