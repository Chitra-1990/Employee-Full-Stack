import { Routes } from '@angular/router';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { EmployeeFormComponent } from './components/employee-form/employee-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'employees', pathMatch: 'full' },

  // List page
  { path: 'employees', component: EmployeeListComponent },

  // Add new employee
  { path: 'add', component: EmployeeFormComponent },

  // Edit employee by ID
  { path: 'edit/:id', component: EmployeeFormComponent },

  // Wildcard fallback (optional)
  { path: '**', redirectTo: 'employees' }
];
