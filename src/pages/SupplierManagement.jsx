import { useMemo, useState } from "react";
import {
  Plus,
  Users,
  ChevronDown,
  LayoutGrid,
  ShieldCheck,
  FileText,
  Link2,
  Search,
  RotateCcw,
  Edit3,
  Shield,
  X,
  Phone,
  Mail
} from "lucide-react";

import "./SupplierManagement.css";

const SUPPLIER_DATA = {
  fresh: [
    {
      code: "S-001",
      name: "AgroSource Materials Pvt Ltd",
      type: "Material",
      typeKind: "material",
      state: "Maharashtra",
      country: "India",
      contact: "Rohit Deshmukh",
      phone: "+91-9011033444",
      email: "rohit@agrosource.in",
      wa: true,
      contacts: [
        {
          name: "Rohit Deshmukh",
          role: "Primary",
          phone: "+91-9011033444",
          email: "rohit@agrosource.in"
        },
        {
          name: "Priya Kulkarni",
          role: "Accounts",
          phone: "+91-9011033555",
          email: "priya@agrosource.in"
        },
        {
          name: "Amit Verma",
          role: "Logistics",
          phone: "+91-9011033666",
          email: "amit@agrosource.in"
        }
      ]
    },

    {
      code: "S-002",
      name: "BlueLine Logistics",
      type: "Logistics",
      typeKind: "logistics",
      state: "Gujarat",
      country: "India",
      contact: "Anita Shah",
      phone: "+91-9123456789",
      email: "anita@bluelinelog.com",
      wa: true
    },

    {
      code: "S-003",
      name: "PureChem Industries",
      type: "Material",
      typeKind: "material",
      state: "Tamil Nadu",
      country: "India",
      contact: "Karthik Raman",
      phone: "+91-9898989800",
      email: "karthik@purechem.in",
      wa: false
    },

    {
      code: "S-004",
      name: "Gulf Trade Services FZE",
      type: "Service",
      typeKind: "services",
      state: "Dubai",
      country: "UAE",
      contact: "Ahmed Al-Farsi",
      phone: "+971-501234567",
      email: "ahmed@gulftrade.ae",
      wa: true,
      contacts: [
        {
          name: "Ahmed Al-Farsi",
          role: "Primary",
          phone: "+971-501234567",
          email: "ahmed@gulftrade.ae"
        },
        {
          name: "Layla Hassan",
          role: "Compliance",
          phone: "+971-501234890",
          email: "layla@gulftrade.ae"
        }
      ]
    },

    {
      code: "S-005",
      name: "SwiftCargo Freight",
      type: "Logistics",
      typeKind: "logistics",
      state: "Karnataka",
      country: "India",
      contact: "Deepak Jain",
      phone: "+91-9001122334",
      email: "deepak@swiftcargo.com",
      wa: false
    },

    {
      code: "S-006",
      name: "NutriPack Supplies",
      type: "Material",
      typeKind: "material",
      state: "Maharashtra",
      country: "India",
      contact: "Durgesh Urkude",
      phone: "+91-7218663502",
      email: "durgesh@nutripack.in",
      wa: true,
      contacts: [
        {
          name: "Durgesh Urkude",
          role: "Primary",
          phone: "+91-7218663502",
          email: "durgesh@nutripack.in"
        },
        {
          name: "Sneha Joshi",
          role: "Sales",
          phone: "+91-7218663600",
          email: "sneha@nutripack.in"
        },
        {
          name: "Ravi Menon",
          role: "Accounts",
          phone: "+91-7218663700",
          email: "ravi@nutripack.in"
        },
        {
          name: "Pooja Rao",
          role: "Quality",
          phone: "+91-7218663800",
          email: "pooja@nutripack.in"
        }
      ]
    },

    {
      code: "S-007",
      name: "GreenField Consultants",
      type: "Service",
      typeKind: "services",
      state: "Delhi",
      country: "India",
      contact: "Manoj Jacob",
      phone: "+91-9876543210",
      email: "manoj@greenfield.in",
      wa: false
    },

    {
      code: "S-008",
      name: "Metro Pack Materials",
      type: "Material",
      typeKind: "material",
      state: "West Bengal",
      country: "India",
      contact: "Ankit Sharma",
      phone: "+91-9876512345",
      email: "ankit@metropack.com",
      wa: true
    },

    {
      code: "S-009",
      name: "Oceanic Shipping Lines",
      type: "Logistics",
      typeKind: "logistics",
      state: "Kerala",
      country: "India",
      contact: "Reshma Menon",
      phone: "+91-9847001122",
      email: "reshma@oceanic.in",
      wa: true
    },

    {
      code: "S-010",
      name: "PrimeRaw Chemicals",
      type: "Material",
      typeKind: "material",
      state: "Rajasthan",
      country: "India",
      contact: "Vivek Saini",
      phone: "+91-9928003344",
      email: "vivek@primeraw.in",
      wa: false
    },

    {
      code: "S-011",
      name: "Apex Audit Advisors",
      type: "Service",
      typeKind: "services",
      state: "Telangana",
      country: "India",
      contact: "Sneha Reddy",
      phone: "+91-9000556677",
      email: "sneha@apexaudit.in",
      wa: true
    },

    {
      code: "S-012",
      name: "CargoWing Express FZE",
      type: "Logistics",
      typeKind: "logistics",
      state: "Abu Dhabi",
      country: "UAE",
      contact: "Omar Saeed",
      phone: "+971-502233445",
      email: "omar@cargowing.ae",
      wa: true
    },

    {
      code: "S-013",
      name: "AgriPack Solutions",
      type: "Material",
      typeKind: "material",
      state: "Punjab",
      country: "India",
      contact: "Harpreet Kaur",
      phone: "+91-9812003344",
      email: "harpreet@agripack.in",
      wa: false
    },

    {
      code: "S-014",
      name: "TradeBridge Consulting",
      type: "Service",
      typeKind: "services",
      state: "Maharashtra",
      country: "India",
      contact: "Nilesh Patil",
      phone: "+91-9011778899",
      email: "nilesh@tradebridge.in",
      wa: true
    },

    {
      code: "S-015",
      name: "IronCore Industrial",
      type: "Material",
      typeKind: "material",
      state: "Odisha",
      country: "India",
      contact: "Sanjay Behera",
      phone: "+91-9437001122",
      email: "sanjay@ironcore.in",
      wa: true
    }
  ],

  recurring: [
    {
      code: "S-101",
      name: "Everest Raw Materials",
      type: "Material",
      typeKind: "material",
      state: "Maharashtra",
      country: "India",
      contact: "Sunita Pawar",
      phone: "+91-9011000111",
      email: "sunita@everestraw.in",
      wa: true
    },

    {
      code: "S-102",
      name: "TransWorld Logistics",
      type: "Logistics",
      typeKind: "logistics",
      state: "Gujarat",
      country: "India",
      contact: "Vikram Patel",
      phone: "+91-9122003344",
      email: "vikram@transworld.com",
      wa: true
    },

    {
      code: "S-103",
      name: "Apex Advisory Services",
      type: "Service",
      typeKind: "services",
      state: "Karnataka",
      country: "India",
      contact: "Priya Nair",
      phone: "+91-9890011223",
      email: "priya@apexadvisory.in",
      wa: false
    },

    {
      code: "S-104",
      name: "Orient Chem Supplies",
      type: "Material",
      typeKind: "material",
      state: "Tamil Nadu",
      country: "India",
      contact: "Suresh Iyer",
      phone: "+91-9845566778",
      email: "suresh@orientchem.in",
      wa: true
    },

    {
      code: "S-105",
      name: "FastTrack Freight FZE",
      type: "Logistics",
      typeKind: "logistics",
      state: "Sharjah",
      country: "UAE",
      contact: "Yusuf Khan",
      phone: "+971-509876543",
      email: "yusuf@fasttrack.ae",
      wa: true
    }
  ]
};


