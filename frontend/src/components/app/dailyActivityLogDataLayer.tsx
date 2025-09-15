"use client";

import { useState } from "react";
import { DataTable } from "@/components/ui/dataTable";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { FilterIcon } from "lucide-react";
import { Combobox } from "@/components/app/combobox";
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
      <div className="flex justify-end">
        <FilterOptions
          filters={filter}
          onKeyUpdate={(key, value) => {
            setFilter({
              ...filter,
              [key]: value,
            });
          }}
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

function FilterOptions({
  filters,
  onKeyUpdate,
}: {
  filters: Record<string, string>;
  onKeyUpdate: (key: string, value: string) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <FilterIcon />
          Filter data
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className={"p-4 flex flex-col gap-2"}>
        <Combobox
          placeholder={"Search centers"}
          value={filters["centerId"]}
          onChangeValue={(value) => {
            onKeyUpdate("centerId", value);
          }}
          values={[
            {
              label: "Bright academy",
              value: "bright academy",
            },
            {
              label: "Sunshine academy",
              value: "Sunshine academy",
            },
          ]}
        />
        <Combobox
          placeholder={"Search class"}
          value={filters["classId"]}
          onChangeValue={(value) => {
            onKeyUpdate("classId", value);
          }}
          values={[
            {
              label: "Preschool 1",
              value: "Preschool 1",
            },
            {
              label: "Nursery A",
              value: "Nursery A",
            },
          ]}
        />
        <Combobox
          placeholder={"Search children"}
          value={filters["childId"]}
          onChangeValue={(value) => {
            onKeyUpdate("childId", value);
          }}
          values={[
            {
              label: "Alem Abel",
              value: "Alem desalinate",
            },
            {
              label: "Alex Bright",
              value: "Alex Man",
            },
          ]}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
