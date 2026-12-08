import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import HomeIMG from "../assets/HomeIMG.jpeg";
import Box from "@mui/material/Box";

function HomePage() {
  const { currentUser } = useAuth();

  let callToAction;

  if (currentUser) {
    callToAction = <Link to="/analyze">Analisar um currículo</Link>;
  } else {
    callToAction = (
      <p>
        <Link to="/login">Entrar</Link> ou{" "}
        <Link to="/register">criar conta</Link>
      </p>
    );
  }

  return (
    <>
      <div className="stack">
        <h1>Assistente de carreira com IA</h1>
        <p>
          Cola um currículo, escolhe o tipo de análise e guarda o resultado no
          teu histórico.
        </p>
        {callToAction}
      </div>

      <Box
        component="img"
        src={HomeIMG}
        alt="Imagem da Home"
        sx={{ width: "100%", height: "auto" }}
      />
    </>
  );
}

export default HomePage;
