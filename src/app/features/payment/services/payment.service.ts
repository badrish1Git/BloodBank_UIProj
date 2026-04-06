import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CreatePaymentDto {
  orderId: number;
  amount: number;
  paymentMethod: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

    private apiUrl = 'https://localhost:7057/api/Payments';

  constructor(private http: HttpClient) {}

  processPayment(data: CreatePaymentDto): Observable<any> {
    const token = localStorage.getItem('token'); // ✅ get JWT

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}` // ✅ attach JWT
    });

    // ✅ pass headers in options
    return this.http.post(this.apiUrl, data, { headers });
  }
}