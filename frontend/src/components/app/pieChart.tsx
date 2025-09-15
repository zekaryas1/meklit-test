"use client";

import { LabelList, Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { RecordDataType } from "@/models/CommonModel";

export function ChartPie({
  recordData,
  title,
  subTitle,
}: {
  title: string;
  subTitle: string;
  recordData: RecordDataType[];
}) {
  const chartConfig = recordData.reduce<
    Record<string, { label: string; color: string }>
  >((acc, { key, fill }) => {
    acc[key] = { label: key, color: fill };
    return acc;
  }, {});

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{subTitle}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px] min-w-[250px]"
        >
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Pie data={recordData} dataKey="value" nameKey="key">
              <LabelList
                dataKey="key"
                className="fill-background"
                stroke="none"
                fontSize={11}
                formatter={(value: keyof typeof chartConfig) =>
                  chartConfig[value]?.label
                }
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
