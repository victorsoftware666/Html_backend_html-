import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie"
import "./navBar.css";

export default function Navbar() {

  const router = useRouter();
  const [nome, setNome] = useState("");


  useEffect(() => {
    const userName = Cookies.get("userName");

    if (userName) {
      setNome(userName);
    } else {
      // Caso o cookie suma por algum motivo, volta para o login
      router.push("/");
    }
  }, [router]);


  function logout() {
    Cookies.remove("logged");
    Cookies.remove("userName");
    router.push("/");
  }

  return (
    <nav>

      <h2>Seja bem-vindo(a)! <div className="Name">{nome}</div></h2>

      <div className="group-links">
        <a href="/dashboard">Dashboard</a>
        <a href="/dashboard/produtos">Produtos</a>
      </div>

      <button className="ButtonLogOut" onClick={logout}> Sair do Sistema </button>

    </nav>
  );
}