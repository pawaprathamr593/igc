import { useMemo, useState } from "react";
import {
  Database,
  Plus,
  Search,
  Eye,
  Edit3,
  Trash2,
  X,
} from "lucide-react";

import "./Master.css";

function Master() {
  const [masterData, setMasterData] = useState([
    {
      id: 1,
      code: "SUP-001",
      name: "AgroSource Pvt. Ltd.",
      type: "Supplier",
      status: "Active",
    },
    {
      id: 2,
      code: "SUP-002",
      name: "FreshHarvest Foods",
      type: "Supplier",
      status: "Active",
    },
    {
      id: 3,
      code: "PRD-001",
      name: "Premium Wheat",
      type: "Product",
      status: "Active",
    },
    {
      id: 4,
      code: "PRD-002",
      name: "Organic Rice",
      type: "Product",
      status: "Inactive",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [editingData, setEditingData] = useState(null);

  const [form, setForm] = useState({
    name: "",
    type: "Supplier",
    status: "Active",
  });

  const filteredData = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return masterData;
    }

    return masterData.filter((item) =>
      [
        item.code,
        item.name,
        item.type,
        item.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [masterData, search]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddModal() {
    setEditingData(null);

    setForm({
      name: "",
      type: "Supplier",
      status: "Active",
    });

    setShowModal(true);
  }

  function openEditModal(item) {
    setEditingData(item);

    setForm({
      name: item.name,
      type: item.type,
      status: item.status,
    });

    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingData(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter a name.");
      return;
    }

    if (editingData) {
      setMasterData((previous) =>
        previous.map((item) =>
          item.id === editingData.id
            ? {
                ...item,
                name: form.name,
                type: form.type,
                status: form.status,
              }
            : item
        )
      );
    } else {
      const prefix =
        form.type === "Supplier"
          ? "SUP"
          : "PRD";

      const newItem = {
        id: Date.now(),
        code: `${prefix}-${String(
          masterData.length + 1
        ).padStart(3, "0")}`,
        name: form.name,
        type: form.type,
        status: form.status,
      };

      setMasterData((previous) => [
        ...previous,
        newItem,
      ]);
    }

    closeModal();
  }

  function deleteData(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this master data?"
    );

    if (!confirmed) {
      return;
    }

    setMasterData((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  return (
    <div className="master-page">

      {/* HEADER */}

      <div className="cstrip">

        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">

            <div className="cstrip__avatar">
              <Database size={19} />
            </div>

            <span className="cstrip__online-dot"></span>

          </div>

          <div>

            <div className="cstrip__title">
              Master Data
            </div>

            <div className="cstrip__sub">
              Manage suppliers, products and other master data.
            </div>

          </div>

        </div>

        <button
          type="button"
          className="cstrip__action-btn"
          onClick={openAddModal}
        >
          <Plus size={14} />
          Add Master Data
        </button>

      </div>


      {/* LIST */}

      <div className="master-list">

        <div className="master-toolbar">

          <div className="master-toolbar-title">

            <Database size={15} />

            <span>
              Master Records
            </span>

            <span className="master-count">
              {masterData.length}
            </span>

          </div>


          <div className="master-search">

            <Search size={14} />

            <input
              type="text"
              placeholder="Search master data..."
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

        <div className="master-table-container">

          <table className="master-table">

            <thead>

              <tr>
                <th>SR.</th>
                <th>CODE</th>
                <th>NAME</th>
                <th>TYPE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>

            </thead>

            <tbody>

              {filteredData.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="master-empty"
                  >
                    No master records found.
                  </td>

                </tr>

              ) : (

                filteredData.map((item, index) => (

                  <tr key={item.id}>

                    <td>
                      {String(
                        index + 1
                      ).padStart(2, "0")}
                    </td>

                    <td>
                      <span className="master-code">
                        {item.code}
                      </span>
                    </td>

                    <td>
                      <strong>
                        {item.name}
                      </strong>
                    </td>

                    <td>
                      {item.type}
                    </td>

                    <td>

                      <span
                        className={`master-status ${item.status.toLowerCase()}`}
                      >
                        <span></span>
                        {item.status}
                      </span>

                    </td>

                    <td>

                      <div className="master-actions">

                        <button
                          type="button"
                          className="master-view-btn"
                          title="View"
                          onClick={() =>
                            setViewData(item)
                          }
                        >
                          <Eye size={13} />
                        </button>

                        <button
                          type="button"
                          className="master-edit-btn"
                          title="Edit"
                          onClick={() =>
                            openEditModal(item)
                          }
                        >
                          <Edit3 size={13} />
                        </button>

                        <button
                          type="button"
                          className="master-delete-btn"
                          title="Delete"
                          onClick={() =>
                            deleteData(item.id)
                          }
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


        <div className="master-footer">
          Showing {filteredData.length} of{" "}
          {masterData.length} records
        </div>

      </div>


      {/* ADD / EDIT MODAL */}

      {showModal && (

        <div
          className="master-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="master-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="master-modal-header">

              <div>

                <h2>
                  {editingData
                    ? "Edit Master Data"
                    : "Add Master Data"}
                </h2>

                <p>
                  Enter the master record information.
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

              <div className="master-form">

                <div className="master-field">

                  <label>
                    Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter name"
                  />

                </div>


                <div className="master-field">

                  <label>
                    Type
                  </label>

                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                  >
                    <option value="Supplier">
                      Supplier
                    </option>

                    <option value="Product">
                      Product
                    </option>
                  </select>

                </div>


                <div className="master-field">

                  <label>
                    Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Active">
                      Active
                    </option>

                    <option value="Inactive">
                      Inactive
                    </option>
                  </select>

                </div>

              </div>


              <div className="master-modal-actions">

                <button
                  type="button"
                  className="master-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="master-submit-btn"
                >
                  {editingData
                    ? "Update"
                    : "Create"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* VIEW MODAL */}

      {viewData && (

        <div
          className="master-modal-overlay"
          onClick={() =>
            setViewData(null)
          }
        >

          <div
            className="master-view-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="master-modal-header">

              <div>

                <h2>
                  {viewData.code}
                </h2>

                <p>
                  Master data details
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setViewData(null)
                }
              >
                <X size={16} />
              </button>

            </div>


            <div className="master-details">

              <div className="master-detail-item">
                <span>
                  Code
                </span>

                <strong>
                  {viewData.code}
                </strong>
              </div>


              <div className="master-detail-item">
                <span>
                  Name
                </span>

                <strong>
                  {viewData.name}
                </strong>
              </div>


              <div className="master-detail-item">
                <span>
                  Type
                </span>

                <strong>
                  {viewData.type}
                </strong>
              </div>


              <div className="master-detail-item">
                <span>
                  Status
                </span>

                <span
                  className={`master-status ${viewData.status.toLowerCase()}`}
                >
                  <span></span>
                  {viewData.status}
                </span>
              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Master;