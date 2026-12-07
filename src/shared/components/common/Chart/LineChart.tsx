import { LineChart } from "@mui/x-charts/LineChart";
import type { BasicAreaProps } from "../../../types/type";

export default function BasicArea({
  heading,
  datas,
  days,
  color,
}: BasicAreaProps) {
  const gradientId = color ? `gradient-${color.replace("#", "")}` : "";

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-white/[.09] bg-[#0D120E] p-5 md:p-6"
    >
      <h2 className="mb-4 font-syne text-base font-semibold text-[#F1F4EF] 2xl:text-lg">
        {heading}
      </h2>

      <LineChart
        height={300}
        xAxis={[
          {
            data: days,
            scaleType: "band",
            tickLabelStyle: {
              fontSize: 11,
              fill: "#879184",
              fontFamily: "DM Sans, sans-serif",
            },
          },
        ]}
        yAxis={[
          {
            tickLabelStyle: {
              fontSize: 11,
              fill: "#879184",
              fontFamily: "DM Sans, sans-serif",
            },
          },
        ]}
        series={[
          {
            data: datas,
            area: true,
            baseline: "min",
            color: color,
            curve: "natural",
            showMark: true,
            label: "Jumlah trafic",
          },
        ]}
        sx={{
          // transparent chart background
          "& .MuiChartsAxis-root .MuiChartsAxis-line": {
            stroke: "rgba(255,255,255,0.10)",
          },
          "& .MuiChartsAxis-root .MuiChartsAxis-tick": {
            stroke: "rgba(255,255,255,0.08)",
          },
          "& .MuiChartsGrid-line": { stroke: "rgba(255,255,255,0.06)" },
          "& .MuiLineElement-root": { strokeWidth: 2 },
          "& .MuiAreaElement-root": {
            fill: `url(#${gradientId})`,
            fillOpacity: 0.2,
          },
          "& .MuiMarkElement-root": {
            stroke: color,
            fill: "#0D120E",
            strokeWidth: 2,
            r: 4,
          },
          "& .MuiChartsLegend-root text": {
            fill: "#879184 !important",
            fontFamily: "DM Sans, sans-serif !important",
            fontSize: "12px !important",
          },
          backgroundColor: "transparent",
        }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.4} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
      </LineChart>
    </div>
  );
}
