import React from 'react';
import './MyOrdersStatus.css';
import { FaWallet, FaTruck, FaCheck, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const orderStatuses = [
  { label: 'Unpaid', icon: <FaWallet />, class: 'unpaid', route: '/orders/unpaid', disabled: true },
  { label: 'Shipping', icon: <FaTruck />, class: 'shipping', route: '/orders/shipping', disabled: true },
  { label: 'Completed', icon: <FaCheck />, class: 'completed', route: '/orders/completed', disabled: true },
  { label: 'Closed', icon: <FaTimes />, class: 'closed', route: '/orders/closed', disabled: true },
];

const token = localStorage.getItem("authToken");


const MyOrdersStatus = () => {
  return (
    <>
      {token ? (
        <div className="myorders-wrapper">
          <div className="myorders-header">
            <h3>My orders</h3>
            <Link to="/support" className="orders-link">All orders &gt;</Link>
          </div>

          <div className="status-card">
            {orderStatuses.map((item, index) => (
              item.disabled ? (
                <div className={`status-block disabled ${item.class}`} key={index}>
                  <div className={`status-icon ${item.class}`}>
                    {item.icon}
                  </div>
                  <span>{item.label}</span>
                </div>
              ) : (
                <Link to={item.route} className={`status-block ${item.class}`} key={index}>
                  <div className={`status-icon ${item.class}`}>
                    {item.icon}
                  </div>
                  <span>{item.label}</span>
                </Link>
              )
            ))}

          </div>
        </div>
      ) : (
        <> </>
      )};
    </>
  );
};

export default MyOrdersStatus;
