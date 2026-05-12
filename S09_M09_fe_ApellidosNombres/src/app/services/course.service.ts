import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:8081/api/games';

@Injectable({ providedIn: 'root' })
export class CourseService {
  constructor(private http: HttpClient) { }

  list(): Observable<any[]> { return this.http.get<any[]>(API); }
  create(payload: any) { return this.http.post(API, payload); }
  update(id: number, payload: any) { return this.http.put(`${API}/${id}`, payload); }
  delete(id: number) { return this.http.delete(`${API}/${id}`); }
}
