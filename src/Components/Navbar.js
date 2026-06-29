function Navbar(props) {
  return (
    <div className="navbar">
      <h2>{props.cinema.name}</h2>
      <p>{props.cinema.address}</p>
      <p>Rating: {props.cinema.rating}</p>
    </div>
  );
}

export default Navbar;