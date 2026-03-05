import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <section>
        <h1>Movie Night</h1>
        <h2>Search a movie and pick your seats</h2>
      </section>
      <section>
        <form>
            <input placeholder="Search movie by title..."/>
        </form>
      </section>
    </nav>
  );
}

export default Navbar;
