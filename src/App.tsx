import { BrowserRouter, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

import Home from "./pages/Home";
// import ProjectDetail from "./pages/ProjectDetail";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          {/* <Route
            path="/projects/:slug"
            element={<ProjectDetail />}
          /> */}
        </Routes>

        {/* <Footer /> */}
      </div>
    </BrowserRouter>
  );
}

export default App;