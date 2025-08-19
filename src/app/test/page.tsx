'use client';

import { useState } from 'react';

export default function TestPage() {
  const [result, setResult] = useState('');

  const createDepartment = async () => {
    try {
      const response = await fetch('/api/departments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setResult(String(error));
    }
  };

  const getDepartments = async () => {
    try {
      const response = await fetch('/api/departments');
      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setResult(String(error));
    }
  };

  return (
    <div className="p-4">
      <div className="flex gap-4 mb-4">
        <button 
          onClick={createDepartment}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          创建部门
        </button>
        <button 
          onClick={getDepartments}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          获取部门列表
        </button>
      </div>
      <pre className="bg-gray-100 p-4 rounded">
        {result}
      </pre>
    </div>
  );
}
