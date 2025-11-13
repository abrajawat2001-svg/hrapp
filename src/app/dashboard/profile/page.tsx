import Image from "next/image";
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
import { PageHeader } from "@/components/page-header";
import { mockCurrentUser } from "@/lib/mock-data";

export default function ProfilePage() {
  const user = mockCurrentUser;
  
  return (
    <>
      <PageHeader
        title="My Profile"
        description="View and manage your personal information."
      />
      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>
            Update your photo and personal details here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1 flex flex-col items-center gap-4">
               <Image
                  src={user.photoUrl}
                  alt="User profile picture"
                  width={128}
                  height={128}
                  className="rounded-full aspect-square object-cover"
                  data-ai-hint="person portrait"
                />
              <Button variant="outline">Change Picture</Button>
            </div>

            <div className="md:col-span-2 grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={user.name} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={user.email} disabled />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="department">Department</Label>
                    <Input id="department" defaultValue={user.department} disabled />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" defaultValue={user.role} disabled />
                </div>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>
    </>
  );
}
