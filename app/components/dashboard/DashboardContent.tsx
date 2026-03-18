import { Avatar } from "./Avatar";
import { BalanceLineChart, EngagementBars } from "./Charts";
import { historyRows } from "./data";
import { Icon } from "./Icon";
import { cardSub, cardTitle, ghostBtn, panelCard, pillText, smallIcon } from "./styles";

export function DashboardContent() {
  return (
    <section className="grid min-h-0 grid-cols-[1fr_1.72fr_1.1fr] grid-rows-[72px_minmax(290px,1fr)_minmax(230px,0.82fr)] items-start gap-3.5 overflow-hidden">
      <div className="col-span-3 flex items-center justify-between px-1">
        <h1 className="m-0 text-[clamp(36px,2.85vw,56px)] font-semibold leading-[1.02] tracking-[-0.04em]">
          Welcome Back, <span className="font-medium text-[#7a7d80]">Sujon</span>
        </h1>
        <div className="flex gap-2.5">
          <button
            type="button"
            className="flex h-11 items-center gap-2 rounded-full border border-[#e1e2e4] bg-[#f7f7f7] px-4 text-[clamp(13px,0.85vw,16px)] font-semibold text-[#4d5054]"
          >
            <Icon path="M7 3a1 1 0 0 1 1 1v1h8V4a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a2 2 0 0 1 2-2h1V4a1 1 0 0 1 1-1Zm12 8H5v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6ZM6 7a1 1 0 0 0-1 1v1h14V8a1 1 0 0 0-1-1H6Z" />
            29 Jun, 2025 - 29 August, 2025
          </button>
          <button
            type="button"
            className="h-11 rounded-full border border-[#e1e2e4] bg-[#f5f6f5] px-4 text-[clamp(13px,0.85vw,16px)] font-semibold text-[#4d5054]"
          >
            + Add New Wallet
          </button>
        </div>
      </div>

      <article className={`${panelCard} flex min-h-[338px] flex-col gap-3 self-start`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className={cardTitle}>Payment Goal</h2>
            <p className={cardSub}>Total amount goal</p>
          </div>
          <button type="button" className={ghostBtn}>
            <Icon path="M5 17h10v2H3V7h2v10Zm3-12h13v13H8V5Zm2 2v9h9V7h-9Zm2 2h5v2h-3v3h-2V9Z" />
          </button>
        </div>

        <div className="rounded-[20px] bg-[linear-gradient(145deg,#159d63_0%,#0d8653_100%)] p-4 text-white">
          <h3 className="text-[clamp(20px,1.42vw,30px)] tracking-[0.04em]">VISA</h3>
          <p className="mt-0.5 text-[clamp(12px,0.7vw,14px)] opacity-75">Credit Card</p>
          <p className="my-3 text-[clamp(32px,2.45vw,48px)] tracking-[-0.03em]">$ 78,989.09</p>
          <div className="flex justify-between text-[clamp(11px,0.66vw,14px)] opacity-90">
            <span>* * * * 909090</span>
            <span>EXP 09/26</span>
          </div>
        </div>

        <div className="flex justify-between rounded-[18px] border border-[#ebebeb] bg-[#f8f8f8] p-3">
          <div>
            <p className="text-[clamp(13px,0.8vw,16px)] text-[#73757a]">Weekly Revenue</p>
            <strong className="text-[clamp(30px,2.2vw,44px)] leading-none">+3,945 USD</strong>
          </div>
          <span className="self-center rounded-full bg-[#0f9d62] px-2.5 py-1 text-[clamp(11px,0.65vw,14px)] text-white">
            +12.8%
          </span>
        </div>
      </article>

      <article className={`${panelCard} flex min-h-[338px] flex-col gap-1 self-start`}>
        <div className="flex items-start gap-2">
          <div className="flex items-center gap-2.5">
            <span className={smallIcon}>
              <Icon path="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2H4V5Zm0 4h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Zm3 2h4v2H7v-2Zm6 0h4v2h-4v-2Z" />
            </span>
            <div>
              <h2 className={cardTitle}>Engagement Rate</h2>
            </div>
          </div>
          <div className="ml-auto flex gap-1 rounded-full bg-[#efefef] p-1">
            <button type="button" className={`${pillText} rounded-full px-2.5 py-1 text-[#6b6e72]`}>
              Monthly
            </button>
            <button
              type="button"
              className={`${pillText} rounded-full bg-[#0f955f] px-2.5 py-1 text-white`}
            >
              Annually
            </button>
          </div>
          <button type="button" className={ghostBtn}>
            <Icon path="M5 17h10v2H3V7h2v10Zm3-12h13v13H8V5Zm2 2v9h9V7h-9Zm2 2h5v2h-3v3h-2V9Z" />
          </button>
        </div>
        <EngagementBars />
      </article>

      <article className={`${panelCard} flex min-h-[286px] flex-col gap-2 self-start`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className={cardTitle}>Payment Goal</h2>
            <p className={cardSub}>Total amount goal</p>
          </div>
          <button type="button" className={ghostBtn}>
            <Icon path="M5 17h10v2H3V7h2v10Zm3-12h13v13H8V5Zm2 2v9h9V7h-9Zm2 2h5v2h-3v3h-2V9Z" />
          </button>
        </div>
        <div className="text-center">
          <p className="text-[clamp(11px,0.7vw,14px)] text-[#74777b]">Total Balance</p>
          <strong className="text-[clamp(30px,2.6vw,56px)] tracking-[-0.03em]">$32,678.90</strong>
        </div>
        <BalanceLineChart />
        <div className="flex justify-center gap-2">
          <button
            type="button"
            className="rounded-full bg-[#0f955f] px-4 py-2 text-[clamp(11px,0.65vw,14px)] font-bold text-white"
          >
            Send
          </button>
          <button
            type="button"
            className="rounded-full bg-[#eff0f0] px-4 py-2 text-[clamp(11px,0.65vw,14px)] font-bold text-[#74777b]"
          >
            Receive
          </button>
        </div>
      </article>

      <article className={`${panelCard} col-span-2`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className={cardTitle}>Payment History</h2>
            <p className={cardSub}>Recent payments history</p>
          </div>
          <button type="button" className={ghostBtn}>
            <Icon path="M5 17h10v2H3V7h2v10Zm3-12h13v13H8V5Zm2 2v9h9V7h-9Zm2 2h5v2h-3v3h-2V9Z" />
          </button>
        </div>
        <table className="mt-1.5 w-full border-collapse">
          <thead>
            <tr>
              <th className="px-1.5 py-2 text-left text-[clamp(11px,0.7vw,14px)] font-bold text-[#7b7e82]">
                Name
              </th>
              <th className="px-1.5 py-2 text-left text-[clamp(11px,0.7vw,14px)] font-bold text-[#7b7e82]">
                Date
              </th>
              <th className="px-1.5 py-2 text-left text-[clamp(11px,0.7vw,14px)] font-bold text-[#7b7e82]">
                Time
              </th>
              <th className="px-1.5 py-2 text-left text-[clamp(11px,0.7vw,14px)] font-bold text-[#7b7e82]">
                Status
              </th>
              <th className="px-1.5 py-2 text-left text-[clamp(11px,0.7vw,14px)] font-bold text-[#7b7e82]">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {historyRows.map((row) => (
              <tr key={row.name}>
                <td className="border-t border-[#ebeced] px-1.5 py-2 text-[clamp(12px,0.8vw,16px)] text-[#2b2e31]">
                  <div className="flex items-center gap-2.5">
                    <Avatar src={row.logo} alt={row.name} className="h-8 w-8 rounded-full bg-[#dadbdd]" />
                    <div>
                      <strong className="block text-[clamp(13px,0.86vw,17px)]">{row.name}</strong>
                      <span className="block text-[clamp(10px,0.6vw,13px)] font-bold text-[#49ac77]">
                        {row.delta}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="border-t border-[#ebeced] px-1.5 py-2 text-[clamp(12px,0.8vw,16px)] text-[#2b2e31]">
                  {row.date}
                </td>
                <td className="border-t border-[#ebeced] px-1.5 py-2 text-[clamp(12px,0.8vw,16px)] text-[#2b2e31]">
                  {row.time}
                </td>
                <td className="border-t border-[#ebeced] px-1.5 py-2 text-[clamp(12px,0.8vw,16px)] text-[#2b2e31]">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <span className="h-2 w-2 rounded-full bg-[#49bf74]" />
                    {row.status}
                  </span>
                </td>
                <td className="border-t border-[#ebeced] px-1.5 py-2 text-[clamp(12px,0.8vw,16px)] text-[#2b2e31]">
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>

      <div className="flex flex-col gap-3">
        <article className={panelCard}>
          <div className="flex items-start gap-2">
            <div className="flex items-center gap-2.5">
              <span className={smallIcon}>
                <Icon path="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2H4V7Zm0 4h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6Zm4 3h4v2H8v-2Z" />
              </span>
              <div>
                <h2 className="text-[clamp(14px,0.95vw,18px)] leading-[1.1]">Amount of credit</h2>
                <p className="text-[clamp(11px,0.68vw,13px)] text-[#6d6f73]">
                  Total refund amount with fee
                </p>
              </div>
            </div>
          </div>
          <div className="mt-3.5 flex items-center justify-between">
            <strong className="text-[clamp(32px,2.3vw,56px)] leading-none">$8,945.89</strong>
            <span className="rounded-full bg-[#0f9b62] px-2.5 py-1 text-[clamp(11px,0.65vw,14px)] font-bold text-white">
              +12.8%
            </span>
          </div>
        </article>

        <article className={`${panelCard} mt-auto`}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className={cardTitle}>Mandatory Payments</h2>
              <p className={cardSub}>Recent payments</p>
            </div>
            <button type="button" className={ghostBtn}>
              <Icon path="M5 17h10v2H3V7h2v10Zm3-12h13v13H8V5Zm2 2v9h9V7h-9Zm2 2h5v2h-3v3h-2V9Z" />
            </button>
          </div>
          <div className="mt-3 flex items-center">
            <Avatar src="/foto_mandatory_1.jpg" alt="Member 1" className="-mr-2 h-9 w-9 rounded-full border-2 border-[#f7f7f7] bg-[#d8d8d8]" />
            <Avatar src="/foto_mandatory_2.jpg" alt="Member 2" className="-mr-2 h-9 w-9 rounded-full border-2 border-[#f7f7f7] bg-[#d8d8d8]" />
            <Avatar src="/foto_mandatory_3.jpg" alt="Member 3" className="-mr-2 h-9 w-9 rounded-full border-2 border-[#f7f7f7] bg-[#d8d8d8]" />
            <Avatar src="/foto_mandatory_4.jpg" alt="Member 4" className="-mr-2 h-9 w-9 rounded-full border-2 border-[#f7f7f7] bg-[#d8d8d8]" />
            <span className="ml-1.5 grid h-9 w-9 place-items-center rounded-full bg-[#10945f] text-sm font-bold text-white">
              +2
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
