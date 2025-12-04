import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { title, description, category } = await req.json();

    if (!title || !description || !category) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    await Post.create({
      title,
      description,
      category,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { success: true, message: "Post created!" },
      { status: 201 }
    );
  } catch (err) {
    console.error("Post error", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
