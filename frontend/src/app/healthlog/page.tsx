import DailyHealthLogDataLayer from "@/components/app/dailyHealthLogDataLayer";
import { BACKEND_URL } from "@/lib/variables";
import { HealthModel } from "@/models/HealthModel";

interface DataType {
  total: number;
  page: number;
  limit: number;
  data: HealthModel[];
}

async function getData(): Promise<DataType> {
  const response = await fetch(`${BACKEND_URL}/healthLogs/filter`, {
    cache: "force-cache",
  });
  if (response.ok) {
    return response.json();
  }
  return {
    total: 0,
    page: 0,
    limit: 0,
    data: [],
  };
}

export default async function HealthLogPage() {
  const result = await getData();

  return (
    <DailyHealthLogDataLayer
      initialData={result.data}
      totalDataCount={result.total}
    />
  );
}
