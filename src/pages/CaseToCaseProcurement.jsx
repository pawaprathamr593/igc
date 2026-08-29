import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  ClipboardList,
} from "lucide-react";

import "./CaseToCaseProcurement.css";

function CaseToCaseProcurement() {
  const [cases, setCases] = useState([
    {
      id: 1,
      caseNo: "CCP-001",
      title: "Office Equipment Requirement",
      department: "Administration",
      requester: "Admin Team",
      amount: 125000,
      requiredDate: "10 Sep 2026",
      status: "Open",
    },
    {
      id: 2,
      caseNo: "CCP-002",
      title: "IT Infrastructure Upgrade",
      department: "IT",
      requester: "IT Department",
      amount: 350000,
      requiredDate: "18 Sep 2026",
      status: "In Progress",
    },
    {
      id: 3,
      caseNo: "CCP-003",
      title: "Warehouse Equipment",
      department: "Operations",
      requester: "Operations Team",
      amount: 210000,
      requiredDate: "25 Sep 2026",
      status: "Completed",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingCase, setEditingCase] = useState(null);

  const [form, setForm] = useState({
    title: "",
    department: "",
    requester: "",
    amount: "",
    requiredDate: "",
    status: "Open",
  });

  const filteredCases = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return cases;
    }

    return cases.filter((item) =>
      [
        item.caseNo,
        item.title,
        item.department,
        item.requester,
        item.amount,
        item.requiredDate,
        item.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [cases, search]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddModal() {
    setEditingCase(null);

    setForm({
      title: "",
      department: "",
      requester: "",
      amount: "",
      requiredDate: "",
      status: "Open",
    });

    setShowModal(true);
  }

  function openEditModal(item) {
    setEditingCase(item);

    setForm({
      title: item.title,
      department: item.department,
      requester: item.requester,
      amount: item.amount,
      requiredDate: item.requiredDate,
      status: item.status,
    });

    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingCase(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.title ||
      !form.department ||
      !form.amount ||
      !form.requiredDate
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingCase) {
      setCases((previous) =>
        previous.map((item) =>
          item.id === editingCase.id
            ? {
                ...item,
                ...form,
                amount: Number(form.amount),
              }
            : item
        )
      );
    } else {
      const newCase = {
        id: Date.now(),
        caseNo: `CCP-${String(cases.length + 1).padStart(3, "0")}`,
        title: form.title,
        department: form.department,
        requester: form.requester,
        amount: Number(form.amount),
        requiredDate: form.requiredDate,
        status: form.status,
      };

      setCases((previous) => [...previous, newCase]);
    }

    closeModal();
  }

  function deleteCase(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this procurement case?"
    );

    if (!confirmed) {
      return;
    }

    setCases((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  return (
    <div className="case-page">

      {/* HEADER */}
      <div className="cstrip">

        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">

            <div className="cstrip__avatar">
              <ClipboardList size={19} />
            </div>

            <span className="cstrip__online-dot"></span>

          </div>

          <div>

            <div className="cstrip__title">
              Case-to-Case Procurement
            </div>

            <div className="cstrip__sub">
              Manage individual procurement requirements and cases.
            </div>

          </div>

        </div>

        <button
          className="cstrip__action-btn"
          onClick={openAddModal}
        >
          <Plus size={14} />
          New Procurement Case
        </button>

      </div>


      {/* LIST */}
      <div className="case-list">

        {/* TOOLBAR */}
        <div className="case-toolbar">

          <div className="case-toolbar-title">

            <ClipboardList size={15} />

            <span>
              Procurement Cases
            </span>

            <span className="case-count">
              {cases.length}
            </span>

          </div>


          <div className="case-search">

            <Search size={14} />

            <input
              type="text"
              placeholder="Search procurement cases..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
        <div className="case-table-container">

          <table className="case-table">

            <thead>

              <tr>
                <th>SR.</th>
                <th>CASE NO.</th>
                <th>CASE TITLE</th>
                <th>DEPARTMENT</th>
                <th>REQUESTER</th>
                <th>AMOUNT</th>
                <th>REQUIRED DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>

            </thead>


            <tbody>

              {filteredCases.length === 0 ? (

                <tr>
                  <td
                    colSpan="9"
                    className="case-empty"
                  >
                    No procurement cases found.
                  </td>
                </tr>

              ) : (

                filteredCases.map((item, index) => (

                  <tr key={item.id}>

                    <td>
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    <td>
                      <span className="case-code">
                        {item.caseNo}
                      </span>
                    </td>

                    <td>
                      <strong>
                        {item.title}
                      </strong>
                    </td>

                    <td>
                      {item.department}
                    </td>

                    <td>
                      {item.requester || "—"}
                    </td>

                    <td>
                      ₹{Number(item.amount).toLocaleString("en-IN")}
                    </td>

                    <td>
                      {item.requiredDate}
                    </td>

                    <td>

                      <span
                        className={`case-status ${item.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        <span></span>
                        {item.status}
                      </span>

                    </td>

                    <td>

                      <div className="case-actions">

                        <button
                          type="button"
                          className="case-edit-btn"
                          onClick={() =>
                            openEditModal(item)
                          }
                          title="Edit"
                        >
                          <Edit3 size={13} />
                        </button>

                        <button
                          type="button"
                          className="case-delete-btn"
                          onClick={() =>
                            deleteCase(item.id)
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


        {/* FOOTER */}
        <div className="case-footer">
          Showing {filteredCases.length} of {cases.length} procurement cases
        </div>

      </div>


      {/* MODAL */}
      {showModal && (

        <div
          className="case-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="case-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="case-modal-header">

              <div>

                <h2>
                  {editingCase
                    ? "Edit Procurement Case"
                    : "New Procurement Case"}
                </h2>

                <p>
                  Enter the procurement case details below.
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

              <div className="case-form-grid">

                {/* TITLE */}
                <div className="case-field case-field-full">

                  <label>
                    Case Title *
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter case title"
                  />

                </div>


                {/* DEPARTMENT */}
                <div className="case-field">

                  <label>
                    Department *
                  </label>

                  <select
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                  >

                    <option value="">
                      Select department
                    </option>

                    <option value="Administration">
                      Administration
                    </option>

                    <option value="IT">
                      IT
                    </option>

                    <option value="Operations">
                      Operations
                    </option>

                    <option value="Finance">
                      Finance
                    </option>

                    <option value="HR">
                      HR
                    </option>

                  </select>

                </div>


                {/* REQUESTER */}
                <div className="case-field">

                  <label>
                    Requester
                  </label>

                  <input
                    type="text"
                    name="requester"
                    value={form.requester}
                    onChange={handleChange}
                    placeholder="Enter requester"
                  />

                </div>


                {/* AMOUNT */}
                <div className="case-field">

                  <label>
                    Estimated Amount *
                  </label>

                  <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                  />

                </div>


                {/* DATE */}
                <div className="case-field">

                  <label>
                    Required Date *
                  </label>

                  <input
                    type="date"
                    name="requiredDate"
                    value={form.requiredDate}
                    onChange={handleChange}
                  />

                </div>


                {/* STATUS */}
                <div className="case-field">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >

                    <option value="Open">
                      Open
                    </option>

                    <option value="In Progress">
                      In Progress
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


              <div className="case-modal-actions">

                <button
                  type="button"
                  className="case-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="case-submit-btn"
                >
                  {editingCase
                    ? "Update Case"
                    : "Create Case"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default CaseToCaseProcurement;