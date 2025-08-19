"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Department, 
  EmploymentStatus, 
  EmployeeWithWorkstation,
  toEmployeeWithWorkstation,
  Computer,
  Monitor
} from '@/lib/types';
import { EmployeeModal } from '@/components/EmployeeModal';
import { EmployeeContent } from '@/components/EmployeeContent';
import { WorkstationListContent } from '@/components/WorkstationListContent';
import { ComputerCard } from '@/components/ComputerCard';
import { MonitorCard } from '@/components/MonitorCard';

interface ContentPanelProps {
  departments: Department[];
  onDepartmentsChange: (departments: Department[]) => void;
}

export function ContentPanel({ departments, onDepartmentsChange }: ContentPanelProps) {
  type TabType = 'employees' | 'workstations' | 'computers' | 'monitors';
  const [activeTab, setActiveTab] = useState<TabType>('employees');

  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeWithWorkstation | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedEmployee, setEditedEmployee] = useState<EmployeeWithWorkstation | null>(null);

  // 添加电脑和显示器数据状态
  const [computers, setComputers] = useState<Computer[]>([]);
  const [monitors, setMonitors] = useState<Monitor[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  
  // 分页状态
  const [computersOffset, setComputersOffset] = useState(0);
  const [monitorsOffset, setMonitorsOffset] = useState(0);
  const [computersHasMore, setComputersHasMore] = useState(true);
  const [monitorsHasMore, setMonitorsHasMore] = useState(true);
  const pageSize = 20;

  // 无限滚动状态
  const [displayCount, setDisplayCount] = useState(20); // 初始显示20条
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // 获取电脑数据
  const fetchComputers = useCallback(async (reset = false) => {
    if (dataLoading || (!reset && !computersHasMore)) return;
    
    setDataLoading(true);
    try {
      const currentOffset = reset ? 0 : computersOffset;
      const response = await fetch(`/api/computers?limit=${pageSize}&offset=${currentOffset}`);
      if (response.ok) {
        const data = await response.json();
        if (reset) {
          setComputers(data.computers || data);
          setComputersOffset(pageSize);
        } else {
          setComputers(prev => [...prev, ...(data.computers || data)]);
          setComputersOffset(prev => prev + pageSize);
        }
        
        // 检查是否还有更多数据
        const hasMore = data.pagination ? data.pagination.hasMore : (data.computers || data).length === pageSize;
        setComputersHasMore(hasMore);
      }
    } catch (error) {
      console.error('Failed to fetch computers:', error);
    } finally {
      setDataLoading(false);
    }
  }, [dataLoading, computersOffset, computersHasMore, pageSize]);

  // 获取显示器数据
  const fetchMonitors = useCallback(async (reset = false) => {
    if (dataLoading || (!reset && !monitorsHasMore)) return;
    
    setDataLoading(true);
    try {
      const currentOffset = reset ? 0 : monitorsOffset;
      const response = await fetch(`/api/monitors?limit=${pageSize}&offset=${currentOffset}`);
      if (response.ok) {
        const data = await response.json();
        if (reset) {
          setMonitors(data.monitors || data);
          setMonitorsOffset(pageSize);
        } else {
          setMonitors(prev => [...prev, ...(data.monitors || data)]);
          setMonitorsOffset(prev => prev + pageSize);
        }
        
        // 检查是否还有更多数据
        setMonitorsHasMore(data.pagination ? data.pagination.hasMore : false);
      }
    } catch (error) {
      console.error('Failed to fetch monitors:', error);
    } finally {
      setDataLoading(false);
    }
  }, [dataLoading, monitorsOffset, monitorsHasMore, pageSize]);

  // 当切换到电脑或显示器标签时获取数据
  useEffect(() => {
    if (activeTab === 'computers' && computers.length === 0) {
      fetchComputers(true);
    } else if (activeTab === 'monitors' && monitors.length === 0) {
      fetchMonitors(true);
    }
  }, [activeTab, fetchComputers, fetchMonitors, computers.length, monitors.length]);

  // 获取所有员工，并转换为 EmployeeWithWorkstation 类型
  const allEmployees = departments.flatMap(dept =>
    (dept.employees || []).map(employee => toEmployeeWithWorkstation(employee, departments))
  );

  // 获取所有工位
  const allWorkstations = departments.flatMap(dept => 
    (dept.workstations || []).map(workstation => ({
      ...workstation,
      department: { id: dept.id, name: dept.name, code: dept.code },
      employee: (dept.employees || []).find(e => e.workstationId === workstation.id)
    }))
  );

  // 根据当前选项卡获取对应的数据列表
  const getCurrentList = () => {
    switch (activeTab) {
      case 'employees':
        return allEmployees;
      case 'workstations':
        return allWorkstations;
      case 'computers':
        return computers;
      case 'monitors':
        return monitors;
      default:
        return [];
    }
  };

  const currentList = getCurrentList();
  const displayedItems = currentList.slice(0, displayCount);

  // 检查是否有更多数据
  useEffect(() => {
    if (activeTab === 'computers') {
      setHasMore(computersHasMore);
    } else if (activeTab === 'monitors') {
      setHasMore(monitorsHasMore);
    } else {
      setHasMore(displayCount < currentList.length);
    }
  }, [activeTab, computersHasMore, monitorsHasMore, displayCount, currentList.length]);

  // 重置显示数量当切换选项卡时
  useEffect(() => {
    if (activeTab === 'employees' || activeTab === 'workstations') {
      setDisplayCount(20);
    }
    setIsLoading(false);
  }, [activeTab]);

  // 加载更多数据
  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;
    
    if (activeTab === 'computers' && computersHasMore) {
      fetchComputers(false);
    } else if (activeTab === 'monitors' && monitorsHasMore) {
      fetchMonitors(false);
    } else {
      // 对于员工和工位，使用原有的逻辑
      setIsLoading(true);
      setTimeout(() => {
        setDisplayCount(prev => Math.min(prev + 20, currentList.length));
        setIsLoading(false);
      }, 500);
    }
  }, [isLoading, hasMore, activeTab, computersHasMore, monitorsHasMore, fetchComputers, fetchMonitors, currentList.length]);

  // 滚动事件处理
  const handleScroll = useCallback(() => {
    if (!scrollContainerRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    const threshold = 100; // 距离底部100px时触发加载
    
    if (scrollHeight - scrollTop - clientHeight < threshold) {
      loadMore();
    }
  }, [loadMore]);

  return (
    <div className="bg-white rounded-xl shadow-sm h-[648px] flex flex-col">
      <div className="p-6 border-b flex-shrink-0">
        {/* 选项卡 */}
        <div className="flex justify-between items-center">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('employees')}
              className={`text-sm font-medium ${
                activeTab === 'employees'
                  ? 'text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              员工 ({allEmployees.length})
            </button>
            <button
              onClick={() => setActiveTab('workstations')}
              className={`text-sm font-medium ${
                activeTab === 'workstations'
                  ? 'text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              工位 ({allWorkstations.length})
            </button>
            <button
              onClick={() => setActiveTab('computers')}
              className={`text-sm font-medium ${
                activeTab === 'computers'
                  ? 'text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              电脑 ({computers.length})
            </button>
            <button
              onClick={() => setActiveTab('monitors')}
              className={`text-sm font-medium ${
                activeTab === 'monitors'
                  ? 'text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              显示器 ({monitors.length})
            </button>
          </div>
        </div>
      </div>

      {/* 滚动内容区域 */}
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto p-6"
        onScroll={handleScroll}
      >
        {/* 页面内容 */}
        {activeTab === 'employees' && (
          <EmployeeContent
            employees={displayedItems as EmployeeWithWorkstation[]}
            onSelectEmployee={(employee) => {
              setSelectedEmployee(employee);
              setIsEditing(false);
            }}
          />
        )}

        {activeTab === 'workstations' && (
          <WorkstationListContent
            workstations={displayedItems as typeof allWorkstations}
            departments={departments}
          />
        )}

        {activeTab === 'computers' && (
          <div className="space-y-4">
            {computers.map((computer) => (
              <ComputerCard key={computer.id} computer={computer} />
            ))}
          </div>
        )}

        {activeTab === 'monitors' && (
          <div className="space-y-4">
            {monitors.map((monitor) => (
              <MonitorCard key={monitor.id} monitor={monitor} />
            ))}
          </div>
        )}

        {/* 加载状态 */}
        {isLoading && (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">加载中...</span>
          </div>
        )}

        {/* 无更多数据提示 */}
        {!hasMore && !isLoading && currentList.length > 0 && (
          <div className="text-center py-8 text-gray-500 border-t">
            <p>没有更多数据了</p>
            <p className="text-sm mt-1">已显示全部 {currentList.length} 条记录</p>
          </div>
        )}

        {/* 空状态 */}
        {currentList.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>暂无数据</p>
          </div>
        )}
      </div>

      {/* 员工详情弹窗 */}
      {selectedEmployee && activeTab === 'employees' && (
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
                throw new Error('Failed to save employee');
              }

              // 更新本地状态
              const updatedDepartments = departments.map(dept => {
                if (dept.id === updatedEmployee.departmentId) {
                  // 更新部门员工
                  const employees = [...(dept.employees || [])];
                  const existingIndex = employees.findIndex(e => e.id === updatedEmployee.id);
                  
                  if (existingIndex >= 0) {
                    employees[existingIndex] = updatedEmployee;
                  } else {
                    employees.push(updatedEmployee);
                  }

                  // 更新部门工位
                  const workstations = (dept.workstations || []).map(ws => {
                    const hasEmployee = (dept.employees || []).some(e => 
                      e.id === updatedEmployee.id && e.workstationId === ws.id
                    );

                    if (updatedEmployee.workstation?.id === ws.id) {
                      return {
                        ...ws,
                        status: 'occupied' as const
                      };
                    } else if (hasEmployee) {
                      return {
                        ...ws,
                        status: 'vacant' as const
                      };
                    }
                    return ws;
                  });

                  return { ...dept, employees, workstations };
                }

                // 如果员工更换了部门，需要从原部门移除
                if ((dept.employees || []).some(e => e.id === updatedEmployee.id)) {
                  const employees = (dept.employees || []).filter(e => e.id !== updatedEmployee.id);
                  const workstations = (dept.workstations || []).map(ws => {
                    const wasOccupiedByEmployee = (dept.employees || []).some(e => 
                      e.id === updatedEmployee.id && e.workstationId === ws.id
                    );

                    if (wasOccupiedByEmployee) {
                      return {
                        ...ws,
                        status: 'vacant' as const
                      };
                    }
                    return ws;
                  });

                  return { ...dept, employees, workstations };
                }

                return dept;
              });

              onDepartmentsChange(updatedDepartments);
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
    </div>
  );
}