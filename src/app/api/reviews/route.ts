import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // Only fetch reviews where show is true for public display
    const reviews = await prisma.review.findMany({
      where: {
        show: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        rating: true,
        comment: true,
        customerImage: true,
        customerName: true,
        profession: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      reviews,
    });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}
