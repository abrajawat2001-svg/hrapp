import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function PostAnnouncementPage() {
  return (
    <>
      <PageHeader
        title="Post a New Announcement"
        description="Create and publish an announcement to all employees."
      />
      <Card>
        <CardHeader>
          <CardTitle>Announcement Details</CardTitle>
          <CardDescription>
            The announcement will be visible to everyone in the company immediately after posting.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" placeholder="Enter the announcement title" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="body">Body</Label>
            <Textarea
              id="body"
              placeholder="Write the main content of the announcement here..."
              className="min-h-[150px]"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Publish Announcement</Button>
        </CardFooter>
      </Card>
    </>
  );
}
