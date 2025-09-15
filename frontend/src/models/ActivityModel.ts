import { NameTypes, TypeTypes } from "@/models/CommonModel";

export interface ActivityModel {
  _id: string;
  centerId: NameTypes;
  classId: NameTypes;
  childId: NameTypes;
  timestamp: string;
  detail: string;
  dailyLogTypes: TypeTypes[];
}
