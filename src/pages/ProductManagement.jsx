import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  Package,
} from "lucide-react";

import "./ProductManagement.css";

function ProductManagement() {
  const [products, setProducts] = useState([
    {
      id: 1,
      code: "PRD-001",
      name: "Premium Basmati Rice",
      category: "Raw Material",
      unit: "KG",
      price: 120,
      stock: 250,
      status: "Active",
    },
    {
      id: 2,
      code: "PRD-002",
      name: "Organic Wheat Flour",
      category: "Raw Material",
      unit: "KG",
      price: 85,
      stock: 180,
      status: "Active",
    },
    {
      id: 3,
      code: "PRD-003",
      name: "Packaging Box",
      category: "Packaging",
      unit: "PCS",
      price: 35,
      stock: 500,
      status: "Active",
    },
    {
      id: 4,
      code: "PRD-004",
      name: "Transport Container",
      category: "Logistics",
      unit: "PCS",
      price: 2500,
      stock: 25,
      status: "Inactive",
    },
  ]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    unit: "",
    price: "",
    stock: "",
    status: "Active",
  });

  const filteredProducts = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return products;
    }

    return products.filter((product) =>
      [
        product.code,
        product.name,
        product.category,
        product.unit,
        product.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [products, search]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openAddModal() {
    setEditingProduct(null);

    setForm({
      name: "",
      category: "",
      unit: "",
      price: "",
      stock: "",
      status: "Active",
    });

    setShowModal(true);
  }

  function openEditModal(product) {
    setEditingProduct(product);

    setForm({
      name: product.name,
      category: product.category,
      unit: product.unit,
      price: product.price,
      stock: product.stock,
      status: product.status,
    });

    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingProduct(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.category || !form.unit) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingProduct) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                ...form,
                price: Number(form.price),
                stock: Number(form.stock),
              }
            : product
        )
      );
    } else {
      const newProduct = {
        id: Date.now(),
        code: `PRD-${String(products.length + 1).padStart(3, "0")}`,
        name: form.name,
        category: form.category,
        unit: form.unit,
        price: Number(form.price),
        stock: Number(form.stock),
        status: form.status,
      };

      setProducts((previous) => [...previous, newProduct]);
    }

    closeModal();
  }

  function deleteProduct(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  }

  return (
    <div className="product-page">

      {/* HEADER */}
      <div className="cstrip">
        <div className="cstrip__accent"></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left">

          <div className="cstrip__avatar-wrap">
            <div className="cstrip__avatar">
              <Package size={19} />
            </div>

            <span className="cstrip__online-dot"></span>
          </div>

          <div>
            <div className="cstrip__title">
              Product Management
            </div>

            <div className="cstrip__sub">
              Manage products, categories, pricing and inventory information.
            </div>
          </div>

        </div>

        <button
          className="cstrip__action-btn"
          onClick={openAddModal}
        >
          <Plus size={14} />
          Add Product
        </button>
      </div>


      {/* PRODUCT LIST */}
      <div className="product-list">

        {/* TOOLBAR */}
        <div className="product-toolbar">

          <div className="product-toolbar-title">
            <Package size={15} />

            <span>
              Products
            </span>

            <span className="product-count">
              {products.length}
            </span>
          </div>


          <div className="product-search">

            <Search size={14} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
              >
                <X size={12} />
              </button>
            )}

          </div>

        </div>


        {/* TABLE */}
        <div className="product-table-container">

          <table className="product-table">

            <thead>
              <tr>
                <th>SR.</th>
                <th>PRODUCT CODE</th>
                <th>PRODUCT NAME</th>
                <th>CATEGORY</th>
                <th>UNIT</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {filteredProducts.length === 0 ? (

                <tr>
                  <td
                    colSpan="9"
                    className="product-empty"
                  >
                    No products found.
                  </td>
                </tr>

              ) : (

                filteredProducts.map((product, index) => (

                  <tr key={product.id}>

                    <td>
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    <td>
                      <span className="product-code">
                        {product.code}
                      </span>
                    </td>

                    <td>
                      <strong>
                        {product.name}
                      </strong>
                    </td>

                    <td>
                      {product.category}
                    </td>

                    <td>
                      {product.unit}
                    </td>

                    <td>
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </td>

                    <td>
                      {product.stock}
                    </td>

                    <td>

                      <span
                        className={`product-status ${
                          product.status === "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        <span></span>

                        {product.status}
                      </span>

                    </td>

                    <td>

                      <div className="product-actions">

                        <button
                          className="product-edit-btn"
                          onClick={() =>
                            openEditModal(product)
                          }
                          title="Edit"
                        >
                          <Edit3 size={13} />
                        </button>

                        <button
                          className="product-delete-btn"
                          onClick={() =>
                            deleteProduct(product.id)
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
        <div className="product-footer">
          Showing {filteredProducts.length} of {products.length} products
        </div>

      </div>


      {/* ADD / EDIT MODAL */}
      {showModal && (

        <div
          className="product-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="product-modal-header">

              <div>
                <h2>
                  {editingProduct
                    ? "Edit Product"
                    : "Add Product"}
                </h2>

                <p>
                  Enter product information below.
                </p>
              </div>

              <button onClick={closeModal}>
                <X size={16} />
              </button>

            </div>


            <form onSubmit={handleSubmit}>

              <div className="product-form-grid">

                <div className="product-field product-field-full">
                  <label>
                    Product Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                  />
                </div>


                <div className="product-field">

                  <label>
                    Category *
                  </label>

                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="">
                      Select category
                    </option>

                    <option value="Raw Material">
                      Raw Material
                    </option>

                    <option value="Packaging">
                      Packaging
                    </option>

                    <option value="Logistics">
                      Logistics
                    </option>

                    <option value="Services">
                      Services
                    </option>
                  </select>

                </div>


                <div className="product-field">

                  <label>
                    Unit *
                  </label>

                  <select
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                  >
                    <option value="">
                      Select unit
                    </option>

                    <option value="KG">
                      KG
                    </option>

                    <option value="PCS">
                      PCS
                    </option>

                    <option value="LTR">
                      LTR
                    </option>

                    <option value="BOX">
                      BOX
                    </option>
                  </select>

                </div>


                <div className="product-field">

                  <label>
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="0"
                  />

                </div>


                <div className="product-field">

                  <label>
                    Stock
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    placeholder="0"
                  />

                </div>


                <div className="product-field">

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


              <div className="product-modal-actions">

                <button
                  type="button"
                  className="product-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="product-submit-btn"
                >
                  {editingProduct
                    ? "Update Product"
                    : "Add Product"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default ProductManagement;