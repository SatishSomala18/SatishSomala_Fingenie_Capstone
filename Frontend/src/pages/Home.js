import React from "react";

function Home(props) {
  return (
    <div className="min-vh-100 bg-success">

      {/* ── Navbar ── */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-3 px-lg-5">

        {/* Left: Company logo + Bank name */}
        <div className="d-flex align-items-center gap-2">
          <div
            className="bg-white rounded d-flex align-items-center justify-content-center fw-bold text-primary"
            style={{ width: 42, height: 42, fontSize: 18 }}
          >
            FG
          </div>
          <span className="navbar-brand mb-0 fs-5 fw-semibold ms-1">FinGenie Bank</span>
        </div>

        {/* Center: Nav links */}
        <div className="d-none d-lg-flex gap-4 ms-5 me-auto">
          <a href="/about" className="text-white text-decoration-none opacity-75 fw-medium">About</a>
          <a href="/contact" className="text-white text-decoration-none opacity-75 fw-medium">Contact</a>
        </div>

        {/* Right: Small bank logo/badge */}
        <div
          className="d-none d-lg-flex align-items-center justify-content-center bg-white bg-opacity-25 rounded fw-bold text-white"
          style={{ width: 40, height: 40, fontSize: 13 }}
        >
          FG
        </div>

      </nav>

      {/* ── Hero Banner ── */}
      <div className="bg-success bg-gradient text-white py-5 px-3 text-center">
        <span className="badge bg-success fs-6 px-3 py-2 rounded-pill mb-3 d-inline-block">
          ✔ RBI Regulated &amp; Insured
        </span>
        <h1 className="display-5 fw-bold mb-2">Welcome to FinGenie</h1>
        <p className="lead opacity-75 mb-4">Smart Banking for Smart People</p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <button
            className="btn btn-light btn-lg fw-semibold px-4"
            onClick={() => props.history.push("/login")}
          >
            Login
          </button>


          <button
            className="btn btn-warning btn-lg fw-semibold px-4"
            onClick={() => props.history.push("/register")}
          >
            Register
          </button>


        </div>
      </div>

      {/* ── Stats Row ── */}
      <div className="bg-white border-bottom py-3">
        <div className="container">
          <div className="row text-center">
            <div className="col-4 border-end">
              <div className="fs-4 fw-bold text-primary">2M+</div>
              <div className="text-muted small">Customers</div>
            </div>
            <div className="col-4 border-end">
              <div className="fs-4 fw-bold text-primary">₹500Cr</div>
              <div className="text-muted small">Assets Managed</div>
            </div>
            <div className="col-4">
              <div className="fs-4 fw-bold text-primary">99.9%</div>
              <div className="text-muted small">Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main 3-column layout ── */}
      <div className="container py-5">
        <div className="row g-4">

          {/* ── LEFT: Account types ── */}
          <div className="col-12 col-md-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-header bg-white fw-semibold text-muted text-uppercase small border-bottom">
                Account Types
              </div>
              <div className="list-group list-group-flush">

                <button
                  className="list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 border-0"
                  onClick={() => props.history.push("/savings")}
                >
                  <div
                    className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center text-success fw-bold"
                    style={{ width: 40, height: 40, fontSize: 16 }}
                  >
                    S
                  </div>
                  <div>
                    <div className="fw-semibold">Savings Account</div>
                    <div className="text-muted small">Up to 6.5% p.a.</div>
                  </div>
                  <span className="ms-auto text-muted">&rsaquo;</span>
                </button>

                <button
                  className="list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 border-0"
                  onClick={() => props.history.push("/investment")}
                >
                  <div
                    className="rounded-circle bg-warning bg-opacity-10 d-flex align-items-center justify-content-center text-warning fw-bold"
                    style={{ width: 40, height: 40, fontSize: 16 }}
                  >
                    I
                  </div>
                  <div>
                    <div className="fw-semibold">Investment Plans</div>
                    <div className="text-muted small">Mutual funds &amp; SIPs</div>
                  </div>
                  <span className="ms-auto text-muted">&rsaquo;</span>
                </button>

                <button
                  className="list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 border-0"
                  onClick={() => props.history.push("/current")}
                >
                  <div
                    className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center text-primary fw-bold"
                    style={{ width: 40, height: 40, fontSize: 16 }}
                  >
                    C
                  </div>
                  <div>
                    <div className="fw-semibold">Current Account</div>
                    <div className="text-muted small">For businesses</div>
                  </div>
                  <span className="ms-auto text-muted">&rsaquo;</span>
                </button>

                <button
                  className="list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 border-0"
                  onClick={() => props.history.push("/loans")}
                >
                  <div
                    className="rounded-circle bg-danger bg-opacity-10 d-flex align-items-center justify-content-center text-danger fw-bold"
                    style={{ width: 40, height: 40, fontSize: 16 }}
                  >
                    L
                  </div>
                  <div>
                    <div className="fw-semibold">Loans</div>
                    <div className="text-muted small">Home, personal &amp; more</div>
                  </div>
                  <span className="ms-auto text-muted">&rsaquo;</span>
                </button>

              </div>
            </div>
          </div>

          {/* ── CENTER: Features ── */}
          <div className="col-12 col-md-6">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-1">Everything you need in one place</h4>
                <p className="text-muted mb-4">Open an account in minutes. No paperwork, no branch visits.</p>

                <div className="row g-3">
                  <div className="col-6">
                    <div className="bg-success bg-opacity-10 rounded-3 p-3 h-100">
                      <div className="fw-semibold text-success mb-1">Savings Account</div>
                      <div className="text-muted small">High interest rates up to 6.5% per annum</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-warning bg-opacity-10 rounded-3 p-3 h-100">
                      <div className="fw-semibold text-warning mb-1">Investment Plans</div>
                      <div className="text-muted small">Mutual funds, SIPs and fixed deposits</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-primary bg-opacity-10 rounded-3 p-3 h-100">
                      <div className="fw-semibold text-primary mb-1">Current Account</div>
                      <div className="text-muted small">Zero-balance business accounts</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-danger bg-opacity-10 rounded-3 p-3 h-100">
                      <div className="fw-semibold text-danger mb-1">Loans</div>
                      <div className="text-muted small">Home, personal and business loans</div>
                    </div>
                  </div>
                </div>

                <hr className="my-4" />

                <div className="d-flex flex-wrap gap-3">
                  <div className="d-flex align-items-center gap-2 text-muted small">
                    <span className="badge bg-secondary rounded-circle p-1">&nbsp;</span>
                    256-bit encryption
                  </div>
                  <div className="d-flex align-items-center gap-2 text-muted small">
                    <span className="badge bg-secondary rounded-circle p-1">&nbsp;</span>
                    24/7 support
                  </div>
                  <div className="d-flex align-items-center gap-2 text-muted small">
                    <span className="badge bg-secondary rounded-circle p-1">&nbsp;</span>
                    Instant transfers
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Auth card ── */}
          <div className="col-12 col-md-3">
            <div className="card shadow-sm border-0 mb-3">
              <div className="card-body p-4 text-center">
                <h5 className="fw-bold mb-1">Start Banking Today</h5>
                <p className="text-muted small mb-4">Access your account or open a new one in minutes.</p>
                <button
                  className="btn btn-primary w-100 fw-semibold mb-2 py-2"
                  onClick={() => props.history.push("/login")}
                >
                  Login
                </button>

                <div className="text-muted mb-2" style={{ fontSize: 10 }}>* For Existing Users</div>

                <button
                  className="btn btn-outline-primary w-100 fw-semibold py-2"
                  onClick={() => props.history.push("/register")}
                >
                  Register
                </button>
                <div className="text-muted mt-1" style={{ fontSize: 10 }}>* For New Users</div>
              </div>
            </div>

            <div className="card shadow-sm border-0 bg-primary text-white">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">Why FinGenie?</h6>
                <ul className="list-unstyled mb-0 small">
                  <li className="mb-2 opacity-75">✔ RBI regulated &amp; insured</li>
                  <li className="mb-2 opacity-75">✔ Zero hidden charges</li>
                  <li className="mb-2 opacity-75">✔ Instant account opening</li>
                  <li className="mb-0 opacity-75">✔ 24/7 customer support</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;