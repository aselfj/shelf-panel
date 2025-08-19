import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { EmploymentStatus } from '@/lib/types';

export async function POST(req: NextRequest) {
  console.log('POST /api/employees - Starting...');
  try {
    if (!prisma) {
      throw new Error('Database client is not initialized');
    }

    // 测试数据库连接
    await prisma.$connect();
    console.log('Database connection established');

    const data = await req.json();
    console.log('Received data:', data);
    
    // 验证必填字段
    if (!data.fullName || !data.position || !data.departmentId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // 创建新员工
    const employee = await prisma.employee.create({
      data: {
        employeeNo: data.employeeNo || `EMP${Date.now()}`,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        position: data.position,
        status: data.status || 'active',
        departmentId: data.departmentId,
        ...(data.workstation?.id && {
          workstation: {
            connect: { id: data.workstation.id }
          }
        })
      },
      include: {
        department: true,
        workstation: true,
        computers: true,
        monitors: true,
      }
    });

    // 如果分配了工位，更新工位状态
    if (data.workstation?.id) {
      await prisma.workstation.update({
        where: { id: data.workstation.id },
        data: { status: 'occupied' }
      });
    }

    return NextResponse.json(employee);
  } catch (error: any) {
    console.error('Error in /api/employees:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to create employee',
        details: error.message || 'Unknown error',
        code: error.code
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
