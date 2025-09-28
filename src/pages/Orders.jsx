import React, { useState, useEffect } from 'react';

const Orders = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [orders, setOrders] = useState([]);
  const [orderStats, setOrderStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalRevenue: 0,
    avgOrderValue: 0
  });

  useEffect(() => {
    // Simulate loading orders data
    const loadOrdersData = () => {
      const mockOrders = [
        {
          id: 'ORD-001',
          customer: 'John Smith',
          email: 'john@example.com',
          status: 'completed',
          total: 299.99,
          items: 3,
          date: '2024-01-15',
          shippingAddress: '123 Main St, New York, NY 10001',
          paymentMethod: 'Credit Card',
          trackingNumber: 'TRK123456789'
        },
        {
          id: 'ORD-002',
          customer: 'Sarah Johnson',
          email: 'sarah@example.com',
          status: 'pending',
          total: 149.50,
          items: 2,
          date: '2024-01-14',
          shippingAddress: '456 Oak Ave, Los Angeles, CA 90210',
          paymentMethod: 'PayPal',
          trackingNumber: null
        },
        {
          id: 'ORD-003',
          customer: 'Mike Wilson',
          email: 'mike@example.com',
          status: 'shipped',
          total: 89.99,
          items: 1,
          date: '2024-01-13',
          shippingAddress: '789 Pine St, Chicago, IL 60601',
          paymentMethod: 'Credit Card',
          trackingNumber: 'TRK987654321'
        },
        {
          id: 'ORD-004',
          customer: 'Emily Davis',
          email: 'emily@example.com',
          status: 'processing',
          total: 199.75,
          items: 4,
          date: '2024-01-12',
          shippingAddress: '321 Elm St, Houston, TX 77001',
          paymentMethod: 'Debit Card',
          trackingNumber: null
        },
        {
          id: 'ORD-005',
          customer: 'David Brown',
          email: 'david@example.com',
          status: 'completed',
          total: 450.00,
          items: 2,
          date: '2024-01-11',
          shippingAddress: '654 Maple Dr, Phoenix, AZ 85001',
          paymentMethod: 'Credit Card',
          trackingNumber: 'TRK456789123'
        },
        {
          id: 'ORD-006',
          customer: 'Lisa Anderson',
          email: 'lisa@example.com',
          status: 'cancelled',
          total: 75.25,
          items: 1,
          date: '2024-01-10',
          shippingAddress: '987 Cedar Ln, Miami, FL 33101',
          paymentMethod: 'Credit Card',
          trackingNumber: null
        }
      ];

      setOrders(mockOrders);
      
      // Calculate stats
      const stats = {
        totalOrders: mockOrders.length,
        pendingOrders: mockOrders.filter(order => order.status === 'pending').length,
        completedOrders: mockOrders.filter(order => order.status === 'completed').length,
        totalRevenue: mockOrders.reduce((sum, order) => sum + order.total, 0),
        avgOrderValue: mockOrders.reduce((sum, order) => sum + order.total, 0) / mockOrders.length
      };
      
      setOrderStats(stats);
    };

    loadOrdersData();
  }, [selectedPeriod]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      processing: '#3b82f6',
      shipped: '#8b5cf6',
      completed: '#10b981',
      cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      processing: '⚙️',
      shipped: '🚚',
      completed: '✅',
      cancelled: '❌'
    };
    return icons[status] || '📦';
  };

  const filteredOrders = selectedStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === selectedStatus);

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const handleViewDetails = (orderId) => {
    // In a real app, this would open a modal or navigate to order details
    console.log('Viewing order details for:', orderId);
  };

  return (
    <div className="orders-page">
      <div className="orders-header">
        <div className="orders-title">
          <h1>📦 Orders Management</h1>
          <p>Track and manage all customer orders</p>
        </div>
        
        <div className="orders-controls">
          <div className="status-filter">
            <select 
              value={selectedStatus} 
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="status-select"
            >
              <option value="all">All Orders</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          
          <div className="period-selector">
            <button 
              className={selectedPeriod === '7d' ? 'period-btn active' : 'period-btn'}
              onClick={() => setSelectedPeriod('7d')}
            >
              7 Days
            </button>
            <button 
              className={selectedPeriod === '30d' ? 'period-btn active' : 'period-btn'}
              onClick={() => setSelectedPeriod('30d')}
            >
              30 Days
            </button>
            <button 
              className={selectedPeriod === '90d' ? 'period-btn active' : 'period-btn'}
              onClick={() => setSelectedPeriod('90d')}
            >
              90 Days
            </button>
          </div>
        </div>
      </div>

      {/* Order Statistics */}
      <div className="order-stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Total Orders</h3>
            <div className="stat-value">{orderStats.totalOrders}</div>
            <div className="stat-change positive">+12% vs last period</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending Orders</h3>
            <div className="stat-value">{orderStats.pendingOrders}</div>
            <div className="stat-change neutral">Needs attention</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <div className="stat-value">{orderStats.completedOrders}</div>
            <div className="stat-change positive">+8% completion rate</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <div className="stat-value">{formatCurrency(orderStats.totalRevenue)}</div>
            <div className="stat-change positive">+15% vs last period</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💎</div>
          <div className="stat-content">
            <h3>Avg Order Value</h3>
            <div className="stat-value">{formatCurrency(orderStats.avgOrderValue)}</div>
            <div className="stat-change positive">+5% vs last period</div>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="orders-content">
        <div className="orders-table-container">
          <div className="table-header">
            <h3>📋 Order Details</h3>
            <div className="table-actions">
              <button className="action-btn export-btn">📊 Export</button>
              <button className="action-btn refresh-btn">🔄 Refresh</button>
            </div>
          </div>
          
          <div className="orders-table">
            <div className="table-header-row">
              <div className="col-order-id">Order ID</div>
              <div className="col-customer">Customer</div>
              <div className="col-status">Status</div>
              <div className="col-total">Total</div>
              <div className="col-date">Date</div>
              <div className="col-actions">Actions</div>
            </div>
            
            {filteredOrders.map((order) => (
              <div key={order.id} className="table-row">
                <div className="col-order-id">
                  <div className="order-id">{order.id}</div>
                  <div className="order-items">{order.items} items</div>
                </div>
                
                <div className="col-customer">
                  <div className="customer-name">{order.customer}</div>
                  <div className="customer-email">{order.email}</div>
                </div>
                
                <div className="col-status">
                  <div 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    <span className="status-icon">{getStatusIcon(order.status)}</span>
                    <span className="status-text">{order.status}</span>
                  </div>
                </div>
                
                <div className="col-total">
                  <div className="order-total">{formatCurrency(order.total)}</div>
                  <div className="payment-method">{order.paymentMethod}</div>
                </div>
                
                <div className="col-date">
                  <div className="order-date">{formatDate(order.date)}</div>
                  {order.trackingNumber && (
                    <div className="tracking-number">📦 {order.trackingNumber}</div>
                  )}
                </div>
                
                <div className="col-actions">
                  <div className="action-buttons">
                    <button 
                      className="action-btn view-btn"
                      onClick={() => handleViewDetails(order.id)}
                    >
                      👁️ View
                    </button>
                    <select 
                      className="status-select-small"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Insights */}
        <div className="orders-insights">
          <div className="insight-card">
            <div className="insight-header">
              <h3>📈 Order Trends</h3>
            </div>
            <div className="trend-chart">
              <div className="trend-item">
                <div className="trend-label">This Week</div>
                <div className="trend-bar">
                  <div className="trend-fill" style={{ width: '75%' }}></div>
                </div>
                <div className="trend-value">24 orders</div>
              </div>
              <div className="trend-item">
                <div className="trend-label">Last Week</div>
                <div className="trend-bar">
                  <div className="trend-fill" style={{ width: '60%' }}></div>
                </div>
                <div className="trend-value">18 orders</div>
              </div>
              <div className="trend-item">
                <div className="trend-label">This Month</div>
                <div className="trend-bar">
                  <div className="trend-fill" style={{ width: '90%' }}></div>
                </div>
                <div className="trend-value">89 orders</div>
              </div>
            </div>
          </div>

          <div className="insight-card">
            <div className="insight-header">
              <h3>🎯 Quick Actions</h3>
            </div>
            <div className="quick-actions">
              <button className="quick-action-btn">
                <span className="action-icon">📦</span>
                <span>Bulk Ship</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">📧</span>
                <span>Send Updates</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">📊</span>
                <span>Generate Report</span>
              </button>
              <button className="quick-action-btn">
                <span className="action-icon">🔍</span>
                <span>Search Orders</span>
              </button>
            </div>
          </div>

          <div className="insight-card">
            <div className="insight-header">
              <h3>⚠️ Alerts</h3>
            </div>
            <div className="alerts-list">
              <div className="alert-item warning">
                <div className="alert-icon">⚠️</div>
                <div className="alert-text">3 orders pending for over 24 hours</div>
              </div>
              <div className="alert-item info">
                <div className="alert-icon">ℹ️</div>
                <div className="alert-text">2 orders ready for shipping</div>
              </div>
              <div className="alert-item success">
                <div className="alert-icon">✅</div>
                <div className="alert-text">5 orders completed today</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
