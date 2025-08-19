import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../generated/prisma';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const departmentId = searchParams.get('departmentId') || '';

    const where: any = {};

    // 搜索条件
    if (search) {
      where.OR = [
        { assetTag: { contains: search, mode: 'insensitive' } },
        { manufacturer: { contains: search, mode: 'insensitive' } },
        { model: { contains: search, mode: 'insensitive' } },
        { serialNo: { contains: search, mode: 'insensitive' } },
        { assignee: { fullName: { contains: search, mode: 'insensitive' } } }
      ];
    }

    // 状态过滤
    if (status) {
      where.status = status;
    }

    // 部门过滤
    if (departmentId) {
      where.departmentId = departmentId;
    }

    const [monitors, total] = await Promise.all([
      prisma.monitor.findMany({
        where,
        include: {
          assignee: {
            select: {
              id: true,
              employeeNo: true,
              fullName: true,
              position: true,
              email: true,
              phone: true
            }
          },
          department: {
            select: {
              id: true,
              name: true,
              code: true
            }
          },
          workstation: {
            select: {
              id: true,
              code: true,
              floor: true,
              area: true
            }
          },
          computer: {
            select: {
              id: true,
              assetTag: true,
              manufacturer: true,
              model: true,
              hostname: true
            }
          }
        },
        orderBy: [
          { status: 'asc' },
          { assetTag: 'asc' }
        ],
        skip: offset,
        take: limit,
      }),
      prisma.monitor.count({ where })
    ]);

    return NextResponse.json({
      monitors,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    });

  } catch (error) {
    console.error('获取显示器列表失败:', error);
    return NextResponse.json(
      { error: '获取显示器列表失败' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const monitor = await prisma.monitor.create({
      data: {
        assetTag: body.assetTag,
        serialNo: body.serialNo,
        manufacturer: body.manufacturer,
        model: body.model,
        sizeInch: body.sizeInch,
        resolution: body.resolution,
        monitorType: body.monitorType || 'desktop',
        status: body.status || 'stock',
        assigneeId: body.assigneeId,
        workstationId: body.workstationId,
        departmentId: body.departmentId,
        computerId: body.computerId
      },
      include: {
        assignee: {
          select: {
            id: true,
            employeeNo: true,
            fullName: true,
            position: true
          }
        },
        department: {
          select: {
            id: true,
            name: true,
            code: true
          }
        },
        workstation: {
          select: {
            id: true,
            code: true
          }
        },
        computer: {
          select: {
            id: true,
            assetTag: true,
            manufacturer: true,
            model: true
          }
        }
      }
    });

    return NextResponse.json(monitor);

  } catch (error) {
    console.error('创建显示器失败:', error);
    return NextResponse.json(
      { error: '创建显示器失败' },
      { status: 500 }
    );
  }
}
