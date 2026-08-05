type CaptionElement = "span" | "p" | "div" | "figcaption";

interface CaptionProps {
  as?: CaptionElement;
  className?: string;
  children: React.ReactNode;
}

export function Caption({
  as: Tag = "span",
  className,
  children,
}: CaptionProps) {
  return (
    <Tag className={`text-caption${className ? ` ${className}` : ""}`}>
      {children}
    </Tag>
  );
}
