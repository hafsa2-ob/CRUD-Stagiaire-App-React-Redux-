import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <div className={styles.header}>
      <Link to="/">Liste des stagiaires</Link>
      <Link to="/add">Ajouter un stagiaire</Link>
    </div>
  );
}