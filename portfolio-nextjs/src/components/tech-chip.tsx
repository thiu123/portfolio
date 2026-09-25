import { TECH_ICONS } from "@/lib/tech-icons";

export type TagTone = "neutral" | "blue" | "green" | "yellow";

const toneClass: Record<TagTone, string> = {
  neutral: "",
  blue: "tag-blue",
  green: "tag-green",
  yellow: "tag-yellow",
};

/** Technology tag. Render inside a <ul>. */
export function TechChip({
  name,
  tone = "neutral",
}: {
  name: string;
  tone?: TagTone;
}) {
  const icon = TECH_ICONS[name];

  return (
    <li className={`tag ${toneClass[tone]}`}>
      {icon && (
        <span aria-hidden className="flex items-center text-[0.75rem]">
          {icon}
        </span>
      )}
      {name}
    </li>
  );
}
