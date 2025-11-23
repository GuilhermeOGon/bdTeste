//  import { Link } from "react-router-dom";

//   function Navbar() {
//       return (
//           <nav className="bg-blue-500 p-4 text-white shadow-md">
//               <ul className="flex gap-6">
//                   <li>
//                       <Link to="/" className="hover:text-gray-200">
//                           Home
//                       </Link>
//                   </li>
//                   <li>
//                       <Link to="/sobre" className="hover:text-gray-200">
//                           Sobre
//                       </Link>
//                   </li>
//                   <li>
//                       <Link to="/contato" className="hover:text-gray-200">
//                           Contato
//                       </Link>
//                   </li>
//               </ul>
//           </nav>
//       );
//   }

//  export default Navbar;
//  import { Link } from "react-router-dom";

//  export default function Navbar() {
//    return (
//      <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">
//        <h1 className="text-xl font-bold">Meu Projeto</h1>

//        <ul className="flex gap-6">
//          <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
//          <li><Link to="/sobre" className="hover:text-gray-300">Sobre</Link></li>
//          <li><Link to="/contato" className="hover:text-gray-300">Contato</Link></li>
//        </ul>
//      </nav>
//    );
//  }

import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md">
      <ul className="flex gap-6">
        <li><Link to="/" className="hover:text-gray-200">Home</Link></li>
        <li><Link to="/usuarios" className="hover:text-gray-200">Usuários</Link></li>
        <li><Link to="/torneios" className="hover:text-gray-200">Torneios</Link></li>
        <li><Link to="/equipes" className="hover:text-gray-200">Equipes</Link></li>
        <li><Link to="/contato" className="hover:text-gray-200">Contato</Link></li>
      </ul>
    </nav>
  );
}

