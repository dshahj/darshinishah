interface HeadingProps {
  level: 1 | 2 | 3;
  className?: string;
  children: React.ReactNode;
}

const styleMap = {
  1: "text-h1",
  2: "text-h2",
  3: "text-h3",
} as const;

export function Heading({ level, className, children }: HeadingProps) {
  const Tag = `h${level}` as "h1" | "h2" | "h3";
  return (
    <Tag className={`${styleMap[level]}${className ? ` ${className}` : ""}`}>
      {children}
    </Tag>
  );
}
