import { SearchInput } from '@/components/ui/SearchInput';
import { UI_TEXT } from '@/config/site';

type SidebarSearchProps = {
  value: string;
  onChange: (next: string) => void;
  onOpenCommandPalette: () => void;
};

export function SidebarSearch({ value, onChange, onOpenCommandPalette }: SidebarSearchProps) {
  return (
    <SearchInput
      value={value}
      onChange={onChange}
      placeholder={UI_TEXT.searchPlaceholder}
      ariaLabel={UI_TEXT.searchPlaceholder}
      rightSlot="Ctrl K"
      onFocusTrigger={onOpenCommandPalette}
    />
  );
}
