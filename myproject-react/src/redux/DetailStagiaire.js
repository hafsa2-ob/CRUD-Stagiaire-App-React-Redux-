import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function DetailStagiaire() {
  const { nom } = useParams();

  const stagiaire = useSelector(state =>
    state.stagiaires.list.find(s => s.nom === nom)
  );

  if (!stagiaire) {
    return <h2>Stagiaire introuvable</h2>;
  }

  return (
    <div>
      <img src={stagiaire.image} alt={stagiaire.nom} width="200" />
      <h2>Nom : {stagiaire.nom}</h2>
      <h3>Prénom : {stagiaire.prenom}</h3>
      <h3>Filière : {stagiaire.filiere}</h3>
    </div>
  );
}