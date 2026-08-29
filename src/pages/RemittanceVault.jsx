import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Download,
  Trash2,
  X,
  Wallet,
  FileText,
} from "lucide-react";

import "./RemittanceVault.css";

function RemittanceVault() {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      documentNo: "REM-001",
      supplier: "AgroSource Pvt. Ltd.",
      date: "28 Aug 2026",
      amount: 185000,
      type: "Payment Advice",
      status: "Available",
    },
    {
      id: 2,
      documentNo: "REM-002",
      supplier: "FreshHarvest Foods",
      date: "27 Aug 2026",
      amount: 275000,
      type: "Remittance Advice",
      status: "Available",
    },
    {
      id: 3,
      documentNo: "REM-003",
      supplier: "PackRight Industries",
      date: "25 Aug 2026",
      amount: 95000,
      type: "Payment Advice",
      status: "Archived",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    supplier: "",
    date: "",
    amount: "",
    type: "Payment Advice",
    status: "Available",
  });

  const filteredDocuments = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return documents;
    }

    return documents.filter((document) =>
      [
        document.documentNo,
        document.supplier,
        document.date,
        document.amount,
        document.type,
        document.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [documents, search]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddModal() {
    setForm({
      supplier: "",
      date: "",
      amount: "",
      type: "Payment Advice",
      status: "Available",
    });

    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.supplier ||
      !form.date ||
      !form.amount
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const newDocument = {
      id: Date.now(),
      documentNo: `REM-${String(
        documents.length + 1
      ).padStart(3, "0")}`,
      supplier: form.supplier,
      date: form.date,
      amount: Number(form.amount),
      type: form.type,
      status: form.status,
    };

    setDocuments((previous) => [
      ...previous,
      newDocument,
    ]);

    closeModal();
  }

  function deleteDocument(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) {
      return;
    }

    setDocuments((previous) =>
      previous.filter(
        (document) => document.id !== id
      )
    );
  }

  function viewDocument(document) {
    alert(
      `Viewing ${document.documentNo}\n\nSupplier: ${document.supplier}\nType: ${document.type}\nAmount: ₹${document.amount.toLocaleString(
        "en-IN"
      )}`
    );
  }

  function downloadDocument(document) {
    alert(
      `Download started for ${document.documentNo}`
    );
  }

  return (
    <div className="remittance-page">

      {/* HEADER */}

      <div className="cstrip">

        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">

            <div className="cstrip__avatar">
              <Wallet size={19} />
            </div>

            <span className="cstrip__online-dot"></span>

          </div>

          <div>

            <div className="cstrip__title">
              Remittance Vault
            </div>

            <div className="cstrip__sub">
              Access and manage remittance documents.
            </div>

          </div>

        </div>

        <button
          className="cstrip__action-btn"
          onClick={openAddModal}
        >
          <Plus size={14} />
          Add Document
        </button>

      </div>


      {/* DOCUMENT LIST */}

      <div className="remittance-list">

        <div className="remittance-toolbar">

          <div className="remittance-toolbar-title">

            <FileText size={15} />

            <span>
              Remittance Documents
            </span>

            <span className="remittance-count">
              {documents.length}
            </span>

          </div>


          <div className="remittance-search">

            <Search size={14} />

            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
              >
                <X size={12} />
              </button>
            )}

          </div>

        </div>


        {/* TABLE */}

        <div className="remittance-table-container">

          <table className="remittance-table">

            <thead>

              <tr>
                <th>SR.</th>
                <th>DOCUMENT NO.</th>
                <th>SUPPLIER</th>
                <th>DATE</th>
                <th>AMOUNT</th>
                <th>DOCUMENT TYPE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>

            </thead>

            <tbody>

              {filteredDocuments.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="remittance-empty"
                  >
                    No remittance documents found.
                  </td>

                </tr>

              ) : (

                filteredDocuments.map(
                  (document, index) => (

                    <tr key={document.id}>

                      <td>
                        {String(
                          index + 1
                        ).padStart(2, "0")}
                      </td>

                      <td>
                        <span className="remittance-code">
                          {document.documentNo}
                        </span>
                      </td>

                      <td>
                        <strong>
                          {document.supplier}
                        </strong>
                      </td>

                      <td>
                        {document.date}
                      </td>

                      <td>
                        ₹
                        {Number(
                          document.amount
                        ).toLocaleString("en-IN")}
                      </td>

                      <td>
                        {document.type}
                      </td>

                      <td>

                        <span
                          className={`remittance-status ${document.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          <span></span>
                          {document.status}
                        </span>

                      </td>

                      <td>

                        <div className="remittance-actions">

                          <button
                            type="button"
                            className="remittance-view-btn"
                            onClick={() =>
                              viewDocument(
                                document
                              )
                            }
                            title="View"
                          >
                            <Eye size={13} />
                          </button>

                          <button
                            type="button"
                            className="remittance-download-btn"
                            onClick={() =>
                              downloadDocument(
                                document
                              )
                            }
                            title="Download"
                          >
                            <Download size={13} />
                          </button>

                          <button
                            type="button"
                            className="remittance-delete-btn"
                            onClick={() =>
                              deleteDocument(
                                document.id
                              )
                            }
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>


        <div className="remittance-footer">
          Showing {filteredDocuments.length} of{" "}
          {documents.length} documents
        </div>

      </div>


      {/* MODAL */}

      {showModal && (

        <div
          className="remittance-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="remittance-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="remittance-modal-header">

              <div>

                <h2>
                  Add Remittance Document
                </h2>

                <p>
                  Enter the document details below.
                </p>

              </div>

              <button
                type="button"
                onClick={closeModal}
              >
                <X size={16} />
              </button>

            </div>


            <form onSubmit={handleSubmit}>

              <div className="remittance-form-grid">

                <div className="remittance-field remittance-field-full">

                  <label>
                    Supplier *
                  </label>

                  <input
                    type="text"
                    name="supplier"
                    value={form.supplier}
                    onChange={handleChange}
                    placeholder="Enter supplier name"
                  />

                </div>


                <div className="remittance-field">

                  <label>
                    Document Date *
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                  />

                </div>


                <div className="remittance-field">

                  <label>
                    Amount *
                  </label>

                  <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                  />

                </div>


                <div className="remittance-field">

                  <label>
                    Document Type
                  </label>

                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                  >

                    <option value="Payment Advice">
                      Payment Advice
                    </option>

                    <option value="Remittance Advice">
                      Remittance Advice
                    </option>

                  </select>

                </div>


                <div className="remittance-field">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >

                    <option value="Available">
                      Available
                    </option>

                    <option value="Archived">
                      Archived
                    </option>

                  </select>

                </div>

              </div>


              <div className="remittance-modal-actions">

                <button
                  type="button"
                  className="remittance-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="remittance-submit-btn"
                >
                  Add Document
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default RemittanceVault;