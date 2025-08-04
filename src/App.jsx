import Conteneur from "./Conteneur";
import "./App.css";
let box = [
  {
    image:
      "https://th.bing.com/th/id/R.0696e1431194395f25a932c6c25d2b55?rik=emiOo%2fnOn6xmWA&riu=http%3a%2f%2f3.bp.blogspot.com%2f-Y8M4m5VcqDo%2fTk2_9rZG0DI%2fAAAAAAAAAXI%2fE7GCeSFmjfg%2fw1200-h630-p-k-no-nu%2ffriesian.jpg&ehk=L2AA5v8QoNB6S8TdEVAsCFry%2frk8AmylReAzul0x7qE%3d&risl=&pid=ImgRaw&r=0",
    titre: "Cheval",
    description:
      "Puissance, grâce et liberté : le cheval incarne l’âme indomptable de la nature",
  },

  {
    image: "https://thypix.com/wp-content/uploads/horse-71.jpg",
    titre: "Cheval",
    description:
      "Puissance, grâce et liberté : le cheval incarne l’âme indomptable de la nature",
  },

  {
    image: "https://thypix.com/wp-content/uploads/horse-24-scaled.jpg",
    titre: "Cheval",
    description:
      "Puissance, grâce et liberté : le cheval incarne l’âme indomptable de la nature",
  },
];
let carreau = [
  {
    image:
      "https://tse1.mm.bing.net/th/id/OIP.dhTNN_6OI1NRUQD7VP1bDwHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
    titre: "Cheval",
    description:
      "Puissance, grâce et liberté : le cheval incarne l’âme indomptable de la nature",
  },

  {
    image:
      "https://tse4.mm.bing.net/th/id/OIP.6tlk2dRsLdc7FjuPyr7VwQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    titre: "Cheval",
    description:
      "Puissance, grâce et liberté : le cheval incarne l’âme indomptable de la nature",
  },

  {
    image:
      "https://www.shutterstock.com/image-photo/arabian-horse-running-desert-260nw-1386929879.jpg",
    titre: "Cheval",
    description:
      "Puissance, grâce et liberté : le cheval incarne l’âme indomptable de la nature",
  },
];
function App() {
  return (
    <>
      <Conteneur container={box} />
      <Conteneur container={carreau} />
    </>
  );
}
export default App;
