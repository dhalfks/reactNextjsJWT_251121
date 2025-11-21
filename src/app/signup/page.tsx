"use client"
import { useState } from "react"

export default function SignupPage(){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const handleSignUp= async ()=>{
        const res = await fetch("/api/auth/signup",{
            method:"POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password, email }),
        })
        const data = await res.json();
        if(res.ok){
            alert("회원가입 성공");
            window.location.href = "/login"
        }else{  
            alert(data.error);
        }
    };

    return (
    <div className="p-5">
      <h2 className="text-xl mb-4">로그인</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="border p-2 mb-2 block"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 mb-2 block"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 mb-2 block"
      />
      <button onClick={handleSignUp} className="bg-blue-500 text-white p-2 rounded">
        회원가입
      </button>
    </div>
    )
}