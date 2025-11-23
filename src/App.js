// import UsuarioForm from "./forms/UsuarioForm";

// function App() {
//   return (
//     <div>
//       <h1>Sistema de Chaveamento</h1>
//       <UsuarioForm />
//     </div>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import UsuarioForm from "./forms/UsuarioForm";
import UsuarioPage from "./pages/UsuarioPage";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/usuario" element={<UsuarioForm />} />
        <Route path="/usuarios" element={<UsuarioPage />} />
      </Routes>
    </>
  );
}

export default App;
