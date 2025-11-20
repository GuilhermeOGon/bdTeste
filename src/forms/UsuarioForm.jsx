import { useState } from "react";
import axios from "axios";

export default function UsuarioForm() {
    const [form, setForm] = useState({
        nome: "",
        email: "",
        senha: "",
        data_cadastro: "",
        papel: "Jogador"
    });

    async function enviar(e) {
        e.preventDefault();
        await axios.post("http://localhost:3001/usuario", form);
        alert("Usuário cadastrado!");
    }

    return (
        <form onSubmit={enviar}>
            <h2>Cadastrar Usuário</h2>

            <input placeholder="Nome"
                onChange={e => setForm({ ...form, nome: e.target.value })} />

            <input placeholder="Email" type="email"
                onChange={e => setForm({ ...form, email: e.target.value })} />

            <input placeholder="Senha" type="password"
                onChange={e => setForm({ ...form, senha: e.target.value })} />

            <input type="date"
                onChange={e => setForm({ ...form, data_cadastro: e.target.value })} />

            <select
                onChange={e => setForm({ ...form, papel: e.target.value })}>
                <option>Jogador</option>
                <option>Organizador</option>
            </select>

            <button>Cadastrar</button>
        </form>
    );
}