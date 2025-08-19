"use client";

import { useState } from 'react';
import { 
  Department, 
  DepartmentRef,
  BaseEmployee,
  BaseWorkstation,
  Employee,
  EmployeeWithWorkstation,
  toEmployeeWithWorkstation
} from "@/lib/types";
import { ContentPanel } from './ContentPanel';
import { EmployeeModal } from './EmployeeModal';
import OrgChart from './OrgChart';

export function Dashboard({ departments: initialDepartments }: { departments: Department[] }) {
  const [departments, setDepartments] = useState(initialDepartments);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeWithWorkstation | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedEmployee, setEditedEmployee] = useState<EmployeeWithWorkstation | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* 组织架构图 */}
        <div className="xl:col-span-3">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="h-[600px]">
              <OrgChart 
                departments={departments}
                onEmployeeClick={(employee, workstationId) => {
                  const workstation = departments
                    .flatMap(d => d.workstations || [])
                    .find(w => w.id === workstationId);
                  
                  const department = departments.find(d => 
                    d.id === (employee?.departmentId || workstation?.departmentId)
                  );

                  if (employee) {
                    // 点击已有员工
                    const employeeWithWorkstation = toEmployeeWithWorkstation(employee, departments);
                    setSelectedEmployee(employeeWithWorkstation);
                    setEditedEmployee(employeeWithWorkstation);
                    setIsEditing(false);
                  } else if (workstation && department) {
                    // 点击空工位，创建新员工的模板
                    const newEmployee: BaseEmployee = {
                      id: '',
                      fullName: '',
                      employeeNo: '',
                      email: '',
                      phone: '',
                      position: '',
                      status: 'active',
                      departmentId: department.id,
                      workstationId: workstation.id,
                      createdAt: new Date().toISOString(),
                      updatedAt: new Date().toISOString()
                    };
                    const newEmployeeWithWorkstation = toEmployeeWithWorkstation(newEmployee, departments);
                    setSelectedEmployee(newEmployeeWithWorkstation);
                    setEditedEmployee(newEmployeeWithWorkstation);
                    setIsEditing(true);
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* 员工列表 */}
        <div>
          <ContentPanel 
            departments={departments}
            onDepartmentsChange={setDepartments}
          />
        </div>
      </div>

      {/* 员工详情弹窗 */}
      {selectedEmployee && (
        <EmployeeModal
          employee={selectedEmployee}
          departments={departments}
          isEditing={isEditing}
          onClose={() => {
            setSelectedEmployee(null);
            setIsEditing(false);
            setEditedEmployee(null);
          }}
          onEdit={() => {
            setIsEditing(true);
            setEditedEmployee(selectedEmployee);
          }}
          onSave={async (updatedEmployee) => {
            try {
              let response;
              
              if (updatedEmployee.id) {
                // 更新现有员工
                response = await fetch(`/api/employees/${updatedEmployee.id}`, {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    fullName: updatedEmployee.fullName,
                    employeeNo: updatedEmployee.employeeNo,
                    email: updatedEmployee.email,
                    phone: updatedEmployee.phone,
                    position: updatedEmployee.position,
                    status: updatedEmployee.status,
                    department: { id: updatedEmployee.department.id },
                    workstation: updatedEmployee.workstation
                      ? { id: updatedEmployee.workstation.id }
                      : null
                  })
                });
              } else {
                // 创建新员工
                response = await fetch('/api/employees', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    fullName: updatedEmployee.fullName,
                    employeeNo: updatedEmployee.employeeNo || `EMP${Date.now()}`,
                    email: updatedEmployee.email,
                    phone: updatedEmployee.phone,
                    position: updatedEmployee.position,
                    status: updatedEmployee.status,
                    department: { id: updatedEmployee.department.id },
                    workstation: updatedEmployee.workstation
                      ? { id: updatedEmployee.workstation.id }
                      : null
                  })
                });
              }

              if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Failed to save employee');
              }

              // 刷新数据
              console.log('Fetching departments...');
              const depsResponse = await fetch('/api/departments', {
                headers: {
                  'Accept': 'application/json'
                }
              });
              
              let data;
              const contentType = depsResponse.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                data = await depsResponse.json();
              } else {
                console.error('Non-JSON response:', await depsResponse.text());
                throw new Error('Server returned non-JSON response');
              }
              
              console.log('Departments response:', { 
                status: depsResponse.status, 
                contentType,
                data 
              });
              
              if (!depsResponse.ok) {
                throw new Error(data.error || data.details || 'Failed to refresh departments');
              }

              if (!data.departments || !Array.isArray(data.departments)) {
                console.error('Invalid departments data:', data);
                throw new Error('Invalid response format from departments API');
              }

              setDepartments(data.departments);
              setSelectedEmployee(null);
              setIsEditing(false);
              setEditedEmployee(null);
            } catch (error) {
              console.error('Failed to save employee:', error);
              alert(error instanceof Error ? error.message : 'Failed to save employee');
            }
          }}
          onCancel={() => {
            setIsEditing(false);
            setEditedEmployee(selectedEmployee);
          }}
          editedEmployee={editedEmployee}
          onEditedEmployeeChange={setEditedEmployee}
        />
      )}
    </>
  );
}
