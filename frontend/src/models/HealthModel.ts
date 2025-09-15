import { NameTypes, TypeTypes } from "@/models/CommonModel";

export interface HealthModel {
  _id: string;
  centerId: NameTypes;
  classId: NameTypes;
  childId: NameTypes;
  timestamp: string;
  detail: string;
  incidentTypeIds: TypeTypes[];
  actionTakenTypeIds: TypeTypes[];
}
