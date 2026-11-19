import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { SmoothScroll } from "./components/SmoothScroll";
import { ReserveProvider } from "./components/ReserveProvider";
import { AuthProvider } from "./components/AuthProvider";
import { Preloader } from "./components/Preloader";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Rates from "./pages/Rates";
import Reviews from "./pages/Reviews";
import { Blog, BlogPost } from "./pages/Blog";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";

const Shell = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");
  return (
    <>
      <SmoothScroll />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/rates" element={<Rates />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Home />} />
      </Routes>
      {!isAdmin && <Footer />}
    </>
  );
};

function App() {
  return (
    <div className="App grain">
      <BrowserRouter>
        <AuthProvider>
          <ReserveProvider>
            <Preloader />
            <Shell />
          </ReserveProvider>
        </AuthProvider>
      </BrowserRouter>
      <Toaster theme="dark" position="bottom-center" toastOptions={{ style: { background: "#131518", border: "1px solid rgba(236,226,208,0.15)", color: "#ece2d0", borderRadius: 0 } }} />
    </div>
  );
}

export default App;
