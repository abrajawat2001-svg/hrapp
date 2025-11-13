import { PageHeader } from "@/components/page-header";
import { CheckIn } from "@/components/attendance/check-in";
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
import { mockAttendance, mockCurrentUser } from "@/lib/mock-data";
import { format } from "date-fns";
import { MapPin } from "lucide-react";

export default function AttendancePage() {
  const userAttendance = mockAttendance.filter(att => att.userId === mockCurrentUser.id);

  return (
    <>
      <PageHeader
        title="Attendance"
        description="Check-in your daily attendance and view your history."
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <CheckIn />
        </div>
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Attendance History</CardTitle>
                    <CardDescription>Your check-in records for the past few days.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Check-in Time</TableHead>
                                <TableHead>Location</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {userAttendance.map(att => (
                                <TableRow key={att.id}>
                                    <TableCell>{format(att.checkInTime, 'MMMM d, yyyy')}</TableCell>
                                    <TableCell>{format(att.checkInTime, 'p')}</TableCell>
                                    <TableCell>
                                        {att.location ? (
                                            <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <MapPin className="h-4 w-4" />
                                                <span>Lat: {att.location.latitude.toFixed(4)}, Lon: {att.location.longitude.toFixed(4)}</span>
                                            </span>
                                        ) : 'N/A'}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
