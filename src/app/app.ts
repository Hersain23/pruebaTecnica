import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserManagement} from './Component/user-management/User-management';


@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    UserManagement],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'Administrador de Usuarios';
}
