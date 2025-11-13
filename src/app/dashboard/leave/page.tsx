import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { mockLeaveRequests, mockCurrentUser } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
import type { LeaveRequest, LeaveType } from "@/lib/types";

const leaveTypes: LeaveType[] = ['Casual', 'Sick', 'Earned'];

function ApplyLeaveForm() {
    return (
        <Card>
            <CardHeader>
              <CardTitle>New Leave Request</CardTitle>
              <CardDescription>Fill out the form to apply for leave. Your manager will be notified.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="leave-type">Leave Type</Label>
                    <Select>
                    <SelectTrigger id="leave-type">
                        <SelectValue placeholder="Select leave type" />
                    </SelectTrigger>
                    <SelectContent>
                        {leaveTypes.map(type => <SelectItem key={type} value={type}>{type} Leave</SelectItem>)}
                    </SelectContent>
                    </Select>
                </div>
              </div>
               <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="start-date">Start Date</Label>
                    <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal",
                            !Date && "text-muted-foreground"
                        )}
                        >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {Date ? format(new Date(), "PPP") : <span>Pick a date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" initialFocus />
                    </PopoverContent>
                    </Popover>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="end-date">End Date</Label>
                    <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal",
                            !Date && "text-muted-foreground"
                        )}
                        >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {Date ? format(new Date(), "PPP") : <span>Pick a date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" initialFocus />
                    </PopoverContent>
                    </Popover>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason</Label>
                <Textarea id="reason" placeholder="Please provide a reason for your leave..." />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Submit Request</Button>
            </CardFooter>
        </Card>
    )
}

function LeaveHistory({ requests }: { requests: LeaveRequest[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Leave History</CardTitle>
                <CardDescription>A record of all your past and present leave requests.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Applied On</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Dates</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {requests.map(req => (
                            <TableRow key={req.id}>
                                <TableCell>{format(req.appliedAt, "MMM d, yyyy")}</TableCell>
                                <TableCell className="font-medium">{req.leaveType}</TableCell>
                                <TableCell>{format(req.startDate, "MMM d")} - {format(req.endDate, "MMM d, yyyy")}</TableCell>
                                <TableCell className="max-w-[200px] truncate">{req.reason}</TableCell>
                                <TableCell className="text-right"><StatusBadge status={req.status} /></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}


export default function LeavePage() {
  const userLeaveRequests = mockLeaveRequests.filter(req => req.userId === mockCurrentUser.id);

  return (
    <>
      <PageHeader
        title="Leave Management"
        description="Apply for leave and track your requests."
      />
      <Tabs defaultValue="apply">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="apply">Apply for Leave</TabsTrigger>
          <TabsTrigger value="history">My Leave History</TabsTrigger>
        </TabsList>
        <TabsContent value="apply" className="mt-6">
          <ApplyLeaveForm />
        </TabsContent>
        <TabsContent value="history" className="mt-6">
          <LeaveHistory requests={userLeaveRequests} />
        </TabsContent>
      </Tabs>
    </>
  );
}
