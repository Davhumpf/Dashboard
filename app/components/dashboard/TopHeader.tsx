import { Avatar } from "./Avatar";
import { Icon } from "./Icon";

const tabs = ["Dashboard", "Reports", "Documents", "History", "Contacts"];

export function TopHeader() {
  return (
    <header className="flex h-[60px] items-center justify-between gap-3 rounded-[30px] border border-[#e3e5e6] bg-[#f5f5f5] px-4 py-2">
      <div className="flex items-center gap-2.5 text-[clamp(20px,1.8vw,36px)] font-extrabold tracking-[-0.03em] text-[#1f9564]">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_20%,#5cd399,#0d925e)] text-white">
          Q
        </div>
        <span className="text-[clamp(19px,1.45vw,32px)]">Quixotic</span>
      </div>

      <nav className="mx-auto flex max-w-[600px] flex-1 items-center justify-between gap-1 rounded-full bg-[#ececec] p-1">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            className={`flex-1 rounded-full px-3 py-[7px] text-[clamp(12px,0.72vw,14px)] font-semibold ${
              index === 0
                ? "bg-white text-[#222] shadow-[0_2px_6px_rgba(17,27,24,0.08)]"
                : "text-[#5a5c61]"
            }`}
            type="button"
          >
            {tab}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-2.5">
        <button
          className="grid h-9 w-9 place-items-center rounded-full border border-[#e3e3e3] bg-white text-[#5e6064]"
          type="button"
          aria-label="Search"
        >
          <Icon path="M11 4a7 7 0 1 0 4.38 12.47l3.58 3.58a1 1 0 0 0 1.42-1.42l-3.58-3.58A7 7 0 0 0 11 4Zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z" />
        </button>
        <button
          className="grid h-9 w-9 place-items-center rounded-full border border-[#e3e3e3] bg-white text-[#5e6064]"
          type="button"
          aria-label="Alerts"
        >
          <Icon path="M12 3a5 5 0 0 0-5 5v2.76c0 .56-.2 1.1-.57 1.52L5.2 13.65a1 1 0 0 0 .76 1.67h12.08a1 1 0 0 0 .75-1.67l-1.22-1.37A2.3 2.3 0 0 1 17 10.76V8a5 5 0 0 0-5-5Zm0 18a3 3 0 0 0 2.81-2h-5.62A3 3 0 0 0 12 21Z" />
        </button>
        <button
          className="flex h-10 items-center gap-1.5 rounded-full border border-[#e5e5e5] bg-white px-[6px] py-1 pl-1 text-[#616367]"
          type="button"
        >
          <Avatar src="/foto_perfil.jpg" alt="User profile" className="h-[30px] w-[30px] rounded-full bg-[#d3d3d3]" />
          <Icon path="M8.22 9.97a1 1 0 0 1 1.41.03L12 12.5l2.37-2.5a1 1 0 1 1 1.46 1.37l-3.1 3.28a1 1 0 0 1-1.46 0l-3.1-3.28a1 1 0 0 1 .04-1.4Z" />
        </button>
      </div>
    </header>
  );
}
