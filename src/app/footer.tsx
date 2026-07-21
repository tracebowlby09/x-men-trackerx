import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              X-Men Complete Reading Order
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/comics"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Browse Comics
            </Link>
            <Link
              href="/eras"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Eras
            </Link>
            <Link
              href="/events"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Events
            </Link>
            <Link
              href="/characters"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Characters
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            Built for X-Men fans
          </p>
        </div>
      </div>
    </footer>
  );
}
