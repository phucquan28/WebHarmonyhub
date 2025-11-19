'use client';

import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Song } from '@/lib/types';

type TrendingChartProps = {
  songs: Song[];
};

export function TrendingChart({ songs }: TrendingChartProps) {
  const chartData = songs.map(song => ({
    name: song.title,
    plays: song.plays,
    fill: `hsl(var(--chart-${songs.indexOf(song) + 1}))`,
  }));

  const chartConfig = {
    plays: {
      label: 'Lượt nghe',
    },
    ...chartData.reduce((acc, item) => {
      acc[item.name] = {
        label: item.name,
        color: item.fill,
      };
      return acc;
    }, {}),
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bảng Xếp Hạng Thịnh Hành</CardTitle>
        <CardDescription>Top 5 bài hát được nghe nhiều nhất tuần này</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{ left: 0, right: 20 }}
          >
            <XAxis type="number" dataKey="plays" hide />
            <YAxis
              type="category"
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              width={150}
              className="text-xs sm:text-sm"
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="plays" layout="vertical" radius={5} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
