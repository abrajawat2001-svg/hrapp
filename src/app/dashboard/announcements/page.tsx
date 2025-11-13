import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockAnnouncements } from "@/lib/mock-data";
import { format } from "date-fns";
import Image from "next/image";

export default function AnnouncementsPage() {
  const sortedAnnouncements = [...mockAnnouncements].sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime());

  return (
    <>
      <PageHeader
        title="Announcements"
        description="Stay up-to-date with the latest news and updates from the company."
      />
      <div className="space-y-6">
        {sortedAnnouncements.map((announcement) => (
          <Card key={announcement.id} className="overflow-hidden">
             <div className="bg-muted aspect-[2/1] relative">
                 <Image src={`https://picsum.photos/seed/${announcement.id}/800/400`} alt={announcement.title} fill className="object-cover" data-ai-hint="office business" />
             </div>
            <CardHeader>
              <CardTitle className="font-headline">{announcement.title}</CardTitle>
              <CardDescription>
                Posted by {announcement.postedBy} on {format(announcement.postedAt, 'MMMM d, yyyy')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{announcement.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
