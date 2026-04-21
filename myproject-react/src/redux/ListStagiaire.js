import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Stagiaire from "./Stagiaire";

export default function ListStagiaire() {
  const stagiaires = useSelector(state => state.stagiaires.list);

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {stagiaires.map((stagiaire, index) => (
        <Link key={index} to={`/${stagiaire.nom}`}>
          <Stagiaire
            image={stagiaire.image}
            nom={stagiaire.nom}
          />
        </Link>
      ))}
    </div>
  );
}