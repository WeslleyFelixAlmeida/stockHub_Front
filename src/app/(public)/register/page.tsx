"use client";
import { ApiError } from "@/exceptions/apiError";
import useApi from "@/hooks/useApi";
import { User } from "@/types/userType";
import { NEXT_API_URL } from "@/utils/apiURL";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";

const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, "Nome de usuário deve ter ao menos 3 caracteres"),
    email: z.email(),
    password: z.string().min(6, "Senha deve ter ao menos 6 caracteres"),
    confirmPassword: z.string().min(1),
    acceptTerms: z.literal(true, {
      error: "É necessário aceitar os termos de uso",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

const Register = () => {
  const router = useRouter();
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const [acceptTerms, setAcceptTerms] = useState<boolean>(false);

  const handleInputs = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.id === "username") {
      setUsername(e.target.value);
    }

    if (e.target.id === "email") {
      setEmail(e.target.value);
    }

    if (e.target.id === "password") {
      setPassword(e.target.value);
    }

    if (e.target.id === "confirmPassword") {
      setConfirmPassword(e.target.value);
    }

    if (error) setError("");
  };

  const registerProcess = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = registerSchema.safeParse({
      username,
      email,
      password,
      confirmPassword,
      acceptTerms,
    });

    if (!result.success) {
      const firstIssue = result.error.issues[0];
      setError(firstIssue?.message || "Verifique os dados informados");
      return;
    }

    setLoading(true);
    try {
      const userData = {
        username: result.data.username,
        email: result.data.email,
        password: result.data.password,
        confirmPassword: result.data.confirmPassword,
      };

      const user = await useApi<User>("/user/register", {
        method: "POST",
        body: JSON.stringify(userData),
      });

      router.push("/login");
    } catch (error: any) {
      if (error instanceof ApiError) {
        if (error.status === 409) {
          return setError("Erro, e-mail já cadastrado!");
        }
      }
      setError("Ocorreu um erro ao tentar realizar o cadastro");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full min-h-120 flex flex-col items-center justify-center bg-white text-blue-950 relative py-10">
      <Link
        href={"/"}
        className="underline absolute top-5 left-5"
      >
        Voltar
      </Link>

      {/* Moldura em degradê: padding cria o efeito de borda gradiente */}
      <div className="rounded-[1.75rem] p-[2px] bg-gradient-to-br from-[#60A5FA] via-[#93C5FD] to-[#1E3A8A] w-full lg:w-100 shadow-[0_20px_45px_-15px_rgba(30,58,138,0.45)]">
        <form
          onSubmit={registerProcess}
          className="rounded-[1.7rem] overflow-hidden flex gap-y-5 flex-col items-center p-8 font-bold w-full bg-white"
        >
          <h1 className="text-3xl bg-gradient-to-r from-[#1E3A8A] to-[#60A5FA] bg-clip-text text-transparent">
            Cadastro
          </h1>
          <div className="flex w-full items-center gap-x-1">
            <div className="border border-blue-500/40 w-full h-0.5"></div>
            <p className="text-lg font-normal self-start whitespace-nowrap text-blue-950/80">
              Crie sua conta
            </p>
            <div className="border border-blue-500/40 w-full h-0.5"></div>
          </div>

          <div className="w-full">
            <p className="text-lg">Nome de usuário</p>
            <input
              type="text"
              name="username"
              id="username"
              value={username}
              onChange={handleInputs}
              autoComplete="username"
              className="rounded-xl outline-none border-2 border-[#60A5FA]/40 focus:border-[#60A5FA] w-full p-3 transition-colors shadow-sm lg:p-2.5"
            />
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
                autoComplete="new-password"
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

          <div className="w-full">
            <p className="text-lg">Confirmar senha</p>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                id="confirmPassword"
                value={confirmPassword}
                onChange={handleInputs}
                autoComplete="new-password"
                className="rounded-xl outline-none border-2 border-[#60A5FA]/40 focus:border-[#60A5FA] w-full p-3 pr-14 transition-colors shadow-sm lg:p-2.5"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-normal text-blue-500 hover:text-blue-950"
              >
                {showConfirmPassword ? "ocultar" : "mostrar"}
              </button>
            </div>
          </div>

          <div className="w-full flex items-start gap-x-2">
            <input
              type="checkbox"
              name="acceptTerms"
              id="acceptTerms"
              checked={acceptTerms}
              onChange={(e) => {
                setAcceptTerms(e.target.checked);
                if (error) setError("");
              }}
              className="mt-1 w-4 h-4 accent-[#1E3A8A] shrink-0 cursor-pointer"
            />
            <label
              htmlFor="acceptTerms"
              className="text-sm font-normal text-blue-950/80 cursor-pointer"
            >
              Li e aceito os{" "}
              <Link
                href="/termos-de-uso"
                target="_blank"
                className="text-[#60A5FA] hover:underline font-bold"
              >
                termos de uso
              </Link>{" "}
              e a{" "}
              <Link
                href="/privacidade"
                target="_blank"
                className="text-[#60A5FA] hover:underline font-bold"
              >
                política de privacidade
              </Link>
            </label>
          </div>

          {error && (
            <p className="text-sm font-normal text-red-500 w-full text-center">
              {error}
            </p>
          )}

          <div className="w-full flex justify-center mt-2">
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl p-2 w-50 text-xl text-white disabled:opacity-60
                bg-gradient-to-r from-[#1E3A8A] to-[#60A5FA]
                shadow-[0_10px_25px_-6px_rgba(96,165,250,0.6)] hover:brightness-110 transition-all"
            >
              {loading ? "Cadastrando..." : "Cadastrar"}
            </button>
          </div>

          <p className="text-sm font-normal text-blue-950/70 -mt-1">
            Já tem uma conta?{" "}
            <Link
              href="/login"
              className="text-[#60A5FA] hover:underline"
            >
              Entrar
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
