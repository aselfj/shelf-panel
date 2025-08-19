'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Monitor } from '../lib/types';

export default function MonitorListContent() {
  const [monitors, setMonitors] = useState<Monitor[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const limit = 20;

  const loadMonitors = useCallback(async (reset = false) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const currentOffset = reset ? 0 : offset;
      const params = new URLSearchParams({
        limit: limit.toString(),
        offset: currentOffset.toString()
      });

      const response = await fetch(`/api/monitors?${params}`);
      const data = await response.json();

      if (reset) {
        setMonitors(data.monitors);
        setOffset(limit);
      } else {
        setMonitors(prev => [...prev, ...data.monitors]);
        setOffset(prev => prev + limit);
      }
      
      setHasMore(data.pagination.hasMore);
    } catch (error) {
      console.error('Failed to load monitors:', error);
    } finally {
      setLoading(false);
    }
  }, [offset, loading, limit]);

  // 初始化加载数据
  useEffect(() => {
    loadMonitors(true);
  }, []);

  // 滚动加载
  const handleScroll = useCallback(() => {
    if (!containerRef.current || loading || !hasMore) return;

    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    if (scrollTop + clientHeight >= scrollHeight - 100) {
      loadMonitors();
    }
  }, [loadMonitors, loading, hasMore]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'stock': return 'bg-blue-100 text-blue-800';
      case 'repair': return 'bg-yellow-100 text-yellow-800';
      case 'retired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '在用';
      case 'stock': return '库存';
      case 'repair': return '维修';
      case 'retired': return '报废';
      default: return status;
    }
  };

  const getMonitorTypeText = (type: string) => {
    switch (type) {
      case 'desktop': return '台式显示器';
      case 'laptop': return '笔记本内置';
      case 'portable': return '便携显示器';
      case 'ultrawide': return '超宽显示器';
      default: return type;
    }
  };

  return (
    <div 
      ref={containerRef}
      className="h-[672px] overflow-y-auto space-y-4 p-1"
      onScroll={handleScroll}
    >
      {monitors.map((monitor) => (
        <div key={monitor.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
          {/* 基本信息行 */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold text-gray-900">{monitor.assetTag}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(monitor.status)}`}>
                  {getStatusText(monitor.status)}
                </span>
              </div>
              
              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex items-center gap-4">
                  <span><strong>品牌:</strong> {monitor.manufacturer || 'N/A'}</span>
                  <span><strong>型号:</strong> {monitor.model || 'N/A'}</span>
                  <span><strong>尺寸:</strong> {monitor.sizeInch ? `${monitor.sizeInch}"` : 'N/A'}</span>
                </div>
                
                <div className="flex items-center gap-4">
                  <span><strong>分辨率:</strong> {monitor.resolution || 'N/A'}</span>
                  <span><strong>类型:</strong> {getMonitorTypeText(monitor.monitorType)}</span>
                  {monitor.serialNo && (
                    <span><strong>序列号:</strong> {monitor.serialNo}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 关联信息 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-3 pt-3 border-t border-gray-100">
            {/* 使用人 */}
            <div className="flex flex-col">
              <span className="text-xs font-medium text-gray-500 mb-1">使用人</span>
              {monitor.assignee ? (
                <div className="text-sm">
                  <div className="font-medium text-gray-900">{monitor.assignee.fullName}</div>
                  <div className="text-gray-600">{monitor.assignee.position || 'N/A'}</div>
                  <div className="text-gray-500 text-xs">{monitor.assignee.employeeNo}</div>
                </div>
              ) : (
                <span className="text-sm text-gray-400">未分配</span>
              )}
            </div>

            {/* 工位 */}
            <div className="flex flex-col">
              <span className="text-xs font-medium text-gray-500 mb-1">工位</span>
              {monitor.workstation ? (
                <div className="text-sm">
                  <div className="font-medium text-gray-900">{monitor.workstation.code}</div>
                  {monitor.workstation.floor && monitor.workstation.area && (
                    <div className="text-gray-600 text-xs">
                      {monitor.workstation.floor} - {monitor.workstation.area}
                    </div>
                  )}
                </div>
              ) : (
                <span className="text-sm text-gray-400">未分配</span>
              )}
            </div>

            {/* 部门 */}
            <div className="flex flex-col">
              <span className="text-xs font-medium text-gray-500 mb-1">部门</span>
              {monitor.department ? (
                <div className="text-sm">
                  <div className="font-medium text-gray-900">{monitor.department.name}</div>
                  <div className="text-gray-600 text-xs">{monitor.department.code}</div>
                </div>
              ) : (
                <span className="text-sm text-gray-400">未分配</span>
              )}
            </div>

            {/* 连接设备 */}
            <div className="flex flex-col">
              <span className="text-xs font-medium text-gray-500 mb-1">连接设备</span>
              {monitor.computer ? (
                <div className="text-sm">
                  <div className="font-medium text-gray-900">{monitor.computer.assetTag}</div>
                  <div className="text-gray-600 text-xs">
                    {monitor.computer.manufacturer} {monitor.computer.model}
                  </div>
                  {monitor.computer.hostname && (
                    <div className="text-gray-500 text-xs">{monitor.computer.hostname}</div>
                  )}
                </div>
              ) : (
                <span className="text-sm text-gray-400">未连接</span>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* 加载状态 */}
      {loading && (
        <div className="flex justify-center items-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">加载中...</span>
        </div>
      )}

      {/* 无更多数据提示 */}
      {!hasMore && monitors.length > 0 && (
        <div className="text-center py-4 text-gray-500 text-sm border-t">
          已显示所有显示器设备
        </div>
      )}

      {/* 空状态 */}
      {!loading && monitors.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <div className="text-lg mb-2">🖥️</div>
          <div>暂无显示器设备</div>
        </div>
      )}
    </div>
  );
}
