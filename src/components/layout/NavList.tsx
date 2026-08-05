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
}: {
  items: readonly NavListItem[];
  active: string;
  onSelect: (id: string) => void;
  size?: "sm" | "lg";
}) {
  const itemClass =
    size === "lg" ? "text-[20px] leading-tight font-medium" : "text-caption";

  return (
    <ul className={`flex flex-col ${size === "lg" ? "gap-1" : "gap-px"}`}>
      {items.map(({ id, label }) => (
        <li key={id}>
          <button
            onClick={() => onSelect(id)}
            className={`${itemClass} font-inter text-fg transition-opacity cursor-pointer py-px text-left ${
              active === id ? "opacity-100" : "opacity-[0.5] hover:opacity-100"
            }`}
          >
            {label}
          </button>
        </li>
      ))}
    </ul>
  );
}
