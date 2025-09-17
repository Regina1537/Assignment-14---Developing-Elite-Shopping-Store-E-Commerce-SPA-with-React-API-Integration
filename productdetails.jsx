function ProductDetails() {
    return () => {
    isMounted = false;
    };
    } [id];
    
    
    if (loading) {
    return (
    <div className="container py-5">
    <div className="d-flex justify-content-center align-items-center" style={{minHeight: 240}}>
    <div className="spinner-border" role="status" aria-hidden="true"></div>
    <span className="ms-2">Loading product…</span>
    </div>
    </div>
    );
    }
    
    
    if (error) {
    return (
    <div className="container py-5">
    <div className="alert alert-danger" role="alert">{error}</div>
    <button className="btn btn-outline-secondary mt-3" onClick={() => navigate(-1)}>Go Back</button>
    </div>
    );
    }
    
    
    if (!data) return null;
    
    
    return (
    <div className="container py-5">
    <div className="row g-4">
    <div className="col-12 col-lg-5">
    <div className="border rounded-4 p-4 d-flex align-items-center justify-content-center">
    <img
    src={data.image}
    alt={data.title}
    className="img-fluid"
    style={{objectFit: "contain", maxHeight: 420}}
    />
    </div>
    </div>
    <div className="col-12 col-lg-7">
    <h2 className="h3">{data.title}</h2>
    <div className="d-flex align-items-center gap-3 mt-2">
    <span className="badge text-bg-secondary text-capitalize">{data.category}</span>
    {data?.rating && (
    <span className="text-warning">
    ★ {Number(data.rating.rate).toFixed(1)}
    <span className="text-muted ms-1">({data.rating.count} reviews)</span>
    </span>
    )}
    </div>
    <h3 className="display-6 mt-3">${Number(data.price).toFixed(2)}</h3>
    <p className="mt-3 text-muted" style={{whiteSpace: "pre-wrap"}}>{data.description}</p>
    <div className="mt-4 d-flex gap-3">
    <button className="btn btn-primary">Add to Cart</button>
    <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Back</button>
    </div>
    </div>
    </div>
    </div>
    );
