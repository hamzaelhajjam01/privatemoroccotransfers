import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Staff sign-in · Private Morocco Transfers" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  // Only allow returning to a staff page on this site.
  const back = typeof next === "string" && next.startsWith("/admin/") && !next.startsWith("//") ? next : "/admin/quote";
  return (
    <main className="lg">
      <aside className="lg-side" aria-hidden="true">
        <img src="/img/hero-city-to-city.webp" alt="" className="lg-photo" />
        <div className="lg-side-in">
          <img src="/brand/logo-white.svg" alt="" width={209} height={40} />
          <p className="lg-quote">Exact website prices, a clean PDF and a WhatsApp message in under a minute.</p>
        </div>
      </aside>
      <section className="lg-main">
        <LoginForm next={back} />
      </section>
    </main>
  );
}
