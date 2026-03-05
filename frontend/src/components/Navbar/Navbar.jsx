import "./Navbar.css";

function Navbar({value, setValue}) {
  return (
    <nav>
      <section>
        <h1>Movie Night</h1>
        <h2>Search a movie and pick your seats</h2>
      </section>
      <section className="input-section">
        <form>
            <input placeholder="Search movie by title..." value={value} onChange={(e)=>setValue(e.target.value)}/>
        </form>
      </section>
    </nav>
  );
}

export default Navbar;
