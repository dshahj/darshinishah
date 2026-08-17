import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Heading } from "@/components/typography/Heading";
import { Body } from "@/components/typography/Body";
import { Caption } from "@/components/typography/Caption";
import { ThemePicker } from "@/components/controls/ThemePicker";
import { UNLOCK_COOKIE, UNLOCK_TOKEN } from "@/lib/unlock";

export const metadata: Metadata = {
  title: "Protected — Darshini Shah",
  robots: { index: false, follow: false },
};

// The password comes from the environment, never from source — this repo is
// public, so a literal here would be readable by anyone. Set SITE_PASSWORD in
// .env.local for dev and in the host's env settings for production. If it is
// unset the gate fails closed: no password will unlock the site.
const PASSWORD = process.env.SITE_PASSWORD;

// Only allow same-site destinations, so `next` can't be used to bounce the
// visitor to an arbitrary URL (and never back to /unlock itself).
function safeNext(next?: string): string {
  if (
    next &&
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.startsWith("/unlock")
  ) {
    return next;
  }
  return "/";
}

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;
  const dest = safeNext(next);

  async function unlock(formData: FormData) {
    "use server";
    const password = String(formData.get("password") ?? "");
    if (PASSWORD && password === PASSWORD) {
      const store = await cookies();
      store.set(UNLOCK_COOKIE, UNLOCK_TOKEN, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30, // 30 days
      });
      redirect(dest);
    }
    redirect(`/unlock?next=${encodeURIComponent(dest)}&error=1`);
  }

  return (
    <>
      <main className="min-h-screen grid grid-cols-1 content-center px-6 md:grid-cols-12 md:gap-[20px] md:px-[40px]">
        <div className="col-span-full text-center md:col-start-5 md:col-span-4">
          <Heading level={2} className="text-fg">
            Darshini Shah
          </Heading>
          <Body className="text-muted mt-3">
            This site is password-protected. Enter the password to continue —
            you&apos;ll only need to do this once.
          </Body>

          <form action={unlock} className="mt-8 flex flex-col gap-3">
            <input
              type="password"
              name="password"
              autoFocus
              required
              aria-label="Password"
              placeholder="Password"
              className="w-full rounded-full border border-border bg-transparent px-6 py-3 text-body text-fg text-center placeholder:text-subtle focus:outline-none focus:border-fg transition-colors"
            />
            {/* Reads as an h2-scale link like View Resume, but stays a real
                submit button so the form still posts without JavaScript.
                w-fit keeps the drawn underline to the width of the words. */}
            <button
              type="submit"
              className="text-h2 text-fg link-draw w-fit mx-auto cursor-pointer"
            >
              Unlock Website
            </button>
          </form>

          {error && (
            <Caption as="p" className="text-fg mt-3">
              Incorrect password. Try again.
            </Caption>
          )}
        </div>
      </main>

      <ThemePicker />
    </>
  );
}
