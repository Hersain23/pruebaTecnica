


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule  } from '@angular/forms';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { UserService } from '../../Service/user/User-service.js';
import { User, UserResponse } from '../../interface/UserResponses.js';
import { combineLatest, debounceTime, distinctUntilChanged, map, Observable, startWith } from 'rxjs';
import { UserDetail } from '../user-detail/user-detail.js';
import { MatSort } from '@angular/material/sort';


@Component({
  selector: 'app-user-management',
  imports: [ReactiveFormsModule, MatTableModule, MatFormFieldModule, MatLabel, ReactiveFormsModule, MatInputModule, MatIconModule, CommonModule, UserDetail, MatSort], 
  templateUrl: './user-management.html',
  styleUrl: './user-management.scss',
})
export class UserManagement implements OnInit {

    title: string = 'Administrador de Usuarios';
    subTitle: string = 'Listado de usuarios';
    matLabel: string = 'Buscar por nombre...';
    labelNoResults: string = 'No se encontraron coincidencias para';
    labelReloadButton: string = 'Recargar página'; 

    titleName: string = "Nombre";
    titleEmail: string = "Correo";
    titleCity: string = "Ciudad";
    
    searchControl = new FormControl('', { nonNullable: true });
    userData$: Observable<UserResponse> | null = null;
    displayedColumns: string[] = ['name', 'email', 'city', 'seeMore'];
    filterUserData$: Observable<UserResponse> | null = null;
    selectedUser: User | null = null;
    
    constructor(private userService: UserService) { }

    ngOnInit() {
    
    this.userData$ = this.userService.getUsers();
    

    let search$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged()
    );

    
    this.filterUserData$ = combineLatest([this.userData$, search$]).pipe(
      map(([response, searchTerm]) => ({
        ...response,
        data: this.filterLogic(response.data, searchTerm)
      }))
    );
  }

  
   filterLogic(users: User[] | null, term: string): User[] | null {
    if (!users) return null;
    const cleanTerm = term.toLowerCase().trim();
    if (!cleanTerm) return users;

    return users.filter(user => 
      user.name?.toLowerCase().includes(cleanTerm) 
    );
  }
   

  openSeeMoreDialog(user: User, modal: UserDetail) {
    this.selectedUser = user;
    setTimeout(() => {
      modal.open(user);  
    }, 100);
     
  } 
  reload(){
    window.location.reload()
  }

   

  
}

 