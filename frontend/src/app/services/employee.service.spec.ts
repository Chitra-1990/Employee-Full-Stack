import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmployeeService } from './employee.service';
import { Employee } from '../models/employee.model';

describe('EmployeeService', () => {
  let service: EmployeeService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:8080/api/employees';

  const dummyEmployees: Employee[] = [
    { id: 1, name: 'Alice', department: 'HR', email: 'alice@example.com', salary: 50000 },
    { id: 2, name: 'Bob', department: 'IT', email: 'bob@example.com', salary: 70000 }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EmployeeService]
    });

    service = TestBed.inject(EmployeeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // 🧪 Test 1: Service creation
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // 🧪 Test 2: Get all employees
  it('should fetch all employees', () => {
    service.getAll().subscribe((employees) => {
      expect(employees.length).toBe(2);
      expect(employees).toEqual(dummyEmployees);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(dummyEmployees);
  });

  // 🧪 Test 3: Get employee by ID
  it('should fetch employee by ID', () => {
    const employee = dummyEmployees[0];
    service.getById(1).subscribe((data) => {
      expect(data).toEqual(employee);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(employee);
  });

  // 🧪 Test 4: Create employee
  it('should create a new employee', () => {
    const newEmployee: Employee = { id: 3, name: 'Charlie', department: 'Finance', email: 'charlie@example.com', salary: 60000 };

    service.create(newEmployee).subscribe((data) => {
      expect(data).toEqual(newEmployee);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    req.flush(newEmployee);
  });

  // 🧪 Test 5: Update employee
  it('should update an employee', () => {
    const updatedEmployee = { ...dummyEmployees[1], salary: 75000 };

    service.update(2, updatedEmployee).subscribe((data) => {
      expect(data).toEqual(updatedEmployee);
    });

    const req = httpMock.expectOne(`${apiUrl}/2`);
    expect(req.request.method).toBe('PUT');
    req.flush(updatedEmployee);
  });

  // 🧪 Test 6: Delete employee
  it('should delete an employee', () => {
    service.delete(1).subscribe((data) => {
      expect(data).toBeNull();
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
