interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({ id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`grid grid-cols-1 px-4 pt-[80px] pb-8 md:grid-cols-12 md:gap-[20px] md:px-[40px] md:pt-[220px] md:pb-[20px]${className ? ` ${className}` : ""}`}
    >
      {children}
    </section>
  );
}
