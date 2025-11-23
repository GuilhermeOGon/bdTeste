// import { useState } from "react";
// import axios from "axios";

// export default function UsuarioForm() {
//     const [form, setForm] = useState({
//         nome: "",
//         email: "",
//         senha: "",
//         data_cadastro: "",
//         papel: "Jogador"
//     });

//     async function enviar(e) {
//         e.preventDefault();
//         await axios.post("http://localhost:3001/usuario", form);
//         alert("Usuário cadastrado!");
//     }

//     return (
//         <form onSubmit={enviar}>
//             <h2>Cadastrar Usuário</h2>

//             <input placeholder="Nome"
//                 onChange={e => setForm({ ...form, nome: e.target.value })} />

//             <input placeholder="Email" type="email"
//                 onChange={e => setForm({ ...form, email: e.target.value })} />

//             <input placeholder="Senha" type="password"
//                 onChange={e => setForm({ ...form, senha: e.target.value })} />

//             <input type="date"
//                 onChange={e => setForm({ ...form, data_cadastro: e.target.value })} />

//             <select
//                 onChange={e => setForm({ ...form, papel: e.target.value })}>
//                 <option>Jogador</option>
//                 <option>Organizador</option>
//             </select>

//             <button>Cadastrar</button>
//         </form>
//     );
// }

export default function UsuarioForm() {
  return (
    <div className="p-8 max-w-lg mx-auto">
      <h2 className="text-3xl font-bold mb-6">Cadastrar Usuário</h2>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Nome"
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Salvar
        </button>
      </form>
    </div>
  );
}
