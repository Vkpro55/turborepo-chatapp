"use client"

import { TextInput } from "@repo/ui/text-input";
import { useRouter } from "next/navigation";
import { useRef } from "react";

export default function Home() {
  const ref = useRef<HTMLInputElement>(null);
  const router = useRouter();

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <h1
          style={{
            color: "white",
          }}
        >
          Chat App
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <TextInput ref={ref} placeholder="chat room id..."></TextInput>
          <button onClick={()=>{
            router.push(`/chat/${ref?.current?.value}`)
          }}>Join Room</button>
        </div>
      </div>
    </div>
  );
}
