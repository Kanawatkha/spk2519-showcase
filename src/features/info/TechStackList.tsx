type TechStackListProps = {
  items: string[];
};

export function TechStackList({ items }: TechStackListProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="px-2 py-0.5 rounded-[4px] bg-surface-strong border border-hairline text-[12px] text-charcoal"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
