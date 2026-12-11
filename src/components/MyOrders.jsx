
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiArrowRight,
  FiClock,
  FiCheckCircle,
  FiTruck,
  FiCalendar,
  FiShoppingBag
} from "react-icons/fi";

import "./MyOrders.css";

const orders = [
  {
    id: "ASAP10245",
    date: "12 Dec 2026",
    meal: "Lunch",
    items: ["Chapati", "Paneer Masala", "Dal Tadka", "Rice"],
    amount: 180,
    status: "Delivered"
  },
  {
    id: "ASAP10244",
    date: "11 Dec 2026",
    meal: "Dinner",
    items: ["Chapati", "Bhindi Masala", "Gavar Sabzi", "Dahi"],
    amount: 160,
    status: "Preparing"
  },
  {
    id: "ASAP10243",
    date: "10 Dec 2026",
    meal: "Lunch",
    items: ["Chapati", "Veg Pulao", "Dal Tadka"],
    amount: 140,
    status: "Pending"
  }
];

const statusIcon = {
  Delivered: <FiCheckCircle />,
  Preparing: <FiTruck />,
  Pending: <FiClock />
};

const MyOrders = () => {
  return (
    <section className="my-orders-section">
      <div className="orders-container">

        {/* PAGE HEADING */}
        <div className="orders-heading">
          <span className="orders-tag">YOUR ORDERS</span>
          <h1>My <span>Orders</span></h1>
          <p>Keep track of your delicious meals and recent orders.</p>
        </div>

        {/* ORDER SUMMARY */}
        <div className="order-summary">
          <div className="summary-icon">
            <FiShoppingBag />
          </div>
          <div>
            <h3>{orders.length} Orders</h3>
            <p>Your recent meal orders</p>
          </div>
        </div>

        {/* ORDER LIST */}
        <div className="orders-list">

          {orders.map((order) => (
            <div className="order-card" key={order.id}>

              <div className="order-card-top">
                <div className="order-id">
                  <div className="order-icon">
                    <FiPackage />
                  </div>
                  <div>
                    <span>ORDER ID</span>
                    <h3>#{order.id}</h3>
                  </div>
                </div>

                <span className={`order-status ${order.status.toLowerCase()}`}>
                  {statusIcon[order.status]}
                  {order.status}
                </span>
              </div>

              <div className="order-info">
                <div>
                  <FiCalendar />
                  <span>{order.date}</span>
                </div>
                <div>
                  <FiClock />
                  <span>{order.meal}</span>
                </div>
              </div>

              <div className="order-items">
                <h4>Ordered Items</h4>
                <p>{order.items.join(" • ")}</p>
              </div>

              <div className="order-card-bottom">
                <div>
                  <span>Total Amount</span>
                  <h3>₹{order.amount}</h3>
                </div>

                <button className="order-details-btn">
                  Order Details <FiArrowRight />
                </button>
              </div>

            </div>
          ))}

        </div>

        {/* BOTTOM LINK */}
        <div className="orders-bottom">
          <p>Want to enjoy another delicious meal?</p>
          <Link to="/" className="browse-menu-btn">
            Explore Weekly Menu <FiArrowRight />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default MyOrders;
