import Link from "next/link";
import { redirect } from "next/navigation";
// import { getSession } from "@/lib/auth-client";
import { prisma } from "@/lib/prisma";
import { CollegeCard } from "@/components/colleges/CollegeCard";
import { EmptyState } from "@/components/shared/EmptyState";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session?.user?.email) redirect("/login");
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) redirect("/login");
  const saved = await prisma.savedCollege.findMany({ where: { userId: user.id }, include: { college: { include: { courses: true } } }, orderBy: { createdAt: "desc" } });

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-6 rounded-2xl border border-border bg-white p-6 shadow-card">
        <h1 className="font-heading text-3xl font-bold">Welcome back, {session.user.name ?? "Student"}! ??</h1>
        <p className="mt-1 text-text-muted">{saved.length} Saved Colleges</p>
      </header>
      <section>
        <h2 className="mb-4 font-heading text-2xl font-bold">My Saved Colleges</h2>
        {saved.length === 0 ? (
          <div>
            <EmptyState title="No saved colleges yet" description="Save colleges from listing to see them here." />
            <div className="mt-4"><Link href="/colleges" className="font-medium text-primary">Explore Colleges ?</Link></div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{saved.map((item) => <CollegeCard key={item.id} college={item.college as never} />)}</div>
        )}
      </section>
    </main>
  );
}
