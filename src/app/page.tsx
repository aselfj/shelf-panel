import Image from "next/image";
import Link from "next/link";
import { prisma } from '../lib/db';
import { Department, BaseDepartment, Employee, Workstation, WorkstationStatus, EmploymentStatus } from "../lib/types";
import { DepartmentStats } from "@/components/DepartmentStats";

// 服务器端数据获取
async function getData(): Promise<{ departments: Department[] }> {
  console.log('getData: Starting...');
  if (!prisma) {
    throw new Error('Prisma client is not initialized');
  }

  // 测试数据库连接
  await prisma.$connect();
  console.log('getData: Database connection established');

  const deps = await prisma.department.findMany({
    include: {
      workstations: {
        include: {
          employee: {
            include: {
              computers: true,
              monitors: true,
            }
          },
        }
      },
      employees: {
        include: {
          workstation: true,
          computers: true,
          monitors: true,
        }
      },
    },
  });

  // 创建没有循环引用的数据结构
  const departments = deps.map(d => {
    // 处理部门基本信息
    const department = {
      id: d.id,
      name: d.name,
      code: d.code,
      x: d.x ?? 0,  // 处理 null 值，默认为 0
      y: d.y ?? 0,  // 处理 null 值，默认为 0
      width: d.width ?? 120,  // 处理 null 值，默认为 120
      height: d.height ?? 80,  // 处理 null 值，默认为 80
      createdAt: d.createdAt.toISOString(),
      updatedAt: d.updatedAt.toISOString(),
      workstations: [] as any[],  // 临时数组，稍后填充
      employees: [] as any[]       // 临时数组，稍后填充
    };

    // 处理工位信息
    const workstations = d.workstations.map(w => ({
      id: w.id,
      code: w.code,
      status: w.status as WorkstationStatus,
      departmentId: w.departmentId,
      createdAt: w.createdAt.toISOString(),
      updatedAt: w.updatedAt.toISOString(),
      department: {
        id: d.id,
        name: d.name
      },
      employee: w.employee ? {
        id: w.employee.id,
        employeeNo: w.employee.employeeNo,
        fullName: w.employee.fullName,
        email: w.employee.email,
        phone: w.employee.phone,
        position: w.employee.position,
        status: w.employee.status as EmploymentStatus,
        departmentId: w.employee.departmentId,
        workstationId: w.id,
        createdAt: w.employee.createdAt.toISOString(),
        updatedAt: w.employee.updatedAt.toISOString(),
        computers: w.employee.computers ? w.employee.computers.map(c => ({
          id: c.id,
          assetTag: c.assetTag,
          serialNo: c.serialNo,
          manufacturer: c.manufacturer,
          model: c.model,
          hostname: c.hostname,
          osName: c.osName,
          osVersion: c.osVersion,
          cpu: c.cpu,
          ramGB: c.ramGB,
          storageGB: c.storageGB,
          status: c.status,
          assigneeId: c.assigneeId,
          workstationId: c.workstationId,
          departmentId: c.departmentId,
          createdAt: c.createdAt.toISOString(),
          updatedAt: c.updatedAt.toISOString()
        })) : [],
        monitors: w.employee.monitors ? w.employee.monitors.map(m => ({
          id: m.id,
          assetTag: m.assetTag,
          serialNo: m.serialNo,
          manufacturer: m.manufacturer,
          model: m.model,
          sizeInch: m.sizeInch,
          resolution: m.resolution,
          monitorType: m.monitorType,
          status: m.status,
          assigneeId: m.assigneeId,
          workstationId: m.workstationId,
          departmentId: m.departmentId,
          computerId: m.computerId,
          createdAt: m.createdAt.toISOString(),
          updatedAt: m.updatedAt.toISOString()
        })) : []
      } : null
    }));

    // 处理员工信息
    const employees = d.employees.map(e => ({
      id: e.id,
      employeeNo: e.employeeNo,
      fullName: e.fullName,
      email: e.email,
      phone: e.phone,
      position: e.position,
      status: e.status as EmploymentStatus,
      departmentId: e.departmentId,
      workstationId: e.workstationId,
      createdAt: e.createdAt.toISOString(),
      updatedAt: e.updatedAt.toISOString(),
      computers: e.computers ? e.computers.map(c => ({
        id: c.id,
        assetTag: c.assetTag,
        serialNo: c.serialNo,
        manufacturer: c.manufacturer,
        model: c.model,
        hostname: c.hostname,
        osName: c.osName,
        osVersion: c.osVersion,
        cpu: c.cpu,
        ramGB: c.ramGB,
        storageGB: c.storageGB,
        status: c.status,
        assigneeId: c.assigneeId,
        workstationId: c.workstationId,
        departmentId: c.departmentId,
        createdAt: c.createdAt.toISOString(),
        updatedAt: c.updatedAt.toISOString()
      })) : [],
      monitors: e.monitors ? e.monitors.map(m => ({
        id: m.id,
        assetTag: m.assetTag,
        serialNo: m.serialNo,
        manufacturer: m.manufacturer,
        model: m.model,
        sizeInch: m.sizeInch,
        resolution: m.resolution,
        monitorType: m.monitorType,
        status: m.status,
        assigneeId: m.assigneeId,
        workstationId: m.workstationId,
        departmentId: m.departmentId,
        computerId: m.computerId,
        createdAt: m.createdAt.toISOString(),
        updatedAt: m.updatedAt.toISOString()
      })) : [],
      department: {
        id: d.id,
        name: d.name
      },
      workstation: e.workstation ? {
        id: e.workstation.id,
        code: e.workstation.code,
        status: e.workstation.status as WorkstationStatus,
        departmentId: e.workstation.departmentId,
        createdAt: e.workstation.createdAt.toISOString(),
        updatedAt: e.workstation.updatedAt.toISOString()
      } : null
    }));

    // 更新部门的工位和员工列表
    department.workstations = workstations || [];
    department.employees = employees || [];
    
    // 验证数据结构
    if (!department.name || !Array.isArray(department.workstations) || !Array.isArray(department.employees)) {
      console.warn('Invalid department data:', department);
    }
    
    return department;
  });

  console.log(`getData: Successfully processed ${departments.length} departments`);
  return { departments };
}

