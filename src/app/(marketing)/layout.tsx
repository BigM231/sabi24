import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/shared/Footer";
import { PageTransition } from "@/components/shared/PageTransition";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Navbar />
      <PageTransition>{children}</PageTransition>
      <Footer />
    </div>
  );
}
