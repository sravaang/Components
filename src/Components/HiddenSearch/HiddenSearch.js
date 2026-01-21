function HiddenSearch() {
  const [isopen, setIsOpen] = useState(true);
  return (
    <div className={`search ${isopen ? "active" : ""}`}>
      <input type="text" className="input" placeholder="search..."></input>
      <button
        className="btn"
        onClick={() => {
          setIsOpen((open) => !open);
        }}
      >
        <i className="fas fa-search"></i>
      </button>
    </div>
  );
}
