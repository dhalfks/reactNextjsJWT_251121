"use client"
import { useState } from "react";

export default function LoginPage(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async ()=>{
        const res = await fetch("/api/auth/login", {
            method : "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({username, password}),
        });

        const data = await res.json();

        if (res.ok) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("username", data.username);
            alert("로그인 성공");
            window.location.href = "/board";
        } else {
            alert(data.error);
        }

    }

    return (
        <div className="p-5">
        <h2 className="text-xl mb-4">로그인</h2>
        <input type="text"
                placeholder="username" 
                value={username}
                onChange={e => setUsername(e.target.value)}
                className = "border p-2 mb-2 block" />
        <input type="text"
                placeholder="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className = "border p-2 mb-2 block" />
        <button onClick={handleLogin} className="bg-blue-500 text-white p-2 rounded">
            로그인
        </button>
        </div>
    )
}