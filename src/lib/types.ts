// 基础类型
export type BaseEntity = {
  id: string;
  createdAt: string;
  updatedAt: string;
};

// 基础部门类型
export type BaseDepartment = BaseEntity & {
  name: string;
  code: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

// 状态类型
export type EmploymentStatus = 'active' | 'inactive' | 'leave';
export type WorkstationStatus = 'occupied' | 'vacant' | 'maintenance';
export type DeviceStatus = 'active' | 'stock' | 'repair' | 'retired';
export type MonitorType = 'desktop' | 'laptop' | 'portable' | 'ultrawide';

// 基础工位类型
export type BaseWorkstation = BaseEntity & {
  code: string;
  floor?: string | null;
  area?: string | null;
  status: WorkstationStatus;
  departmentId?: string | null;
};

// 基础员工类型
export type BaseEmployee = BaseEntity & {
  employeeNo: string;
  fullName: string;
  email?: string | null;
  phone?: string | null;
  position: string;
  status: EmploymentStatus;
  departmentId?: string | null;
  workstationId?: string | null;
};

// 基础计算机类型
export type BaseComputer = BaseEntity & {
  assetTag: string;
  serialNo?: string | null;
  manufacturer?: string | null;
  model?: string | null;
  hostname?: string | null;
  osName?: string | null;
  osVersion?: string | null;
  cpu?: string | null;
  ramGB?: number | null;
  storageGB?: number | null;
  status: DeviceStatus;
  assigneeId?: string | null;
  workstationId?: string | null;
  departmentId?: string | null;
};

// 基础显示器类型
export type BaseMonitor = BaseEntity & {
  assetTag: string;
  serialNo?: string | null;
  manufacturer?: string | null;
  model?: string | null;
  sizeInch?: number | null;
  resolution?: string | null;
  monitorType: MonitorType;
  status: DeviceStatus;
  assigneeId?: string | null;
  workstationId?: string | null;
  departmentId?: string | null;
  computerId?: string | null;
};

// 部门引用类型（用于关联）
export type DepartmentRef = {
  id: string;
  name: string;
  code: string;
};

// 完整的工位类型
export type Workstation = BaseWorkstation & {
  department?: DepartmentRef | null;
  employee?: BaseEmployee | null;
  computers?: BaseComputer[];
  monitors?: BaseMonitor[];
};

// 完整的员工类型
export type Employee = BaseEmployee & {
  department?: DepartmentRef | null;
  workstation?: BaseWorkstation | null;
  computers?: BaseComputer[];
  monitors?: BaseMonitor[];
};

// 完整的计算机类型
export type Computer = BaseComputer & {
  assignee?: BaseEmployee | null;
  workstation?: BaseWorkstation | null;
  department?: DepartmentRef | null;
  monitors?: BaseMonitor[];
};

// 完整的显示器类型
export type Monitor = BaseMonitor & {
  assignee?: BaseEmployee | null;
  workstation?: BaseWorkstation | null;
  department?: DepartmentRef | null;
  computer?: BaseComputer | null;
};

// 完整的部门类型
export type Department = BaseDepartment & {
  workstations?: BaseWorkstation[];
  employees?: BaseEmployee[];
  computers?: BaseComputer[];
  monitors?: BaseMonitor[];
};

// UI 组件使用的类型
export type EmployeeWithWorkstation = BaseEmployee & {
  department: Department;
  workstation?: BaseWorkstation | null;
  computers?: BaseComputer[];
  monitors?: BaseMonitor[];
};

// 类型转换工具函数
export function toEmployeeWithWorkstation(
  employee: Employee | BaseEmployee,
  departments: Department[]
): EmployeeWithWorkstation {
  const department = departments.find(d => d.id === employee.departmentId);
  if (!department) {
    throw new Error(`Department not found for employee ${employee.id}`);
  }

  // 查找工位
  const workstation = department.workstations?.find(
    w => w.id === (employee as any).workstationId
  );

  return {
    ...employee,
    department,
    workstation: workstation || null,
    computers: (employee as any).computers || [],
    monitors: (employee as any).monitors || []
  };
}

// API 调用时使用的简化类型，避免循环引用
export type ApiDepartment = {
  id: string;
  name: string;
};

export type ApiWorkstation = {
  id: string;
  code: string;
  status: WorkstationStatus;
  departmentId: string;
};

export type ApiEmployee = {
  id: string;
  name: string;
  position: string;
  status: EmploymentStatus;
  workstation: ApiWorkstation | null;
  department: ApiDepartment;
  departmentId: string;
};
