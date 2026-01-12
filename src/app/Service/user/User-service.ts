import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';
import { Status, UserResponse, User } from '../../interface/UserResponses';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly urlApi = 'https://jsonplaceholder.typicode.com/users';
  initials: string = '';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<UserResponse> {
    return this.http.get<User[]>(this.urlApi).pipe(
      map((users: User[]) => ({
        status: {
          code: 200,
          message: 'Usuarios obtenidos con éxito',
          status: 'success'
        },
        data: users
      })),
      catchError((error: HttpErrorResponse) => {
        const statusInfo: Status = {
          code: error.status,
          status: 'error',
          message: error.status === 0 
            ? 'Ups, ¡parece que no hay conexión a internet! Revisa tu red y recarga la página.' 
            : 'Ups, ocurrió un error inesperado. Inténtalo más tarde.'
        };
        return of({ status: statusInfo, data: [] });
      })
    );
  }

  getInitials(name: string | null): string { 
    if (!name){
      return '';
    }else{
      return name.split(' ').map(n => n.charAt(0).toUpperCase()).join('').substring(0, 2);
    }
  }
}