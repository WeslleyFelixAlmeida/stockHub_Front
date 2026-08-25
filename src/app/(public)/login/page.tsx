"use client";
import useApi from "@/hooks/useApi";
import { User } from "@/types/userType";
import { API_URL, NEXT_API_URL } from "@/utils/apiURL";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleInputs = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.id === "email") {
      setEmail(e.target.value);
    }

    if (e.target.id === "password") {
      setPassword(e.target.value);
    }

    if (error) setError("");
  };

  const loginProcess = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      setError("Email ou senha incorretos");
      return;
    }

    setLoading(true);
    try {
      const userData = {
        email: result.data.email,
        password: result.data.password,
      };

      const user = await useApi<User>("/user/login", {
        method: "POST",
        body: JSON.stringify(userData),
      });

      router.push("/productList");
    } catch {
      setError("Ocorreu um erro ao tentar realizar login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full min-h-120 flex flex-col items-center justify-center bg-white text-blue-950 relative">
      <Link
        href={"/"}
        className="underline absolute top-5 left-5"
      >
        Voltar
      </Link>

      {/* Moldura em degradê: padding cria o efeito de borda gradiente */}
      <div className="rounded-[1.75rem] p-[2px] bg-gradient-to-br from-[#60A5FA] via-[#93C5FD] to-[#1E3A8A] w-full lg:w-100 shadow-[0_20px_45px_-15px_rgba(30,58,138,0.45)]">
        <form
          onSubmit={loginProcess}
          className="rounded-[1.7rem] overflow-hidden flex gap-y-5 flex-col items-center h-140 p-8 font-bold w-full bg-white"
        >
          <h1 className="text-3xl bg-gradient-to-r from-[#1E3A8A] to-[#60A5FA] bg-clip-text text-transparent">
            Login
          </h1>
          <div className="flex w-full items-center gap-x-1">
            <div className="border border-blue-500/40 w-full h-0.5"></div>
            <p className="text-lg font-normal self-start whitespace-nowrap text-blue-950/80">
              Entre na sua conta
            </p>
            <div className="border border-blue-500/40 w-full h-0.5"></div>
          </div>

          <div className="w-full">
            <p className="text-lg">E-mail</p>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={handleInputs}
              autoComplete="email"
              className="rounded-xl outline-none border-2 border-[#60A5FA]/40 focus:border-[#60A5FA] w-full p-3 transition-colors shadow-sm lg:p-2.5"
            />
          </div>

          <div className="w-full">
            <p className="text-lg">Senha</p>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                value={password}
                onChange={handleInputs}
                autoComplete="current-password"
                className="rounded-xl outline-none border-2 border-[#60A5FA]/40 focus:border-[#60A5FA] w-full p-3 pr-14 transition-colors shadow-sm lg:p-2.5"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-normal text-blue-500 hover:text-blue-950"
              >
                {showPassword ? "ocultar" : "mostrar"}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm font-normal text-red-500 w-full text-center">
              {error}
            </p>
          )}

          <div className="w-full grow flex justify-center items-start mt-4">
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl p-2 w-50 text-xl text-white disabled:opacity-60
                bg-gradient-to-r from-[#1E3A8A] to-[#60A5FA]
                shadow-[0_10px_25px_-6px_rgba(96,165,250,0.6)] hover:brightness-110 transition-all cursor-pointer"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </div>

          <p className="text-sm font-normal text-blue-950/70 -mt-1">
            Não tem uma conta?{" "}
            <Link
              href="/register"
              className="text-[#60A5FA] hover:underline"
            >
              Criar conta
            </Link>
          </p>
          <p className="text-sm font-normal text-blue-950/70 -mt-1">
            Esqueceu sua senha?{" "}
            <Link
              href="/register"
              className="text-[#60A5FA] hover:underline"
            >
              Recuperar conta
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
