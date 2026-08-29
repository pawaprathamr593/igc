import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  Receipt,
} from "lucide-react";

import "./SupplierInvoice.css";

function SupplierInvoice() {
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      invoiceNo: "INV-001",
      supplier: "AgroSource Pvt. Ltd.",
      invoiceDate: "28 Aug 2026",
      dueDate: "12 Sep 2026",
      amount: 185000,
      status: "Pending",
    },
    {
      id: 2,
      invoiceNo: "INV-002",
      supplier: "FreshHarvest Foods",
      invoiceDate: "27 Aug 2026",
      dueDate: "10 Sep 2026",
      amount: 275000,
      status: "Paid",
    },
    {
      id: 3,
      invoiceNo: "INV-003",
      supplier: "PackRight Industries",
      invoiceDate: "25 Aug 2026",
      dueDate: "08 Sep 2026",
      amount: 95000,
      status: "Overdue",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);

  const [form, setForm] = useState({
    supplier: "",
    invoiceDate: "",
    dueDate: "",
    amount: "",
    status: "Pending",
  });

  const filteredInvoices = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return invoices;
    }

    return invoices.filter((invoice) =>
      [
        invoice.invoiceNo,
        invoice.supplier,
        invoice.invoiceDate,
        invoice.dueDate,
        invoice.amount,
        invoice.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [invoices, search]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddModal() {
    setEditingInvoice(null);

    setForm({
      supplier: "",
      invoiceDate: "",
      dueDate: "",
      amount: "",
      status: "Pending",
    });

    setShowModal(true);
  }

  function openEditModal(invoice) {
    setEditingInvoice(invoice);

    setForm({
      supplier: invoice.supplier,
      invoiceDate: invoice.invoiceDate,
      dueDate: invoice.dueDate,
      amount: invoice.amount,
      status: invoice.status,
    });

    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingInvoice(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.supplier ||
      !form.invoiceDate ||
      !form.dueDate ||
      !form.amount
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingInvoice) {
      setInvoices((previous) =>
        previous.map((invoice) =>
          invoice.id === editingInvoice.id
            ? {
                ...invoice,
                ...form,
                amount: Number(form.amount),
              }
            : invoice
        )
      );
    } else {
      const newInvoice = {
        id: Date.now(),
        invoiceNo: `INV-${String(
          invoices.length + 1
        ).padStart(3, "0")}`,
        supplier: form.supplier,
        invoiceDate: form.invoiceDate,
        dueDate: form.dueDate,
        amount: Number(form.amount),
        status: form.status,
      };

      setInvoices((previous) => [
        ...previous,
        newInvoice,
      ]);
    }

    closeModal();
  }

  function deleteInvoice(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this supplier invoice?"
    );

    if (!confirmed) {
      return;
    }

    setInvoices((previous) =>
      previous.filter((invoice) => invoice.id !== id)
    );
  }

  return (
    <div className="invoice-page">

      {/* HEADER */}

      <div className="cstrip">

        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">

            <div className="cstrip__avatar">
              <Receipt size={19} />
            </div>

            <span className="cstrip__online-dot"></span>

          </div>

          <div>

            <div className="cstrip__title">
              Supplier Invoice
            </div>

            <div className="cstrip__sub">
              Create and manage supplier invoices.
            </div>

          </div>

        </div>

        <button
          className="cstrip__action-btn"
          onClick={openAddModal}
        >
          <Plus size={14} />
          New Supplier Invoice
        </button>

      </div>


      {/* LIST */}

      <div className="invoice-list">

        <div className="invoice-toolbar">

          <div className="invoice-toolbar-title">

            <Receipt size={15} />

            <span>
              Supplier Invoices
            </span>

            <span className="invoice-count">
              {invoices.length}
            </span>

          </div>


          <div className="invoice-search">

            <Search size={14} />

            <input
              type="text"
              placeholder="Search supplier invoices..."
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

        <div className="invoice-table-container">

          <table className="invoice-table">

            <thead>

              <tr>
                <th>SR.</th>
                <th>INVOICE NO.</th>
                <th>SUPPLIER</th>
                <th>INVOICE DATE</th>
                <th>DUE DATE</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>

            </thead>

            <tbody>

              {filteredInvoices.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="invoice-empty"
                  >
                    No supplier invoices found.
                  </td>

                </tr>

              ) : (

                filteredInvoices.map(
                  (invoice, index) => (

                    <tr key={invoice.id}>

                      <td>
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </td>

                      <td>

                        <span className="invoice-code">
                          {invoice.invoiceNo}
                        </span>

                      </td>

                      <td>

                        <strong>
                          {invoice.supplier}
                        </strong>

                      </td>

                      <td>
                        {invoice.invoiceDate}
                      </td>

                      <td>
                        {invoice.dueDate}
                      </td>

                      <td>
                        ₹
                        {Number(
                          invoice.amount
                        ).toLocaleString("en-IN")}
                      </td>

                      <td>

                        <span
                          className={`invoice-status ${invoice.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          <span></span>

                          {invoice.status}

                        </span>

                      </td>

                      <td>

                        <div className="invoice-actions">

                          <button
                            type="button"
                            className="invoice-edit-btn"
                            onClick={() =>
                              openEditModal(
                                invoice
                              )
                            }
                            title="Edit"
                          >
                            <Edit3 size={13} />
                          </button>

                          <button
                            type="button"
                            className="invoice-delete-btn"
                            onClick={() =>
                              deleteInvoice(
                                invoice.id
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


        {/* FOOTER */}

        <div className="invoice-footer">
          Showing {filteredInvoices.length} of{" "}
          {invoices.length} supplier invoices
        </div>

      </div>


      {/* MODAL */}

      {showModal && (

        <div
          className="invoice-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="invoice-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="invoice-modal-header">

              <div>

                <h2>
                  {editingInvoice
                    ? "Edit Supplier Invoice"
                    : "New Supplier Invoice"}
                </h2>

                <p>
                  Enter the supplier invoice details
                  below.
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

              <div className="invoice-form-grid">

                {/* SUPPLIER */}

                <div className="invoice-field invoice-field-full">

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


                {/* INVOICE DATE */}

                <div className="invoice-field">

                  <label>
                    Invoice Date *
                  </label>

                  <input
                    type="date"
                    name="invoiceDate"
                    value={form.invoiceDate}
                    onChange={handleChange}
                  />

                </div>


                {/* DUE DATE */}

                <div className="invoice-field">

                  <label>
                    Due Date *
                  </label>

                  <input
                    type="date"
                    name="dueDate"
                    value={form.dueDate}
                    onChange={handleChange}
                  />

                </div>


                {/* AMOUNT */}

                <div className="invoice-field">

                  <label>
                    Invoice Amount *
                  </label>

                  <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="Enter invoice amount"
                  />

                </div>


                {/* STATUS */}

                <div className="invoice-field">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Paid">
                      Paid
                    </option>

                    <option value="Overdue">
                      Overdue
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>

                  </select>

                </div>

              </div>


              <div className="invoice-modal-actions">

                <button
                  type="button"
                  className="invoice-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="invoice-submit-btn"
                >
                  {editingInvoice
                    ? "Update Invoice"
                    : "Create Invoice"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default SupplierInvoice;