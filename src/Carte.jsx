import "./Carte.css";
function Carte({ image, titre, description }) {
  return (
    <>
      <div className="div_Carte">
        <img src={image} alt="image" width="300px" height="250px" />
        <h1>{titre}</h1>
        <p>{description}</p>
      </div>
    </>
  );
}
export default Carte;
