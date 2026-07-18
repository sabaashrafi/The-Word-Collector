import { requireSession } from "@/lib/auth/actions";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSession();

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      <Header username={session.username} />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">{children}</main>
      <MobileNav />
    </div>
  );
}
