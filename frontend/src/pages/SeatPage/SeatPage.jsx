import "./SeatPage.css";
import data from "../../../public/seats.json";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useParams } from "react-router";

function SeatPage() {
  const { imdbId } = useParams();
  const [localValue, setLocalValue] = useLocalStorage("seats", data);

  function handleClick(x, y) {
    const newData = localValue[imdbId].map((item) => {
      if (item.numberX === x && item.numberY === y) {
        return { ...item, isTaken: true };
      }

      return item;
    });

    setLocalValue({ ...localValue, [imdbId]: newData });
  }

  return (
    <main>
      <section className="seat-selection-section">
        {localValue[imdbId].map((seat) => {
          return (
            <div
              key={`${seat.numberX}-${seat.numberY}`}
              className={seat.isTaken ? "taken seat" : "available seat"}
              onClick={
                !seat.isTaken
                  ? () => handleClick(seat.numberX, seat.numberY)
                  : null
              }
            >
              <h3>R{seat.numberX}</h3>
              <h2>{seat.numberY}</h2>
            </div>
          );
        })}
      </section>
    </main>
  );
}

export default SeatPage;
