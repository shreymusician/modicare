import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-3 text-center text-xs text-muted-foreground">
        This is an independent Modicare consultant&apos;s informational site — not the official
        Modicare store.{" "}
        <a
          href="https://www.modicare.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline underline-offset-2 hover:text-foreground"
        >
          Visit the official Modicare site
        </a>
        .
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Modicare Independent Consultant
        </p>
        <nav className="flex gap-4 text-sm text-muted-foreground">
          <Link href="/about" className="hover:text-foreground">
            About
          </Link>
          <Link href="/products" className="hover:text-foreground">
            Products
          </Link>
        </nav>
      </div>
    </footer>
  );
}
