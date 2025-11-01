import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Service from "./pages/Service";
import Company from "./pages/Company";
import Career from "./pages/Career";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Layout from "./components/Layout";
import Blogdetail from "./pages/Blogdetail";
import Privacy from "./pages/Privacy";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/company" element={<Company />} />
        <Route path="/career" element={<Career />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:blogId" element={<Blogdetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact/:contactId" element={<Privacy/>} />
      </Route>
    </Routes>
  );
}

export default App;
