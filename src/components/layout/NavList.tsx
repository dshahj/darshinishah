import Link from "next/link";

/* Shared nav list used by the home nav and the case study nav so their
   type, spacing, and active/hover states are guaranteed identical. */

interface NavListItem {
  id: string;
  label: string;
}

export function NavList({
  items,
  active,
  onSelect,
  size = "sm",
  hrefFor,
}: {
  items: readonly NavListItem[];
  active: string;
  onSelect: (id: string) => void;
  size?: "sm" | "lg";
  /** When set, items render as real links to another page rather than as
      in-page scroll buttons. Used by the mobile sheet, where the site nav
      has to leave the current article. */
  hrefFor?: (id: string) => string;
}) {
  const itemClass =
    size === "lg" ? "text-[20px] leading-tight font-medium" : "text-caption";

  return (
    <ul className={`flex flex-col ${size === "lg" ? "gap-1" : "gap-px"}`}>
      {items.map(({ id, label }) => {
        const className = `${itemClass} font-inter text-fg transition-opacity cursor-pointer py-px text-left ${
          active === id ? "opacity-100" : "opacity-[0.5] hover:opacity-100"
        }`;
        return (
          <li key={id}>
            {hrefFor ? (
              <Link href={hrefFor(id)} onClick={() => onSelect(id)} className={`block ${className}`}>
                {label}
              </Link>
            ) : (
              <button onClick={() => onSelect(id)} className={className}>
                {label}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
