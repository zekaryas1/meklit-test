"use client";

import { useState } from "react";
import { DataTable } from "@/components/ui/dataTable";
import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { HealthModel } from "@/models/HealthModel";

export default function DailyHealthLogDataLayer({
  initialData,
  totalDataCount,
}: {
  initialData: HealthModel[];
  totalDataCount: number;
}) {
  const [filter, setFilter] = useState<Record<string, string>>({});
  const columns: ColumnDef<HealthModel>[] = [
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
      accessorKey: "incidentTypeIds",
      header: "incidents",
      cell: ({ row }) => {
        const { incidentTypeIds } = row.original;
        return (
          <div className={"flex gap-1.5"}>
            {incidentTypeIds.map((r) => {
              return (
                <Button size={"sm"} variant={"outline"} key={r._id}>
                  {r.type}
                </Button>
              );
            })}
          </div>
        );
      },
    },
    {
      accessorKey: "actionTakenTypeIds",
      header: "action taken",
      cell: ({ row }) => {
        const { actionTakenTypeIds } = row.original;
        return (
          <div className={"flex gap-1.5"}>
            {actionTakenTypeIds.map((r) => {
              return (
                <Button size={"sm"} variant={"outline"} key={r._id}>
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
      <DataTable<HealthModel, HealthModel>
        columns={columns}
        data={initialData}
        url={"healthLogs/filter"}
        filterOptions={filter}
        totalDataCount={totalDataCount}
      />
    </div>
  );
}
