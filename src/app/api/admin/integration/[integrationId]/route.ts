import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { integrationSchema } from '@/lib/validations/integrations';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ integrationId: string }> }
) {
  try {
    const { integrationId } = await params;

    if (!integrationId) {
      return NextResponse.json(
        { error: 'Integration ID is required' },
        { status: 400 }
      );
    }

    // Check if integration exists
    const existingIntegration = await prisma.integration.findUnique({
      where: { id: integrationId },
    });

    if (!existingIntegration) {
      return NextResponse.json(
        { error: 'Integration not found' },
        { status: 404 }
      );
    }

    // Delete the integration
    await prisma.integration.delete({
      where: { id: integrationId },
    });

    return NextResponse.json(
      { message: 'Integration deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting integration:', error);
    return NextResponse.json(
      { error: 'Failed to delete integration' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ integrationId: string }> }
) {
  try {
    const { integrationId } = await params;
    const body = await request.json();

    if (!integrationId) {
      return NextResponse.json(
        { error: 'Integration ID is required' },
        { status: 400 }
      );
    }

    // Validate the request body
    const validate = integrationSchema.safeParse(body);

    if (!validate.success) {
      console.error("Validation error:", validate.error);
      return NextResponse.json(
        { message: "Invalid data", errors: validate.error.format() },
        { status: 400 }
      );
    }

    const parsedData = validate.data;

    // Check if integration exists
    const existingIntegration = await prisma.integration.findUnique({
      where: { id: integrationId },
    });

    if (!existingIntegration) {
      return NextResponse.json(
        { error: 'Integration not found' },
        { status: 404 }
      );
    }

    // Update the integration
    const updatedIntegration = await prisma.integration.update({
      where: { id: integrationId },
      data: parsedData,
    });

    console.log("Integration updated successfully:", updatedIntegration);

    return NextResponse.json(
      { message: 'Integration updated successfully', integration: updatedIntegration },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating integration:', error);
    return NextResponse.json(
      { error: 'Failed to update integration' },
      { status: 500 }
    );
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ integrationId: string }> }
) {
  try {
    const { integrationId } = await params;

    if (!integrationId) {
      return NextResponse.json(
        { error: 'Integration ID is required' },
        { status: 400 }
      );
    }

    const integration = await prisma.integration.findUnique({
      where: { id: integrationId },
    });

    if (!integration) {
      return NextResponse.json(
        { error: 'Integration not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ integration }, { status: 200 });
  } catch (error) {
    console.error('Error fetching integration:', error);
    return NextResponse.json(
      { error: 'Failed to fetch integration' },
      { status: 500 }
    );
  }
}
