import Image from 'next/image';
import { Button } from './ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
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
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';

export default function Hero() {
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center text-center overflow-hidden">
      {heroBg && (
        <Image
          src={heroBg.imageUrl}
          alt={heroBg.description}
          fill
          className="object-cover"
          data-ai-hint={heroBg.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-headline tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-300">
          The Entrepreneurial Hub
        </h1>
        <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
          Haps-X connects visionary startups with world-class mentors and savvy
          investors. Fuel your journey from idea to IPO with our AI-powered
          platform.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get Started
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Register Your Startup</DialogTitle>
                <DialogDescription>
                  Join our ecosystem of innovators and dreamers.
                </DialogDescription>
              </DialogHeader>
              <StartupRegistrationForm />
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" variant="secondary">
                Join Us
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Become a Mentor or Investor</DialogTitle>
                <DialogDescription>
                  Shape the future by guiding the next generation of founders.
                </DialogDescription>
              </DialogHeader>
              <MentorInvestorRegistrationForm />
            </DialogContent>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 hover:text-accent">
                Book a Demo
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Demo Booked!</AlertDialogTitle>
                <AlertDialogDescription>
                  Thanks for your interest! A team member will reach out to you shortly to schedule your demo.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </section>
  );
}
