import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, company, role, dietaryPreferences } = body;

    if (!name || !email) {
      return Response.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const attendee = await prisma.attendee.create({
      data: {
        name,
        email,
        company: company || null,
        role: role || null,
        dietaryPreferences: dietaryPreferences || null,
      },
    });

    revalidatePath("/admin");
    
    return Response.json(attendee, { status: 201 });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Could not create attendee." },
      { status: 500 }
    );
  }
}