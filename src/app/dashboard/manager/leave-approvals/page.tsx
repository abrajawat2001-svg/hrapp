import { PageHeader } from "@/components/page-header";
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
import { Button } from "@/components/ui/button";
import { mockLeaveRequests } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
import { format, differenceInDays } from "date-fns";
import { Check, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function LeaveApprovalsPage() {
  const pendingRequests = mockLeaveRequests.filter(req => req.status === 'Pending');

  return (
    <>
      <PageHeader
        title="Leave Approvals"
        description="Review and manage leave requests from your team."
      />
      <Card>
        <CardHeader>
          <CardTitle>Pending Requests</CardTitle>
          <CardDescription>
            There are {pendingRequests.length} leave requests awaiting your approval.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingRequests.map(req => (
                <TableRow key={req.id}>
                    <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={`https://picsum.photos/seed/${req.userId}/200/200`} alt={req.userName} data-ai-hint="person portrait" />
                                <AvatarFallback>{req.userName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{req.userName}</span>
                        </div>
                    </TableCell>
                  <TableCell>{req.userDepartment}</TableCell>
                  <TableCell>{req.leaveType}</TableCell>
                  <TableCell>{format(req.startDate, 'MMM d')} - {format(req.endDate, 'MMM d, yyyy')}</TableCell>
                  <TableCell>{differenceInDays(req.endDate, req.startDate) + 1} day(s)</TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" size="icon" className="h-8 w-8 bg-success/10 text-success-foreground hover:bg-success/20">
                        <Check className="h-4 w-4" />
                        <span className="sr-only">Approve</span>
                      </Button>
                      <Button variant="outline" size="icon" className="h-8 w-8 bg-destructive/10 text-destructive-foreground hover:bg-destructive/20">
                        <X className="h-4 w-4" />
                        <span className="sr-only">Reject</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
