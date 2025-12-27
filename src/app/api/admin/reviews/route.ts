import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db'; 
import { reviewSchema } from '@/lib/validations/reviews';


export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const totalCount = await prisma.review.count();
    const totalPages = Math.ceil(totalCount / limit);

    const reviews = await prisma.review.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });

    return NextResponse.json({
      reviews,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const validate = reviewSchema.safeParse(body);

        if(!validate.success){
            console.error("Validation error:", validate.error);
            return NextResponse.json(
                {  message: "Invalid data", errors: validate.error.format() }, { status: 400}
            )
        }

        const parsedData = validate.data;

        const review = await prisma.review.create({
            data: parsedData,
        });

        console.log("Review created successfully:", review);
        
        return NextResponse.json({"message": "Review created successfully", review}, { status: 201 });

    } catch (error) {
        console.error("Error creating review:", error);
        return NextResponse.json(
            { error: "Failed to create review" },
            { status: 500 }
        );
    }
}
