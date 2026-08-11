import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

export function Switch({
  checked,
  onCheckedChange,
  className,
  ariaLabel,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <SwitchPrimitive.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      aria-label={ariaLabel}
      className={cn(
        "relative h-7 w-12 shrink-0 cursor-pointer rounded-full bg-line transition-colors data-[state=checked]:bg-market dark:bg-line-dark dark:data-[state=checked]:bg-market-dark",
        className
      )}
    >
      <SwitchPrimitive.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-paper-raised shadow-soft transition-transform duration-200 will-change-transform data-[state=checked]:translate-x-6 dark:bg-ink-dark" />
    </SwitchPrimitive.Root>
  );
}
