const user = { name: "Gorgui" };
const clone = { ...user }; // copie independante
clone.name = "Jane"; // user.name reste "John"
