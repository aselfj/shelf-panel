"use client";

import { useEffect, useState } from 'react';
import { Computer } from '@/lib/types';

export function ComputerListContent() {
  const [computers, setComputers] = useState<Computer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchComputers() {
      try {
        const response = await fetch('/api/computers');
        if (!response.ok) {
          throw new Error('Failed to fetch computers');
        }
        const data = await response.json();
        setComputers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchComputers();
  }, []);

  const getStatusColor = (status: Computer['status']) => {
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

  const getStatusText = (status: Computer['status']) => {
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
        return '未知';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32 text-gray-500">
        加载中...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-32 text-red-500">
        错误: {error}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {computers.map((computer) => (
        <div 
          key={computer.id} 
          className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
        >
          <div className="flex items-center justify-between">
            {/* 左侧：设备信息 */}
            <div className="flex items-center space-x-4">
              {/* 设备图标 */}
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>

              {/* 设备详情 */}
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-gray-900">{computer.assetTag}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(computer.status)}`}>
                    {getStatusText(computer.status)}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  {computer.manufacturer} {computer.model}
                  {computer.hostname && ` • ${computer.hostname}`}
                </div>
                {computer.assignee && (
                  <div className="text-xs text-gray-500">
                    使用者: {computer.assignee.fullName}
                    {computer.workstation && ` • 工位: ${computer.workstation.code}`}
                  </div>
                )}
              </div>
            </div>

            {/* 右侧：配置信息 */}
            <div className="text-right text-sm text-gray-500">
              {computer.cpu && (
                <div>{computer.cpu}</div>
              )}
              {computer.ramGB && (
                <div>{computer.ramGB}GB RAM</div>
              )}
              {computer.storageGB && (
                <div>{computer.storageGB}GB 存储</div>
              )}
              {computer.osName && (
                <div className="text-xs">{computer.osName} {computer.osVersion}</div>
              )}
            </div>
          </div>
        </div>
      ))}

      {computers.length === 0 && (
        <div className="flex items-center justify-center h-32 text-gray-500">
          暂无电脑设备
        </div>
      )}
    </div>
  );
}
