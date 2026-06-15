// AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  Settings, 
  LogOut,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Eye,
  Star,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Printer,
  Mail,
  Phone,
  MapPin,
  Calendar,
  BarChart3,
  PieChart,
  LineChart,
  RefreshCw
} from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [dateRange, setDateRange] = useState('week');

  // Mock Data
  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    // Mock Products
    setProducts([
      { id: 1, name: 'Royal Oud Noir', price: 299, stock: 45, category: 'Oud', rating: 4.8, sales: 234, image: '/products/royal-oud.jpg' },
      { id: 2, name: 'Golden Amber', price: 189, stock: 32, category: 'Amber', rating: 4.6, sales: 189, image: '/products/golden-amber.jpg' },
      { id: 3, name: 'Midnight Rose', price: 159, stock: 28, category: 'Floral', rating: 4.7, sales: 156, image: '/products/midnight-rose.jpg' },
      { id: 4, name: 'Sacred Oud', price: 399, stock: 15, category: 'Oud', rating: 4.9, sales: 98, image: '/products/sacred-oud.jpg' },
      { id: 5, name: 'Desert Breeze', price: 129, stock: 52, category: 'Fresh', rating: 4.5, sales: 267, image: '/products/desert-breeze.jpg' },
      { id: 6, name: 'Velvet Vanilla', price: 149, stock: 38, category: 'Gourmand', rating: 4.7, sales: 203, image: '/products/velvet-vanilla.jpg' },
    ]);

    // Mock Orders
    setOrders([
      { id: 'ORD-001', customer: 'Ahmed Khan', date: '2024-01-15', total: 599, status: 'delivered', items: 2, payment: 'credit_card' },
      { id: 'ORD-002', customer: 'Sarah Williams', date: '2024-01-14', total: 299, status: 'processing', items: 1, payment: 'paypal' },
      { id: 'ORD-003', customer: 'Mohammed Ali', date: '2024-01-13', total: 899, status: 'shipped', items: 3, payment: 'credit_card' },
      { id: 'ORD-004', customer: 'Emily Brown', date: '2024-01-12', total: 159, status: 'pending', items: 1, payment: 'bank_transfer' },
      { id: 'ORD-005', customer: 'David Chen', date: '2024-01-11', total: 449, status: 'delivered', items: 2, payment: 'credit_card' },
      { id: 'ORD-006', customer: 'Fatima Zahra', date: '2024-01-10', total: 299, status: 'cancelled', items: 1, payment: 'paypal' },
    ]);

    // Mock Users
    setUsers([
      { id: 1, name: 'Ahmed Khan', email: 'ahmed@example.com', role: 'customer', orders: 5, totalSpent: 1299, joined: '2023-06-15', status: 'active' },
      { id: 2, name: 'Sarah Williams', email: 'sarah@example.com', role: 'customer', orders: 3, totalSpent: 599, joined: '2023-08-22', status: 'active' },
      { id: 3, name: 'Admin User', email: 'admin@example.com', role: 'admin', orders: 0, totalSpent: 0, joined: '2023-01-01', status: 'active' },
      { id: 4, name: 'Mohammed Ali', email: 'mohammed@example.com', role: 'customer', orders: 8, totalSpent: 2499, joined: '2023-03-10', status: 'active' },
      { id: 5, name: 'Emily Brown', email: 'emily@example.com', role: 'customer', orders: 2, totalSpent: 299, joined: '2023-11-05', status: 'inactive' },
    ]);
  };

  // Statistics Calculations
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const totalUsers = users.filter(u => u.role === 'customer').length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const lowStockProducts = products.filter(p => p.stock < 20).length;

  const stats = [
    { title: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: <DollarSign size={24} />, change: '+12.5%', trend: 'up', color: '#27ae60' },
    { title: 'Total Orders', value: totalOrders, icon: <ShoppingCart size={24} />, change: '+8.2%', trend: 'up', color: '#3498db' },
    { title: 'Products', value: totalProducts, icon: <Package size={24} />, change: '+3', trend: 'up', color: '#e67e22' },
    { title: 'Customers', value: totalUsers, icon: <Users size={24} />, change: '+15.3%', trend: 'up', color: '#9b59b6' },
    { title: 'Pending Orders', value: pendingOrders, icon: <Clock size={24} />, change: '-2', trend: 'down', color: '#e74c3c' },
    { title: 'Low Stock', value: lowStockProducts, icon: <AlertCircle size={24} />, change: '+1', trend: 'up', color: '#f39c12' },
  ];

  // Recent Orders
  const recentOrders = orders.slice(0, 5);

  // Top Products
  const topProducts = [...products].sort((a, b) => b.sales - a.sales).slice(0, 5);

  const getStatusColor = (status) => {
    const colors = {
      delivered: '#27ae60',
      processing: '#3498db',
      shipped: '#e67e22',
      pending: '#f39c12',
      cancelled: '#e74c3c'
    };
    return colors[status] || '#95a5a6';
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'delivered': return <CheckCircle size={16} />;
      case 'cancelled': return <XCircle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== productId));
    }
  };

  const handleUpdateStock = (productId, newStock) => {
    setProducts(products.map(p => 
      p.id === productId ? { ...p, stock: Math.max(0, newStock) } : p
    ));
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(o => 
      o.id === orderId ? { ...o, status: newStatus } : o
    ));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderDashboard = () => (
    <div className="dashboard-content">
      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderTopColor: stat.color }}>
            <div className="stat-header">
              <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                {stat.icon}
              </div>
              <div className={`stat-trend ${stat.trend}`}>
                {stat.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {stat.change}
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-title">{stat.title}</div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Revenue Overview</h3>
            <select className="chart-select" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
              <option value="day">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <div className="chart-placeholder">
            <LineChart size={48} />
            <p>Revenue Chart Visualization</p>
            <small>Interactive chart would be displayed here</small>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Sales by Category</h3>
            <button className="refresh-btn"><RefreshCw size={16} /></button>
          </div>
          <div className="chart-placeholder">
            <PieChart size={48} />
            <p>Category Distribution Chart</p>
            <small>Pie chart would be displayed here</small>
          </div>
        </div>
      </div>

      {/* Recent Orders & Top Products */}
      <div className="data-section">
        <div className="data-card">
          <div className="data-header">
            <h3>Recent Orders</h3>
            <button className="view-all" onClick={() => setActiveTab('orders')}>View All →</button>
          </div>
          <div className="orders-table">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.date}</td>
                    <td>${order.total}</td>
                    <td>
                      <span className="status-badge" style={{ background: `${getStatusColor(order.status)}15`, color: getStatusColor(order.status) }}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="data-card">
          <div className="data-header">
            <h3>Top Selling Products</h3>
            <button className="view-all" onClick={() => setActiveTab('products')}>View All →</button>
          </div>
          <div className="products-list">
            {topProducts.map(product => (
              <div key={product.id} className="product-item">
                <div className="product-info">
                  <div className="product-image-placeholder">
                    <Package size={24} />
                  </div>
                  <div>
                    <div className="product-name">{product.name}</div>
                    <div className="product-category">{product.category}</div>
                  </div>
                </div>
                <div className="product-stats">
                  <div className="product-sales">{product.sales} sold</div>
                  <div className="product-rating">
                    <Star size={14} fill="#f39c12" stroke="#f39c12" />
                    {product.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="products-section">
      <div className="section-header">
        <h2>Products Management</h2>
        <button className="add-btn" onClick={() => setShowAddProduct(true)}>
          <Plus size={18} /> Add New Product
        </button>
      </div>

      <div className="search-bar">
        <Search size={18} />
        <input 
          type="text" 
          placeholder="Search products by name or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="products-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rating</th>
              <th>Sales</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(product => (
              <tr key={product.id}>
                <td>
                  <div className="product-cell">
                    <div className="product-thumbnail">
                      <Package size={24} />
                    </div>
                    <span className="product-name">{product.name}</span>
                  </div>
                </td>
                <td>{product.category}</td>
                <td>${product.price}</td>
                <td>
                  <div className="stock-control">
                    <span className={`stock-badge ${product.stock < 20 ? 'low' : product.stock < 50 ? 'medium' : 'high'}`}>
                      {product.stock} units
                    </span>
                    <button className="edit-stock" onClick={() => {
                      const newStock = prompt('Enter new stock quantity:', product.stock);
                      if (newStock && !isNaN(newStock)) handleUpdateStock(product.id, parseInt(newStock));
                    }}>Update</button>
                  </div>
                </td>
                <td>
                  <div className="rating">
                    <Star size={14} fill="#f39c12" stroke="#f39c12" />
                    {product.rating}
                  </div>
                </td>
                <td>{product.sales}</td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit" onClick={() => setEditingProduct(product)}>
                      <Edit size={16} />
                    </button>
                    <button className="action-btn delete" onClick={() => handleDeleteProduct(product.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="orders-section">
      <div className="section-header">
        <h2>Orders Management</h2>
        <div className="header-actions">
          <button className="export-btn"><Download size={16} /> Export</button>
          <button className="print-btn"><Printer size={16} /> Print</button>
        </div>
      </div>

      <div className="search-bar">
        <Search size={18} />
        <input 
          type="text" 
          placeholder="Search orders by ID or customer name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="filter-btn"><Filter size={16} /> Filter</button>
      </div>

      <div className="orders-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.id}>
                <td><span className="order-id">{order.id}</span></td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{order.items} item(s)</td>
                <td>${order.total}</td>
                <td>{order.payment.replace('_', ' ')}</td>
                <td>
                  <select 
                    className="status-select"
                    value={order.status}
                    onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                    style={{ borderColor: getStatusColor(order.status) }}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn view"><Eye size={16} /></button>
                    <button className="action-btn edit"><Edit size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="users-section">
      <div className="section-header">
        <h2>Customer Management</h2>
        <button className="add-btn"><Plus size={18} /> Add Customer</button>
      </div>

      <div className="search-bar">
        <Search size={18} />
        <input 
          type="text" 
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="users-grid">
        {filteredUsers.map(user => (
          <div key={user.id} className="user-card">
            <div className="user-avatar">
              <Users size={32} />
            </div>
            <div className="user-info">
              <h4>{user.name}</h4>
              <p><Mail size={14} /> {user.email}</p>
              <p><ShoppingCart size={14} /> {user.orders} orders</p>
              <p><DollarSign size={14} /> ${user.totalSpent} spent</p>
              <p><Calendar size={14} /> Joined {user.joined}</p>
            </div>
            <div className="user-status">
              <span className={`status-dot ${user.status}`}></span>
              <span>{user.status}</span>
            </div>
            <div className="user-actions">
              <button className="action-btn edit"><Edit size={16} /></button>
              <button className="action-btn delete"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="settings-section">
      <div className="section-header">
        <h2>Settings</h2>
      </div>
      
      <div className="settings-grid">
        <div className="settings-card">
          <h3>General Settings</h3>
          <div className="setting-item">
            <label>Store Name</label>
            <input type="text" defaultValue="Greatness of Oud" />
          </div>
          <div className="setting-item">
            <label>Store Email</label>
            <input type="email" defaultValue="info@greatnessofoud.com" />
          </div>
          <div className="setting-item">
            <label>Phone Number</label>
            <input type="tel" defaultValue="+44 7897 530518" />
          </div>
          <div className="setting-item">
            <label>Currency</label>
            <select defaultValue="USD">
              <option>USD ($)</option>
              <option>EUR (€)</option>
              <option>GBP (£)</option>
            </select>
          </div>
        </div>

        <div className="settings-card">
          <h3>Shipping Settings</h3>
          <div className="setting-item">
            <label>Free Shipping Threshold</label>
            <input type="number" defaultValue="100" />
          </div>
          <div className="setting-item">
            <label>Standard Shipping Cost</label>
            <input type="number" defaultValue="5.99" />
          </div>
          <div className="setting-item">
            <label>Express Shipping Cost</label>
            <input type="number" defaultValue="12.99" />
          </div>
        </div>

        <div className="settings-card">
          <h3>Payment Settings</h3>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked /> PayPal
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked /> Credit Card (Stripe)
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" /> Bank Transfer
            </label>
          </div>
        </div>

        <div className="settings-card">
          <h3>Notification Settings</h3>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked /> New Order Notification
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked /> Low Stock Alert
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked /> Customer Registration
            </label>
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="save-btn">Save Changes</button>
      </div>
    </div>
  );

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <Package size={28} />
            <span className="logo-text">Greatness Admin</span>
          </div>
          <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <Package size={20} />
            <span>Products</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ShoppingCart size={20} />
            <span>Orders</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <Users size={20} />
            <span>Customers</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item logout">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <div className="main-header">
          <div className="header-title">
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <p>Welcome back, Admin</p>
          </div>
          <div className="header-actions">
            <button className="notification-btn">
              <AlertCircle size={20} />
            </button>
            <div className="admin-profile">
              <div className="profile-avatar">A</div>
              <div className="profile-info">
                <span>Admin User</span>
                <small>Super Admin</small>
              </div>
            </div>
          </div>
        </div>

        <div className="main-container">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'products' && renderProducts()}
          {activeTab === 'orders' && renderOrders()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </main>

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="modal-overlay" onClick={() => setShowAddProduct(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Product</h3>
              <button onClick={() => setShowAddProduct(false)}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Product Name</label>
                <input type="text" placeholder="Enter product name" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price</label>
                  <input type="number" placeholder="0.00" />
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input type="number" placeholder="Quantity" />
                </div>
              </div>
              <div className="form-group">
                <label>Category</label>
                <select>
                  <option>Oud</option>
                  <option>Amber</option>
                  <option>Floral</option>
                  <option>Fresh</option>
                  <option>Gourmand</option>
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="4" placeholder="Product description..."></textarea>
              </div>
              <div className="form-group">
                <label>Product Image</label>
                <input type="file" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowAddProduct(false)}>Cancel</button>
              <button className="save-btn" onClick={() => setShowAddProduct(false)}>Add Product</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="modal-overlay" onClick={() => setEditingProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Product</h3>
              <button onClick={() => setEditingProduct(null)}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Product Name</label>
                <input type="text" defaultValue={editingProduct.name} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price</label>
                  <input type="number" defaultValue={editingProduct.price} />
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input type="number" defaultValue={editingProduct.stock} />
                </div>
              </div>
              <div className="form-group">
                <label>Category</label>
                <select defaultValue={editingProduct.category}>
                  <option>Oud</option>
                  <option>Amber</option>
                  <option>Floral</option>
                  <option>Fresh</option>
                  <option>Gourmand</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setEditingProduct(null)}>Cancel</button>
              <button className="save-btn" onClick={() => setEditingProduct(null)}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;