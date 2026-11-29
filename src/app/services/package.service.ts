import { Injectable, signal } from '@angular/core';

import type { WarehousePackage } from '../models/package.model';

@Injectable({ providedIn: 'root' })
export class PackageService {
  private readonly packagesSignal = signal<WarehousePackage[]>([
    {
      id: '0b1f2c3d-1a2b-4c5d-8e9f-000000000001',
      trackingCode: 'LTK-1001-ES',
      destinationHub: 'Madrid',
      weightKg: 2.5,
      priority: 'CRITICAL',
      status: 'IN_TRANSIT',
      timestamp: new Date('2026-11-29T08:00:00'),
    },
    {
      id: '0b1f2c3d-1a2b-4c5d-8e9f-000000000002',
      trackingCode: 'LTK-1002-ES',
      destinationHub: 'Barcelona',
      weightKg: 10,
      priority: 'STANDARD',
      status: 'INSPECTED',
      timestamp: new Date('2026-11-29T08:15:00'),
    },
    {
      id: '0b1f2c3d-1a2b-4c5d-8e9f-000000000003',
      trackingCode: 'LTK-1003-ES',
      destinationHub: 'Valencia',
      weightKg: 0.8,
      priority: 'LOW',
      status: 'REJECTED',
      timestamp: new Date('2026-11-29T08:30:00'),
    },
    {
      id: '0b1f2c3d-1a2b-4c5d-8e9f-000000000004',
      trackingCode: 'LTK-1004-ES',
      destinationHub: 'Sevilla',
      weightKg: 5.2,
      priority: 'STANDARD',
      status: 'IN_TRANSIT',
      timestamp: new Date('2026-11-29T08:45:00'),
    },
  ]);

  readonly packages = this.packagesSignal.asReadonly();

  updateStatus(id: string, newStatus: WarehousePackage['status']): void {
    this.packagesSignal.update((list) =>
      list.map((p) => (p.id === id ? { ...p, status: newStatus } : p)),
    );
  }
}
