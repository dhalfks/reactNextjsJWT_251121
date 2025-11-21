"use client"
import boardType from "@/app/type/boardType"
import { boardList } from "@/data/data"
import Link from "next/link"
import { useEffect, useState } from "react"

type boardDetailProps = {
    params : {id: string}
}

export default function BoardWrite({params}: boardDetailProps){
    //id 에 해당하는 배열의 번지의 객체를 뿌려주기
    //findIndex : 특정 조건을 만족하는 요소의 index 리턴
    // const idx = boardList.findIndex((b)=> b.id.toString() === params.id);
    // const board = boardList[idx];
    const [board, setBoard] = useState<boardType | null>(null);
    const idx = params.id;
    //수정
    const [form, setForm] = useState({
        title:'',
        writer:'',
        contents:''
    });
    
    useEffect(()=>{
        const getFetchBoard = async () => {
            try {
                const response = await fetch(`/api/board/${idx}`);
                if (!response.ok) throw new Error("게시글을 불러오지 못했습니다.");
                const data = await response.json();
                setBoard(data);

                // 수정할 form 객체에도 셋팅
                setForm({
                    title: data.title,
                    writer: data.writer,
                    contents : data.contents    
                })
            } catch (error) {
                console.error(error);
                setBoard(null);
            }
        };
        getFetchBoard();
    },[idx]);

    const {title, writer, contents} = form;
    const onChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>{
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    // 수정 DB 등록
    const onSubmit = async()=>{
        console.log(form);
        const response = await fetch(`/api/board/${idx}`,{
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(form)
        });
        // 저장 후 이동할 경로
        window.location.href = `/board/${idx}`;
    }

    if(!board) return <div>Not Found</div> //notFound();
    return (
        <div className="container w-300 m-10">
            <h2 className="text-2xl font-semibold m-15">{params.id}번 게시글 수정</h2>
            <form className="flex flex-col space-y-4">
                <input
                    type="text"
                    name="title"
                    value={title}
                    placeholder="Title..."
                    onChange={onChange}
                    className="p-2 border rounded"
                />
                <input
                    type="text"
                    name="writer"
                    value={writer}
                    readOnly
                    placeholder="Writer..."
                    className="p-2 border rounded"
                />
                <textarea 
                    className="p-2 border rounded"
                    name="contents" 
                    placeholder="Content..."
                    onChange={onChange} 
                    cols={30} 
                    rows={10}>{contents}</textarea>
                <div className="text-center">
                    <button type="button"
                        onClick={onSubmit}
                        className="bg-blue-500 text-white py-2 px-4 rounded">
                        Modify
                    </button>
                    <Link href="/board">
                        <button className="bg-red-500 text-white py-2 px-4 ml-5 rounded">
                            List
                        </button>
                    </Link>
                    
                </div>
                
            </form>
        </div>
    )
}