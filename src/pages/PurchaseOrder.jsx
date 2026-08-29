import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  ShoppingCart,
} from "lucide-react";

import "./PurchaseOrder.css";

function PurchaseOrder() {
  const [orders, setOrders] = useState([
    {
      id: 1,
      poNo: "PO-001",
      supplier: "AgroSource Pvt. Ltd.",
      orderDate: "28 Aug 2026",
      deliveryDate: "10 Sep 2026",
      amount: 185000,
      status: "Pending",
    },
    {
      id: 2,
      poNo: "PO-002",
      supplier: "FreshHarvest Foods",
      orderDate: "27 Aug 2026",
      deliveryDate: "15 Sep 2026",
      amount: 275000,
      status: "Approved",
    },
    {
      id: 3,
      poNo: "PO-003",
      supplier: "PackRight Industries",
      orderDate: "25 Aug 2026",
      deliveryDate: "05 Sep 2026",
      amount: 95000,
      status: "Completed",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);

  const [form, setForm] = useState({
    supplier: "",
    orderDate: "",
    deliveryDate: "",
    amount: "",
    status: "Pending",
  });

  const filteredOrders = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return orders;
    }

    return orders.filter((order) =>
      [
        order.poNo,
        order.supplier,
        order.orderDate,
        order.deliveryDate,
        order.amount,
        order.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [orders, search]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddModal() {
    setEditingOrder(null);

    setForm({
      supplier: "",
      orderDate: "",
      deliveryDate: "",
      amount: "",
      status: "Pending",
    });

    setShowModal(true);
  }

  function openEditModal(order) {
    setEditingOrder(order);

    setForm({
      supplier: order.supplier,
      orderDate: order.orderDate,
      deliveryDate: order.deliveryDate,
      amount: order.amount,
      status: order.status,
    });

    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingOrder(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.supplier ||
      !form.orderDate ||
      !form.deliveryDate ||
      !form.amount
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingOrder) {
      setOrders((previous) =>
        previous.map((order) =>
          order.id === editingOrder.id
            ? {
                ...order,
                ...form,
                amount: Number(form.amount),
              }
            : order
        )
      );
    } else {
      const newOrder = {
        id: Date.now(),
        poNo: `PO-${String(orders.length + 1).padStart(3, "0")}`,
        supplier: form.supplier,
        orderDate: form.orderDate,
        deliveryDate: form.deliveryDate,
        amount: Number(form.amount),
        status: form.status,
      };

      setOrders((previous) => [...previous, newOrder]);
    }

    closeModal();
  }

  function deleteOrder(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this purchase order?"
    );

    if (!confirmed) {
      return;
    }

    setOrders((previous) =>
      previous.filter((order) => order.id !== id)
    );
  }

  return (
    <div className="purchase-page">

      {/* HEADER */}
      <div className="cstrip">

        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">

            <div className="cstrip__avatar">
              <ShoppingCart size={19} />
            </div>

            <span className="cstrip__online-dot"></span>

          </div>

          <div>

            <div className="cstrip__title">
              Purchase Order
            </div>

            <div className="cstrip__sub">
              Create and manage supplier purchase orders.
            </div>

          </div>

        </div>

        <button
          className="cstrip__action-btn"
          onClick={openAddModal}
        >
          <Plus size={14} />
          New Purchase Order
        </button>

      </div>


      {/* LIST */}
      <div className="purchase-list">

        <div className="purchase-toolbar">

          <div className="purchase-toolbar-title">

            <ShoppingCart size={15} />

            <span>
              Purchase Orders
            </span>

            <span className="purchase-count">
              {orders.length}
            </span>

          </div>


          <div className="purchase-search">

            <Search size={14} />

            <input
              type="text"
              placeholder="Search purchase orders..."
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
        <div className="purchase-table-container">

          <table className="purchase-table">

            <thead>

              <tr>
                <th>SR.</th>
                <th>PO NO.</th>
                <th>SUPPLIER</th>
                <th>ORDER DATE</th>
                <th>DELIVERY DATE</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>

            </thead>

            <tbody>

              {filteredOrders.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="purchase-empty"
                  >
                    No purchase orders found.
                  </td>

                </tr>

              ) : (

                filteredOrders.map((order, index) => (

                  <tr key={order.id}>

                    <td>
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    <td>
                      <span className="purchase-code">
                        {order.poNo}
                      </span>
                    </td>

                    <td>
                      <strong>
                        {order.supplier}
                      </strong>
                    </td>

                    <td>
                      {order.orderDate}
                    </td>

                    <td>
                      {order.deliveryDate}
                    </td>

                    <td>
                      ₹{Number(order.amount).toLocaleString("en-IN")}
                    </td>

                    <td>

                      <span
                        className={`purchase-status ${order.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        <span></span>
                        {order.status}
                      </span>

                    </td>

                    <td>

                      <div className="purchase-actions">

                        <button
                          type="button"
                          className="purchase-edit-btn"
                          onClick={() =>
                            openEditModal(order)
                          }
                          title="Edit"
                        >
                          <Edit3 size={13} />
                        </button>

                        <button
                          type="button"
                          className="purchase-delete-btn"
                          onClick={() =>
                            deleteOrder(order.id)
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


        <div className="purchase-footer">
          Showing {filteredOrders.length} of {orders.length} purchase orders
        </div>

      </div>


      {/* MODAL */}
      {showModal && (

        <div
          className="purchase-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="purchase-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="purchase-modal-header">

              <div>

                <h2>
                  {editingOrder
                    ? "Edit Purchase Order"
                    : "New Purchase Order"}
                </h2>

                <p>
                  Enter the purchase order details below.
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

              <div className="purchase-form-grid">

                <div className="purchase-field purchase-field-full">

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


                <div className="purchase-field">

                  <label>
                    Order Date *
                  </label>

                  <input
                    type="date"
                    name="orderDate"
                    value={form.orderDate}
                    onChange={handleChange}
                  />

                </div>


                <div className="purchase-field">

                  <label>
                    Delivery Date *
                  </label>

                  <input
                    type="date"
                    name="deliveryDate"
                    value={form.deliveryDate}
                    onChange={handleChange}
                  />

                </div>


                <div className="purchase-field">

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


                <div className="purchase-field">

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


              <div className="purchase-modal-actions">

                <button
                  type="button"
                  className="purchase-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="purchase-submit-btn"
                >
                  {editingOrder
                    ? "Update Order"
                    : "Create Order"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default PurchaseOrder;