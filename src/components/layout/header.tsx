import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { AuthButton } from '@/components/auth/auth-button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="hidden font-bold font-headline sm:inline-block">
            Climate Guardian
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          <Link
            href="/"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Dashboard
          </Link>
          <Link
            href="/awareness"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Awareness Hub
          </Link>
          <Link
            href="/community"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Community
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
