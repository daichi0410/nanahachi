import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./sub.css";

export default function SubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header solid />
      <main className="sub-main">{children}</main>
      <Footer />
    </>
  );
}
