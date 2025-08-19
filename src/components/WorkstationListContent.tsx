"use client";

import { Department, Workstation, BaseEmployee, DepartmentRef } from '@/lib/types';

interface WorkstationWithDetails extends Workstation {
  department: DepartmentRef;
  employee?: BaseEmployee;
}

interface WorkstationListContentProps {
  workstations: WorkstationWithDetails[];
  departments: Department[];
}

export function WorkstationListContent({ workstations, departments }: WorkstationListContentProps) {
  return (
    <div className="space-y-4">
      {workstations.map(workstation => (
        <button
          key={workstation.id}
          className="w-full text-left hover:bg-gray-50 p-3 rounded-lg transition-colors"
        >
          <div className="flex justify-between items-center">
            <div>
              <div className="font-medium">{workstation.code}</div>
              <div className="text-xs text-gray-500">
                {workstation.status === 'occupied' ? 
                  workstation.employee ? `已占用 - ${workstation.employee.fullName}` : '已占用' : 
                  workstation.status === 'maintenance' ? '维护中' : '空闲'}
              </div>
            </div>
            <div className="text-right">
              <div className={`text-xs ${
                workstation.status === 'occupied' ? 'text-green-600' :
                workstation.status === 'maintenance' ? 'text-yellow-600' :
                'text-blue-600'
              }`}>
                {workstation.department.name}
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
