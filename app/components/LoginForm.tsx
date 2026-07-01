"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const ALLOWED = ["fanny faber", "cristian ayala", "tom\u00e1s ayala", "tomas ayala", "sebasti\u00e1n ayala", "sebastian ayala"];

function normalize(str: string) {
  return str.trim().toLowerCase().replace(/\s+/g, " ");
}

export default function LoginForm() {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ALLOWED.includes(normalize(value))) {
      const name = encodeURIComponent(value.trim().replace(/\s+/g, " "));
      router.push(`/?name=${name}`);
    } else {
      setError(true);
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#0D0D0D]">
      <img src="/logo.svg" alt="Colo-Colo" className="w-20 h-20 mb-10 object-contain" />

      <h1 className="font-serif font-bold text-[clamp(32px,6vw,48px)] text-white text-center leading-[1.2] mb-3">
        Bienvenido a una sorpresa especial
      </h1>

      <p className="font-sans text-base text-fucsia font-semibold text-center mb-10">
        Prepara algo &uacute;nico para la hincha m&aacute;s grande.
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <label htmlFor="loginName" className="block text-[11px] font-bold text-text-gray uppercase tracking-[1px] mb-2">
          Ingresa tu nombre y apellido
        </label>
        <input
          id="loginName"
          type="text"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(false); }}
          placeholder="Escribe aqu&iacute;..."
          className={`w-full h-12 px-4 bg-transparent border rounded-lg text-white text-sm font-sans outline-none transition-colors duration-200 ${error ? "border-red-500" : "border-white/20 focus:border-fucsia"}`}
        />
        {error && (
          <p className="text-red-400 text-xs font-sans font-semibold mt-2">
            Nombre no v&aacute;lido. Solo usuarios autorizados.
          </p>
        )}
        <button
          type="submit"
          className="w-full h-12 mt-6 rounded-xl bg-fucsia text-white font-sans font-bold text-[13px] uppercase tracking-[2px] cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,45,141,0.4)]"
        >
          Continuar &rarr;
        </button>
      </form>

      <p className="mt-auto mb-6 text-[10px] text-fucsia/40 font-sans uppercase tracking-[2px]">
        Eterno Campe&oacute;n &hearts; 2026
      </p>
    </section>
  );
}
