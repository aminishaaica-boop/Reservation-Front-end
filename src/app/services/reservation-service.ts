import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../config/config';


@Injectable({ providedIn: 'root' })
export class ReservationService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(API_URL + '/reservation');
  }

  getById(id: number): Observable<any> {
    return this.http.get<any>(API_URL + '/reservation/' + id);
  }

  add(data: any): Observable<any> {
    return this.http.post<any>(API_URL + '/reservation', data);
  }

  update(id: number, data: any): Observable<any> {
    return this.http.put<any>(API_URL + '/reservation/' + id, data);
  }

  delete(id: number): Observable<string> {
    return this.http.delete(API_URL + '/reservation/' + id, { responseType: 'text' });
  }
}
