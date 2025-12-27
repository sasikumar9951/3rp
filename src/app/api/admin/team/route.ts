import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db'; 
import { teamSchema } from '@/lib/validations/teams';


export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const totalCount = await prisma.team.count();
    const totalPages = Math.ceil(totalCount / limit);

    const teams = await prisma.team.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });

    return NextResponse.json({
      teams,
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
      { error: 'Failed to fetch teams' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const validate = teamSchema.safeParse(body);

        if(!validate.success){
            console.error("Validation error:", validate.error);
            return NextResponse.json(
                {  message: "Invalid data", errors: validate.error.format() }, { status: 400}
            )
        }

        const parsedData = validate.data;

        const team = await prisma.team.create({
            data: parsedData,
        });

        console.log("Team member created successfully:", team);
        
        return NextResponse.json({"message": "Team member created successfully", team}, { status: 201 });

    } catch (error) {
        console.error("Error creating team member:", error);
        return NextResponse.json(
            { error: "Failed to create team member" },
            { status: 500 }
        );
    }
}
