"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import {
  Briefcase,
  Home,
  PanelLeft,
  CalendarCheck,
  Megaphone,
  User,
  Settings,
  ChevronDown,
  LayoutGrid,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { mockCurrentUser } from "@/lib/mock-data";
import type { User as UserType, UserRole } from "@/lib/types";

interface NavItemProps {
  href: string;
  icon: React.ElementType;
  label: string;
}

const NavItem: React.FC<NavItemProps> = ({ href, icon: Icon, label }) => {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
  
  return (
    <Link href={href} prefetch={false}>
      <span
        className={cn(
          "group flex items-center rounded-md px-3 py-2 text-sm font-medium",
          isActive
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        )}
      >
        <Icon className="mr-3 h-5 w-5" />
        <span>{label}</span>
      </span>
    </Link>
  );
};

const navItems = [
    { href: "/dashboard", icon: LayoutGrid, label: "Dashboard" },
    { href: "/dashboard/leave", icon: CalendarCheck, label: "Leave" },
    { href: "/dashboard/attendance", icon: Briefcase, label: "Attendance" },
    { href: "/dashboard/announcements", icon: Megaphone, label: "Announcements" },
];

const managementNavItems = {
    Manager: [
        { href: "/dashboard/manager/leave-approvals", icon: Settings, label: "Leave Approvals" }
    ],
    Admin: [
        { href: "/dashboard/manager/leave-approvals", icon: Settings, label: "Leave Approvals" },
        { href: "/dashboard/admin/announcements", icon: Settings, label: "Post Announcement" },
    ]
}

const SidebarContent = ({ userRole }: { userRole: UserRole }) => (
  <div className="flex flex-col h-full">
    <div className="flex items-center gap-2 px-4 py-6 border-b">
        <div className="inline-block bg-primary text-primary-foreground rounded-full p-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h1 className="text-xl font-bold font-headline">HR Connect</h1>
    </div>
    <nav className="flex-1 space-y-2 p-4">
      {navItems.map((item) => <NavItem key={item.href} {...item} />)}
      
      {(userRole === 'Manager' || userRole === 'Admin') && (
        <div className="pt-4">
            <h3 className="px-3 text-xs font-semibold uppercase text-muted-foreground tracking-wider">Management</h3>
            <div className="space-y-2 mt-2">
                {(managementNavItems[userRole] || []).map((item) => (
                    <NavItem key={item.href} {...item} />
                ))}
            </div>
        </div>
      )}
    </nav>
  </div>
);

const UserMenu: React.FC<{ user: UserType }> = ({ user }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.photoUrl} alt={user.name} data-ai-hint="person portrait" />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/dashboard/profile">
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/dashboard/settings">
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/login">
            <span>Log out</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[240px_1fr]">
      <aside className="hidden border-r bg-card md:block">
        <SidebarContent userRole={mockCurrentUser.role} />
      </aside>
      <div className="flex flex-col">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0 w-full max-w-sm">
                <SidebarContent userRole={mockCurrentUser.role} />
            </SheetContent>
          </Sheet>
          <div className="flex-1" />
          <UserMenu user={mockCurrentUser} />
        </header>
        <main className="flex-1 p-4 sm:p-6 md:p-8 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
