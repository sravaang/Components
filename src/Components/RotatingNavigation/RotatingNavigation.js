function RotatingNavigation() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={`container ${open ? "show-nav" : ""}`}>
        <div className="circle-container">
          <div className="circle">
            <button className="close" onClick={() => setOpen(false)}>
              <i className="fas fa-times"></i>
            </button>
            <button
              className={`open `}
              onClick={() => {
                setOpen(true);
              }}
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
        <div className="content">
          <h1>Amazing Content</h1>
          <small>Sravan Kumar</small>
          <p>
            Exercitation mollit mollit incididunt consequat proident incididunt
            consequat dolore eu qui elit ut. Nulla ex ex labore in aliquip.
            Reprehenderit nisi non esse dolor. Aute minim ullamco esse velit
            veniam voluptate cillum incididunt. Fugiat consequat Lorem
            incididunt minim qui.
          </p>

          <h3>My Dog</h3>
          <img src="https://plus.unsplash.com/premium_photo-1666777247416-ee7a95235559?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZG9nfGVufDB8fDB8fHww"></img>
          <p>
            Magna nostrud sit in ad. Aute incididunt elit minim proident
            incididunt esse quis aute. Minim cillum incididunt sit sunt ex
            labore mollit tempor consectetur cillum. Excepteur esse consectetur
            id laborum. Enim amet occaecat cupidatat non ipsum. Ad qui Lorem
            proident sint adipisicing ex nulla nisi amet esse exercitation
            commodo excepteur veniam. Eu esse ut deserunt occaecat id fugiat
            ipsum non sunt cillum minim dolor.
          </p>
        </div>
      </div>
      <nav>
        <ul>
          <li>
            <i className="fas fa-home"> </i>Home
          </li>
          <li>
            <i className="fas fa-user-alt"> </i>About
          </li>
          <li>
            <i className="fas fa-envelope"> </i>Contact
          </li>
        </ul>
      </nav>
    </>
  );
}
