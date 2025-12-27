import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db'; 
import { projectSchema } from '@/lib/validations/projects';


export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const totalCount = await prisma.project.count();
    const totalPages = Math.ceil(totalCount / limit);

    const projects = await prisma.project.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });

    return NextResponse.json({
      projects,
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
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const validate = projectSchema.safeParse(body);

        if(!validate.success){
            console.error("Validation error:", validate.error);
            return NextResponse.json(
                {  message: "Invalid file" }, { status: 400}
            )
        }

        const parsedData = validate.data;

        const existsProject = await prisma.project.findUnique({
            where: { projectId: parsedData.projectId },
        });

        if (existsProject) {
            return NextResponse.json(
                { message: "Project with this ID already exists" },
                { status: 400 }
            );
        }

        const project = await prisma.project.create({
            data: parsedData,
        });

        console.log("Project created successfully:", project);
        
        return NextResponse.json({"message": "Project created successfully", project}, { status: 201 });

    } catch (error) {
        console.error("Error creating project:", error);
        return NextResponse.json(
            { error: "Failed to create project" },
            { status: 500 }
        );
    }
}
