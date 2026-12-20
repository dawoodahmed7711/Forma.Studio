
import Navbar from "@/app/components/navbar/page";
import Footer from "@/app/components/footer/page";

export default function UserLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}

