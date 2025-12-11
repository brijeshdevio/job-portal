import { Footer, Navbar } from "@/components";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="w-full bg-base-300">{children}</main>
      <Footer />
    </>
  );
}
