"use client";
import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [type, setType] = useState("default");
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConvert = async () => {
    setLoading(true);
    setResult("");
    try {
      const res = await fetch(`${API_URL}/convert_function_raw`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code, type }),
      });
      const data = await res.json();
      setResult(data.converted_code || "변환 결과 없음");
    } catch {
      setResult("에러 발생");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-8xl">
        {/* 입력 영역 */}
        <div className="flex flex-col gap-4 w-full">
          <label className="font-semibold">타입 선택</label>
          <select
            className="border rounded px-2 py-1"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="default">-선택-</option>
            <option value="function">함수</option>
            <option value="header">헤더</option>
            <option value="grid">그리드</option>
            <option value="script">스크립트</option>
            <option value="properties">속성</option>
            <option value="oz">오즈</option>
          </select>
          <label className="font-semibold mt-4">코드 입력</label>
          <textarea
            className="border rounded px-2 py-1 min-h-[120px] font-mono w-full text-xs"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="여기에 코드를 입력하세요"
          />
          <button
            className="bg-blue-600 text-white rounded px-4 py-2 mt-4 disabled:opacity-50"
            onClick={handleConvert}
            disabled={loading}
          >
            변환
          </button>
        </div>
        {/* 결과 영역 */}
        {result && (
          <div className="w-full relative">
            <label className="font-semibold">변환 결과</label>
            <pre className="border rounded p-4 bg-black text-white mt-2 whitespace-pre-wrap text-xs font-mono">
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
