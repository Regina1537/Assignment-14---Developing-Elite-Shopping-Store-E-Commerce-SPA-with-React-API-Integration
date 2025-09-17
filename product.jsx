function Products() {
    isMounted = false;
    };
 [];
    
    
    if (loading) {
    return (
    <div className="container py-5">
    <div className="d-flex justify-content-center align-items-center" style={{minHeight: 240}}>
    <div className="spinner-border" role="status" aria-hidden="true"></div>
    <span className="ms-2">Loading products…</span>
    </div>
    </div>
    );
    }
    
    
    if (error) {
    return (
    <div className="container py-5">
    <div className="alert alert-danger" role="alert">{error}</div>
    </div>
    );
    }
    
    
    return (
    <div className="container py-5">
    <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="h3 mb-0">Products</h2>
    <span className="text-muted small">{products.length} items</span>
    </div>
    <div className="row g-4">
    {products.map((p) => (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={p.id}>
    <div className="card h-100 shadow-sm">
    <img
    src={p.image}
    alt={p.title}
    className="card-img-top"
    style={{objectFit: "contain", height: 220}}
    />
    <div className="card-body d-flex flex-column">
    <h6 className="card-title" title={p.title} style={{minHeight: 48}}>
    {p.title.length > 60 ? p.title.slice(0, 57) + "…" : p.title}
    </h6>
    <div className="mt-auto d-flex justify-content-between align-items-center">
    <span className="fw-bold">${p.price.toFixed(2)}</span>
    <Link to={`/products/${p.id}`} className="btn btn-primary btn-sm">View Product</Link>
    </div>
    </div>
    </div>
    </div>
    ))}
    </div>
    </div>
    );
