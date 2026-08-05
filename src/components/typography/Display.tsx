type DisplayElement = "h1" | "h2" | "p";

interface DisplayProps {
  as?: DisplayElement;
  className?: string;
  children: React.ReactNode;
}

export function Display({ as: Tag = "h1", className, children }: DisplayProps) {
  // Class kept as a standalone string literal so Tailwind's source scanner
  // extracts `text-display` as a candidate. Fusing it against a `${…}`
  // interpolation (`` `text-display${…}` ``) prevents extraction, so the
  // utility never generates.
  return (
    <Tag className={["text-display", className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
