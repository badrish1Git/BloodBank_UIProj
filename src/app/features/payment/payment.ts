import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentService } from './services/payment.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: true,
  templateUrl: './payment.html',
  styleUrls: ['./payment.css'],
  imports: [FormsModule]
})
export class PaymentComponent implements OnInit {

  orderId!: number;
  amount!: number;

  payment = {
    paymentMethod: ''
  };

  constructor(
    private router: Router,
    private paymentService: PaymentService
  ) {}

  ngOnInit() {
    const state: any = history.state;

    this.orderId = state.orderId;
    this.amount = state.amount;

    if (!this.orderId) {
      alert('Invalid Payment Flow');
      this.router.navigate(['/dashboard']);
    }

    console.log('Payment for Order:', this.orderId);
  }

  payNow() {

    const request = {
      orderId: this.orderId,
      amount: this.amount,
      paymentMethod: this.payment.paymentMethod
    };

    console.log('Processing Payment:', request);

    this.paymentService.processPayment(request).subscribe({
      next: (res) => {
        alert('✅ Payment Successful');
         this.router.navigate(['/payment-success'], {
                   state: {
                    orderId: this.orderId
                }
          });
      },
      error: (err) => {
        console.error(err);
        alert('❌ Payment Failed');
      }
    });
  }
}