import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-line bg-paper p-1 dark:border-line-dark dark:bg-paper-dark",
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition-colors data-[state=active]:bg-market data-[state=active]:text-paper-raised dark:text-ink-soft-dark dark:data-[state=active]:bg-market-dark dark:data-[state=active]:text-ink",
        className
      )}
      {...props}
    />
  );
}

export const TabsContent = TabsPrimitive.Content;
