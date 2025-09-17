// --- Layout Components ---
function Navbar() {
    return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
    <div className="container">
    <Link to="/" className="navbar-brand fw-semibold">Elite shop joanns</Link>
    <button
    className="navbar-toggler"
    type="button"
    data-bs-toggle="collapse"
    data-bs-target="#navbarsExample"
    aria-controls="navbarsExample"
    aria-expanded="false"
    aria-label="Toggle navigation"
    >
    <span className="navbar-toggler-icon"></span>
    </button>
    
    
    <div className="collapse navbar-collapse" id="navbarsExample">
    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
    <li className="nav-item">
    <Link to="/" className="nav-link">Home</Link>
    </li>
    <li className="nav-item">
    <Link to="/products" className="nav-link">Products</Link>
    </li>
    </ul>
    </div>
    </div>
    </nav>
    );
    }