export default async function Home() {
  try {
    console.log('Home: Starting to fetch data...');
    const { departments } = await getData();
    
    // 验证数据结构
    if (!departments || !Array.isArray(departments)) {
      console.error('Home: Invalid departments data structure:', departments);
      return (
        <div className="p-4 text-red-500">
          Error: Invalid data structure. Please check server logs.
        </div>
      );
    }

    // 验证每个部门的数据
    const validDepartments = departments.map(dept => {
      if (!dept || typeof dept !== 'object') {
        console.error('Home: Invalid department object:', dept);
        return null;
      }

      // 构造基础部门数据
      const baseDept: BaseDepartment = {
        id: dept.id || `temp-${Math.random()}`,
        name: dept.name || 'Unnamed Department',
        code: dept.code || 'NA',
        x: dept.x ?? 0,
        y: dept.y ?? 0,
        width: dept.width ?? 100,
        height: dept.height ?? 100,
        createdAt: dept.createdAt || new Date().toISOString(),
        updatedAt: dept.updatedAt || new Date().toISOString()
      };

      // 处理关联数据
      const validDept: Department = {
        ...baseDept,
        workstations: Array.isArray(dept.workstations) 
          ? dept.workstations.map(w => ({
              ...w,
              department: undefined as any // 避免循环引用
            }))
          : [],
        employees: Array.isArray(dept.employees)
          ? dept.employees.map(e => ({
              ...e,
              department: undefined as any // 避免循环引用
            }))
          : []
      };

      console.log(`Home: Processed department ${validDept.name} with ${(validDept.workstations || []).length} workstations and ${(validDept.employees || []).length} employees`);
      return validDept as Department;
    }).filter((dept): dept is Department => dept !== null);

    // 最终验证
    if (validDepartments.length === 0) {
      console.error('Home: No valid departments found');
      return (
        <div className="p-4 text-red-500">
          Error: No valid departments found. Please check server logs.
        </div>
      );
    }

    console.log(`Home: Rendering with ${validDepartments.length} valid departments`);
    return (
      <div className="min-h-screen bg-gray-50">
        <DepartmentStats initialDepartments={validDepartments} />
      </div>
    );
  } catch (error) {
    console.error('Error in Home component:', error);
    return <div>Error loading data. Please try again later.</div>;
  }
}
