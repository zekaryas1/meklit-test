"use client";

import { useState } from "react";
import { DataTable } from "@/components/ui/dataTable";
import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { ActivityModel } from "@/models/ActivityModel";
import { BedIcon, ScanFaceIcon, UtensilsIcon } from "lucide-react";
import { ChartPie } from "@/components/app/pieChart";
import { GroupedDailyActivityAnalytics } from "@/models/CommonModel";

export default function DailyActivityLogDataLayer({
  initialData,
  totalDataCount,
  analyticsData,
}: {
  initialData: ActivityModel[];
  totalDataCount: number;
  analyticsData: GroupedDailyActivityAnalytics;
}) {
  const [filter, setFilter] = useState<Record<string, string>>({});
  const columns: ColumnDef<ActivityModel>[] = [
    {
      accessorKey: "centerId.name",
      header: "Center",
    },
    {
      accessorKey: "classId.name",
      header: "Class",
    },
    {
      accessorKey: "childId.name",
      header: "Child",
    },
    {
      accessorKey: "dailyLogTypes",
      header: "Activities",
      cell: ({ row }) => {
        const { dailyLogTypes } = row.original;
        return (
          <div className={"flex gap-1.5"}>
            {dailyLogTypes.map((r) => {
              return (
                <Button size={"sm"} key={r._id} variant={"outline"}>
                  {r.type == "Nap" ? (
                    <BedIcon />
                  ) : r.type == "Meal" ? (
                    <UtensilsIcon />
                  ) : r.type == "Mood" ? (
                    <ScanFaceIcon />
                  ) : (
                    ""
                  )}
                  {r.value}
                </Button>
              );
            })}
          </div>
        );
      },
    },
    {
      accessorKey: "timestamp",
      header: "Time",
      cell: ({ row }) => {
        const { timestamp } = row.original;
        const formatedDate = new Date(timestamp);
        return formatedDate.toDateString();
      },
    },
  ];

  return (
    <div className={"space-y-6"}>
      <div className="flex gap-5 flex-wrap justify-center lg:justify-start">
        <ChartPie
          title={"Meal Analysis"}
          subTitle={"Report - September 2025"}
          recordData={analyticsData["meal"]}
        />
        <ChartPie
          title={"Nap Analysis"}
          subTitle={"Report - September 2025"}
          recordData={analyticsData["nap"]}
        />
        <ChartPie
          title={"Mood Analysis"}
          subTitle={"Report - September 2025"}
          recordData={analyticsData["mood"]}
        />
      </div>
      <DataTable<ActivityModel, ActivityModel>
        columns={columns}
        data={initialData}
        url={"dailyLogs/filter"}
        filterOptions={filter}
        totalDataCount={totalDataCount}
      />
    </div>
  );
}
