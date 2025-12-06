import RingConfigurator from "@/components/RingConfigurator";

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center py-20">
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">
        Atelier Configuration
      </h1>
      <p className="text-gray-500 mb-10">Instant visualization using CSS Masking</p>
      
      <RingConfigurator />
    </main>
  );
}
