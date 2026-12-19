import { Monitor, Smartphone, Tablet } from 'lucide-react';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { UI_TEXT } from '@/config/site';

export type ViewportPreset = 'desktop' | 'tablet' | 'mobile';

type ViewportToggleProps = {
  value: ViewportPreset;
  onChange: (next: ViewportPreset) => void;
};

export function ViewportToggle({ value, onChange }: ViewportToggleProps) {
  return (
    <SegmentedControl<ViewportPreset>
      ariaLabel="ขนาดหน้าจอจำลอง"
      value={value}
      onChange={onChange}
      hideLabelsBelowXl
      options={[
        {
          id: 'desktop',
          label: UI_TEXT.viewportDesktop,
          ariaLabel: `${UI_TEXT.viewportDesktop} (100%)`,
          icon: <Monitor className="size-3.5" aria-hidden="true" />,
        },
        {
          id: 'tablet',
          label: UI_TEXT.viewportTablet,
          ariaLabel: `${UI_TEXT.viewportTablet} (768PX)`,
          icon: <Tablet className="size-3.5" aria-hidden="true" />,
        },
        {
          id: 'mobile',
          label: UI_TEXT.viewportMobile,
          ariaLabel: `${UI_TEXT.viewportMobile} (390PX)`,
          icon: <Smartphone className="size-3.5" aria-hidden="true" />,
        },
      ]}
    />
  );
}
