import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Edit3,
  Trash2,
  X,
  Truck,
  MapPin,
  Package,
  CalendarDays,
} from "lucide-react";

import "./Shipment360.css";

function Shipment360() {
  const [shipments, setShipments] = useState([
    {
      id: 1,
      shipmentNo: "SHP-001",
      supplier: "AgroSource Pvt. Ltd.",
      origin: "Pune",
      destination: "Mumbai",
      dispatchDate: "28 Aug 2026",
      expectedDate: "30 Aug 2026",
      packages: 24,
      status: "In Transit",
    },
    {
      id: 2,
      shipmentNo: "SHP-002",
      supplier: "FreshHarvest Foods",
      origin: "Nashik",
      destination: "Pune",
      dispatchDate: "27 Aug 2026",
      expectedDate: "29 Aug 2026",
      packages: 18,
      status: "Delivered",
    },
    {
      id: 3,
      shipmentNo: "SHP-003",
      supplier: "PackRight Industries",
      origin: "Mumbai",
      destination: "Delhi",
      dispatchDate: "25 Aug 2026",
      expectedDate: "01 Sep 2026",
      packages: 42,
      status: "Pending",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [viewShipment, setViewShipment] = useState(null);
  const [editingShipment, setEditingShipment] = useState(null);

  const [form, setForm] = useState({
    supplier: "",
    origin: "",
    destination: "",
    dispatchDate: "",
    expectedDate: "",
    packages: "",
    status: "Pending",
  });

  const filteredShipments = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return shipments;
    }

    return shipments.filter((shipment) =>
      [
        shipment.shipmentNo,
        shipment.supplier,
        shipment.origin,
        shipment.destination,
        shipment.dispatchDate,
        shipment.expectedDate,
        shipment.packages,
        shipment.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [shipments, search]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddModal() {
    setEditingShipment(null);

    setForm({
      supplier: "",
      origin: "",
      destination: "",
      dispatchDate: "",
      expectedDate: "",
      packages: "",
      status: "Pending",
    });

    setShowModal(true);
  }

  function openEditModal(shipment) {
    setEditingShipment(shipment);

    setForm({
      supplier: shipment.supplier,
      origin: shipment.origin,
      destination: shipment.destination,
      dispatchDate: shipment.dispatchDate,
      expectedDate: shipment.expectedDate,
      packages: shipment.packages,
      status: shipment.status,
    });

    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingShipment(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.supplier ||
      !form.origin ||
      !form.destination ||
      !form.dispatchDate ||
      !form.expectedDate ||
      !form.packages
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingShipment) {
      setShipments((previous) =>
        previous.map((shipment) =>
          shipment.id === editingShipment.id
            ? {
                ...shipment,
                ...form,
                packages: Number(form.packages),
              }
            : shipment
        )
      );
    } else {
      const newShipment = {
        id: Date.now(),
        shipmentNo: `SHP-${String(
          shipments.length + 1
        ).padStart(3, "0")}`,
        supplier: form.supplier,
        origin: form.origin,
        destination: form.destination,
        dispatchDate: form.dispatchDate,
        expectedDate: form.expectedDate,
        packages: Number(form.packages),
        status: form.status,
      };

      setShipments((previous) => [
        ...previous,
        newShipment,
      ]);
    }

    closeModal();
  }

  function deleteShipment(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this shipment?"
    );

    if (!confirmed) {
      return;
    }

    setShipments((previous) =>
      previous.filter((shipment) => shipment.id !== id)
    );
  }

  function openShipment(shipment) {
    setViewShipment(shipment);
  }

  function closeShipment() {
    setViewShipment(null);
  }

  return (
    <div className="shipment-page">

      {/* HEADER */}

      <div className="cstrip">

        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">

            <div className="cstrip__avatar">
              <Truck size={19} />
            </div>

            <span className="cstrip__online-dot"></span>

          </div>

          <div>

            <div className="cstrip__title">
              Shipment 360
            </div>

            <div className="cstrip__sub">
              View and manage complete shipment information.
            </div>

          </div>

        </div>

        <button
          className="cstrip__action-btn"
          onClick={openAddModal}
        >
          <Plus size={14} />
          New Shipment
        </button>

      </div>


      {/* SHIPMENT LIST */}

      <div className="shipment-list">

        <div className="shipment-toolbar">

          <div className="shipment-toolbar-title">

            <Truck size={15} />

            <span>
              Shipments
            </span>

            <span className="shipment-count">
              {shipments.length}
            </span>

          </div>


          <div className="shipment-search">

            <Search size={14} />

            <input
              type="text"
              placeholder="Search shipments..."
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

        <div className="shipment-table-container">

          <table className="shipment-table">

            <thead>

              <tr>
                <th>SR.</th>
                <th>SHIPMENT NO.</th>
                <th>SUPPLIER</th>
                <th>ORIGIN</th>
                <th>DESTINATION</th>
                <th>DISPATCH</th>
                <th>EXPECTED</th>
                <th>PACKAGES</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>

            </thead>

            <tbody>

              {filteredShipments.length === 0 ? (

                <tr>

                  <td
                    colSpan="10"
                    className="shipment-empty"
                  >
                    No shipments found.
                  </td>

                </tr>

              ) : (

                filteredShipments.map(
                  (shipment, index) => (

                    <tr key={shipment.id}>

                      <td>
                        {String(
                          index + 1
                        ).padStart(2, "0")}
                      </td>

                      <td>
                        <span className="shipment-code">
                          {shipment.shipmentNo}
                        </span>
                      </td>

                      <td>
                        <strong>
                          {shipment.supplier}
                        </strong>
                      </td>

                      <td>
                        <span className="shipment-location">
                          <MapPin size={11} />
                          {shipment.origin}
                        </span>
                      </td>

                      <td>
                        <span className="shipment-location">
                          <MapPin size={11} />
                          {shipment.destination}
                        </span>
                      </td>

                      <td>
                        {shipment.dispatchDate}
                      </td>

                      <td>
                        {shipment.expectedDate}
                      </td>

                      <td>
                        <span className="shipment-packages">
                          <Package size={12} />
                          {shipment.packages}
                        </span>
                      </td>

                      <td>

                        <span
                          className={`shipment-status ${shipment.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          <span></span>
                          {shipment.status}
                        </span>

                      </td>

                      <td>

                        <div className="shipment-actions">

                          <button
                            type="button"
                            className="shipment-view-btn"
                            onClick={() =>
                              openShipment(
                                shipment
                              )
                            }
                            title="View"
                          >
                            <Eye size={13} />
                          </button>

                          <button
                            type="button"
                            className="shipment-edit-btn"
                            onClick={() =>
                              openEditModal(
                                shipment
                              )
                            }
                            title="Edit"
                          >
                            <Edit3 size={13} />
                          </button>

                          <button
                            type="button"
                            className="shipment-delete-btn"
                            onClick={() =>
                              deleteShipment(
                                shipment.id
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


        <div className="shipment-footer">
          Showing {filteredShipments.length} of{" "}
          {shipments.length} shipments
        </div>

      </div>


      {/* ADD / EDIT MODAL */}

      {showModal && (

        <div
          className="shipment-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="shipment-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="shipment-modal-header">

              <div>

                <h2>
                  {editingShipment
                    ? "Edit Shipment"
                    : "New Shipment"}
                </h2>

                <p>
                  Enter the shipment information below.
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

              <div className="shipment-form-grid">

                <div className="shipment-field shipment-field-full">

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


                <div className="shipment-field">

                  <label>
                    Origin *
                  </label>

                  <input
                    type="text"
                    name="origin"
                    value={form.origin}
                    onChange={handleChange}
                    placeholder="Enter origin"
                  />

                </div>


                <div className="shipment-field">

                  <label>
                    Destination *
                  </label>

                  <input
                    type="text"
                    name="destination"
                    value={form.destination}
                    onChange={handleChange}
                    placeholder="Enter destination"
                  />

                </div>


                <div className="shipment-field">

                  <label>
                    Dispatch Date *
                  </label>

                  <input
                    type="date"
                    name="dispatchDate"
                    value={form.dispatchDate}
                    onChange={handleChange}
                  />

                </div>


                <div className="shipment-field">

                  <label>
                    Expected Delivery *
                  </label>

                  <input
                    type="date"
                    name="expectedDate"
                    value={form.expectedDate}
                    onChange={handleChange}
                  />

                </div>


                <div className="shipment-field">

                  <label>
                    Packages *
                  </label>

                  <input
                    type="number"
                    min="1"
                    name="packages"
                    value={form.packages}
                    onChange={handleChange}
                    placeholder="Number of packages"
                  />

                </div>


                <div className="shipment-field">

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

                    <option value="In Transit">
                      In Transit
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>

                  </select>

                </div>

              </div>


              <div className="shipment-modal-actions">

                <button
                  type="button"
                  className="shipment-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="shipment-submit-btn"
                >
                  {editingShipment
                    ? "Update Shipment"
                    : "Create Shipment"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* VIEW MODAL */}

      {viewShipment && (

        <div
          className="shipment-modal-overlay"
          onClick={closeShipment}
        >

          <div
            className="shipment-view-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="shipment-modal-header">

              <div>

                <h2>
                  {viewShipment.shipmentNo}
                </h2>

                <p>
                  Complete shipment information
                </p>

              </div>

              <button
                type="button"
                onClick={closeShipment}
              >
                <X size={16} />
              </button>

            </div>


            <div className="shipment-detail-grid">

              <div className="shipment-detail-card">

                <Truck size={17} />

                <span>
                  Supplier
                </span>

                <strong>
                  {viewShipment.supplier}
                </strong>

              </div>


              <div className="shipment-detail-card">

                <Package size={17} />

                <span>
                  Packages
                </span>

                <strong>
                  {viewShipment.packages}
                </strong>

              </div>


              <div className="shipment-detail-card">

                <MapPin size={17} />

                <span>
                  Origin
                </span>

                <strong>
                  {viewShipment.origin}
                </strong>

              </div>


              <div className="shipment-detail-card">

                <MapPin size={17} />

                <span>
                  Destination
                </span>

                <strong>
                  {viewShipment.destination}
                </strong>

              </div>


              <div className="shipment-detail-card">

                <CalendarDays size={17} />

                <span>
                  Dispatch Date
                </span>

                <strong>
                  {viewShipment.dispatchDate}
                </strong>

              </div>


              <div className="shipment-detail-card">

                <CalendarDays size={17} />

                <span>
                  Expected Delivery
                </span>

                <strong>
                  {viewShipment.expectedDate}
                </strong>

              </div>

            </div>


            <div className="shipment-view-status">

              <span>
                Current Status
              </span>

              <span
                className={`shipment-status ${viewShipment.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                <span></span>
                {viewShipment.status}
              </span>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Shipment360;