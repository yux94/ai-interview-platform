"use client";

import { FormEvent, useEffect, useState } from "react";
import { Bot, BrainCircuit, LogIn, ShieldCheck, Sparkles, UserPlus } from "lucide-react";

import { AuthUser, authRequest, fetchMe } from "@/lib/api";

type Mode = "login" | "register";

export default function Home() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("candidate@example.com");
  const [password, setPassword] = useState("ChangeMe123!");
  const [fullName, setFullName] = useState("算法工程师");
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [message, setMessage] = useState("准备开始你的 AI 算法面试训练。");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("access_token");
    if (!saved) return;
    setToken(saved);
    fetchMe(saved)
      .then(setUser)
      .catch(() => window.localStorage.removeItem("access_token"));
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("正在连接面试平台...");
    try {
      const result = await authRequest(mode === "login" ? "/auth/login" : "/auth/register", {
        email,
        password,
        full_name: fullName
      });
      window.localStorage.setItem("access_token", result.access_token);
      setToken(result.access_token);
      setUser(result.user);
      setMessage("认证成功，用户系统已就绪。");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "请求失败");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    window.localStorage.removeItem("access_token");
    setToken(null);
    setUser(null);
    setMessage("已退出登录。");
  }

  return (
    <main className="min-h-screen px-5 py-6 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="flex min-h-[calc(100vh-48px)] flex-col justify-between rounded-lg border border-line bg-panel/70 p-6 shadow-2xl shadow-black/30 backdrop-blur md:p-8">
          <div>
            <div className="flex items-center justify-between border-b border-line pb-5">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-md border border-cyan/40 bg-cyan/10">
                  <BrainCircuit className="h-6 w-6 text-cyan" />
                </div>
                <div>
                  <p className="text-sm text-muted">AI Interview OS</p>
                  <h1 className="text-2xl font-semibold tracking-normal text-ink md:text-3xl">
                    AI 算法工程师面试平台
                  </h1>
                </div>
              </div>
              <span className="rounded-md border border-green/30 bg-green/10 px-3 py-2 text-sm text-green">
                Module 1
              </span>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {[
                ["简历驱动", "上传 PDF/Word 后抽取项目、技术栈与高频问题。"],
                ["Agent 面试官", "按回答质量动态追问，并维护面试状态。"],
                ["专项训练", "覆盖 RAG、Agent、MCP、Transformer、CUDA。"],
                ["语音面试", "Whisper ASR 与 CosyVoice TTS 实时对话。"]
              ].map(([title, desc]) => (
                <div key={title} className="rounded-lg border border-line bg-panelSoft p-4">
                  <p className="text-base font-medium text-ink">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-line bg-[#0b1118] p-5">
            <div className="flex items-center gap-2 text-cyan">
              <Bot className="h-5 w-5" />
              <span className="text-sm font-medium">面试状态</span>
            </div>
            <p className="mt-3 text-lg text-ink">{message}</p>
          </div>
        </section>

        <aside className="rounded-lg border border-line bg-[#0b1118]/90 p-6 shadow-2xl shadow-black/30 md:p-8">
          {user && token ? (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-7 w-7 text-green" />
                <div>
                  <p className="text-sm text-muted">当前用户</p>
                  <h2 className="text-2xl font-semibold text-ink">{user.full_name}</h2>
                </div>
              </div>
              <div className="rounded-lg border border-line bg-panel p-4 text-sm leading-7 text-muted">
                <p>邮箱：{user.email}</p>
                <p>角色：{user.role}</p>
                <p>鉴权：JWT Bearer Token</p>
              </div>
              <button
                onClick={logout}
                className="w-full rounded-md border border-line bg-panelSoft px-4 py-3 text-ink transition hover:border-cyan"
              >
                退出登录
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="flex items-center gap-3">
                <Sparkles className="h-7 w-7 text-cyan" />
                <div>
                  <p className="text-sm text-muted">进入训练空间</p>
                  <h2 className="text-2xl font-semibold text-ink">
                    {mode === "login" ? "登录" : "注册"}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-lg border border-line bg-panel p-1">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className={`rounded-md px-4 py-3 text-sm transition ${
                    mode === "login" ? "bg-cyan text-black" : "text-muted hover:text-ink"
                  }`}
                >
                  <LogIn className="mr-2 inline h-4 w-4" />
                  登录
                </button>
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className={`rounded-md px-4 py-3 text-sm transition ${
                    mode === "register" ? "bg-cyan text-black" : "text-muted hover:text-ink"
                  }`}
                >
                  <UserPlus className="mr-2 inline h-4 w-4" />
                  注册
                </button>
              </div>

              {mode === "register" && (
                <label className="block text-sm text-muted">
                  姓名
                  <input
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    className="mt-2 w-full rounded-md border border-line bg-panel px-4 py-3 text-ink outline-none focus:border-cyan"
                  />
                </label>
              )}

              <label className="block text-sm text-muted">
                邮箱
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-md border border-line bg-panel px-4 py-3 text-ink outline-none focus:border-cyan"
                />
              </label>

              <label className="block text-sm text-muted">
                密码
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-2 w-full rounded-md border border-line bg-panel px-4 py-3 text-ink outline-none focus:border-cyan"
                />
              </label>

              <button
                disabled={loading}
                className="w-full rounded-md bg-cyan px-4 py-3 font-semibold text-black transition hover:bg-green disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "处理中..." : mode === "login" ? "登录平台" : "创建账号"}
              </button>
            </form>
          )}
        </aside>
      </div>
    </main>
  );
}

