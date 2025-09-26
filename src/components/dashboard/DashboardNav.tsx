'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bot,
  Lightbulb,
  Users,
  Handshake,
  FileText,
  Home,
  Rocket,
} from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '../ui/button';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/dashboard/ideas', label: 'Startup Ideas', icon: Lightbulb },
  { href: '/dashboard/mentors', label: 'Mentor Matchmaking', icon: Users },
  { href: '/dashboard/investors', label: 'Investor Intel', icon: Handshake },
  { href: '/dashboard/pitch-deck', label: 'Pitch Deck Guidance', icon: FileText },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Bot className="w-8 h-8 text-accent" />
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold font-headline">AI Assistant</h3>
            <p className="text-xs text-muted-foreground">Your personal guide</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Button variant="ghost" className="w-full justify-start gap-2" asChild>
          <Link href="/">
            <Rocket />
            <span>Back to Haps-X</span>
          </Link>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
