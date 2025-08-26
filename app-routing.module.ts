import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { GlobalFilterComponent } from './components/global-filter/global-filter.component';
import { CommonModule } from '@angular/common';


const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'global-filter',
    component: GlobalFilterComponent
  }
];

@NgModule({
  imports: [
  CommonModule,
  RouterModule.forRoot(routes, { useHash: true })  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
