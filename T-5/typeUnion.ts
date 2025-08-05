// On peut faire des union de type grace a |

let id: string | number;
id = 5;
id = "abc";

//La notre id peut prendre un number ou string


//Avec typeOf

function info(x: string | number) {
  if (typeof x === "string") console.log(x.toUpperCase());
}


//Avec In

type Admin = { admin: true };
type Utilisateur = { username: string };

function checkRole(obj: Admin | Utilisateur) {
  if ("admin" in obj) return "Is admin";
}

//InstanceOf

class Personne {}
const p = new Personne();

console.log(p instanceof Personne);

