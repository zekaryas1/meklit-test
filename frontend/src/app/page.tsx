import DailyActivityLogDataLayer from "@/components/app/dailyActivityLogDataLayer";
import { BACKEND_URL } from "@/lib/variables";
import { ActivityModel } from "@/models/ActivityModel";

interface DataType {
  total: number;
  page: number;
  limit: number;
  data: ActivityModel[];
}

async function getData(): Promise<DataType> {
  const response = await fetch(`${BACKEND_URL}/dailyLogs/filter`, {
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

export default async function Home() {
  const result = await getData();

  return (
    <DailyActivityLogDataLayer
      initialData={result.data}
      totalDataCount={result.total}
    />
  );
}
