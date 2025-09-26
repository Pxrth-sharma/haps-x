import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Users, Handshake, ArrowRight } from 'lucide-react';

const quickLinks = [
  {
    title: 'Generate Startup Ideas',
    description: 'Let our AI inspire your next big venture.',
    href: '/dashboard/ideas',
    icon: Lightbulb,
  },
  {
    title: 'Find a Mentor',
    description: 'Get matched with experts in your field.',
    href: '/dashboard/mentors',
    icon: Users,
  },
  {
    title: 'Discover Investors',
    description: 'Identify investors likely to fund your startup.',
    href: '/dashboard/investors',
    icon: Handshake,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome to your Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          This is your command center. Access all AI-powered tools from here.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quickLinks.map((link) => (
          <Card key={link.href} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              <link.icon className="w-8 h-8 text-accent" />
              <div>
                <CardTitle className="font-headline">{link.title}</CardTitle>
                <CardDescription>{link.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow"></CardContent>
            <div className="p-6 pt-0">
              <Button asChild variant="outline" className="w-full">
                <Link href={link.href}>
                  Go <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
