import { Footer, Navbar } from "@/components";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="w-full md:w-[90%] mx-auto px-4">{children}</main>
      <Footer />
    </>
  );
}
