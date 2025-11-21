import db from "@/app/lib/db";
import bcrypt from "bcrypt";

export async function POST(req: NextRequest) {
    const {username, password, email} = await req.json();

    if (!username || !password || !email) {
        return Response.json({ error: "Missing fields" }, { status: 400 });
      }

      try {
        const hashedPassword = await bcrypt.hash(password,10);
        await db.query(
            "INSERT INTO users (username, password, email) VALUES (?, ?, ?)",
            [username, hashedPassword, email]
        );
        return Response.json({ message: "User created successfully" }, { status: 201 });
        
      } catch (error) {
        return Response.json({ error: "Failed to create user" }, { status: 500 });
      }
}