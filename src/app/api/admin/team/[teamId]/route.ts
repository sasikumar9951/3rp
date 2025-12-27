import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { teamSchema } from '@/lib/validations/teams';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ teamId: string }> }
) {
  try {
    const { teamId } = await params;

    if (!teamId) {
      return NextResponse.json(
        { error: 'Team ID is required' },
        { status: 400 }
      );
    }

    // Check if team member exists
    const existingTeamMember = await prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!existingTeamMember) {
      return NextResponse.json(
        { error: 'Team member not found' },
        { status: 404 }
      );
    }

    // Delete the team member
    await prisma.team.delete({
      where: { id: teamId },
    });

    return NextResponse.json(
      { message: 'Team member deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting team member:', error);
    return NextResponse.json(
      { error: 'Failed to delete team member' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ teamId: string }> }
) {
  try {
    const { teamId } = await params;
    const body = await request.json();

    if (!teamId) {
      return NextResponse.json(
        { error: 'Team ID is required' },
        { status: 400 }
      );
    }

    // Validate the request body
    const validate = teamSchema.safeParse(body);

    if (!validate.success) {
      console.error("Validation error:", validate.error);
      return NextResponse.json(
        { message: "Invalid data", errors: validate.error.format() },
        { status: 400 }
      );
    }

    const parsedData = validate.data;

    // Check if team member exists
    const existingTeamMember = await prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!existingTeamMember) {
      return NextResponse.json(
        { error: 'Team member not found' },
        { status: 404 }
      );
    }

    // Update the team member
    const updatedTeamMember = await prisma.team.update({
      where: { id: teamId },
      data: parsedData,
    });

    console.log("Team member updated successfully:", updatedTeamMember);

    return NextResponse.json(
      { message: 'Team member updated successfully', team: updatedTeamMember },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating team member:', error);
    return NextResponse.json(
      { error: 'Failed to update team member' },
      { status: 500 }
    );
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ teamId: string }> }
) {
  try {
    const { teamId } = await params;

    if (!teamId) {
      return NextResponse.json(
        { error: 'Team ID is required' },
        { status: 400 }
      );
    }

    const teamMember = await prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!teamMember) {
      return NextResponse.json(
        { error: 'Team member not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ team: teamMember }, { status: 200 });
  } catch (error) {
    console.error('Error fetching team member:', error);
    return NextResponse.json(
      { error: 'Failed to fetch team member' },
      { status: 500 }
    );
  }
}
