"use client";

import { useEffect, useCallback, useState } from 'react';
import { 
  Department, 
  DepartmentRef,
  BaseEmployee,
  Employee, 
  EmploymentStatus, 
  BaseWorkstation,
  BaseComputer,
  BaseMonitor
} from '@/lib/types';

// API 请求使用的类型
type ApiEmployeeData = {
  id?: string;
  fullName: string;
  employeeNo: string;
  email?: string;
  phone?: string;
  position: string;
  status: EmploymentStatus;
  departmentId: string;
  department: { id: string };
  workstation: { id: string } | null;
};

// 组件内部使用的员工类型
type EmployeeWithWorkstation = BaseEmployee & {
  department: Department;  // 使用完整的 Department 类型以访问 workstations
  workstation?: BaseWorkstation | null;
  computers?: BaseComputer[];
  monitors?: BaseMonitor[];
};

interface EmployeeModalProps {
  employee: EmployeeWithWorkstation;
  departments: Department[];
  isEditing: boolean;
  onClose: () => void;
  onEdit: () => void;
  onSave: (employee: EmployeeWithWorkstation) => void;
  onCancel: () => void;
  editedEmployee: EmployeeWithWorkstation | null;
  onEditedEmployeeChange: (employee: EmployeeWithWorkstation | null) => void;
}

