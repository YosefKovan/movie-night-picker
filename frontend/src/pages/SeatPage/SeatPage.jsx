import "./SeatPage.css";
import json from "../../../public/seats.json";
import { useLocalStorage } from "../../hooks/useLocalStorage";

function SeatPage(){
    
    const [localValue, setLocalValue]  = useLocalStorage("seats", json);

    
    return(
        <>
        </>
    )

}

export default SeatPage;