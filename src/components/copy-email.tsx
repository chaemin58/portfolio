"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2400);
    return () => clearTimeout(timer);
  }, [notice]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setNotice("이메일 주소를 복사했습니다.");
    } catch {
      setNotice("주소를 선택해 직접 복사해 주세요.");
    }
  }
  return <>
    <button type="button" className="tool" onClick={copy} aria-label="이메일 주소 복사" title="이메일 주소 복사">
      {notice.startsWith("이메일") ? <Check className="copy-confirmation" size={20}/> : <Copy size={20}/>}
    </button>
    <span className="notice" role="status">{notice}</span>
  </>;
}
