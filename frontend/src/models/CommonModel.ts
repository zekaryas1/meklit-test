export interface NameTypes {
  _id: string;
  name: string;
}

export interface TypeTypes {
  _id: string;
  type: string;
  value: string;
}

export interface AnalyticsModel {
  count: string;
  type: string;
  value: string;
}

export interface RecordDataType {
  key: string;
  value: string;
  fill: string;
}

export interface GroupedDailyActivityAnalytics {
  meal: RecordDataType[];
  mood: RecordDataType[];
  nap: RecordDataType[];
}
