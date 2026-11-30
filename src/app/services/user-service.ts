import { Injectable } from '@angular/core';
import { API_URL } from '../config/config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
    
  constructor(private http: HttpClient) {}

  register(data: any): Observable<any> {
    return this.http.post<any>(API_URL + '/user/register', data);
  }

  login(data: any): Observable<any> {
    return this.http.post<any>(API_URL + '/user/login', data);
  }

  getUserById(id: number): Observable<any> {
    return this.http.get<any>(API_URL + '/user/' + id);
  }
}

