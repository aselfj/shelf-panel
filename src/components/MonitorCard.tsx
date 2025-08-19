"use client";

import { Monitor } from '@/lib/types';

interface MonitorCardProps {
  monitor: Monitor;
}

export function MonitorCard({ monitor }: MonitorCardProps) {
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

  const getMonitorTypeText = (type: string) => {
    switch (type) {
      case 'desktop':
        return '台式显示器';
      case 'laptop':
        return '笔记本内置';
      case 'portable':
        return '便携显示器';
      case 'ultrawide':
        return '超宽显示器';
      default:
        return type;
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-medium text-gray-900">
              {monitor.assetTag}
            </h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(monitor.status)}`}
            >
              {getStatusText(monitor.status)}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <span className="font-medium">品牌型号:</span>{' '}
              {monitor.manufacturer || 'N/A'} {monitor.model || ''}
            </div>
            <div>
              <span className="font-medium">序列号:</span>{' '}
              {monitor.serialNo || 'N/A'}
            </div>
            <div>
              <span className="font-medium">尺寸:</span>{' '}
              {monitor.sizeInch ? `${monitor.sizeInch}"` : 'N/A'}
            </div>
            <div>
              <span className="font-medium">分辨率:</span>{' '}
              {monitor.resolution || 'N/A'}
            </div>
            <div>
              <span className="font-medium">类型:</span>{' '}
              {getMonitorTypeText(monitor.monitorType)}
            </div>
            {monitor.assignee && (
              <div>
                <span className="font-medium">使用者:</span>{' '}
                {monitor.assignee.fullName} ({monitor.assignee.employeeNo})
              </div>
            )}
          </div>

          {(monitor.workstation || monitor.department) && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                {monitor.workstation && (
                  <div>
                    <span className="font-medium">工位:</span>{' '}
                    {monitor.workstation.code}
                  </div>
                )}
                {monitor.department && (
                  <div>
                    <span className="font-medium">部门:</span>{' '}
                    {monitor.department.name}
                  </div>
                )}
              </div>
            </div>
          )}

          {monitor.computer && (
            <div className="mt-2 text-sm text-gray-500">
              <span className="font-medium">连接电脑:</span>{' '}
              {monitor.computer.assetTag} ({monitor.computer.hostname || 'N/A'})
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
