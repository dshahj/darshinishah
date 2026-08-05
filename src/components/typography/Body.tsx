type BodySize = "sm" | "base" | "lg";
type BodyElement = "p" | "span" | "div";

interface BodyProps {
  size?: BodySize;
  as?: BodyElement;
  className?: string;
  children: React.ReactNode;
}

const sizeClass: Record<BodySize, string> = {
  sm: "text-body-sm",
  base: "text-body",
  lg: "text-body-lg",
};

export function Body({
  size = "base",
  as: Tag = "p",
  className,
  children,
}: BodyProps) {
  return (
    <Tag className={`${sizeClass[size]}${className ? ` ${className}` : ""}`}>
      {children}
    </Tag>
  );
}
