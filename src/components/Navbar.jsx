import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-blue-500 p-4 text-white shadow-md">
            <ul className="flex gap-6">
                <li>
                    <Link to="/" className="hover:text-gray-200">
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="/sobre" className="hover:text-gray-200">
                        Sobre
                    </Link>
                </li>
                <li>
                    <Link to="/contato" className="hover:text-gray-200">
                        Contato
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;
