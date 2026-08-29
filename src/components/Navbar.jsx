import { useState } from "react";

import {
  Search,
  Grid2X2,
  LockKeyhole,
  CircleGauge,
  Users,
  TrendingUp,
  FileText,
  ShoppingCart,
  Globe2,
  Box,
  Truck,
  Database,
  Moon,
  Sun,
  Maximize,
  Mail,
  Bell,
  ShoppingBasket,
  LogOut,
  ChevronDown,
  ChevronUp,
  Layers,
  Check,
} from "lucide-react";

import "./Navbar.css";

function Navbar({
  darkMode,
  setDarkMode,
  brandMode,
  setBrandMode,
}) {
  const [branchOpen, setBranchOpen] = useState(false);

  const [selectedBranch, setSelectedBranch] = useState({
    name: "Inorbvict Healthcare India Pvt. Ltd",
    location: "Pune, Maharashtra",
    short: "IH",
    color: "orange",
  });

  const branches = [
    {
      name: "Inorbvict Healthcare India Pvt. Ltd",
      location: "Pune, Maharashtra",
      short: "IH",
      color: "orange",
      main: true,
    },
    {
      name: "Inorbvict Agrotech India Pvt. Ltd",
      location: "Pune, Maharashtra",
      short: "IA",
      color: "blue",
    },
    {
      name: "Inorbvict Vortex Corporations",
      location: "Pune, Maharashtra",
      short: "IV",
      color: "green",
    },
  ];

  const handleBranchSelect = (branch) => {
    setSelectedBranch(branch);
    setBranchOpen(false);
  };

  return (
    <header className="navbar">

      {/* ================= TOP HEADER ================= */}

      <div className="top-header">

        {/* IGC LOGO */}
        <div className="brand-section">
          <img
            src="/igc-logo.png"
            alt="IGC"
            className="igc-logo"
          />
        </div>


        {/* SEARCH */}
        <div className="search-wrapper">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search modules, contracts, parties, documents..."
          />

          <span className="shortcut">
            ⌘K
          </span>
        </div>


        {/* ================= COMPANY / BRANCH ================= */}

        <div className="branch-selector-container">

          <button
            className={`company-selector ${
              branchOpen ? "company-selector-open" : ""
            }`}
            onClick={() => setBranchOpen(!branchOpen)}
          >

            <div
              className={`company-icon ${
                selectedBranch.color
              }`}
            >
              <Grid2X2 size={18} />
            </div>

            <div className="company-details">

              <strong>
                {selectedBranch.name}
              </strong>

              <span className="branch-badge">
                MAIN BRANCH
              </span>

            </div>

            {branchOpen ? (
              <ChevronUp size={17} />
            ) : (
              <ChevronDown size={17} />
            )}

          </button>


          {/* ================= DROPDOWN ================= */}

          {branchOpen && (

            <div className="branch-dropdown">

              <div className="branch-dropdown-title">
                SWITCH BRANCH
              </div>


              {/* ALL BRANCHES */}

              <div className="all-branches">

                <div className="all-branches-icon">
                  <Layers size={21} />
                </div>

                <div className="all-branches-text">

                  <strong>
                    All Branches
                  </strong>

                  <span>
                    3 branches
                  </span>

                </div>

              </div>


              <div className="branch-divider"></div>


              {/* BRANCHES */}

              {branches.map((branch) => (

                <div
                  key={branch.name}
                  className={`branch-item ${
                    selectedBranch.name === branch.name
                      ? "selected-branch"
                      : ""
                  }`}
                  onClick={() => handleBranchSelect(branch)}
                >

                  <div
                    className={`branch-avatar ${branch.color}`}
                  >
                    {branch.short}
                  </div>


                  <div className="branch-info">

                    <div className="branch-name-row">

                      <strong>
                        {branch.name}
                      </strong>

                      {branch.main && (
                        <span className="main-badge">
                          MAIN
                        </span>
                      )}

                    </div>

                    <span>
                      {branch.location}
                    </span>

                  </div>


                  {selectedBranch.name === branch.name && (
                    <Check
                      className="selected-check"
                      size={21}
                    />
                  )}

                </div>

              ))}

            </div>

          )}

        </div>


        {/* DEFAULT */}

        {/* ================= BRAND TOGGLE ================= */}

<div className="brand-toggle-wrapper">

  <span className="brand-toggle-label">
    Brand
  </span>

  <button
    className={`brand-toggle ${
      brandMode ? "active" : ""
    }`}
    onClick={() => setBrandMode(!brandMode)}
    aria-label="Toggle brand mode"
  >
    <span className="brand-toggle-circle"></span>
  </button>

</div>


        {/* ACTIONS */}

        <div className="header-actions">

          <button
  className="theme-button"
  onClick={() => setDarkMode(!darkMode)}
  title={
    darkMode
      ? "Switch to light mode"
      : "Switch to dark mode"
  }
>
  {darkMode ? (
    <Sun size={20} />
  ) : (
    <Moon size={20} />
  )}
</button>

          <button>
            <Maximize size={19} />
          </button>

          <button className="notification-icon">
            <Mail size={20} />
            <span></span>
          </button>

          <button className="notification-icon">
            <Bell size={20} />
            <span></span>
          </button>

          <button className="notification-icon">
            <ShoppingBasket size={20} />
            <span></span>
          </button>

          <button className="logout">
            <LogOut size={20} />
          </button>


          {/* PROFILE */}

          <div className="user-profile">

            <div className="profile-circle">
              <div className="profile-head"></div>
              <div className="profile-body"></div>
            </div>

            <span className="online-dot"></span>

          </div>

        </div>

      </div>


      {/* ================= NAVIGATION ================= */}

      <div className="navigation-bar">

        <NavItem
          icon={<Grid2X2 size={15} />}
          text="Dashboard"
        />

        <NavItem
          icon={<LockKeyhole size={15} />}
          text="Credentials Vault"
        />

        <NavItem
          icon={<CircleGauge size={15} />}
          text="Project Navigator"
        />

        <NavItem
          icon={<Users size={15} />}
          text="HRMS"
        />

        <NavItem
          icon={<TrendingUp size={15} />}
          text="Sales Matrix"
        />

        <NavItem
          icon={<FileText size={15} />}
          text="CLM"
        />

        <NavItem
          icon={<ShoppingCart size={15} />}
          text="Procure to Pay (P2P)"
          dropdown
        />

        <NavItem
          icon={<Globe2 size={15} />}
          text="GTS (E-Docs)"
          dropdown
        />

        <NavItem
          icon={<Box size={15} />}
          text="Inventory (WMS)"
        />

        <NavItem
          icon={<Truck size={15} />}
          text="Shipment 360"
        />

        <NavItem
          icon={<Database size={15} />}
          text="Master"
        />

      </div>

    </header>
  );
}


function NavItem({ icon, text, dropdown }) {
  return (
    <div className="nav-item">

      <span className="nav-icon">
        {icon}
      </span>

      <span>
        {text}
      </span>

      {dropdown && (
        <ChevronDown
          size={12}
          className="nav-chevron"
        />
      )}

    </div>
  );
}


export default Navbar;