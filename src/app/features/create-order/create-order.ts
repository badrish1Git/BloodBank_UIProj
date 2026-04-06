import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from './services/order.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-order',
  standalone: true,
  templateUrl: './create-order.html',
  styleUrls: ['./create-order.css'],
  imports: [FormsModule]   // REQUIRED
})
export class CreateOrderComponent implements OnInit {

  inventory: any;

  order = {
    quantity: 0,
    address: ''
  };

  constructor(
    private router: Router,
    private orderService: OrderService
  ) {}

  ngOnInit() {
      this.inventory = history.state.inventory;
      if (!this.inventory) {
    console.warn('No inventory found, redirecting...');
    this.router.navigate(['/dashboard']);
  }
    console.log('Received inventory:', this.inventory);
  }

  submitOrder() {

    const request = {
  userId: 0,  // 🔴 we handle it in backend from jwt token
  deliveryLocation: this.order.address,
  items: [
    {
      bloodGroup: this.inventory.bloodGroup,
      quantity: this.order.quantity
    }
  ]
};
    console.log('Submitting order:', request);

    this.orderService.createOrder(request).subscribe({
      next: (res) => {
       console.log('Order Response:', res);

      // ✅ Extract orderId from response
      const orderId = res.orderId;

      alert('✅ Order Created. Redirecting to Payment...');

      // ✅ Redirect to Payment Page with orderId
      this.router.navigate(['/payment'], {
        state: {
          orderId: orderId
        }
      });
    },
  error: (err) => {
        console.error('Order failed', err);
        alert('❌ Order Failed');
      }
    });
  }
}
