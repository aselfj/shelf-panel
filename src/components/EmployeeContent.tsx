"use client";

import { Department, EmploymentStatus, EmployeeWithWorkstation } from '@/lib/types';

interface EmployeeContentProps {
  employees: EmployeeWithWorkstation[];
  onSelectEmployee: (employee: EmployeeWithWorkstation) => void;
}

export function EmployeeContent({
  employees,
  onSelectEmployee
}: EmployeeContentProps) {
  // 获取状态标签的样式
  const getStatusStyle = (status: EmploymentStatus) => {
    switch (status) {
      case 'active':
        return 'bg-green-50 text-green-600';
      case 'inactive':
        return 'bg-red-50 text-red-600';
      case 'leave':
        return 'bg-yellow-50 text-yellow-600';
      default:
        return 'bg-gray-50 text-gray-600';
    }
  };

  // 获取状态文本
  const getStatusText = (status: EmploymentStatus) => {
    switch (status) {
      case 'active':
        return '在岗';
      case 'inactive':
        return '离职';
      case 'leave':
        return '请假';
      default:
        return '未知';
    }
  };

  return (
    <>
      <div className="space-y-4">
        {employees.map(employee => (
          <button
            key={employee.id}
            onClick={() => onSelectEmployee(employee)}
            className="w-full text-left hover:bg-gray-50 p-3 rounded-lg transition-colors"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" fill="currentColor"/>
                  </svg>
                </div>
                <div>
                  <div className="font-medium">{employee.fullName}</div>
                  <div className="text-xs text-gray-500">{employee.position}</div>
                </div>
              </div>
              <div className="text-right flex flex-col items-end gap-1">
                <div className={`px-2 py-0.5 text-xs rounded-full ${getStatusStyle(employee.status)}`}>
                  {getStatusText(employee.status)}
                </div>
                <div className={`text-xs ${employee.workstationId ? 'text-green-600' : 'text-gray-600'}`}>
                  {employee.workstation?.code || '未分配工位'}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}
