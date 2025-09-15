import DailyActivityLogDataLayer from "@/components/app/dailyActivityLogDataLayer";
import { BACKEND_URL } from "@/lib/variables";
import { ActivityModel } from "@/models/ActivityModel";
import {
  AnalyticsModel,
  GroupedDailyActivityAnalytics,
  RecordDataType,
} from "@/models/CommonModel";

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

async function getAnalyticsData(): Promise<GroupedDailyActivityAnalytics> {
  const response = await fetch(`${BACKEND_URL}/dailyLogs/analytics`);

  if (response.ok) {
    const result = await response.json();
    let count = 1;

    return result.data.reduce(
      (acc: { [x: string]: RecordDataType[] }, item: AnalyticsModel) => {
        const typeKey = item.type.toLowerCase(); // normalize type
        if (!acc[typeKey]) {
          count = 1;
          acc[typeKey] = [];
        }
        acc[typeKey].push({
          key: item.value,
          value: item.count,
          fill: `var(--chart-${count++})`,
        });
        return acc;
      },
      {},
    );
  }
  return { meal: [], mood: [], nap: [] };
}

async function getCombinedData() {
  const [filterData, analyticsData] = await Promise.all([
    getData(),
    getAnalyticsData(),
  ]);

  return {
    filterData,
    analyticsData,
  };
}

export default async function Home() {
  const { filterData, analyticsData } = await getCombinedData();

  return (
    <DailyActivityLogDataLayer
      initialData={filterData.data}
      totalDataCount={filterData.total}
      analyticsData={analyticsData}
    />
  );
}
