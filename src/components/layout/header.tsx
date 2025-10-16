import Link from 'next/link';
import { Leaf, Menu } from 'lucide-react';
import { AuthButton } from '@/components/auth/auth-button';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';

const navLinks = [
    { href: "/", label: "Dashboard" },
    { href: "/awareness", label: "Awareness Hub" },
    { href: "/community", label: "Community" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                        <Leaf className="h-6 w-6 text-primary" />
                        <span className="font-bold font-headline">
                            Climate Guardian
                        </span>
                    </Link>
                    <div className="flex flex-col gap-y-4 pt-8">
                    {navLinks.map((link) => (
                        <SheetClose asChild key={link.href}>
                            <Link href={link.href} className="text-lg font-medium text-foreground/80 hover:text-foreground">
                                {link.label}
                            </Link>
                        </SheetClose>
                    ))}
                    </div>
                </SheetContent>
            </Sheet>
        </div>
        <div className="mr-6 hidden md:flex">
            <Link href="/" className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline sm:inline-block">
                Climate Guardian
              </span>
            </Link>
        </div>
        <nav className="hidden items-center gap-4 text-sm md:flex lg:gap-6">
          {navLinks.map((link) => (
             <Link
                key={link.href}
                href={link.href}
                className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
                {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
