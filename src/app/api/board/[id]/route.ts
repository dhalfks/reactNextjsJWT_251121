//GET (단일 조회), PUT (수정), DELETE (삭제)

import db from "@/app/lib/db";
import { NextResponse } from "next/server";

// 게시글 조회
//_(언더스코어)**는 해당 매개변수를 사용하지 않기 때문에 
// "사용하지 않는 변수"라는 것을 명시적으로 표현
// _req 또는 _ 로 사용

export async function GET(_:Request, {params}: {params: {id:string}}) {
    try {
        // select 의 값은 무조건 배열로 리턴 
        // 해당 배열의 0번지 값으로 리턴 함.
        const [rows] = await db.query('SELECT * FROM board WHERE id = ?', 
            [params.id]
        );
        if((rows as any[]).length === 0){
            return NextResponse.json({ message: '게시글 없음' }, { status: 404 });
        }
        return NextResponse.json((rows as any[])[0]);

    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
    
}

//게시글 수정
export async function PUT(req: Request, { params }: { params: { id: string } }) {
    try {
      const { title, writer, contents } = await req.json();
      await db.query(
        'UPDATE board SET title = ?, writer = ?, contents = ? WHERE id = ?',
        [title, writer, contents, params.id]
      );
      return NextResponse.json({ message: '게시글 수정 성공' });
    } catch (err: any) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  // 게시글 삭제
  export async function DELETE(_: Request, { params }: { params: { id: string } }) {
    try {
      await db.query('DELETE FROM board WHERE id = ?', [params.id]);
      return NextResponse.json({ message: '게시글 삭제 성공' });
    } catch (err: any) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }
