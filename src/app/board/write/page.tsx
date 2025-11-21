"use client"
// import boardType from "@/app/type/boardType";
import Link from "next/link"
import { useEffect, useState } from "react"

export default function BoardWrite(){
    const [form, setForm] = useState({
        title:'',
        writer:'',
        contents:''
    });

    const {title, writer, contents} = form;

    // 로그인 이후 작성자를 username으로 설정
    const [username, setUsername] = useState<string | null>(null);
    useEffect(()=>{
        const loginuser = localStorage.getItem('username');
        if(loginuser){
            setForm({
                ...form,
                writer: loginuser
            })
        } 
    },[])

    // onChange
    const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // 게시글 등록
    const onSubmit = async () => {
        // 등록 : 객체를 DB로 전송
        if(title === ''){
            alert('제목을 입력해주세요.');
            return;
        }
        if(writer === ''){
            alert('작성자를 입력해주세요.');
            return;
        } 
        if(contents === ''){
            alert('내용을 입력해주세요.');
            return;
        }
        // 합쳐서 가능.
        // if (!title || !writer || !contents) {
        //   alert("모든 항목을 입력해주세요.");
        //   return;
        // }

        const response = await fetch('/api/board', {
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(form)
        });
        console.log(response);
        window.location.href = "/board";
    }

    // 취소
    const onReset = () => {
        setForm({
            title:'',
            writer:'',
            contents:''
        })
    }

    return (
        <div className="container w-300 m-10">
            <h2 className="text-2xl font-semibold m-15">글쓰기</h2>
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
                    placeholder="Writer..."
                    onChange={onChange}
                    className="p-2 border rounded"
                />
                <textarea 
                    className="p-2 border rounded"
                    name="contents"
                    value={contents} 
                    placeholder="Content..." 
                    onChange={onChange}
                    cols={30} 
                    rows={10} />

                <div className="text-center">
                    <button className="bg-blue-500 text-white py-2 px-4 rounded"
                        type="button"
                        onClick={onSubmit}>
                        Submit
                    </button>
                    <button className="bg-red-500 text-white py-2 px-4 ml-5 rounded"
                        onClick={onReset}>
                        Reset
                    </button>
                    <Link href={"/board"}>
                    <button className="bg-green-500 text-white py-2 px-4 ml-5 rounded">
                        List
                    </button>
                    </Link>
                    
                </div>
                
            </form>
        </div>
    )
}