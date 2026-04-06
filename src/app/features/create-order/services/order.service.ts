import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = 'https://localhost:7057/api/orders';

  constructor(private http: HttpClient) {}

  createOrder(data: any): Observable<any> {
    const token = localStorage.getItem('token'); // ✅ get JWT

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}` // ✅ attach JWT
    });

    // ✅ pass headers in options
    return this.http.post(this.apiUrl, data, { headers });
  }
}