import { Icons } from "@/components/icons";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4">
        <Link href="/" className="flex items-center space-x-2">
          <Icons.logo className="h-6 w-6 text-accent" />
          <span className="font-bold">CapStyle Studio</span>
        </Link>
      </div>
    </header>
  );
}
