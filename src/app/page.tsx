import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-24 text-center">
      <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
        Independent Modicare Consultant
      </span>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Discover Modicare, without the sales pitch
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        Browse products, learn what network marketing with Modicare is about, and reach out
        directly when you&apos;re ready — no pressure, no appointments needed.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" render={<Link href="/products" />}>
          Browse products
        </Button>
        <Button size="lg" variant="outline" render={<Link href="/about" />}>
          What is Modicare?
        </Button>
      </div>
    </div>
  );
}
