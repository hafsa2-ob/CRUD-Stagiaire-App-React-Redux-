import { useEffect, useState } from "react";

export default function StagiairesApi() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://www.ofppt.ma/api/stagiaires")
      .then(res => res.json())
      .then(result => setData(result));
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Image</th>
          <th>Nom</th>
          <th>Prénom</th>
          <th>Filière</th>
        </tr>
      </thead>

      <tbody>
        {data.map((stagiaire, index) => (
          <tr key={index}>
            <td>
              <img src={stagiaire.image} alt="" width="50" />
            </td>
            <td>{stagiaire.nom}</td>
            <td>{stagiaire.prenom}</td>
            <td>{stagiaire.filiere}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}