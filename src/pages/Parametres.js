import { useContext } from "react";
import { DarkModeContext } from "../components/darkmodeprovider";
import "./Parametres.css"

function Parametres () {
    const {darkMode, toggleDarkMode} = useContext(DarkModeContext);
    console.log(darkMode);
    return (
        <button className="DarkMode-btn" onClick={toggleDarkMode}>DarkMode</button>
    );
}

export default Parametres;