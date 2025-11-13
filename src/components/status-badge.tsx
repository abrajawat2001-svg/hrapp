import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { LeaveStatus } from "@/lib/types";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      status: {
        Pending:
          "border-transparent bg-warning/20 text-warning-foreground dark:bg-warning/30 dark:text-yellow-300",
        Approved:
          "border-transparent bg-success/20 text-success-foreground dark:bg-success/30 dark:text-green-300",
        Rejected:
          "border-transparent bg-destructive/20 text-destructive-foreground dark:bg-destructive/30 dark:text-red-300",
      },
    },
  }
);

interface StatusBadgeProps extends VariantProps<typeof badgeVariants> {
  status: LeaveStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let displayStatus: string = status;
  if(status === 'Pending') displayStatus = 'Pending';
  if(status === 'Approved') displayStatus = 'Approved';
  if(status === 'Rejected') displayStatus = 'Rejected';
  
  return (
    <div className={cn(badgeVariants({ status }))}>
      {displayStatus}
    </div>
  );
};
