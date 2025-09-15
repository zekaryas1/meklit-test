export interface MonthlyAnalyticsCache {
    monthlyAnalytics: any[] | null;
    lastUpdated: Date | null;
}

const cache: MonthlyAnalyticsCache = {
    monthlyAnalytics: null,
    lastUpdated: null
};

export default cache;