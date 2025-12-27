import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db'; 
import { productSchema } from '@/lib/validations/products';


export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const totalCount = await prisma.product.count();
    const totalPages = Math.ceil(totalCount / limit);

    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });

    return NextResponse.json({
      products,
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
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const validate = productSchema.safeParse(body);

        if(!validate.success){
            console.error("Validation error:", validate.error);
            return NextResponse.json(
                {  message: "Invalid file" }, { status: 400}
            )
        }

        const parsedData = validate.data;

        const existsproduct = await prisma.product.findUnique({
            where: { productId: parsedData.productId },
        });

        if (existsproduct) {
            return NextResponse.json(
                { message: "product with this ID already exists" },
                { status: 400 }
            );
        }

        const product = await prisma.product.create({
            data: {
                ...parsedData,
                images: parsedData.images?.filter(Boolean) as string[],
            },
        });

        console.log("product created successfully:", product);
        
        return NextResponse.json({"message": "product created successfully", product}, { status: 201 });

    } catch (error) {
        console.error("Error creating product:", error);
        return NextResponse.json(
            { error: "Failed to create product" },
            { status: 500 }
        );
    }
}
