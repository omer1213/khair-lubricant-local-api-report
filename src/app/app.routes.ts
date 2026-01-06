import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ItemsComponent } from './items/items.component';
import { OmerComponent } from './omer/omer.component';
import { SaleReport } from './sale-report/sale-report';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'items', component: ItemsComponent, canActivate: [AuthGuard] },
  { path: 'sale_report', component: SaleReport },
  { path: 'invoiceprint/:userid/:invoiceid', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'omery', component: OmerComponent },
  { path: 'omery/:userid/:invoiceid', component: OmerComponent },
  { path: '**', redirectTo: '/login' }
];
