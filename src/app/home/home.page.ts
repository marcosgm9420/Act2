import { Component, computed, inject, signal } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonList,
  IonItem,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonLabel,
  IonButtons,
} from '@ionic/angular';

import { PackageCardComponent } from '../components/package-card/package-card.component';
import type { WarehousePackage } from '../models/package.model';
import { PackageService } from '../services/package.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonSelect,
    IonSelectOption,
    IonList,
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonLabel,
    IonButtons,
    PackageCardComponent,
  ],
})
export class HomePage {
  private readonly packageService = inject(PackageService);

  readonly searchTerm = signal('');
  readonly priorityFilter = signal<WarehousePackage['priority'] | 'ALL'>('ALL');

  readonly filteredPackages = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const priority = this.priorityFilter();
    return this.packageService
      .packages()
      .filter((p) => p.trackingCode.toLowerCase().includes(term))
      .filter((p) => priority === 'ALL' || p.priority === priority);
  });

  onSearch(value: string | null | undefined): void {
    this.searchTerm.set(value ?? '');
  }

  onPriorityChange(value: WarehousePackage['priority'] | 'ALL'): void {
    this.priorityFilter.set(value);
  }

  changeStatus(id: string, newStatus: WarehousePackage['status']): void {
    this.packageService.updateStatus(id, newStatus);
  }

  onStatusChange(event: { id: string; newStatus: string }): void {
    this.changeStatus(event.id, event.newStatus as WarehousePackage['status']);
  }
}
