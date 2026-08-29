import { Link } from "react-router-dom";
import {
  Users,
  Package,
  ShoppingCart,
  FileText,
  Truck,
  Database,
  ClipboardList,
  Receipt,
  FileMinus,
  FilePlus,
  Wallet,
  Boxes,
  X
} from "lucide-react";

function DropdownMenu({ type, onClose }) {

  /* =========================
     PROCUREMENT MENU
  ========================= */

  if (type === "procurement") {
    return (
      <div className="idims-dropdown">

        <div className="idims-dropdown-inner">

          {/* COLUMN 1 */}
          <div className="idims-dd-column">

            <div className="idims-dd-section-title">
              PROCUREMENT
            </div>


            <Link
              to="/supplier-management"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <Users size={17} />
              </div>

              <div className="idims-dd-content">
                <span className="idims-dd-title">
                  Supplier Management
                </span>

                <span className="idims-dd-description">
                  Manage supplier onboarding and compliance
                </span>
              </div>
            </Link>


            <Link
              to="/product-management"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <Package size={17} />
              </div>

              <div className="idims-dd-content">
                <span className="idims-dd-title">
                  Product Management
                </span>

                <span className="idims-dd-description">
                  Manage products and product mapping
                </span>
              </div>
            </Link>


            <Link
              to="/bulk-sourcing"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <Boxes size={17} />
              </div>

              <div className="idims-dd-content">
                <span className="idims-dd-title">
                  Bulk Sourcing
                </span>

                <span className="idims-dd-description">
                  Source products in bulk
                </span>
              </div>
            </Link>


            <Link
              to="/case-to-case-procurement"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <ClipboardList size={17} />
              </div>

              <div className="idims-dd-content">
                <span className="idims-dd-title">
                  Case-to-Case Procurement
                </span>

                <span className="idims-dd-description">
                  Manage individual procurement cases
                </span>
              </div>
            </Link>

          </div>


          {/* COLUMN 2 */}
          <div className="idims-dd-column">

            <div className="idims-dd-section-title">
              TRANSACTIONS
            </div>


            <Link
              to="/purchase-order"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <ShoppingCart size={17} />
              </div>

              <div className="idims-dd-content">
                <span className="idims-dd-title">
                  Purchase Order
                </span>

                <span className="idims-dd-description">
                  Create and manage purchase orders
                </span>
              </div>
            </Link>


            <Link
              to="/supplier-invoice"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <Receipt size={17} />
              </div>

              <div className="idims-dd-content">
                <span className="idims-dd-title">
                  Supplier Invoice
                </span>

                <span className="idims-dd-description">
                  Manage supplier invoices
                </span>
              </div>
            </Link>


            <Link
              to="/debit-note"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <FileMinus size={17} />
              </div>

              <div className="idims-dd-content">
                <span className="idims-dd-title">
                  Debit Note
                </span>

                <span className="idims-dd-description">
                  Create and manage debit notes
                </span>
              </div>
            </Link>


            <Link
              to="/credit-note"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <FilePlus size={17} />
              </div>

              <div className="idims-dd-content">
                <span className="idims-dd-title">
                  Credit Note
                </span>

                <span className="idims-dd-description">
                  Create and manage credit notes
                </span>
              </div>
            </Link>

          </div>

        </div>

      </div>
    );
  }


  /* =========================
     E-DOCS MENU
  ========================= */

  if (type === "edocs") {
    return (
      <div className="idims-dropdown">

        <div className="idims-dropdown-inner">

          <div className="idims-dd-column">

            <div className="idims-dd-section-title">
              E-DOCS
            </div>


            <Link
              to="/remittance-vault"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <Wallet size={17} />
              </div>

              <div className="idims-dd-content">

                <span className="idims-dd-title">
                  Remittance Vault
                </span>

                <span className="idims-dd-description">
                  Access remittance documents
                </span>

              </div>
            </Link>


            <Link
              to="/shipment-360"
              className="idims-dd-item"
              onClick={onClose}
            >
              <div className="idims-dd-icon">
                <Truck size={17} />
              </div>

              <div className="idims-dd-content">

                <span className="idims-dd-title">
                  Shipment 360
                </span>

                <span className="idims-dd-description">
                  View complete shipment information
                </span>

              </div>
            </Link>

          </div>

        </div>

      </div>
    );
  }


  /* =========================
     MASTER MENU
  ========================= */

  if (type === "master") {
    return (
      <div className="idims-dropdown">

        <div className="idims-dropdown-inner">

          <div className="idims-dd-column">

            <div className="idims-dd-section-title">
              MASTER DATA
            </div>


            <Link
                to="/master"
                className="idims-dd-item"
                onClick={onClose}
            >
                <div className="idims-dd-icon">
                    <Database size={17} />
                </div>

                <div className="idims-dd-content">

                <span className="idims-dd-title">
                    Master
                </span>

                <span className="idims-dd-description">
                    Manage master data
                </span>

                 </div>
            </Link>

          </div>

        </div>

      </div>
    );
  }


  return null;
}

export default DropdownMenu;