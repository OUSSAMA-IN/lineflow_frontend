import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Layout } from './layout/layout';
import { PanelComercial} from './panel-comercial/panel-comercial'
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';
import { ListaSolicitudes } from './lista-solicitudes/lista-solicitudes';
import { NuevaSolicitud } from './nueva-solicitud/nueva-solicitud';
import { PanelAdmin } from './panel-admin/panel-admin';
import { PanelTecnico } from './panel-tecnico/panel-tecnico';
import { DetalleSolicitud } from './detalle-solicitud/detalle-solicitud';
export const routes: Routes = [
  { path: 'login', component: Login },
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  {
  path: '',                 
  component: Layout,
  canActivate: [authGuard],  
  children: [
   { path: 'comercial', component: PanelComercial, canActivate: [roleGuard], data: { roles: ['Comercial'] } },
{ path: 'admin', component: PanelAdmin, canActivate: [roleGuard], data: { roles: ['Administrador'] } },
{ path: 'tecnico', component: PanelTecnico, canActivate: [roleGuard], data: { roles: ['Tecnico'] } },
{ path: 'solicitudes', component: ListaSolicitudes },
{ path: 'nueva', component: NuevaSolicitud, canActivate: [roleGuard], data: { roles: ['Comercial'] } },
{ path: 'solicitud/:id', component: DetalleSolicitud },
     
  ],
},
{ path: '**', redirectTo: 'login' },  

  ];