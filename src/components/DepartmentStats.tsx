"use client";

import { useState } from 'react';
import { Department } from "@/lib/types";
import { Dashboard } from './Dashboard';

export function DepartmentStats({ initialDepartments }: { initialDepartments: Department[] }) {
  console.log('DepartmentStats: Received initialDepartments:', 
    initialDepartments?.map(d => ({
      id: d.id,
      name: d.name,
      workstationsCount: d.workstations?.length,
      employeesCount: d.employees?.length
    }))
  );

  if (!initialDepartments || !Array.isArray(initialDepartments)) {
    console.error('DepartmentStats: Invalid initialDepartments:', initialDepartments);
    return (
      <div className="p-4 text-red-500">
        Error: Invalid department data structure
      </div>
    );
  }

  // 验证数据的完整性
  const validDepartments = initialDepartments.filter(dept => {
    const isValid = dept && 
      typeof dept.name === 'string' && 
      (dept.workstations === undefined || Array.isArray(dept.workstations)) && 
      (dept.employees === undefined || Array.isArray(dept.employees));

    if (!isValid) {
      console.error('DepartmentStats: Invalid department data:', dept);
    }

    return isValid;
  });

  if (validDepartments.length === 0) {
    console.error('DepartmentStats: No valid departments found');
    return (
      <div className="p-4 text-red-500">
        Error: No valid departments available
      </div>
    );
  }

  const [departments, setDepartments] = useState(validDepartments);

  // 验证部门数据结构
  const isValidDepartment = (dept: Department) => {
    return (
      dept &&
      typeof dept.id === 'string' &&
      typeof dept.name === 'string' &&
      (dept.workstations === undefined || Array.isArray(dept.workstations)) &&
      (dept.employees === undefined || Array.isArray(dept.employees))
    );
  };

  // 验证所有部门
  if (!departments.every(isValidDepartment)) {
    console.error('Invalid department structure:', departments);
    return <div>Error: Invalid department structure</div>;
  }

  return (
    <div>
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-[1600px] mx-auto">
          {/* 顶部栏 */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">员工管理系统</h1>
              <p className="text-sm text-gray-500 mt-1">
                {departments.reduce((total, dept) => total + (dept.workstations?.length || 0), 0)} 个工位 - 
                {departments.reduce((total, dept) => total + (dept.employees?.length || 0), 0)} 名员工
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="搜索员工或工位..." 
                  className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg className="w-4 h-4 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <button className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Create
              </button>
            </div>
          </div>

          <Dashboard departments={departments} />
        </div>
      </main>
    </div>
  );
}
