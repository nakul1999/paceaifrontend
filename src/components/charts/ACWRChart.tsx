"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceArea,
} from "recharts";

interface Props {
  data: any[];
}

export default function ACWRChart({ data }: Props) {
  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

          <XAxis
            dataKey="date"
            tick={{ fill: "#94a3b8", fontSize: 12 }}
          />

          <YAxis
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            domain={[0, 2.5]}
          />

          <Tooltip />

          {/* Risk zones */}
          <ReferenceArea y1={0.8} y2={1.3} fill="green" fillOpacity={0.1} />
          <ReferenceArea y1={1.3} y2={1.5} fill="orange" fillOpacity={0.1} />
          <ReferenceArea y1={1.5} y2={2.5} fill="red" fillOpacity={0.1} />

          <Line
            type="monotone"
            dataKey="acwr"
            stroke="#f97316"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}