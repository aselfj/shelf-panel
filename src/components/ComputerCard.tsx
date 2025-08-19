"use client";

import { Computer } from '@/lib/types';

interface ComputerCardProps {
  computer: Computer;
}

export function ComputerCard({ computer }: ComputerCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'stock':
        return 'bg-blue-100 text-blue-800';
      case 'repair':
        return 'bg-yellow-100 text-yellow-800';
      case 'retired':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return '使用中';
      case 'stock':
        return '库存';
      case 'repair':
        return '维修中';
      case 'retired':
        return '已报废';
      default:
        return status;
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-medium text-gray-900">
              {computer.assetTag}
            </h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(computer.status)}`}
            >
              {getStatusText(computer.status)}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <span className="font-medium">品牌型号:</span>{' '}
              {computer.manufacturer || 'N/A'} {computer.model || ''}
            </div>
            <div>
              <span className="font-medium">序列号:</span>{' '}
              {computer.serialNo || 'N/A'}
            </div>
            <div>
              <span className="font-medium">主机名:</span>{' '}
              {computer.hostname || 'N/A'}
            </div>
            <div>
              <span className="font-medium">操作系统:</span>{' '}
              {computer.osName ? `${computer.osName} ${computer.osVersion || ''}` : 'N/A'}
            </div>
            <div>
              <span className="font-medium">CPU:</span>{' '}
              {computer.cpu || 'N/A'}
            </div>
            <div>
              <span className="font-medium">内存:</span>{' '}
              {computer.ramGB ? `${computer.ramGB}GB` : 'N/A'}
            </div>
            <div>
              <span className="font-medium">存储:</span>{' '}
              {computer.storageGB ? `${computer.storageGB}GB` : 'N/A'}
            </div>
            {computer.assignee && (
              <div>
                <span className="font-medium">使用者:</span>{' '}
                {computer.assignee.fullName} ({computer.assignee.employeeNo})
              </div>
            )}
          </div>

          {(computer.workstation || computer.department) && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                {computer.workstation && (
                  <div>
                    <span className="font-medium">工位:</span>{' '}
                    {computer.workstation.code}
                  </div>
                )}
                {computer.department && (
                  <div>
                    <span className="font-medium">部门:</span>{' '}
                    {computer.department.name}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
