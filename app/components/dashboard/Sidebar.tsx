import { Icon } from "./Icon";
import { sideIcon } from "./styles";
import { sidebarSections } from "./sidebarConfig";

export function Sidebar() {
  return (
    <aside className="flex min-h-0 flex-col justify-between gap-4 pt-3">
      {sidebarSections.map((section) => (
        <div
          key={section.id}
          className="flex flex-col items-center gap-2 rounded-[38px] border border-[#e4e5e7] bg-[#f7f7f7] py-2.5"
        >
          {section.icons.map((icon) => (
            <button
              key={`${section.id}-${icon.label}`}
              type="button"
              className={`${sideIcon} ${icon.active ? "bg-[#0f955f] text-white" : ""}`}
              aria-label={icon.label}
            >
              <Icon path={icon.path} />
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}
