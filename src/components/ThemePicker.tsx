import { Check, Crown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ROYAL_THEMES, useThemeStore } from "@/stores/themeStore";

export function ThemePicker() {
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Choose royal theme">
          <Crown className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="tracking-royal text-[10px] text-muted-foreground">
          Royal themes
        </DropdownMenuLabel>
        {ROYAL_THEMES.map((option) => (
          <DropdownMenuItem
            key={option.id}
            onSelect={() => setTheme(option.id)}
            className="gap-3 py-2"
          >
            <span className="flex gap-1">
              {option.swatches.map((c) => (
                <span
                  key={c}
                  className="h-4 w-4 rounded-full border border-border"
                  style={{ backgroundColor: c }}
                />
              ))}
            </span>
            <span className="flex-1 text-sm">{option.name}</span>
            {theme === option.id && <Check className="h-4 w-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}