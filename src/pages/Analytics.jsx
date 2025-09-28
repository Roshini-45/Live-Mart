import React, { useState, useEffect } from 'react';

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [analyticsData, setAnalyticsData] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    conversionRate: 0,
    avgOrderValue: 0,
    topProducts: [],
    salesTrend: [],
    customerSegments: []
  });

  useEffect(() => {
    // Simulate loading analytics data
    const loadAnalyticsData = () => {
      setAnalyticsData({
        totalRevenue: 125430,
        totalOrders: 1247,
        conversionRate: 3.2,
        avgOrderValue: 100.6,
        topProducts: [
          { name: 'Premium Headphones', sales: 234, revenue: 23400 },
          { name: 'Wireless Mouse', sales: 189, revenue: 9450 },
          { name: 'Mechanical Keyboard', sales: 156, revenue: 15600 },
          { name: 'USB-C Hub', sales: 143, revenue: 7150 },
          { name: 'Monitor Stand', sales: 98, revenue: 4900 }
        ],
        salesTrend: [
          { day: 'Mon', sales: 12000 },
          { day: 'Tue', sales: 15000 },
          { day: 'Wed', sales: 18000 },
          { day: 'Thu', sales: 22000 },
          { day: 'Fri', sales: 25000 },
          { day: 'Sat', sales: 19000 },
          { day: 'Sun', sales: 16000 }
        ],
        customerSegments: [
          { segment: 'High Value', count: 45, percentage: 12 },
          { segment: 'Regular', count: 234, percentage: 62 },
          { segment: 'New', count: 98, percentage: 26 }
        ]
      });
    };

    loadAnalyticsData();
  }, [selectedPeriod]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div className="analytics-title">
          <h1>📊 Analytics Dashboard</h1>
          <p>Comprehensive insights into your business performance</p>
        </div>
        
        <div className="analytics-controls">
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

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">💰</div>
          <div className="metric-content">
            <h3>Total Revenue</h3>
            <div className="metric-value">{formatCurrency(analyticsData.totalRevenue)}</div>
            <div className="metric-change positive">+12.5% vs last period</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">📦</div>
          <div className="metric-content">
            <h3>Total Orders</h3>
            <div className="metric-value">{analyticsData.totalOrders.toLocaleString()}</div>
            <div className="metric-change positive">+8.3% vs last period</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">🎯</div>
          <div className="metric-content">
            <h3>Conversion Rate</h3>
            <div className="metric-value">{analyticsData.conversionRate}%</div>
            <div className="metric-change positive">+0.5% vs last period</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">💎</div>
          <div className="metric-content">
            <h3>Avg Order Value</h3>
            <div className="metric-value">{formatCurrency(analyticsData.avgOrderValue)}</div>
            <div className="metric-change positive">+3.2% vs last period</div>
          </div>
        </div>
      </div>

      {/* Charts and Insights */}
      <div className="analytics-content">
        <div className="charts-section">
          <div className="chart-card">
            <div className="chart-header">
              <h3>📈 Sales Trend</h3>
              <div className="chart-period">{selectedPeriod} Overview</div>
            </div>
            <div className="chart-container">
              <div className="sales-chart">
                {analyticsData.salesTrend.map((item, index) => (
                  <div key={index} className="chart-bar">
                    <div 
                      className="bar-fill" 
                      style={{ height: `${(item.sales / 25000) * 100}%` }}
                    ></div>
                    <div className="bar-label">{item.day}</div>
                    <div className="bar-value">{formatCurrency(item.sales)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-header">
              <h3>🏆 Top Products</h3>
              <div className="chart-period">Best Performers</div>
            </div>
            <div className="top-products">
              {analyticsData.topProducts.map((product, index) => (
                <div key={index} className="product-item">
                  <div className="product-rank">#{index + 1}</div>
                  <div className="product-info">
                    <div className="product-name">{product.name}</div>
                    <div className="product-stats">
                      <span>{product.sales} sales</span>
                      <span>{formatCurrency(product.revenue)}</span>
                    </div>
                  </div>
                  <div className="product-performance">
                    <div className="performance-bar">
                      <div 
                        className="performance-fill" 
                        style={{ width: `${(product.sales / 234) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="insights-section">
          <div className="insight-card">
            <div className="insight-header">
              <h3>👥 Customer Segments</h3>
            </div>
            <div className="segments-chart">
              {analyticsData.customerSegments.map((segment, index) => (
                <div key={index} className="segment-item">
                  <div className="segment-info">
                    <div className="segment-name">{segment.segment}</div>
                    <div className="segment-count">{segment.count} customers</div>
                  </div>
                  <div className="segment-bar">
                    <div 
                      className="segment-fill" 
                      style={{ width: `${segment.percentage}%` }}
                    ></div>
                  </div>
                  <div className="segment-percentage">{segment.percentage}%</div>
                </div>
              ))}
            </div>
          </div>

          <div className="insight-card">
            <div className="insight-header">
              <h3>💡 Key Insights</h3>
            </div>
            <div className="insights-list">
              <div className="insight-item">
                <div className="insight-icon">📈</div>
                <div className="insight-text">
                  <strong>Revenue Growth:</strong> 12.5% increase driven by premium product sales
                </div>
              </div>
              <div className="insight-item">
                <div className="insight-icon">🎯</div>
                <div className="insight-text">
                  <strong>Conversion Optimization:</strong> Mobile traffic shows 15% higher conversion rates
                </div>
              </div>
              <div className="insight-item">
                <div className="insight-icon">🛒</div>
                <div className="insight-text">
                  <strong>Cart Abandonment:</strong> 23% of users abandon carts - focus on checkout optimization
                </div>
              </div>
              <div className="insight-item">
                <div className="insight-icon">⭐</div>
                <div className="insight-text">
                  <strong>Customer Satisfaction:</strong> 4.8/5 average rating with 89% repeat purchase rate
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
