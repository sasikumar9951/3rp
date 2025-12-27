import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { productSchema } from '@/lib/validations/products';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params;

    if (!productId) {
      return NextResponse.json(
        { error: 'product ID is required' },
        { status: 400 }
      );
    }

    // Check if product exists
    const existingproduct = await prisma.product.findUnique({
      where: { productId },
    });

    if (!existingproduct) {
      return NextResponse.json(
        { error: 'product not found' },
        { status: 404 }
      );
    }

    // Delete the product
    await prisma.product.delete({
      where: { productId },
    });

    return NextResponse.json(
      { message: 'product deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params;

    // Validate that productId is not empty and is a valid format
    if (!productId || productId.trim() === '') {
      return NextResponse.json(
        { error: 'product ID is required' },
        { status: 400 }
      );
    }

    const body = await request.json();
    
    // Validate the request body using Zod schema
    const validationResult = productSchema.safeParse(body);
    
    if (!validationResult.success) {
      console.error('Validation error:', validationResult.error);
      return NextResponse.json(
        { 
          error: 'Invalid request data',
          details: validationResult.error.format()
        },
        { status: 400 }
      );
    }

    const validatedData = validationResult.data;

    // Check if product exists
    const existingproduct = await prisma.product.findUnique({
      where: { productId },
    });

    if (!existingproduct) {
      return NextResponse.json(
        { error: 'product not found' },
        { status: 404 }
      );
    }

    // Update the product with validated data
    const updatedproduct = await prisma.product.update({
      where: { productId },
      data: {
        ...validatedData,
        images: validatedData.images?.filter(Boolean) as string[],
      },
    });

    return NextResponse.json(
      { message: 'product updated successfully', product: updatedproduct },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating product:', error);
    
    // Check if it's a Prisma error
    if (error instanceof Error) {
      if (error.message.includes('Record to update not found')) {
        return NextResponse.json(
          { error: 'product not found' },
          { status: 404 }
        );
      }
      
      if (error.message.includes('Unique constraint')) {
        return NextResponse.json(
          { error: 'product ID already exists' },
          { status: 409 }
        );
      }
    }
    
    return NextResponse.json(
      { 
        error: 'Failed to update product',
        details: process.env.NODE_ENV === 'development' ? (error as Error).message : undefined
      },
      { status: 500 }
    );
  }
}
