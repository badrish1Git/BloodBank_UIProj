import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  templateUrl: './payment-success.html',
  styleUrls: ['./payment-success.css']
})
export class PaymentSuccessComponent implements OnInit {

  orderId!: number;

  constructor(private router: Router) {}

  ngOnInit() {
    const state: any = history.state;

    this.orderId = state.orderId;

    if (!this.orderId) {
      this.router.navigate(['/dashboard']);
    }
  }

  // ✅ ADDED METHOD (used by HTML button)
  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}