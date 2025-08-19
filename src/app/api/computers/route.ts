import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

    const [computers, total] = await Promise.all([
      prisma.computer.findMany({
        include: {
          assignee: true,
          workstation: true,
          department: true
        },
        orderBy: {
          assetTag: 'asc'
        },
        skip: offset,
        take: limit,
      }),
      prisma.computer.count()
    ]);

    return NextResponse.json({
      computers,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    });
  } catch (error) {
    console.error('Error fetching computers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch computers' },
      { status: 500 }
    );
  }
}
