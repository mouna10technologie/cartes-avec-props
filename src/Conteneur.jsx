import Carte from "./Carte";
import "./Conteneur.css";
function Conteneur({ container }) {
  return (
    <>
      <div className="div_Conteneur">
        {container.map((valeur) => (
          <Carte
            image={valeur.image}
            titre={valeur.titre}
            description={valeur.description}
          />
        ))}
      </div>
    </>
  );
}
export default Conteneur;
