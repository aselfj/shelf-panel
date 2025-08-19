import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { Department, Workstation, Employee, WorkstationStatus, EmploymentStatus } from '@/lib/types';

export async function GET() {
  console.log('GET /api/departments - Starting...');
  try {
    if (!prisma) {
      throw new Error('Prisma client is not initialized');
    }

    // 测试数据库连接
    await prisma.$connect();
    console.log('Database connection established');

    console.log('Fetching departments from database...');
    const deps = await prisma.department.findMany({
      include: {
        workstations: {
          include: {
            employee: true,
          }
        },
        employees: {
          include: {
            workstation: true,
          }
        },
      },
    });

    // 格式化数据以避免循环引用
    // 将 Prisma 数据转换为前端安全的格式
    const departments = deps.map(d => {
      // 处理部门基本信息
      const department = {
        id: d.id,
        name: d.name,
        code: d.code,
        x: d.x,
        y: d.y,
        width: d.width,
        height: d.height,
        createdAt: d.createdAt.toISOString(),
        updatedAt: d.updatedAt.toISOString(),
        workstations: [] as any[],  // 临时数组，稍后填充
        employees: [] as any[]       // 临时数组，稍后填充
      };

      // 处理工位信息
      const workstations = d.workstations.map(w => {
        const workstation = {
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
            name: w.employee.fullName,
            position: w.employee.position,
            status: w.employee.status as EmploymentStatus,
            departmentId: w.employee.departmentId,
            workstationId: w.id,
            createdAt: w.employee.createdAt.toISOString(),
            updatedAt: w.employee.updatedAt.toISOString()
          } : null
        };
        return workstation;
      });

      // 处理员工信息
      const employees = d.employees.map(e => {
        const employee = {
          id: e.id,
          name: e.fullName,
          position: e.position,
          status: e.status as EmploymentStatus,
          departmentId: e.departmentId,
          createdAt: e.createdAt.toISOString(),
          updatedAt: e.updatedAt.toISOString(),
          department: {
            id: d.id,
            name: d.name
          },
          workstation: e.workstation ? {
            id: e.workstation.id,
            code: e.workstation.code,
            status: e.workstation.status as WorkstationStatus,
            departmentId: e.workstation.departmentId
          } : null
        };
        return employee;
      });

      // 更新部门的工位和员工列表
      department.workstations = workstations;
      department.employees = employees;

      return department;
    });

    console.log(`Successfully fetched ${departments.length} departments`);
    return NextResponse.json({ departments });
  } catch (error) {
    console.error('Error in /api/departments:', error);
    
    // 确保返回正确的 JSON 响应
    return NextResponse.json(
      { 
        error: 'Failed to fetch departments',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
}

// 创建一个示例部门
export async function POST() {
  try {
    const department = await prisma.department.create({
      data: {
        name: 'BOSS办公室',
        code: 'B',
        x: -300,
        y: -200,
        width: 160,
        height: 100,
        // 同时创建工位
        workstations: {
          create: [
            {
              code: 'B1',
              status: 'vacant'
            },
            {
              code: 'B2',
              status: 'vacant'
            }
          ]
        }
      },
      include: {
        workstations: true,
        employees: true,
      },
    });

    return NextResponse.json(department);
  } catch (error) {
    console.error('Error creating department:', error);
    return NextResponse.json({ error: 'Failed to create department' }, { status: 500 });
  }
}
