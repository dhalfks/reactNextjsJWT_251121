"use client"
import boardType from "@/app/type/boardType";
import { boardList } from "@/data/data"
import Link from "next/link";
import { useEffect, useState } from "react";

//async 추가해야 비동기 function

export default function BoardList(){

    const [boards, setBoards] = useState<boardType[] | []>([]);
    
    useEffect(()=>{
        const fetchData = async () =>{
            const response = await fetch('/api/board', {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
            const data = await response.json();
            setBoards(data);
        };
        fetchData(); // 호출
    },[])


    return(
        <div className="container w-300 m-10">
            <table className="table-auto border border-gray-400 m-5">
                <thead>
                    <tr className="border border-gray-300 h-15 bg-blue-300 text-xl">
                        <th>ID</th>
                        <th>Title</th>
                        <th>Writer</th>
                        <th>Reg_Date</th>
                    </tr>
                </thead>
                <tbody>
                {
                    boards.map(b => (
                        <tr className="border border-gray-300 text-center h-10"
                            key={b.id} >
                            <td className="w-20">{b.id}</td>
                            <td className="w-150">
                                <Link href={`/board/${b.id}`} className="text-blue-600 hover:underline">
                                    {b.title}
                                </Link>
                            </td>
                            <td className="w-50">{b.writer}</td>
                            <td className="w-80">{b.reg_date}</td>
                        </tr>
                    ))
                }
                </tbody>
            </table>
            
            {/* ul 형식 */}
            {/* <ul className="space-y-2">
                {
                    board.map(b => (
                        <li key={b.id} className="p-4 border rounded hover:bg-gray-50">
                            <Link href={`/board/${b.id}`} className="text-blue-600 hover:underline">
                                {b.title}
                            </Link>
                        </li>
                    ))
                }
            </ul> */}
            <div className="text-center">
                <Link href={"/"}>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded ml-5">HOME</button>
                </Link>
                <Link href={"/board/write"}>
                    <button className="bg-green-500 text-white px-4 py-2 rounded ml-5">ADD</button>
                </Link>
            </div>
            

        </div>
    )
}