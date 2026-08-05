/* Utility wrapper for case study pages and other non-homepage layouts.
   The homepage uses Section as its grid primitive instead. */

interface ContainerProps {
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  children: React.ReactNode;
}

export function Container({
  as: Tag = "div",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={`grid grid-cols-1 px-4 md:grid-cols-12 md:gap-[20px] md:px-[40px]${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
