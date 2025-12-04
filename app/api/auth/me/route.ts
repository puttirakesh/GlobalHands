import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-super-secret-jwt-key-change";

export async function GET(req: NextRequest) {
  try {
    const token = (await cookies()).get("token")?.value;

    if (!token) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    const decoded = verify(token, JWT_SECRET) as {
      userId: string;
      email: string;
      name: string;
    };

    return NextResponse.json({
      authenticated: true,
      user: {
        id: decoded.userId,
        email: decoded.email,
        name: decoded.name,
      },
    });
  } catch (err) {
    return NextResponse.json({
      authenticated: false,
      user: null,
    });
  }
}
