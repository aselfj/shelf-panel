import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { EmploymentStatus } from '@/lib/types';

type UpdateEmployeeData = {
  id: string;
  fullName: string;
  employeeNo: string;
  email?: string;
  phone?: string;
  position: string;
  status: EmploymentStatus;
  department: { id: string };
  workstation: { id: string } | null;
};

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const employeeData: UpdateEmployeeData = await request.json();
    const { id } = params;

    // 如果有工位变更，需要先处理原工位
    if (employeeData.workstation) {
      // 先找到员工当前的工位
      const currentEmployee = await prisma.employee.findUnique({
        where: { id },
        include: { workstation: true }
      });

      // 如果员工当前有工位，将其状态设置为空闲
      if (currentEmployee?.workstation) {
        await prisma.workstation.update({
          where: { id: currentEmployee.workstation.id },
          data: { status: 'vacant' }
        });
      }

      // 更新新工位的状态
      await prisma.workstation.update({
        where: { id: employeeData.workstation.id },
        data: { status: 'occupied' }
      });
    } else {
      // 如果员工要取消工位分配，找到其当前工位并将状态设置为空闲
      const currentEmployee = await prisma.employee.findUnique({
        where: { id },
        include: { workstation: true }
      });

      if (currentEmployee?.workstation) {
        await prisma.workstation.update({
          where: { id: currentEmployee.workstation.id },
          data: { status: 'vacant' }
        });
      }
    }

    // 更新员工信息
    const updatedEmployee = await prisma.employee.update({
      where: { id },
      data: {
        fullName: employeeData.fullName,
        employeeNo: employeeData.employeeNo,
        email: employeeData.email,
        phone: employeeData.phone,
        position: employeeData.position,
        status: employeeData.status,
        departmentId: employeeData.department.id,
        workstationId: employeeData.workstation?.id || null  // 更新工位关联
      },
      include: {
        department: {
          include: {
            workstations: true
          }
        },
        workstation: true
      }
    });

    return NextResponse.json(updatedEmployee);
  } catch (error) {
    console.error('Error updating employee:', error);
    return NextResponse.json(
      { error: 'Error updating employee' },
      { status: 500 }
    );
  }
}
