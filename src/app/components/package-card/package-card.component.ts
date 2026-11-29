import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';

import type { WarehousePackage } from '../../models/package.model';

@Component({
  selector: 'app-package-card',
  templateUrl: './package-card.component.html',
  styleUrls: ['./package-card.component.scss'],
  imports: [IonButton, IonIcon],
})
export class PackageCardComponent {
  @Input({ required: true }) pkg!: WarehousePackage;
  @Output() statusChange = new EventEmitter<{ id: string; newStatus: string }>();

  constructor() {
    addIcons({ checkmarkCircleOutline, closeCircleOutline });
  }

  markInspected(): void {
    this.statusChange.emit({ id: this.pkg.id, newStatus: 'INSPECTED' });
  }

  markRejected(): void {
    this.statusChange.emit({ id: this.pkg.id, newStatus: 'REJECTED' });
  }
}
