import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import { Suspense } from "react";

export default function AuthComponent() {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <Show when="signed-out">
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
          <div className="flex min-h-60 w-full max-w-md rounded-2xl mx-auto items-center justify-center bg-indigo-950 px-6 py-12 shadow-xl">
            <div className="flex w-full flex-col items-center gap-6 text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Welcome to Our Platform
              </h1>

              <p className="max-w-md text-base leading-7 text-indigo-200 sm:text-lg">
                Manage your workspace, collaborate with your team, and get things done with a simple
                and powerful experience.
              </p>

              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <SignInButton mode="modal">
                  <button className="h-11 min-w-36 rounded-full bg-white px-6 font-semibold text-indigo-950 transition hover:bg-indigo-100">
                    Sign In
                  </button>
                </SignInButton>

                <SignUpButton mode="modal">
                  <button className="h-11 min-w-36 rounded-full border border-indigo-300 px-6 font-semibold text-white transition hover:bg-white hover:text-indigo-950">
                    Sign Up
                  </button>
                </SignUpButton>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </Suspense>
  );
}
