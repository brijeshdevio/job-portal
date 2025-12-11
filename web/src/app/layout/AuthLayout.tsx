export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="w-full h-screen flex items-center justify-center bg-base-300 p-3">
      <section className="w-full max-w-[380px] flex flex-col gap-3">
        {children}
      </section>
    </main>
  );
}
