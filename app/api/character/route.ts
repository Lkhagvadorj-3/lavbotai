import { prisma } from "@/app/lib/db";
import { NextResponse } from "next/server";
export const POST = async (req: Request, res: Response) => {
  try {
    const { name, systemPrompt } = await req.json();
    const newUser = await prisma.character.create({
      data: { name, systemPrompt },
    });
    return NextResponse.json(newUser);
  } catch (error) {
    return NextResponse.json({ message: "aldaa", error });
  }
};
