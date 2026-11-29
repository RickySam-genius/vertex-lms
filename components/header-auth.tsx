import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";

export function HeaderAuth() {
  return (
    <Suspense>
      <Show when="signed-out">
        <SignInButton>
          <button
            type="button"
            className="rounded-[10px] border border-neutral-200 bg-white px-4 py-2 text-body font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
          >
            Sign in
          </button>
        </SignInButton>
        <SignUpButton>
          <button
            type="button"
            className="rounded-[10px] bg-primary-500 px-4 py-2 text-body font-medium text-white shadow-[0_6px_16px_-4px_rgba(249,115,22,0.45)] transition-colors hover:bg-primary-600"
          >
            Sign up
          </button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <UserButton
          appearance={{
            elements: {
              avatarBox: "h-9 w-9 rounded-full",
            },
          }}
        />
      </Show>
    </Suspense>
  );
}