export function EmployeeModal({
  employee,
  departments,
  isEditing,
  onClose,
  onEdit,
  onSave,
  onCancel,
  editedEmployee,
  onEditedEmployeeChange,
}: EmployeeModalProps) {
  // 添加电脑和显示器数据状态
  const [availableComputers, setAvailableComputers] = useState<BaseComputer[]>([]);
  const [availableMonitors, setAvailableMonitors] = useState<BaseMonitor[]>([]);
  const [loadingDevices, setLoadingDevices] = useState(false);

  // 获取可用设备数据
  const fetchAvailableDevices = useCallback(async () => {
    if (!isEditing) return;
    
    setLoadingDevices(true);
    try {
      const [computersRes, monitorsRes] = await Promise.all([
        fetch('/api/computers?limit=1000'),
        fetch('/api/monitors?limit=1000')
      ]);

      if (computersRes.ok) {
        const computersData = await computersRes.json();
        setAvailableComputers(computersData.computers || computersData);
      }

      if (monitorsRes.ok) {
        const monitorsData = await monitorsRes.json();
        setAvailableMonitors(monitorsData.monitors || monitorsData);
      }
    } catch (error) {
      console.error('Failed to fetch devices:', error);
    } finally {
      setLoadingDevices(false);
    }
  }, [isEditing]);

  // 当进入编辑模式时获取设备数据
  useEffect(() => {
    if (isEditing) {
      fetchAvailableDevices();
    }
  }, [isEditing, fetchAvailableDevices]);
  // 处理ESC按键
  const handleEscapeKey = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  // 添加ESC键监听
  useEffect(() => {
    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [handleEscapeKey]);

  // 处理背景点击
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg w-[480px] max-h-[80vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium">员工详情</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {isEditing ? (
            <form className="space-y-4" onSubmit={async (e) => {
              e.preventDefault();
              try {
                if (!editedEmployee) {
                  throw new Error('No employee data to save');
                }

                // 验证必填字段
                if (!editedEmployee.fullName?.trim()) {
                  throw new Error('Name is required');
                }
                if (!editedEmployee.position?.trim()) {
                  throw new Error('Position is required');
                }
                if (!editedEmployee.department?.id) {
                  throw new Error('Department is required');
                }

                const employeeData: ApiEmployeeData = {
                  ...(editedEmployee.id && { id: editedEmployee.id }),
                  fullName: editedEmployee.fullName.trim(),
                  employeeNo: editedEmployee.employeeNo,
                  email: editedEmployee.email || undefined,
                  phone: editedEmployee.phone || undefined,
                  position: editedEmployee.position.trim(),
                  status: editedEmployee.status,
                  departmentId: editedEmployee.department.id,
                  department: {
                    id: editedEmployee.department.id
                  },
                  workstation: editedEmployee.workstation ? {
                    id: editedEmployee.workstation.id
                  } : null
                };

                // 转换为组件期望的类型
                const savedEmployee: EmployeeWithWorkstation = {
                  ...editedEmployee!,
                  fullName: employeeData.fullName,
                  employeeNo: employeeData.employeeNo,
                  email: employeeData.email || null,
                  phone: employeeData.phone || null,
                  position: employeeData.position,
                  status: employeeData.status,
                  departmentId: employeeData.department.id,
                  workstationId: employeeData.workstation?.id || null
                };
                onSave(savedEmployee);
              } catch (error) {
                console.error('Form validation error:', error);
                alert(error instanceof Error ? error.message : 'Invalid form data');
              }
            }}>
              <div>
                <label className="block text-sm font-medium text-gray-700">姓名</label>
                <input
                  type="text"
                  value={editedEmployee?.fullName}
                  onChange={(e) => onEditedEmployeeChange(editedEmployee ? {...editedEmployee, fullName: e.target.value} : null)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">职位</label>
                <input
                  type="text"
                  value={editedEmployee?.position}
                  onChange={(e) => onEditedEmployeeChange(editedEmployee ? {...editedEmployee, position: e.target.value} : null)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">部门</label>
                <select
                  value={editedEmployee?.department.id}
                  onChange={(e) => {
                    const dept = departments.find(d => d.id === e.target.value);
                    if (dept && editedEmployee) {
                      // 重置工位，因为部门改变了
                      onEditedEmployeeChange({
                        ...editedEmployee,
                        department: dept,
                        departmentId: dept.id,
                        workstation: null
                      });
                    }
                  }}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  {departments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">工位</label>
                <select
                  value={editedEmployee?.workstation?.id || ''}
                  onChange={(e) => {
                    const workstation = editedEmployee?.department.workstations?.find(w => w.id === e.target.value);
                    if (editedEmployee) {
                      onEditedEmployeeChange({
                        ...editedEmployee,
                        workstation: e.target.value ? workstation || null : null,
                        workstationId: e.target.value || null
                      });
                    }
                  }}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="">未分配工位</option>
                  {editedEmployee?.department.workstations?.map(workstation => {
                    const isCurrentWorkstation = workstation.id === editedEmployee.workstation?.id;
                    const isOccupied = workstation.status === 'occupied' && !isCurrentWorkstation;
                    const isMaintenance = workstation.status === 'maintenance';
                    
                    return (
                      <option 
                        key={workstation.id} 
                        value={workstation.id}
                        disabled={isOccupied || isMaintenance}
                        className={isOccupied || isMaintenance ? 'text-gray-400' : ''}
                      >
                        {workstation.code} - {
                          isCurrentWorkstation ? '当前工位' :
                          workstation.status === 'vacant' ? '空闲' :
                          workstation.status === 'occupied' ? '已占用' :
                          workstation.status === 'maintenance' ? '维护中' : '未知状态'
                        }
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">状态</label>
                <select
                  value={editedEmployee?.status}
                  onChange={(e) => onEditedEmployeeChange(editedEmployee ? {...editedEmployee, status: e.target.value as EmploymentStatus} : null)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="active">在岗</option>
                  <option value="inactive">离职</option>
                  <option value="leave">请假</option>
                </select>
              </div>

              {/* 分配电脑 */}
              <div>
                <label className="block text-sm font-medium text-gray-700">分配电脑</label>
                {loadingDevices ? (
                  <div className="mt-1 text-sm text-gray-500">加载设备中...</div>
                ) : (
                  <div className="mt-1 space-y-2">
                    {/* 当前分配的电脑 */}
                    {editedEmployee?.computers && editedEmployee.computers.length > 0 && (
                      <div className="space-y-2">
                        {editedEmployee.computers.map((computer, index) => (
                          <div key={computer.id || index} className="flex items-center justify-between bg-blue-50 p-2 rounded-md">
                            <div className="text-sm">
                              <div className="font-medium">{computer.assetTag}</div>
                              <div className="text-gray-600">{computer.manufacturer} {computer.model}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                if (editedEmployee) {
                                  const newComputers = editedEmployee.computers?.filter((_, i) => i !== index) || [];
                                  onEditedEmployeeChange({
                                    ...editedEmployee,
                                    computers: newComputers
                                  });
                                }
                              }}
                              className="text-red-500 hover:text-red-700"
                            >
                              移除
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* 添加电脑选择器 */}
                    <select
                      onChange={(e) => {
                        if (e.target.value && editedEmployee) {
                          const computer = availableComputers.find(c => c.id === e.target.value);
                          if (computer) {
                            const currentComputers = editedEmployee.computers || [];
                            const isAlreadyAssigned = currentComputers.some(c => c.id === computer.id);
                            if (!isAlreadyAssigned) {
                              onEditedEmployeeChange({
                                ...editedEmployee,
                                computers: [...currentComputers, computer]
                              });
                            }
                          }
                          e.target.value = ''; // 重置选择器
                        }
                      }}
                      className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">选择要分配的电脑...</option>
                      {availableComputers
                        .filter(computer => {
                          // 过滤掉已分配给当前员工的电脑，以及已分配给其他员工且不是库存状态的电脑
                          const isAssignedToCurrent = editedEmployee?.computers?.some(c => c.id === computer.id);
                          const isAvailable = computer.status === 'stock' || computer.assigneeId === editedEmployee?.id || !computer.assigneeId;
                          return !isAssignedToCurrent && isAvailable;
                        })
                        .map(computer => (
                          <option key={computer.id} value={computer.id}>
                            {computer.assetTag} - {computer.manufacturer} {computer.model} 
                            ({computer.status === 'stock' ? '库存' : computer.assigneeId ? '已分配' : '未分配'})
                          </option>
                        ))}
                    </select>
                  </div>
                )}
              </div>

              {/* 分配显示器 */}
              <div>
                <label className="block text-sm font-medium text-gray-700">分配显示器</label>
                {loadingDevices ? (
                  <div className="mt-1 text-sm text-gray-500">加载设备中...</div>
                ) : (
                  <div className="mt-1 space-y-2">
                    {/* 当前分配的显示器 */}
                    {editedEmployee?.monitors && editedEmployee.monitors.length > 0 && (
                      <div className="space-y-2">
                        {editedEmployee.monitors.map((monitor, index) => (
                          <div key={monitor.id || index} className="flex items-center justify-between bg-green-50 p-2 rounded-md">
                            <div className="text-sm">
                              <div className="font-medium">{monitor.assetTag}</div>
                              <div className="text-gray-600">
                                {monitor.manufacturer} {monitor.model} 
                                {monitor.sizeInch && ` - ${monitor.sizeInch}"`}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                if (editedEmployee) {
                                  const newMonitors = editedEmployee.monitors?.filter((_, i) => i !== index) || [];
                                  onEditedEmployeeChange({
                                    ...editedEmployee,
                                    monitors: newMonitors
                                  });
                                }
                              }}
                              className="text-red-500 hover:text-red-700"
                            >
                              移除
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* 添加显示器选择器 */}
                    <select
                      onChange={(e) => {
                        if (e.target.value && editedEmployee) {
                          const monitor = availableMonitors.find(m => m.id === e.target.value);
                          if (monitor) {
                            const currentMonitors = editedEmployee.monitors || [];
                            const isAlreadyAssigned = currentMonitors.some(m => m.id === monitor.id);
                            if (!isAlreadyAssigned) {
                              onEditedEmployeeChange({
                                ...editedEmployee,
                                monitors: [...currentMonitors, monitor]
                              });
                            }
                          }
                          e.target.value = ''; // 重置选择器
                        }
                      }}
                      className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">选择要分配的显示器...</option>
                      {availableMonitors
                        .filter(monitor => {
                          // 过滤掉已分配给当前员工的显示器，以及已分配给其他员工且不是库存状态的显示器
                          const isAssignedToCurrent = editedEmployee?.monitors?.some(m => m.id === monitor.id);
                          const isAvailable = monitor.status === 'stock' || monitor.assigneeId === editedEmployee?.id || !monitor.assigneeId;
                          return !isAssignedToCurrent && isAvailable;
                        })
                        .map(monitor => (
                          <option key={monitor.id} value={monitor.id}>
                            {monitor.assetTag} - {monitor.manufacturer} {monitor.model}
                            {monitor.sizeInch && ` (${monitor.sizeInch}")`}
                            ({monitor.status === 'stock' ? '库存' : monitor.assigneeId ? '已分配' : '未分配'})
                          </option>
                        ))}
                    </select>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                >
                  保存
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">姓名</label>
                <div className="mt-1 text-sm text-gray-900">{employee.fullName}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">职位</label>
                <div className="mt-1 text-sm text-gray-900">{employee.position}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">部门</label>
                <div className="mt-1 text-sm text-gray-900">{employee.department.name}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">工位</label>
                <div className="mt-1 text-sm text-gray-900">
                  {employee.workstation ? employee.workstation.code : '未分配工位'}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">状态</label>
                <div className="mt-1 text-sm text-gray-900">
                  {employee.status === 'active' ? '在岗' :
                   employee.status === 'inactive' ? '离职' :
                   employee.status === 'leave' ? '请假' : '未知'}
                </div>
              </div>
              
              {/* 电脑设备信息 */}
              <div>
                <label className="block text-sm font-medium text-gray-700">分配电脑</label>
                <div className="mt-1">
                  {employee.computers && employee.computers.length > 0 ? (
                    <div className="space-y-2">
                      {employee.computers.map((computer, index) => (
                        <div key={computer.id || index} className="bg-gray-50 p-3 rounded-md text-sm">
                          <div className="font-medium text-gray-900">
                            {computer.manufacturer} {computer.model}
                          </div>
                          <div className="text-gray-600 mt-1">
                            <div>资产编号: {computer.assetTag}</div>
                            {computer.hostname && <div>主机名: {computer.hostname}</div>}
                            {computer.cpu && <div>CPU: {computer.cpu}</div>}
                            {computer.ramGB && <div>内存: {computer.ramGB}GB</div>}
                            {computer.storageGB && <div>存储: {computer.storageGB}GB</div>}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">未分配电脑</div>
                  )}
                </div>
              </div>

              {/* 显示器设备信息 */}
              <div>
                <label className="block text-sm font-medium text-gray-700">分配显示器</label>
                <div className="mt-1">
                  {employee.monitors && employee.monitors.length > 0 ? (
                    <div className="space-y-2">
                      {employee.monitors.map((monitor, index) => (
                        <div key={monitor.id || index} className="bg-gray-50 p-3 rounded-md text-sm">
                          <div className="font-medium text-gray-900">
                            {monitor.manufacturer} {monitor.model}
                          </div>
                          <div className="text-gray-600 mt-1">
                            <div>资产编号: {monitor.assetTag}</div>
                            {monitor.sizeInch && <div>尺寸: {monitor.sizeInch}"</div>}
                            {monitor.resolution && <div>分辨率: {monitor.resolution}</div>}
                            <div>类型: {
                              monitor.monitorType === 'desktop' ? '台式显示器' :
                              monitor.monitorType === 'laptop' ? '笔记本内置' :
                              monitor.monitorType === 'portable' ? '便携显示器' :
                              monitor.monitorType === 'ultrawide' ? '超宽显示器' : '未知'
                            }</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">未分配显示器</div>
                  )}
                </div>
              </div>
              <div className="flex justify-end mt-6">
                <button
                  onClick={onEdit}
                  className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                >
                  编辑
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
