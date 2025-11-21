import db from "@/app/lib/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

export async function POST(req: Request) {
    const {username, password} = await req.json();

    if(!username || !password) {
        return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    try {
        const [rows] = await db.query("SELECT * FROM users WHERE username = ?", 
            [username]
        );
        const users = rows as any[];
        if(users.length === 0){
            return Response.json({ error: "User not found" }, { status: 401 });
        }
        const user = users[0];
        const isVaild = await bcrypt.compare(password, user.password);
        if(!isVaild) {
            return Response.json({ error: "Invalid password" }, { status: 401 });
        }

        //JWT 발급
        const token = jwt.sign(
            {userId: user.id, username: user.username}, 
            JWT_SECRET, 
            {expiresIn: "1h",} 
        );

        return Response.json({token, username: user.username});
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Login failed" }, { status: 500 });
    }
}