import { auth } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome{session?.user?.name ? `, ${session.user.name}` : ""}</h1>
      <p className="mt-2 text-muted-foreground">
        Your favorites and inquiries will show up here soon.
      </p>
    </div>
  );
}
