import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db'; 
import { integrationSchema } from '@/lib/validations/integrations';


export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const totalCount = await prisma.integration.count();
    const totalPages = Math.ceil(totalCount / limit);

    const integrations = await prisma.integration.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });

    return NextResponse.json({
      integrations,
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
      { error: 'Failed to fetch integrations' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const validate = integrationSchema.safeParse(body);

        if(!validate.success){
            console.error("Validation error:", validate.error);
            return NextResponse.json(
                {  message: "Invalid data", errors: validate.error.format() }, { status: 400}
            )
        }

        const parsedData = validate.data;

        const integration = await prisma.integration.create({
            data: parsedData,
        });

        console.log("Integration created successfully:", integration);
        
        return NextResponse.json({"message": "Integration created successfully", integration}, { status: 201 });

    } catch (error) {
        console.error("Error creating integration:", error);
        return NextResponse.json(
            { error: "Failed to create integration" },
            { status: 500 }
        );
    }
}
