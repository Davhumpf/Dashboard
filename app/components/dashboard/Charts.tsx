import {
  area,
  curveCatmullRom,
  line,
  max,
  scaleBand,
  scaleLinear,
} from "d3";
import { balanceData, engagementData } from "./data";

export function EngagementBars() {
  const width = 420;
  const height = 260;
  const topPadding = 22;
  const bottomPadding = 36;
  const maxValue = max(engagementData, (d) => d.value) ?? 5000;
  const yScale = scaleLinear()
    .domain([0, maxValue])
    .range([height - bottomPadding, topPadding]);

  const xScale = scaleBand()
    .domain(engagementData.map((item) => item.month))
    .range([26, width - 12])
    .padding(0.32);

  const ticks = [0, 1000, 2000, 3000, 4000, 5000];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-[min(25vh,250px)] w-full"
      role="img"
    >
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={24}
            y1={yScale(tick)}
            x2={width - 10}
            y2={yScale(tick)}
            stroke="#d5d8d6"
            strokeDasharray={tick === 0 ? "0" : "4 5"}
          />
          <text x={2} y={yScale(tick) + 5} className="fill-[#8f9295] text-[12px]">
            {`${Math.round(tick / 1000)}k`}
          </text>
        </g>
      ))}
      {engagementData.map((item) => {
        const x = xScale(item.month) ?? 0;
        const y = yScale(item.value);
        const barHeight = height - bottomPadding - y;

        return (
          <g key={item.month}>
            <rect
              x={x}
              y={y}
              width={xScale.bandwidth()}
              height={barHeight}
              rx={26}
              fill={item.highlighted ? "#0d8d59" : "#a8d8c6"}
              fillOpacity={item.highlighted ? 1 : 0.92}
            />
            <rect
              x={x}
              y={y}
              width={xScale.bandwidth()}
              height={barHeight}
              rx={26}
              fill="url(#barPattern)"
              opacity={item.highlighted ? 0.22 : 0.15}
            />
            <text
              x={x + xScale.bandwidth() / 2}
              y={height - 12}
              textAnchor="middle"
              className="fill-[#72757a] text-[12px] font-bold"
            >
              {item.month}
            </text>
            {item.highlighted ? (
              <g>
                <circle
                  cx={x + xScale.bandwidth() / 2}
                  cy={y}
                  r={8}
                  fill="#0d8d59"
                  stroke="#dff3ea"
                  strokeWidth={4}
                />
                <rect
                  x={x + xScale.bandwidth() / 2 - 22}
                  y={y - 32}
                  width={44}
                  height={18}
                  rx={9}
                  fill="#0d8d59"
                />
                <text
                  x={x + xScale.bandwidth() / 2}
                  y={y - 19}
                  textAnchor="middle"
                  className="fill-white text-[10px] font-bold"
                >
                  +17.8%
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
      <defs>
        <pattern
          id="barPattern"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="#ffffff" strokeWidth="2" />
        </pattern>
      </defs>
    </svg>
  );
}

export function BalanceLineChart() {
  const width = 300;
  const height = 150;
  const left = 6;
  const top = 10;
  const bottom = 18;

  const xScale = scaleLinear()
    .domain([0, balanceData.length - 1])
    .range([left, width - 8]);
  const yScale = scaleLinear().domain([18, 34]).range([height - bottom, top]);

  const lineGenerator = line<number>()
    .x((_, index) => xScale(index))
    .y((value) => yScale(value))
    .curve(curveCatmullRom.alpha(0.4));

  const areaGenerator = area<number>()
    .x((_, index) => xScale(index))
    .y0(height - bottom)
    .y1((value) => yScale(value))
    .curve(curveCatmullRom.alpha(0.4));

  const linePath = lineGenerator(balanceData) ?? "";
  const areaPath = areaGenerator(balanceData) ?? "";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-[min(16vh,145px)] w-full"
      role="img"
    >
      <defs>
        <linearGradient id="balanceGradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1f9b68" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1f9b68" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[30, 24, 20].map((tick) => (
        <line
          key={tick}
          x1={0}
          y1={yScale(tick)}
          x2={width}
          y2={yScale(tick)}
          stroke="#d4d8d6"
          strokeDasharray="3 5"
        />
      ))}
      <path d={areaPath} fill="url(#balanceGradient)" />
      <path d={linePath} fill="none" stroke="#148e5b" strokeWidth={3} />
    </svg>
  );
}
