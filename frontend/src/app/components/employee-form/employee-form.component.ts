import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { ToastService } from '../toast/toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css'],
  imports: [
   CommonModule, ReactiveFormsModule,

  ]
})
export class EmployeeFormComponent implements OnInit {   // ✔ EXPORT IS CORRECT

  empForm!: FormGroup;
  isEdit: boolean = false;
  empId: number | null = null;
  submitted = false;
  // Toast state
  showToast: boolean = false;
  toastMessage: string = '';
  toastType: 'success' | 'error' = 'success';

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private route: ActivatedRoute,
public toast: ToastService
  ) {}

  ngOnInit(): void {
    // Initialize form
    this.empForm = this.fb.group({
      name: ['',[ Validators.required,Validators.minLength(3)]],
      department: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      salary: ['',[ Validators.required,Validators.min(1000)]],
    });


    // Check for edit mode using route param
    const id = this.route.snapshot.params['id'];

    if (id) {
      this.isEdit = true;
      this.empId = id;

      // Fetch employee and patch form
      this.service.getEmployeeById(id).subscribe({
        next: (emp) => this.empForm.patchValue(emp),
        error: () => this.toast.error('Failed to load employee!')
      });
    }
  }
 get f() {
    return this.empForm.controls;
  }
  // Toast logic


  onSubmit() {

this.submitted = true;
    if (this.empForm.invalid) {
    //  this.toast.error('Please fill all fields correctly');
      return;
    }

     console.log('Form Submitted:', this.empForm.value);

    // -----------------------------
    // UPDATE EMPLOYEE
    // -----------------------------
    if (this.isEdit && this.empId !== null) {
      this.service.editEmployee(this.empId, this.empForm.value).subscribe({
        next: () => this.toast.success('Employee updated successfully!'),
        error: () => this.toast.error('Update failed!')
      });
      return;
    }

    // -----------------------------
    // CREATE EMPLOYEE
    // -----------------------------
    this.service.addEmployee(this.empForm.value).subscribe({
      next: (data) => {
        this.toast.success('Employee added successfully!');
        this.empForm.reset();
      },
      error: () => this.toast.error('Failed to add employee!')
    });
  }
  onReset(): void {

    this.empForm.reset();
     this.submitted = false;
  }
}
