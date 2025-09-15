"use client";

import { useState } from "react";
import { DataTable } from "@/components/ui/dataTable";
import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { ActivityModel } from "@/models/ActivityModel";

export default function DailyActivityLogDataLayer({
  initialData,
  totalDataCount,
}: {
  initialData: ActivityModel[];
  totalDataCount: number;
}) {
  const [filter, setFilter] = useState<Record<string, string>>({});
  const columns: ColumnDef<ActivityModel>[] = [
    {
      accessorKey: "centerId.name",
      header: "center",
    },
    {
      accessorKey: "classId.name",
      header: "class",
    },
    {
      accessorKey: "childId.name",
      header: "child",
    },
    {
      accessorKey: "dailyLogTypes",
      header: "activities",
      cell: ({ row }) => {
        const { dailyLogTypes } = row.original;
        return (
          <div className={"flex gap-1.5"}>
            {dailyLogTypes.map((r) => {
              return (
                <Button size={"sm"} key={r._id} variant={"outline"}>
                  {r.type}
                </Button>
              );
            })}
          </div>
        );
      },
    },
    {
      accessorKey: "timestamp",
      header: "time",
      cell: ({ row }) => {
        const { timestamp } = row.original;
        const formatedDate = new Date(timestamp);
        return formatedDate.toDateString();
      },
    },
  ];

  return (
    <div className={"space-y-2.5"}>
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
