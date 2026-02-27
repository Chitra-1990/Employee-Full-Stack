import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../toast/toast.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees: any[] = [];
  searchText: string = '';


  constructor(
    private employeeService: EmployeeService,
    private router: Router,
public toast: ToastService
  ) {}
goToAddEmployee() {
  this.router.navigate(['/add']);
}
  ngOnInit(): void {
    this.loadEmployees();
  }

  // ✔ Load all employees
  loadEmployees() {
    this.employeeService.getAll().subscribe({
      next: (data) => {
        this.employees = data;
      },
      error: (err) => {
        console.error("Error loading employees:", err);
      }
    });
  }


  // ✔ Search by name
  searchEmployees() {
    if (!this.searchText) {
      this.loadEmployees();
      return;
    }

    this.employeeService.searchEmployees(this.searchText).subscribe({
      next: (data) => {
        this.employees = data;
      },
      error: (err) => {
        console.error("Error searching employees:", err);
      }
    });
  }

  // ✔ Go to Edit Form
  editEmployee(id: number) {
    this.router.navigate(['/edit', id]);
  }

  // ✔ Delete employee
  delete(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.delete(id).subscribe({
        next: () => {
          this.loadEmployees();
      this.toast.success("Employee deleted successfully");

        },
        error: () => {
          this.toast.error("Error deleting employee:");
        }
      });
    }
  }
}
