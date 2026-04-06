import { Component, OnInit } from '@angular/core';
import { InventoryService } from '../dashboard/services/inventory.service';
import { ChangeDetectorRef } from '@angular/core';  // for handling async calls
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-dashboard',
   standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  inventories: any[] = [];

  constructor(private inventoryService: InventoryService,
    private cd: ChangeDetectorRef,  // for handling async calls
    private router: Router   // for handling clicl order
  ) {}

  ngOnInit() {
    console.log('1_Dashboard Loaded testing msg');   //for debugging ADD THIS
    this.loadInventory();
  }

  createOrder(item: any) {
  console.log('Creating order for:', item);

  this.router.navigate(['/create-order'], {
    state: {
      inventory: item   // 👈 passing full row data
    }
  });
}

  loadInventory() {
      console.log('2_Calling Inventory API msg for testing');   // for debugging
    this.inventoryService.getAll().subscribe({
      next: (data) => {
        console.log ('3_inside method for verifying all ok');
        console.log('Inventory:', data); 
        this.inventories = data;
        this.cd.detectChanges();   // 👈 FORCE UI UPDATE
      },
      error: (err) => {
        console.error('Error fetching inventory', err);
      }
    });
  }
}