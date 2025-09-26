'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Rocket } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import LoginDialog from './auth/LoginDialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import StartupRegistrationForm from './auth/StartupRegistrationForm';
import MentorInvestorRegistrationForm from './auth/MentorInvestorRegistrationForm';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Startups', href: '/startups' },
  { label: 'Mentors', href: '/mentors' },
  { label: 'Investors', href: '/investors' },
  { label: 'AI Assistant', href: '/dashboard' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();

  const renderNavLinks = (isMobile = false) =>
    navItems.map((item) => (
      <Button
        key={item.label}
        variant="link"
        asChild
        className={cn(
          'text-foreground/80 hover:text-foreground transition-colors',
          pathname === item.href && 'text-accent font-semibold',
          isMobile && 'justify-start text-lg'
        )}
      >
        <Link href={item.href}>{item.label}</Link>
      </Button>
    ));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Rocket className="h-6 w-6 text-accent" />
          <span className="font-bold font-headline text-lg">Haps-X</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-2 text-sm font-medium">
          {renderNavLinks()}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">Get Started</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Register Your Startup</DialogTitle>
                <DialogDescription>
                  Join our ecosystem of innovators and dreamers.
                </DialogDescription>
              </DialogHeader>
              <StartupRegistrationForm />
            </DialogContent>
          </Dialog>

          <LoginDialog />

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col p-6">
                <Link href="/" className="mb-8 flex items-center space-x-2">
                  <Rocket className="h-6 w-6 text-accent" />
                  <span className="font-bold font-headline text-lg">Haps-X</span>
                </Link>
                <nav className="flex flex-col space-y-3">
                  {renderNavLinks(true)}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
