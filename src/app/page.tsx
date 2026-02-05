export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-16">
      <div className="max-w-2xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Next.js 14 + TypeScript + Tailwind CSS
        </h1>
        <p className="mt-4 text-base text-slate-600">
          This project is ready for the App Router, strict TypeScript checks,
          and a Tailwind CSS utility-first workflow.
        </p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
        Edit <code className="font-mono">src/app/page.tsx</code> to get started.
      </div>
    </main>
  );
}
