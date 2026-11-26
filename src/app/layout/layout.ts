import { Component ,inject} from '@angular/core';
import { Auth } from '../services/auth';
import { Router, RouterOutlet ,RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {

private auth= inject(Auth);
private router=inject(Router);
 usuario=this.auth.getUsuario(); 
role = this.auth.getRole();

logout(){
  this.auth.logout();
  this.router.navigate(['/login']);

}
inicio =
  this.role === 'Administrador' ? '/admin'
  : this.role === 'Tecnico' ? '/tecnico'
  : '/comercial';

}
