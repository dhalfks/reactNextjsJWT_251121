import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

// Next.js의 미들웨어 함수로, 
// **모든 요청(Request)**이 서버로 들어오기 전에 먼저 실행
// 특정 경로(API 등)에 대한 인증/권한 체크, 
// 리다이렉트, 응답 변환 등을 사전에 수행가능

/**
 * 동작 흐름
    1. 클라이언트가 /api/board로 요청.
    2. middleware가 실행되어 Authorization 헤더에서 JWT 추출.
    3. jwt.verify(베어러파이:확인)로 토큰 검증.
    4. 검증 성공 → API로 요청 전달.
    5. 실패 → 401 또는 403 에러 반환.
 */

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

export function middleware(req: NextRequest) {


    if(req.nextUrl.pathname.startsWith("/api/board") || 
        req.nextUrl.pathname.startsWith("/api/user")){

        // 클라이언트에서 fetch나 axios로 요청할 때 
        // Authorization: Bearer <JWT> 형태로 토큰을 보내야 합니다
        const authHeader = req.headers.get("authorization");
        //// Bearer 뒤 JWT 값만 추출
        const token = authHeader?.split(" ")[1]; 

        if(!token){
            //토큰이 없으면 401 Unauthorized를 반환
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        /** role 사용경우 try 문
         * try {
         const decoded = jwt.verify(token, JWT_SECRET) as { role: string };
        if (req.nextUrl.pathname.startsWith("/api/user") && decoded.role !== "user") {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        } catch {
        return NextResponse.json({ error: "Invalid Token" }, { status: 403 });
        }
        */

        try {
            //검증 (verify : 베어러파이)
            // jsonwebtoken 라이브러리를 사용해 토큰이 유효한지 확인.
            jwt.verify(token, JWT_SECRET);
        } catch (error) {
            //토큰이 만료되었거나 위조되었으면 403 Invalid Token을 반환.
            return NextResponse.json({ error: "Invalid Token" }, { status: 403 });
        }
    }
    //JWT 검증이 통과되면 요청을 계속 진행(실제 API 핸들러로 전달).
    return NextResponse.next()
}

export const config = {
    matcher: ["/api/board/:path*", "/api/user/:path*"], // board API 보호
  };

  /**
   * 클라이언트에서 API 요청 시 
   * 반드시 JWT를 Authorization 헤더에 포함해야 합니다
   * fetch("/api/board", {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
});
   */