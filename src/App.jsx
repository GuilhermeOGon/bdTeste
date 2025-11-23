//  import { Routes, Route } from "react-router-dom";
//  import Navbar from "./components/Navbar";
//  import Home from "./pages/Home";
//  import About from "./pages/About";
//  import Contact from "./pages/Contact";

//  function App() {
//      return (
//          <>
//              <Navbar />
//              <Routes>
//                  <Route path="/" element={<Home />} />
//                  <Route path="/sobre" element={<About />} />
//                  <Route path="/contato" element={<Contact />} />
//              </Routes>
//          </>
//      );
//  }

//  export default App;

// import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Sobre from "./pages/Sobre";
// import Contato from "./pages/Contato";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/sobre" element={<Sobre />} />
//         <Route path="/contato" element={<Contato />} />
//       </Routes>
//     </>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Contact from "./pages/Contact";

import UsuarioPage from "./pages/UsuarioPage";
import TorneioPage from "./pages/TorneioPage";
import EquipePage from "./pages/EquipePage";

import UsuarioForm from "./forms/UsuarioForm";
import TorneioForm from "./forms/TorneioForm";
import EquipeForm from "./forms/EquipeForm";
import PartidaForm from "./forms/PartidaForm";
import InscricaoForm from "./forms/InscricaoForm";

export default function App() {
  return (
    <>
      <Navbar />

      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/usuarios" element={<UsuarioPage />} />
          <Route path="/usuarios/novo" element={<UsuarioForm />} />

          <Route path="/torneios" element={<TorneioPage />} />
          <Route path="/torneios/novo" element={<TorneioForm />} />

          <Route path="/equipes" element={<EquipePage />} />
          <Route path="/equipes/novo" element={<EquipeForm />} />

          <Route path="/partidas/novo" element={<PartidaForm />} />
          <Route path="/inscricoes/novo" element={<InscricaoForm />} />

          <Route path="/contato" element={<Contact />} />
        </Routes>
      </div>
    </>
  );
}
