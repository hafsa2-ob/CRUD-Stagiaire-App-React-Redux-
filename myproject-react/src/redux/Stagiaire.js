import styles from "./Stagiaire.module.css";

export default function Stagiaire({ image, nom }) {
  return (
    <div className={styles.card}>
      <img src={image} alt={nom} />
      <h3>{nom}</h3>
    </div>
  );
}