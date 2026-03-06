import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Profil from "./pages/Profil";
import Parametres from "./pages/Parametres";
import "./styles/base.css";
import DarkModeProvider from "./components/darkmodeprovider";

const livresInitiaux = [
    { id: 1, nom: "Le Seigneur des Anneaux", description: "Une épopée fantastique en Terre du Milieu", genre: "Fantasy", like: 150, favorite: false },
    { id: 2, nom: "1984", description: "Un roman dystopique sur la surveillance de masse", genre: "Science-Fiction", like: 89, favorite: false },
    { id: 3, nom: "Orgueil et Préjugés", description: "Une histoire d'amour dans l'Angleterre du 19e siècle", genre: "Romance", like: 67, favorite: false },
    { id: 4, nom: "Dune", description: "Une saga de science-fiction sur la planète Arrakis", genre: "Science-Fiction", like: 120, favorite: false },
    { id: 5, nom: "Harry Potter", description: "Les aventures d'un jeune sorcier", genre: "Fantasy", like: 200, favorite: false },
    { id: 6, nom: "Sherlock Holmes", description: "Les enquêtes du célèbre détective", genre: "Policier", like: 95, favorite: false },
    { id: 7, nom: "Le Petit Prince", description: "Un conte poétique et philosophique", genre: "Conte", like: 180, favorite: false },
    { id: 8, nom: "Fondation", description: "Le déclin d'un empire galactique", genre: "Science-Fiction", like: 75, favorite: false },
    { id: 9, nom: "Test", description: "Lorem Ipsum", genre: "Romance", like:0, favorite: false }
];

function App() {
    const [livres, setLivres] = useState(livresInitiaux);

    return (
        <DarkModeProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home livres={livres} setLivres={setLivres} />} />
                    <Route path="/profile" element={<Profil livres={livres} setLivres={setLivres} />} />
                    <Route path="/parametres" element={<Parametres />} />
                </Routes>
            </BrowserRouter>
        </DarkModeProvider>
    );
}

export default App;