function SupplierManagement() {

  const [workflowOpen, setWorkflowOpen] = useState(true);

  const [activeTab, setActiveTab] = useState("fresh");

  const [search, setSearch] = useState("");

  const [contactSupplier, setContactSupplier] = useState(null);

  const [showAddSupplier, setShowAddSupplier] = useState(false);

  const suppliers = useMemo(() => {

    const list = SUPPLIER_DATA[activeTab] || [];

    if (!search.trim()) {
      return list;
    }

    const query = search.toLowerCase();

    return list.filter((supplier) =>
      [
        supplier.code,
        supplier.name,
        supplier.type,
        supplier.state,
        supplier.country,
        supplier.contact,
        supplier.phone,
        supplier.email
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );

  }, [activeTab, search]);


  return (
    <div className="supplier-page">

      {/* ================= HEADER ================= */}

      <div className="cstrip">

        <span className="cstrip__accent" />
        <span className="cstrip__glow" />
        <span className="cstrip__sheen" />

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">

            <div className="cstrip__avatar">
              <Users size={17} />
            </div>

            <span className="cstrip__online-dot" />

          </div>


          <div>

            <div className="cstrip__title">
              Supplier Management
            </div>

            <div className="cstrip__sub">
              Manage supplier onboarding, compliance
              verification, and product mapping for
              procurement readiness.
            </div>

          </div>

        </div>


        <div className="cstrip__right">

          <button
            type="button"
            className="cstrip__action-btn"
            onClick={() => setShowAddSupplier(true)}
          >
            <Plus size={13} />
            Add Supplier
          </button>

        </div>

      </div>


      {/* ================= WORKFLOW ================= */}

      <div className="bref-box">

        <button
          type="button"
          className="bref-box__header"
          onClick={() => setWorkflowOpen(!workflowOpen)}
        >

          <div className="bref-box__header-ico">
            <Users size={13} />
          </div>


          <div className="bref-box__header-mid">

            <div className="bref-box__header-row">

              <div className="bref-box__header-label">
                Supplier Management
              </div>

              <div className="bref-box__header-sep" />

              <div className="bref-box__header-title">
                What We Are Doing Here
              </div>

            </div>

            <div className="bref-box__header-sub">
              Creating suppliers, verifying compliance,
              and mapping products for procurement.
            </div>

          </div>


          <div className="bref-box__header-right">

            <div
              className={`bref-box__toggle ${
                workflowOpen ? "open" : ""
              }`}
            >
              <ChevronDown size={10} />
            </div>

          </div>

        </button>


        {workflowOpen && (

          <div className="bref-box__body">

            {/* STEP 1 */}
            <div className="bref-item">

              <div className="bref-item__top">

                <div className="bref-item__ico">
                  <LayoutGrid size={11} />
                </div>

                <span className="bref-item__num">
                  Step 01
                </span>

              </div>

              <div className="bref-item__title">
                Create Supplier
              </div>

              <div className="bref-item__desc">
                Create supplier profiles and business details.
              </div>

            </div>


            {/* STEP 2 */}
            <div className="bref-item">

              <div className="bref-item__top">

                <div className="bref-item__ico">
                  <ShieldCheck size={11} />
                </div>

                <span className="bref-item__num">
                  Step 02
                </span>

              </div>

              <div className="bref-item__title">
                KYC / Due Diligence
              </div>

              <div className="bref-item__desc">
                Verify supplier compliance and authenticity.
              </div>

            </div>


            {/* STEP 3 */}
            <div className="bref-item">

              <div className="bref-item__top">

                <div className="bref-item__ico">
                  <FileText size={11} />
                </div>

                <span className="bref-item__num">
                  Step 03
                </span>

              </div>

              <div className="bref-item__title">
                Trade & Compliance Documentation
              </div>

              <div className="bref-item__desc">
                Manage licenses, certifications, and
                procurement documents.
              </div>

            </div>


            {/* STEP 4 */}
            <div className="bref-item">

              <div className="bref-item__top">

                <div className="bref-item__ico">
                  <Link2 size={11} />
                </div>

                <span className="bref-item__num">
                  Step 04
                </span>

              </div>

              <div className="bref-item__title">
                Product Mapping
              </div>

              <div className="bref-item__desc">
                Link suppliers with products, pricing,
                and procurement terms.
              </div>

            </div>

          </div>

        )}

      </div>


      {/* ================= SUPPLIER LIST ================= */}

      <div className="sl-wrap">

        {/* TOOLBAR */}

        <div className="sl-toolbar">

          <div className="sl-tabs">

            <button
              type="button"
              className={`sl-tab ${
                activeTab === "fresh" ? "is-active" : ""
              }`}
              onClick={() => setActiveTab("fresh")}
            >
              <Users size={14} />
              <span>Fresh Suppliers</span>
              <span className="sl-tab-count">
                {SUPPLIER_DATA.fresh.length}
              </span>
            </button>


            <button
              type="button"
              className={`sl-tab ${
                activeTab === "recurring" ? "is-active" : ""
              }`}
              onClick={() => setActiveTab("recurring")}
            >
              <RotateCcw size={14} />
              <span>Recurring Suppliers</span>
              <span className="sl-tab-count">
                {SUPPLIER_DATA.recurring.length}
              </span>
            </button>

          </div>


          {/* SEARCH */}

          <div className="sl-search">

            <Search
              size={16}
              className="sl-search-ico"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search suppliers by name, code, type, state, country, contact, phone or email..."
            />

            {search && (
              <button
                type="button"
                className="sl-search-clear"
                onClick={() => setSearch("")}
              >
                <X size={13} />
              </button>
            )}

          </div>

        </div>


        {/* TABLE */}

        <div className="sl-table-container">

          <table className="sl-table">

            <thead>

              <tr>
                <th>#</th>
                <th>Code</th>
                <th>Supplier Name</th>
                <th>Type</th>
                <th>State</th>
                <th>Country</th>
                <th>Contact</th>
                <th>Phone</th>
                <th>Email</th>
                <th>WhatsApp</th>
                <th>Actions</th>
              </tr>

            </thead>


            <tbody>

              {suppliers.length > 0 ? (

                suppliers.map((supplier, index) => (

                  <SupplierRow
                    key={supplier.code}
                    supplier={supplier}
                    index={index}
                    onContacts={() =>
                      setContactSupplier(supplier)
                    }
                  />

                ))

              ) : (

                <tr>

                  <td
                    colSpan="11"
                    className="sl-empty"
                  >
                    No suppliers found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>


        {/* FOOTER */}

        <div className="sl-footer">

          <span>
            Showing {suppliers.length} of{" "}
            {SUPPLIER_DATA[activeTab].length} suppliers
          </span>

        </div>

      </div>


      {/* ================= CONTACT MODAL ================= */}

      {contactSupplier && (

        <ContactModal
          supplier={contactSupplier}
          onClose={() => setContactSupplier(null)}
        />

      )}


      {/* ================= ADD SUPPLIER ================= */}

      {showAddSupplier && (

        <AddSupplierModal
          onClose={() => setShowAddSupplier(false)}
        />

      )}

    </div>
  );
}


/* =====================================================
   SUPPLIER ROW
===================================================== */

function SupplierRow({
  supplier,
  index,
  onContacts
}) {

  return (
    <tr>

      <td>
        <span className="sl-sr">
          {index + 1}
        </span>
      </td>


      <td>
        <span className="sl-code">
          {supplier.code}
        </span>
      </td>


      <td>
        <span className="sl-name">
          {supplier.name}
        </span>
      </td>


      <td>

        <span
          className={`sl-pill sl-pill--${supplier.typeKind}`}
        >
          <span className="sl-pill-dot" />
          {supplier.type}
        </span>

      </td>


      <td>
        <span className="sl-state">
          {supplier.state}
        </span>
      </td>


      <td>
        <span className="sl-country">
          {supplier.country}
        </span>
      </td>


      <td>

        <span className="sl-contact-wrap">

          <span className="sl-contact">
            {supplier.contact}
          </span>

          {supplier.contacts &&
            supplier.contacts.length > 1 && (

              <button
                type="button"
                className="sl-contact-more"
                title={`View all ${supplier.contacts.length} contacts`}
                onClick={onContacts}
              >
                +{supplier.contacts.length - 1}
              </button>

            )}

        </span>

      </td>


      <td>
        <span className="sl-phone">
          {supplier.phone}
        </span>
      </td>


      <td>
        <a
          className="sl-email"
          href={`mailto:${supplier.email}`}
        >
          {supplier.email}
        </a>
      </td>


      <td>

        {supplier.wa ? (

          <span className="sl-wa sl-wa--yes">
            <span className="sl-wa-dot" />
            Yes
          </span>

        ) : (

          <span className="sl-wa sl-wa--no">
            <span className="sl-wa-dot" />
            No
          </span>

        )}

      </td>


      <td>

        <div className="sl-actions">

          <button
            type="button"
            className="sl-act-btn sl-act-btn--edit"
            title="Edit Supplier"
          >
            <Edit3 size={14} />
          </button>


          <button
            type="button"
            className="sl-act-btn sl-evault-btn"
            title="Evidence Vault"
          >
            <Shield size={14} />
            <span>Evidence Vault</span>
          </button>

        </div>

      </td>

    </tr>
  );
}


/* =====================================================
   CONTACT MODAL
===================================================== */

function ContactModal({
  supplier,
  onClose
}) {

  const contacts = supplier.contacts?.length
    ? supplier.contacts
    : [
        {
          name: supplier.contact,
          role: "Primary",
          phone: supplier.phone,
          email: supplier.email
        }
      ];


  return (
    <div
      className="sc-ov"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >

      <div className="sc-pop">

        <div className="sc-head">

          <div className="sc-head-ico">
            <Users size={17} />
          </div>


          <div>

            <div className="sc-title">
              Contact Persons
            </div>

            <div className="sc-sub">
              {supplier.name} — {contacts.length}{" "}
              contact{contacts.length !== 1 ? "s" : ""}
            </div>

          </div>


          <button
            type="button"
            className="sc-close"
            onClick={onClose}
          >
            <X size={15} />
          </button>

        </div>


        <div className="sc-body">

          {contacts.map((contact, index) => (

            <div
              className="sc-row"
              key={`${contact.name}-${index}`}
            >

              <div className="sc-avatar">
                {contact.name
                  ?.trim()
                  .charAt(0)
                  .toUpperCase()}
              </div>


              <div className="sc-main">

                <div className="sc-name">

                  {contact.name}

                  {index === 0 && (
                    <span className="sc-primary">
                      Primary
                    </span>
                  )}

                  {index !== 0 && contact.role && (
                    <span className="sc-role">
                      {contact.role}
                    </span>
                  )}

                </div>


                <div className="sc-meta">

                  {contact.phone && (
                    <span>
                      <Phone size={11} />
                      {contact.phone}
                    </span>
                  )}

                  {contact.email && (
                    <span>
                      <Mail size={11} />
                      {contact.email}
                    </span>
                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}


/* =====================================================
   ADD SUPPLIER MODAL
===================================================== */

function AddSupplierModal({ onClose }) {

  const [form, setForm] = useState({
    name: "",
    type: "Material",
    state: "",
    country: "",
    contact: "",
    phone: "",
    email: ""
  });


  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

  };


  const handleSubmit = (e) => {

    e.preventDefault();

    console.log("New Supplier:", form);

    onClose();

  };


  return (
    <div
      className="supplier-form-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >

      <div className="supplier-form-modal">

        <div className="supplier-form-header">

          <div>

            <h2>
              Add Supplier
            </h2>

            <p>
              Create a new supplier profile.
            </p>

          </div>


          <button
            type="button"
            onClick={onClose}
          >
            <X size={18} />
          </button>

        </div>


        <form onSubmit={handleSubmit}>

          <div className="supplier-form-grid">

            <div className="form-field">

              <label>
                Supplier Name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter supplier name"
              />

            </div>


            <div className="form-field">

              <label>
                Supplier Type
              </label>

              <select
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                <option>Material</option>
                <option>Logistics</option>
                <option>Service</option>
              </select>

            </div>


            <div className="form-field">

              <label>
                State
              </label>

              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
              />

            </div>


            <div className="form-field">

              <label>
                Country
              </label>

              <input
                name="country"
                value={form.country}
                onChange={handleChange}
                placeholder="Enter country"
              />

            </div>


            <div className="form-field">

              <label>
                Contact Person
              </label>

              <input
                name="contact"
                value={form.contact}
                onChange={handleChange}
                placeholder="Enter contact person"
              />

            </div>


            <div className="form-field">

              <label>
                Phone
              </label>

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />

            </div>


            <div className="form-field form-field-full">

              <label>
                Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />

            </div>

          </div>


          <div className="supplier-form-actions">

            <button
              type="button"
              className="supplier-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="supplier-submit-btn"
            >
              <Plus size={15} />
              Create Supplier
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}


export default SupplierManagement;