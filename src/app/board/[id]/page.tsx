"use client"
import boardType from "@/app/type/boardType";
// import { boardList } from "@/data/data"
import Link from "next/link";
import { useEffect, useState } from "react";

type boardDetailProps = {
    params : {id: string}
}

export default function BoardDetail({params}: boardDetailProps){
    //id 에 해당하는 배열의 번지의 객체를 뿌려주기
    //findIndex : 특정 조건을 만족하는 요소의 index 리턴
    // const idx = boardList.findIndex((b)=> b.id.toString() === params.id);
    // const board = boardList[idx];
    const [board, setBoard] = useState<boardType | null>(null);
    const idx = params.id;
    useEffect(()=>{
        const getFetchBoard = async () => {
            try {
              const response = await fetch(`/api/board/${idx}`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
              if (!response.ok) throw new Error("게시글을 불러오지 못했습니다.");
              const data = await response.json();
              setBoard(data);
            } catch (error) {
              console.error(error);
              setBoard(null);
            }
          };
        getFetchBoard();
    },[idx]);

    // 삭제
    const onDelete = async ()=>{
        // id를 경로에 달아서 파라미터로 보내기.
        const response = await fetch(`/api/board/${idx}`, {
            method:'DELETE',
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        window.location.href = "/board";
    }


    if(!board) return <div>Not Found</div> //notFound();

    return (
        <div className="container w-300 m-10">
            <h2 className="text-2xl font-semibold m-15">{params.id}번 게시글</h2>
            <div className="w-4/5 mx-auto my-12 bg-white shadow-lg rounded-lg border border-gray-200">
            <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">
                [{board.id}] {board.title}
                </h2>
                <p className="text-gray-700 mb-4">
                    {board.contents}
                </p>
            </div>

            <div className="p-4 border-t text-sm text-gray-600">
                create on {board.reg_date.substring(0, board.reg_date.indexOf('T'))} by {board.writer}
            </div>
            </div>

            <div className="flex justify-center gap-4 mt-4">
                <Link href={`/board/${idx}/modify`}>
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded">
                    Mod
                    </button>
                </Link>
                <button 
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                    onClick={onDelete}>
                    Del
                </button>
                <Link href={"/board"}>
                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
                        List
                    </button>
                </Link>
            </div>

        </div>
    )
}