import { AssetAssignmentAction } from "./asset-assignment-history";

export interface IVehicleAssignmentHistory {
	id: string;
	createdAt: string;
	action: AssetAssignmentAction;

	vehicleId: string;
	performedByUserId: string;
}
