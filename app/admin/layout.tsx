"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Compass,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Mountain,
  Palette,
  Sparkles,
} from "lucide-react";
import { getSupabaseBrowserClient } from "../lib/supabase";

const navigation = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Tour categories", href: "/admin/categories", icon: Compass },
  { label: "Tours", href: "/admin/tours", icon: Mountain },
  { label: "Home banner", href: "/admin/banner", icon: ImageIcon },
  { label: "Branding", href: "/admin/branding", icon: Palette },
  { label: "Experiences", href: "/admin/experiences", icon: Sparkles },
  { label: "Page content", href: "/admin/content", icon: FileText },
  { label: "Inquiries", href: "/admin/inquiries", icon: MessageSquare },
];

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (error && typeof error === "object" && "message" in error) {
    const details = error as {
      message: string;
      code?: string;
      hint?: string;
    };
    if (
      details.code === "42P01" ||
      details.code === "PGRST205" ||
      details.message.includes("admin_users")
    ) {
      return "Could not read the admin_users table. Run supabase/schema.sql in the Supabase SQL Editor, then add your signed-in account to public.admin_users.";
    }
    return [details.message, details.hint].filter(Boolean).join(" ");
  }
  return "Could not verify administrator access. Check the Supabase API key and database setup.";
}

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const router = useRouter();
  const [checking, setChecking] = useState(pathname !== "/admin/login");
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState("");
  const [needsAdminGrant, setNeedsAdminGrant] = useState(false);

  useEffect(() => {
    if (pathname === "/admin/login") {
      setChecking(false);
      return;
    }

    setChecking(true);
    setAuthorized(false);
    setError("");
    setNeedsAdminGrant(false);
    let active = true;
    let redirecting = false;
    async function verifyAdmin() {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data: sessionData, error: sessionError } =
          await supabase.auth.getSession();
        if (sessionError) throw sessionError;
        const user = sessionData.session?.user;
        if (!user) {
          redirecting = true;
          router.replace("/admin/login");
          return;
        }

        const { data, error: adminError } = await supabase
          .from("admin_users")
          .select("user_id")
          .eq("user_id", user.id)
          .maybeSingle();
        if (adminError) throw adminError;
        if (!active) return;
        if (!data) {
          setError(
            "You are signed in, but this account has not been granted administrator access.",
          );
          setNeedsAdminGrant(true);
          return;
        }
        setAuthorized(true);
      } catch (caught) {
        if (active) {
          setError(getErrorMessage(caught));
        }
      } finally {
        if (active && !redirecting) setChecking(false);
      }
    }

    void verifyAdmin();
    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (pathname === "/admin/login") return <>{children}</>;

  if (checking) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#07131a] text-white/60">
        Checking administrator access…
      </main>
    );
  }

  if (!authorized) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#07131a] p-6 text-white">
        <div className="max-w-lg rounded-2xl border border-white/10 bg-white/[.04] p-8">
          <h1 className="font-display text-3xl">Admin access unavailable</h1>
          <p className="mt-4 text-sm leading-6 text-white/65">
            {error || "Sign in with an authorized administrator account."}
          </p>
          {needsAdminGrant && (
            <div className="mt-5">
              <p className="text-sm leading-6 text-white/55">
                In Supabase SQL Editor, replace the email below with the email
                used to sign in, then run:
              </p>
              <pre className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/25 p-4 text-xs leading-6 text-[#f3cc86]">
                {`insert into public.admin_users (user_id)\nselect id from auth.users where email = 'YOUR_ADMIN_EMAIL'\non conflict (user_id) do nothing;`}
              </pre>
            </div>
          )}
          <Link className="gold mt-6 inline-block text-sm underline" href="/admin/login">
            Go to sign in
          </Link>
        </div>
      </main>
    );
  }

  async function signOut() {
    const { error: signOutError } =
      await getSupabaseBrowserClient().auth.signOut();
    if (signOutError) {
      setError(signOutError.message);
      return;
    }
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#07131a] text-white lg:flex">
      <aside className="border-b border-white/10 bg-[#061218] p-5 lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r">
        <Link href="/admin" className="font-display text-xl tracking-[.13em]">
          MONGOLIA <span className="gold">ADMIN</span>
        </Link>
        <p className="mt-2 text-xs text-white/45">Content management</p>
        <nav className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
          {navigation.map(({ label, href, icon: Icon }) => {
            const active =
              pathname === href || (href !== "/admin" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  active
                    ? "bg-[#f3cc86]/15 text-[#f3cc86]"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={17} />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-5 lg:absolute lg:inset-x-5 lg:bottom-5 lg:mt-0 lg:flex-col">
          <Link href="/" className="text-sm text-white/55 hover:text-white">
            View website
          </Link>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-2 text-left text-sm text-white/55 hover:text-white"
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </aside>
      <div className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">{children}</div>
    </div>
  );
}
