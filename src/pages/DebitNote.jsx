import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  FileMinus,
} from "lucide-react";

import "./DebitNote.css";

function DebitNote() {
  const [debitNotes, setDebitNotes] = useState([
    {
      id: 1,
      noteNo: "DN-001",
      supplier: "AgroSource Pvt. Ltd.",
      noteDate: "28 Aug 2026",
      amount: 25000,
      reason: "Damaged goods",
      status: "Pending",
    },
    {
      id: 2,
      noteNo: "DN-002",
      supplier: "FreshHarvest Foods",
      noteDate: "26 Aug 2026",
      amount: 18000,
      reason: "Quantity mismatch",
      status: "Approved",
    },
    {
      id: 3,
      noteNo: "DN-003",
      supplier: "PackRight Industries",
      noteDate: "22 Aug 2026",
      amount: 12000,
      reason: "Quality issue",
      status: "Completed",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const [form, setForm] = useState({
    supplier: "",
    noteDate: "",
    amount: "",
    reason: "",
    status: "Pending",
  });

  const filteredNotes = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return debitNotes;
    }

    return debitNotes.filter((note) =>
      [
        note.noteNo,
        note.supplier,
        note.noteDate,
        note.amount,
        note.reason,
        note.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [debitNotes, search]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddModal() {
    setEditingNote(null);

    setForm({
      supplier: "",
      noteDate: "",
      amount: "",
      reason: "",
      status: "Pending",
    });

    setShowModal(true);
  }

  function openEditModal(note) {
    setEditingNote(note);

    setForm({
      supplier: note.supplier,
      noteDate: note.noteDate,
      amount: note.amount,
      reason: note.reason,
      status: note.status,
    });

    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingNote(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.supplier ||
      !form.noteDate ||
      !form.amount ||
      !form.reason
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingNote) {
      setDebitNotes((previous) =>
        previous.map((note) =>
          note.id === editingNote.id
            ? {
                ...note,
                ...form,
                amount: Number(form.amount),
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now(),
        noteNo: `DN-${String(
          debitNotes.length + 1
        ).padStart(3, "0")}`,
        supplier: form.supplier,
        noteDate: form.noteDate,
        amount: Number(form.amount),
        reason: form.reason,
        status: form.status,
      };

      setDebitNotes((previous) => [
        ...previous,
        newNote,
      ]);
    }

    closeModal();
  }

  function deleteNote(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this debit note?"
    );

    if (!confirmed) {
      return;
    }

    setDebitNotes((previous) =>
      previous.filter((note) => note.id !== id)
    );
  }

  return (
    <div className="debit-page">

      {/* HEADER */}

      <div className="cstrip">

        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">

            <div className="cstrip__avatar">
              <FileMinus size={19} />
            </div>

            <span className="cstrip__online-dot"></span>

          </div>

          <div>

            <div className="cstrip__title">
              Debit Note
            </div>

            <div className="cstrip__sub">
              Create and manage supplier debit notes.
            </div>

          </div>

        </div>

        <button
          className="cstrip__action-btn"
          onClick={openAddModal}
        >
          <Plus size={14} />
          New Debit Note
        </button>

      </div>


      {/* LIST */}

      <div className="debit-list">

        <div className="debit-toolbar">

          <div className="debit-toolbar-title">

            <FileMinus size={15} />

            <span>
              Debit Notes
            </span>

            <span className="debit-count">
              {debitNotes.length}
            </span>

          </div>


          <div className="debit-search">

            <Search size={14} />

            <input
              type="text"
              placeholder="Search debit notes..."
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

        <div className="debit-table-container">

          <table className="debit-table">

            <thead>

              <tr>
                <th>SR.</th>
                <th>NOTE NO.</th>
                <th>SUPPLIER</th>
                <th>NOTE DATE</th>
                <th>AMOUNT</th>
                <th>REASON</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>

            </thead>

            <tbody>

              {filteredNotes.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="debit-empty"
                  >
                    No debit notes found.
                  </td>

                </tr>

              ) : (

                filteredNotes.map((note, index) => (

                  <tr key={note.id}>

                    <td>
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </td>

                    <td>
                      <span className="debit-code">
                        {note.noteNo}
                      </span>
                    </td>

                    <td>
                      <strong>
                        {note.supplier}
                      </strong>
                    </td>

                    <td>
                      {note.noteDate}
                    </td>

                    <td>
                      ₹
                      {Number(
                        note.amount
                      ).toLocaleString("en-IN")}
                    </td>

                    <td>
                      {note.reason}
                    </td>

                    <td>

                      <span
                        className={`debit-status ${note.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        <span></span>
                        {note.status}
                      </span>

                    </td>

                    <td>

                      <div className="debit-actions">

                        <button
                          type="button"
                          className="debit-edit-btn"
                          onClick={() =>
                            openEditModal(note)
                          }
                          title="Edit"
                        >
                          <Edit3 size={13} />
                        </button>

                        <button
                          type="button"
                          className="debit-delete-btn"
                          onClick={() =>
                            deleteNote(note.id)
                          }
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>


        <div className="debit-footer">
          Showing {filteredNotes.length} of{" "}
          {debitNotes.length} debit notes
        </div>

      </div>


      {/* MODAL */}

      {showModal && (

        <div
          className="debit-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="debit-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="debit-modal-header">

              <div>

                <h2>
                  {editingNote
                    ? "Edit Debit Note"
                    : "New Debit Note"}
                </h2>

                <p>
                  Enter the debit note details below.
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

              <div className="debit-form-grid">

                <div className="debit-field debit-field-full">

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


                <div className="debit-field">

                  <label>
                    Note Date *
                  </label>

                  <input
                    type="date"
                    name="noteDate"
                    value={form.noteDate}
                    onChange={handleChange}
                  />

                </div>


                <div className="debit-field">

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


                <div className="debit-field debit-field-full">

                  <label>
                    Reason *
                  </label>

                  <textarea
                    name="reason"
                    value={form.reason}
                    onChange={handleChange}
                    placeholder="Enter reason for debit note"
                    rows="3"
                  />

                </div>


                <div className="debit-field">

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

                    <option value="Approved">
                      Approved
                    </option>

                    <option value="Completed">
                      Completed
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>

                  </select>

                </div>

              </div>


              <div className="debit-modal-actions">

                <button
                  type="button"
                  className="debit-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="debit-submit-btn"
                >
                  {editingNote
                    ? "Update Note"
                    : "Create Note"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default DebitNote;