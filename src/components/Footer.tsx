import Link from 'next/link';
import { Rocket, Twitter, Linkedin, Github } from 'lucide-react';
import { Button } from './ui/button';

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center space-x-2">
            <Rocket className="h-8 w-8 text-accent" />
            <span className="text-2xl font-bold font-headline">Haps-X</span>
          </Link>
          <p className="max-w-md mx-auto mt-4 text-foreground/60">
            Connecting the next generation of innovators with the resources they
            need to succeed.
          </p>
          <div className="flex justify-center mt-6 space-x-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="https://twitter.com/AyushiS32158984" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
        <hr className="my-8 border-border/40" />
        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} Haps-X. All Rights Reserved.
          </p>
          <div className="flex mt-4 -mx-2 sm:mt-0">
            <Button variant="link" size="sm" asChild>
              <Link href="/terms" target="_blank" rel="noopener noreferrer">Terms</Link>
            </Button>
            <Button variant="link" size="sm" asChild>
              <Link href="/privacy" target="_blank" rel="noopener noreferrer">Privacy</Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
