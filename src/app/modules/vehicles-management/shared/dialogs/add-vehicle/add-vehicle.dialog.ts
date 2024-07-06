import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
import { VehiclesManagementService } from '../../../services/vehicles-management.service';
/**
 * This component represents a dialog for adding a new vehicle.
 */
@Component({
  selector: 'add-vehicle-dialog-user',
  templateUrl: './add-vehicle.dialog.html',
  styleUrls: ['./add-vehicle.dialog.scss'],
})
export class AddVehicleDialog implements OnInit {
  addVehicleFormGroup: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<AddVehicleDialog>,
    private vehiclesManagementService: VehiclesManagementService
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
  }

  private initFormGroup() {
    this.addVehicleFormGroup = this.vehiclesManagementService.buildVehicleFormGroup;
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.vehiclesManagementService.addVehicle(this.addVehicleFormGroup.value).subscribe(res => {
      this.dialogRef.close(res);
    });
  }
}
