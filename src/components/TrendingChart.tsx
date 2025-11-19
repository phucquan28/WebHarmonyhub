'use client';

import { Line, LineChart, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { Song } from '@/lib/types';

type TrendingChartProps = {
  songs: Song[];
};

// Mock data for chart - in a real app, this would come from historical data
const chartData = [
    { name: 'T2', song1: 2100, song2: 3200, song3: 1500 },
    { name: 'T3', song1: 3200, song2: 3000, song3: 2000 },
    { name: 'T4', song1: 2800, song2: 4500, song3: 1800 },
    { name: 'T5', song1: 4300, song2: 3800, song3: 3200 },
    { name: 'T6', song1: 3800, song2: 5200, song3: 2800 },
    { name: 'T7', song1: 5100, song2: 4800, song3: 4200 },
    { name: 'CN', song1: 6200, song2: 5800, song3: 5000 },
];

export function TrendingChart({ songs }: TrendingChartProps) {
  const chartConfig = {
    plays: {
      label: 'Lượt nghe',
    },
    song1: {
      label: songs[0]?.title || 'Bài hát 1',
      color: 'hsl(var(--chart-1))',
    },
    song2: {
      label: songs[1]?.title || 'Bài hát 2',
      color: 'hsl(var(--chart-2))',
    },
    song3: {
        label: songs[2]?.title || 'Bài hát 3',
        color: 'hsl(var(--chart-3))',
      },
  };

  return (
    <ChartContainer config={chartConfig} className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 20,
            left: 0,
            bottom: 5,
          }}
        >
          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`}/>
          <Tooltip
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="song1"
            stroke="var(--color-song1)"
            strokeWidth={2}
            dot={{
                fill: "var(--color-song1)",
                r: 4
            }}
            activeDot={{
                r: 6,
            }}
          />
          <Line 
            type="monotone" 
            dataKey="song2" 
            stroke="var(--color-song2)" 
            strokeWidth={2}
             dot={{
                fill: "var(--color-song2)",
                r: 4
            }}
            activeDot={{
                r: 6,
            }}
          />
          <Line 
            type="monotone" 
            dataKey="song3" 
            stroke="var(--color-song3)" 
            strokeWidth={2}
            dot={{
                fill: "var(--color-song3)",
                r: 4
            }}
            activeDot={{
                r: 6,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
