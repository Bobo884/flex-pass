import Link from "next/link";

const reservas  = [
  {
    token: "550e8400-e29b-41d4-a716-446655440000",
    sitio: "Benito Kamelas - Estadio Olímpico",
    inicio: "2026-07-15T20:30:00.000Z",
    fin: "2026-07-15T23:00:00.000Z",
    total: 85,
  },
  {
    token: "123e4567-e89b-12d3-a456-426614174000",
    sitio: "Imagine Dragons - WiZink Center",
    inicio: "2026-08-10T21:00:00.000Z",
    fin: "2026-08-10T23:30:00.000Z",
    total: 72,
  },
];

export default function Page() {
  return (
    <main className="bg-blue-100 text-blue-700 border-blue-300">
      <h1 className="w-full bg-white/70 backdrop-blur-xl border border-cyan-200 text-slate-800 rounded-2xl py-4 px-6 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-200/50 transition-all shadow-[0_0_30px_rgba(34,211,238,0.15)] font-medium placeholder:text-slate-400">Mis reservas</h1>

      {reservas.map((reserva) => (
        <div key={reserva.token}>
          <h2>{reserva.sitio}</h2>
          <p>{new Date(reserva.inicio).toLocaleDateString("es-ES")}</p>

          <Link href={`/entrada/${reserva.token}`}>
            Ver entrada
          </Link>
        </div>
      ))}
    </main>
  );
}