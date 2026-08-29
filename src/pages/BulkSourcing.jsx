import React, { useState, useMemo } from "react";
import {
  Boxes,
  Plus,
  Search,
  X,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  Edit3,
  Trash2,
  UploadCloud,
  ChevronRight,
  ExternalLink,
  Filter,
  Check
} from "lucide-react";
import { BST_INITIAL_DATA, PRODUCTS_MASTER, SUPPLIERS_DATA } from "../data/mockData";
import { cs, showToast } from "../component/Toast";
import "./BulkSourcing.css";

export default function BulkSourcing() {
  const [bstData, setBstData] = useState(BST_INITIAL_DATA);
  const [activeTab, setActiveTab] = useState("assigned"); // 'assigned' | 'created'
  const [search, setSearch] = useState("");
  
  // Modal states
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [editingTarget, setEditingTarget] = useState(null);
  const [selectedTargetForProducts, setSelectedTargetForProducts] = useState(null);
  const [selectedClarityDoc, setSelectedClarityDoc] = useState(null);

  // New Target Form State
  const [form, setForm] = useState({
    title: "",
    source: "Product Master",
    assignee: "Parth Lakare",
    start: new Date().toISOString().split("T")[0],
    due: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
    items: [
      { id: 1, name: "Premium Basmati Rice 1121", code: "PRD-001", category: "Grains", targetPrice: 85.0, status: "Pending", clarityFile: "basmati_spec.pdf", supplier: "AgroSource Pvt. Ltd.", supplierPrice: 82.5 }
    ]
  });

  const list = bstData[activeTab] || [];

  // Filtered List
  const filteredList = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return list;
    return list.filter((item) =>
      [
        item.id,
        item.title,
        item.source,
        item.createdBy,
        item.assignee,
        item.status
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [list, search]);

  // Overall Statistics for Active Tab
  const stats = useMemo(() => {
    const totalProducts = list.reduce((acc, curr) => acc + (curr.products || (curr.items ? curr.items.length : 0)), 0);
    const completedProducts = list.reduce((acc, curr) => acc + (curr.completed || 0), 0);
    const pendingProducts = Math.max(0, totalProducts - completedProducts);
    const pct = totalProducts > 0 ? Math.round((completedProducts / totalProducts) * 100) : 0;
    return { totalProducts, completedProducts, pendingProducts, pct };
  }, [list]);

  // Open Add Modal
  const openAddModal = () => {
    setEditingTarget(null);
    const nextId = `SRC-${String(bstData.created.length + bstData.assigned.length + 1).padStart(3, "0")}`;
    setForm({
      id: nextId,
      title: "",
      source: "Product Master",
      assignee: "Parth Lakare",
      start: new Date().toISOString().split("T")[0],
      due: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
      items: [
        { id: 1, name: "Premium Basmati Rice 1121", code: "PRD-001", category: "Grains", targetPrice: 85.0, status: "Pending", clarityFile: "", supplier: null, supplierPrice: null }
      ]
    });
    setShowAssignModal(true);
  };

  // Open Edit Modal
  const openEditModal = (target) => {
    setEditingTarget(target);
    setForm({
      id: target.id,
      title: target.title || "",
      source: target.source || "Product Master",
      assignee: target.assignee || "Parth Lakare",
      start: target.start,
      due: target.due,
      items: target.items ? [...target.items] : []
    });
    setShowAssignModal(true);
  };

  // Toggle item completion in popup modal
  const handleToggleItemStatus = (targetId, itemId) => {
    setBstData((prev) => {
      const updateItems = (arr) =>
        arr.map((tgt) => {
          if (tgt.id === targetId) {
            const updatedItems = (tgt.items || []).map((item) => {
              if (item.id === itemId) {
                const nextStatus = item.status === "Completed" ? "Pending" : "Completed";
                return { ...item, status: nextStatus };
              }
              return item;
            });
            const doneCount = updatedItems.filter((i) => i.status === "Completed").length;
            const overallStatus = doneCount === updatedItems.length ? "Completed" : doneCount > 0 ? "In Progress" : "Draft";
            const updatedTgt = {
              ...tgt,
              items: updatedItems,
              completed: doneCount,
              products: updatedItems.length,
              status: overallStatus
            };
            if (selectedTargetForProducts && selectedTargetForProducts.id === targetId) {
              setSelectedTargetForProducts(updatedTgt);
            }
            return updatedTgt;
          }
          return tgt;
        });

      return {
        ...prev,
        assigned: updateItems(prev.assigned),
        created: updateItems(prev.created)
      };
    });
    showToast("Product sourcing status updated");
  };

  // Save Sourcing Target
  const handleSaveTarget = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      alert("Please enter a Title / Requirement.");
      return;
    }
    if (!form.items || form.items.length === 0) {
      alert("Please add at least one product line item.");
      return;
    }

    const completedCount = form.items.filter((i) => i.status === "Completed").length;
    const overallStatus = completedCount === form.items.length ? "Completed" : completedCount > 0 ? "In Progress" : "Draft";

    const targetPayload = {
      id: form.id || `SRC-${String(Date.now()).slice(-3)}`,
      title: form.title,
      source: form.source,
      createdBy: editingTarget ? editingTarget.createdBy : "Parth Lakare",
      assignee: form.assignee,
      start: form.start,
      due: form.due,
      products: form.items.length,
      completed: completedCount,
      status: overallStatus,
      items: form.items
    };

    setBstData((prev) => {
      if (editingTarget) {
        return {
          ...prev,
          [activeTab]: prev[activeTab].map((t) => (t.id === editingTarget.id ? targetPayload : t))
        };
      } else {
        return {
          ...prev,
          created: [targetPayload, ...prev.created]
        };
      }
    });

    setShowAssignModal(false);
    showToast(editingTarget ? "Sourcing target updated successfully" : "Sourcing target assigned successfully");
  };

  // Delete Target
  const handleDeleteTarget = (id) => {
    if (window.confirm("Are you sure you want to delete this Sourcing Target?")) {
      setBstData((prev) => ({
        ...prev,
        [activeTab]: prev[activeTab].filter((t) => t.id !== id)
      }));
      showToast("Sourcing target removed");
    }
  };

  // Add Item in Modal Form
  const handleAddItemToForm = () => {
    const newItem = {
      id: Date.now(),
      name: "New Sourced Item",
      code: `PRD-00${form.items.length + 1}`,
      category: "General",
      targetPrice: 100.0,
      status: "Pending",
      clarityFile: "",
      supplier: null,
      supplierPrice: null
    };
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  // Remove Item in Modal Form
  const handleRemoveItemFromForm = (idx) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== idx)
    }));
  };

  return (
    <div className="bulk-page">
      {/* ================= HEADER STRIP ================= */}
      <div className="cstrip">
        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">
          <div className="cstrip__avatar-wrap">
            <div className="cstrip__avatar">
              <Boxes size={20} />
            </div>
            <span className="cstrip__online-dot"></span>
          </div>

          <div>
            <div className="cstrip__title">Bulk Sourcing Management</div>
            <div className="cstrip__sub">
              Manage procurement targets, assign suppliers, and track sourcing progress in real-time.
            </div>
          </div>
        </div>

        <button className="cstrip__action-btn" onClick={openAddModal}>
          <Plus size={15} />
          Assign Sourcing Target
        </button>
      </div>

      {/* ================= METRIC / PROGRESS STRIP ================= */}
      <div className="bst-metric-card">
        <div className="bst-metric-header">
          <div className="bst-metric-title-wrap">
            <Boxes size={16} className="text-purple" />
            <span className="bst-metric-label">Sourcing Progress Overview</span>
            <span className="bst-metric-stat-pill">
              {stats.completedProducts} done / {stats.pendingProducts} pending ({stats.pct}%)
            </span>
          </div>

          <div className="bst-metric-summary">
            <span>Total Targets: <strong>{list.length}</strong></span>
            <span>Total Items: <strong>{stats.totalProducts}</strong></span>
          </div>
        </div>

        <div className="bst-progress-track">
          <div
            className="bst-progress-fill"
            style={{ width: `${stats.pct}%` }}
          />
        </div>
      </div>

      {/* ================= MAIN CONTAINER ================= */}
      <div className="bst-main-card">
        {/* TABS & TOOLBAR */}
        <div className="bst-tabs-toolbar">
          <div className="bst-tabs">
            <button
              className={`bst-tab-btn ${activeTab === "assigned" ? "active" : ""}`}
              onClick={() => { setActiveTab("assigned"); setSearch(""); }}
            >
              Assigned to Me
              <span className="bst-tab-badge">{bstData.assigned.length}</span>
            </button>

            <button
              className={`bst-tab-btn ${activeTab === "created" ? "active" : ""}`}
              onClick={() => { setActiveTab("created"); setSearch(""); }}
            >
              Created by Me
              <span className="bst-tab-badge">{bstData.created.length}</span>
            </button>
          </div>

          <div className="bst-search-wrap">
            <Search size={14} className="bst-search-icon" />
            <input
              type="text"
              placeholder="Search by ID, title, assignee, or status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bst-search-input"
            />
            {search && (
              <button className="bst-clear-btn" onClick={() => setSearch("")}>
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* TARGETS TABLE */}
        <div className="bst-table-container">
          <table className="bst-table">
            <thead>
              <tr>
                <th style={{ width: "60px", textAlign: "center" }}>SR.</th>
                <th>SOURCING ID</th>
                <th>TITLE / REQUIREMENT</th>
                <th>SOURCE</th>
                <th>{activeTab === "assigned" ? "ASSIGNED BY" : "ASSIGNEE"}</th>
                <th>START DATE</th>
                <th>DUE DATE</th>
                <th style={{ textAlign: "center" }}>PRODUCTS</th>
                <th style={{ textAlign: "center" }}>STATUS</th>
                <th style={{ textAlign: "center" }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan="10" className="bst-empty">
                    No sourcing targets found.
                  </td>
                </tr>
              ) : (
                filteredList.map((target, index) => {
                  const items = target.items || [];
                  const done = target.completed || 0;
                  const total = target.products || items.length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  const statusClass = target.status === "Completed" ? "completed" : target.status === "Overdue" ? "overdue" : "in-progress";

                  return (
                    <tr key={target.id}>
                      <td style={{ textAlign: "center" }}>
                        <span className="bst-sno">{String(index + 1).padStart(2, "0")}</span>
                      </td>
                      <td>
                        <span className="bst-code-badge">{target.id}</span>
                      </td>
                      <td>
                        <div className="bst-title-wrap">
                          <strong>{target.title}</strong>
                          <span className="bst-progress-text">
                            {done} of {total} products sourced ({pct}%)
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="bst-source-pill">{target.source}</span>
                      </td>
                      <td>
                        <span className="bst-person">{activeTab === "assigned" ? target.createdBy : target.assignee}</span>
                      </td>
                      <td>{target.start}</td>
                      <td>
                        <span className={target.status === "Overdue" ? "text-danger" : ""}>{target.due}</span>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <button
                          type="button"
                          className="bst-products-btn"
                          onClick={() => setSelectedTargetForProducts(target)}
                          title="View product line items"
                        >
                          <Boxes size={13} />
                          <span>{total} Items</span>
                        </button>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <span className={`status-pill ${statusClass}`}>
                          <span className="sdot"></span>
                          {target.status}
                        </span>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <div className="bst-action-group">
                          <button
                            type="button"
                            className="bst-act-btn view"
                            onClick={() => setSelectedTargetForProducts(target)}
                            title="View Products"
                          >
                            <Eye size={13} />
                          </button>
                          <button
                            type="button"
                            className="bst-act-btn edit"
                            onClick={() => openEditModal(target)}
                            title="Edit Target"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            type="button"
                            className="bst-act-btn delete"
                            onClick={() => handleDeleteTarget(target.id)}
                            title="Delete Target"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <div className="bst-table-footer">
          <span>Showing {filteredList.length} of {list.length} sourcing targets</span>
        </div>
      </div>

      {/* ================= PRODUCT DETAILS POPUP MODAL (bstProdModal) ================= */}
      {selectedTargetForProducts && (
        <div className="modal-overlay" onClick={() => setSelectedTargetForProducts(null)}>
          <div className="modal-content bst-prod-modal" onClick={(e) => e.stopPropagation()}>
            <div className="bst-modal-hd">
              <div>
                <div className="bst-modal-code">{selectedTargetForProducts.id}</div>
                <h2 className="bst-modal-title">{selectedTargetForProducts.title}</h2>
                <p className="bst-modal-sub">
                  Assigned to: <strong>{selectedTargetForProducts.assignee}</strong> | Due Date: <strong>{selectedTargetForProducts.due}</strong>
                </p>
              </div>
              <button className="bst-modal-close" onClick={() => setSelectedTargetForProducts(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="bst-modal-summary-bar">
              <div className="bst-ms-left">
                <span>Total Line Items: <strong>{selectedTargetForProducts.items?.length || 0}</strong></span>
                <span>Completed: <strong className="text-success">{selectedTargetForProducts.items?.filter((i) => i.status === "Completed").length || 0}</strong></span>
                <span>Pending: <strong className="text-amber">{selectedTargetForProducts.items?.filter((i) => i.status !== "Completed").length || 0}</strong></span>
              </div>
              <button className="bst-export-btn" onClick={() => cs("Exporting Product Sourcing Report")}>
                <FileText size={13} />
                Export Sourcing Sheet
              </button>
            </div>

            <div className="bst-modal-table-wrap">
              <table className="bst-items-table">
                <thead>
                  <tr>
                    <th style={{ width: "45px", textAlign: "center" }}>#</th>
                    <th>PRODUCT NAME & CODE</th>
                    <th>CATEGORY</th>
                    <th style={{ textAlign: "right" }}>TARGET PRICE</th>
                    <th style={{ textAlign: "center" }}>CLARITY DOC</th>
                    <th>MAPPED SUPPLIER</th>
                    <th style={{ textAlign: "center" }}>SOURCING STATUS</th>
                    <th style={{ textAlign: "center" }}>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedTargetForProducts.items || []).map((item, idx) => {
                    const isDone = item.status === "Completed";
                    return (
                      <tr key={item.id} className={isDone ? "row-done" : ""}>
                        <td style={{ textAlign: "center" }}>
                          <span className="bpm-sno">{idx + 1}</span>
                        </td>
                        <td>
                          <div className="bpm-pname">{item.name}</div>
                          <span className="bpm-pcode">{item.code}</span>
                        </td>
                        <td>
                          <span className="bpm-category">{item.category || "General"}</span>
                        </td>
                        <td style={{ textAlign: "right" }} className="bpm-price">
                          ₹{Number(item.targetPrice || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </td>
                        <td style={{ textAlign: "center" }}>
                          {item.clarityFile ? (
                            <button
                              type="button"
                              className="bpm-clarity-btn"
                              onClick={() => setSelectedClarityDoc(item.clarityFile)}
                              title="View Product Clarity Specification"
                            >
                              <FileText size={13} />
                              <span>{item.clarityFile}</span>
                            </button>
                          ) : (
                            <span className="bpm-no-clarity">—</span>
                          )}
                        </td>
                        <td>
                          {item.supplier ? (
                            <div>
                              <strong className="text-dark">{item.supplier}</strong>
                              {item.supplierPrice && (
                                <div className="bpm-sup-price">
                                  ₹{Number(item.supplierPrice).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-muted">Unmapped</span>
                          )}
                        </td>
                        <td style={{ textAlign: "center" }}>
                          <span className={`status-pill ${isDone ? "completed" : "pending"}`}>
                            <span className="sdot"></span>
                            {item.status}
                          </span>
                        </td>
                        <td style={{ textAlign: "center" }}>
                          <button
                            type="button"
                            className={`bpm-toggle-btn ${isDone ? "done" : "todo"}`}
                            onClick={() => handleToggleItemStatus(selectedTargetForProducts.id, item.id)}
                            title={isDone ? "Mark as Pending" : "Mark as Completed"}
                          >
                            {isDone ? <Check size={13} /> : <Clock size={13} />}
                            <span>{isDone ? "Done" : "Mark Done"}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="bst-modal-footer">
              <button className="bst-btn-secondary" onClick={() => setSelectedTargetForProducts(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= ASSIGN SOURCING TARGET MODAL ================= */}
      {showAssignModal && (
        <div className="modal-overlay" onClick={() => setShowAssignModal(false)}>
          <div className="modal-content bst-assign-modal" onClick={(e) => e.stopPropagation()}>
            <div className="bst-modal-hd">
              <div>
                <h2 className="bst-modal-title">
                  {editingTarget ? "Edit Sourcing Target" : "Assign Sourcing Target"}
                </h2>
                <p className="bst-modal-sub">
                  Define procurement requirement, target dates, assignees, and product line items.
                </p>
              </div>
              <button className="bst-modal-close" onClick={() => setShowAssignModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveTarget}>
              <div className="bst-form-body">
                <div className="bst-form-grid">
                  <div className="bst-field bst-field-full">
                    <label>Requirement Title *</label>
                    <input
                      type="text"
                      placeholder="e.g. Q2 Specialty Spices & Grain Sourcing"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="bst-field">
                    <label>Source Type</label>
                    <select
                      value={form.source}
                      onChange={(e) => setForm({ ...form, source: e.target.value })}
                    >
                      <option value="Product Master">Product Master</option>
                      <option value="Manual Entry">Manual Entry</option>
                    </select>
                  </div>

                  <div className="bst-field">
                    <label>Assign To (Buyer) *</label>
                    <select
                      value={form.assignee}
                      onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                    >
                      <option value="Parth Lakare">Parth Lakare</option>
                      <option value="Arjun Mehta">Arjun Mehta</option>
                      <option value="Priya Sharma">Priya Sharma</option>
                      <option value="Vikram Sengupta">Vikram Sengupta</option>
                      <option value="Sneha Kapoor">Sneha Kapoor</option>
                    </select>
                  </div>

                  <div className="bst-field">
                    <label>Start Date *</label>
                    <input
                      type="date"
                      value={form.start}
                      onChange={(e) => setForm({ ...form, start: e.target.value })}
                      required
                    />
                  </div>

                  <div className="bst-field">
                    <label>Due Date *</label>
                    <input
                      type="date"
                      value={form.due}
                      onChange={(e) => setForm({ ...form, due: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* PRODUCT LINE ITEMS IN FORM */}
                <div className="bst-items-section">
                  <div className="bst-items-hd">
                    <div>
                      <h4 className="bst-items-title">Product Line Items ({form.items.length})</h4>
                      <p className="bst-items-sub">Specify products to be sourced and their target prices.</p>
                    </div>
                    <button type="button" className="bst-add-item-btn" onClick={handleAddItemToForm}>
                      <Plus size={13} />
                      Add Product
                    </button>
                  </div>

                  <div className="bst-items-list">
                    {form.items.map((item, idx) => (
                      <div key={item.id} className="bst-item-row">
                        <div className="bst-item-col bst-col-name">
                          <label>Product Name</label>
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => {
                              const updated = [...form.items];
                              updated[idx].name = e.target.value;
                              setForm({ ...form, items: updated });
                            }}
                            placeholder="Product name"
                          />
                        </div>

                        <div className="bst-item-col bst-col-cat">
                          <label>Category</label>
                          <input
                            type="text"
                            value={item.category}
                            onChange={(e) => {
                              const updated = [...form.items];
                              updated[idx].category = e.target.value;
                              setForm({ ...form, items: updated });
                            }}
                            placeholder="Category"
                          />
                        </div>

                        <div className="bst-item-col bst-col-price">
                          <label>Target Price (₹)</label>
                          <input
                            type="number"
                            value={item.targetPrice}
                            onChange={(e) => {
                              const updated = [...form.items];
                              updated[idx].targetPrice = Number(e.target.value);
                              setForm({ ...form, items: updated });
                            }}
                            placeholder="Target price"
                          />
                        </div>

                        <div className="bst-item-col bst-col-clarity">
                          <label>Clarity Doc</label>
                          <input
                            type="text"
                            value={item.clarityFile || ""}
                            onChange={(e) => {
                              const updated = [...form.items];
                              updated[idx].clarityFile = e.target.value;
                              setForm({ ...form, items: updated });
                            }}
                            placeholder="e.g. spec_sheet.pdf"
                          />
                        </div>

                        {form.items.length > 1 && (
                          <button
                            type="button"
                            className="bst-del-item-btn"
                            onClick={() => handleRemoveItemFromForm(idx)}
                            title="Remove Line Item"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bst-modal-footer">
                <button type="button" className="bst-btn-secondary" onClick={() => setShowAssignModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="bst-btn-primary">
                  {editingTarget ? "Update Target" : "Assign Target"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= CLARITY PREVIEW MODAL ================= */}
      {selectedClarityDoc && (
        <div className="modal-overlay" onClick={() => setSelectedClarityDoc(null)}>
          <div className="modal-content bst-clarity-modal" onClick={(e) => e.stopPropagation()}>
            <div className="bst-modal-hd">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-purple" />
                <h2 className="bst-modal-title">Product Clarity Specification</h2>
              </div>
              <button className="bst-modal-close" onClick={() => setSelectedClarityDoc(null)}>
                <X size={18} />
              </button>
            </div>
            <div className="bst-clarity-body">
              <div className="bst-clarity-file-badge">
                <FileText size={24} />
                <div>
                  <strong>{selectedClarityDoc}</strong>
                  <p>Verified Technical Drawing & Chemical Spec</p>
                </div>
              </div>
              <div className="bst-clarity-spec-sheet">
                <div className="spec-row">
                  <span>Standard / Compliance:</span>
                  <strong>ISO 22000 / FSSAI Grade A</strong>
                </div>
                <div className="spec-row">
                  <span>Moisture Tolerance:</span>
                  <strong>Max 12.5%</strong>
                </div>
                <div className="spec-row">
                  <span>Purity / Foreign Matter:</span>
                  <strong>Min 99.5% Purity, &lt; 0.5% FM</strong>
                </div>
                <div className="spec-row">
                  <span>Packaging Requirement:</span>
                  <strong>50kg HDPE Double Laminated Bag with Liner</strong>
                </div>
              </div>
            </div>
            <div className="bst-modal-footer">
              <button className="bst-btn-primary" onClick={() => setSelectedClarityDoc(null)}>
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
