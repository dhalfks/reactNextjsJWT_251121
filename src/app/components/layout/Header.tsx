"use client"
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header(){
  // 로그인 시 헤더 변경
  const [username, setUsername] = useState<string | null>(null);

  useEffect(()=>{
    const loginUser = localStorage.getItem("username");
    if(loginUser) setUsername(loginUser);
  },[]);

  const handleLogout = ()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUsername(null);
    window.location.href="/";
  }

  return (
      <header className="bg-gray-800 text-white p-4">
    <nav className="container mx-auto flex justify-between">
      <Link href="/" className="font-bold">Next Board</Link>
      <div className="flex items-center space-x-4">
        <Link href="/board">게시판</Link>
        {
          username ? (
            <div className="flex items-center space-x-4">
            <span>Hello, {username}</span>
            <button onClick={handleLogout}>로그아웃</button>
            </div>
          ): (
            <div className="flex items-center space-x-4">
            <Link href="/signup">회원가입</Link>
            <Link href="/login">로그인</Link>
            </div>
          )
        }
      </div>
    </nav>
  </header>
  )
}