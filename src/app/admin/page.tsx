import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [productCount, inquiryCount] = await Promise.all([
    prisma.product.count(),
    prisma.inquiry.count({ where: { status: "NEW" } }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border p-6">
          <p className="text-sm text-muted-foreground">Products</p>
          <p className="mt-1 text-3xl font-bold">{productCount}</p>
        </div>
        <div className="rounded-lg border p-6">
          <p className="text-sm text-muted-foreground">New inquiries</p>
          <p className="mt-1 text-3xl font-bold">{inquiryCount}</p>
        </div>
      </div>
    </div>
  );
}
