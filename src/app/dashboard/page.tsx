import {
  Activity,
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  CreditCard,
  DollarSign,
  Megaphone,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/page-header";
import { mockCurrentUser, mockAnnouncements, mockLeaveRequests } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
import Link from "next/link";
import { format } from "date-fns";

export default function Dashboard() {
  const user = mockCurrentUser;
  const recentAnnouncements = mockAnnouncements.slice(0, 3);
  const recentLeaveRequests = mockLeaveRequests.filter(req => req.userId === user.id).slice(0,3);

  return (
    <>
      <PageHeader
        title={`Welcome, ${user.name.split(" ")[0]}!`}
        description="Here's a quick overview of your HR dashboard."
      />
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leave Days Taken</CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">in 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining Leave</CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">out of 20 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground">this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">1 leave request</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3 mt-8">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Leave Requests</CardTitle>
              <CardDescription>
                Your most recent leave applications and their statuses.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/leave">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLeaveRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div className="font-medium">{request.leaveType}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {request.reason}
                      </div>
                    </TableCell>
                    <TableCell>
                      {format(request.startDate, "MMM d")} - {format(request.endDate, "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="text-right">
                      <StatusBadge status={request.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Announcements</CardTitle>
            <CardDescription>
              Latest updates and news from the company.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            {recentAnnouncements.map((announcement, index) => (
              <div className="flex items-center gap-4" key={announcement.id}>
                <div className="p-2 bg-accent rounded-md">
                    <Megaphone className="h-5 w-5 text-accent-foreground" />
                </div>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none truncate">
                    {announcement.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {format(announcement.postedAt, "MMMM d, yyyy")}
                  </p>
                </div>
              </div>
            ))}
             <Button asChild size="sm" className="mt-2 gap-1 w-full">
              <Link href="/dashboard/announcements">
                View All Announcements
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
