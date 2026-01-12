import { ChangeDetectorRef, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { User } from '../../interface/UserResponses';
import { MatIcon } from '@angular/material/icon';
import { UserService } from '../../Service/user/User-service.js';


@Component({
  selector: 'app-user-detail',
  imports: [MatIcon],
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.scss',
})
export class UserDetail {

  @Input() user: User | null = null; 
  @ViewChild('userDialog') dialog!: ElementRef<HTMLDialogElement>;

  labelInfoContac: string = 'Informacion de Contacto';
  labelInfoAddress: string = 'Direccion';
  labelInfoCompany: string = 'Empresa';
  
  initials: string = '';
 
  constructor(private userService: UserService, private cdr: ChangeDetectorRef) {}

  open(selectedUser: User) {
    this.user = selectedUser;
    this.initials = this.userService.getInitials(this.user.name);
    this.cdr.detectChanges()
    this.dialog.nativeElement.showModal();
  }

  close() {
    this.dialog.nativeElement.close();
  }

  
}
