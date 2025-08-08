// Global variables
let users = [];
let activities = [];
let currentUser = null;

// Initialize the system
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    updateDashboard();
    showTab('dashboard');
});

// Load data from localStorage
function loadData() {
    const savedUsers = localStorage.getItem('adminUsers');
    const savedActivities = localStorage.getItem('adminActivities');
    
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    }
    
    if (savedActivities) {
        activities = JSON.parse(savedActivities);
    }
    
    // Add sample data if empty
    if (users.length === 0) {
        users = [
            {
                id: 1,
                restaurantName: "مطعم السعادة",
                email: "info@alsada.com",
                phone: "+966 50 123 4567",
                password: "password123",
                status: "active",
                createdAt: new Date().toISOString(),
                notes: "مطعم جديد"
            },
            {
                id: 2,
                restaurantName: "كافيه النور",
                email: "info@alnoor.com",
                phone: "+966 50 987 6543",
                password: "password456",
                status: "active",
                createdAt: new Date().toISOString(),
                notes: "كافيه صغير"
            }
        ];
        saveData();
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('adminUsers', JSON.stringify(users));
    localStorage.setItem('adminActivities', JSON.stringify(activities));
}

// Show different tabs
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all sidebar buttons
    document.querySelectorAll('.sidebar-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Load tab-specific data
    switch(tabName) {
        case 'dashboard':
            updateDashboard();
            break;
        case 'users':
            loadUsers();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

// Update dashboard
function updateDashboard() {
    const totalUsers = users.length;
    const activeUsers = users.filter(user => user.status === 'active').length;
    const totalOrders = users.reduce((total, user) => total + (user.totalOrders || 0), 0);
    const totalRevenue = users.reduce((total, user) => total + (user.totalRevenue || 0), 0);
    
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('activeUsers').textContent = activeUsers;
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalRevenue').textContent = `$${totalRevenue}`;
    
    loadRecentActivity();
}

// Load recent activity
function loadRecentActivity() {
    const activityList = document.getElementById('activityList');
    const recentActivities = activities.slice(-5).reverse();
    
    activityList.innerHTML = recentActivities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">${activity.icon}</div>
            <div class="activity-content">
                <h4>${activity.text}</h4>
                <p>${formatDate(activity.timestamp)}</p>
            </div>
        </div>
    `).join('');
}

// Load users
function loadUsers() {
    const tableBody = document.getElementById('usersTableBody');
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    const statusFilter = document.getElementById('userFilter').value;
    
    let filteredUsers = users.filter(user => {
        const matchesSearch = user.restaurantName.toLowerCase().includes(searchTerm) ||
                            user.email.toLowerCase().includes(searchTerm);
        const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
        return matchesSearch && matchesStatus;
    });
    
    tableBody.innerHTML = filteredUsers.map(user => `
        <tr>
            <td>${user.restaurantName}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>
                <span class="status-badge status-${user.status}">
                    ${getStatusText(user.status)}
                </span>
            </td>
            <td>${formatDate(user.createdAt)}</td>
            <td>
                <button class="btn-edit" onclick="editUser(${user.id})">تعديل</button>
                <button class="btn-danger" onclick="deleteUser(${user.id})">حذف</button>
            </td>
        </tr>
    `).join('');
}

// Search users
function searchUsers() {
    loadUsers();
}

// Filter users
function filterUsers() {
    loadUsers();
}

// Show add user modal
function showAddUserModal() {
    document.getElementById('addUserModal').style.display = 'block';
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Add new user
function addUser() {
    const restaurantName = document.getElementById('restaurantName').value;
    const email = document.getElementById('userEmail').value;
    const phone = document.getElementById('userPhone').value;
    const password = document.getElementById('userPassword').value;
    const status = document.getElementById('userStatus').value;
    
    if (!restaurantName || !email || !password) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    const userData = {
        id: Date.now(),
        restaurantName: restaurantName,
        email: email,
        phone: phone,
        password: password,
        status: status,
        createdAt: new Date().toISOString(),
        notes: ""
    };
    
    users.push(userData);
    saveData();
    
    // Add activity
    addActivity('👤', `تم إضافة مستخدم جديد: ${userData.restaurantName}`);
    
    // Close modal and reload
    closeModal('addUserModal');
    document.getElementById('addUserForm').reset();
    loadUsers();
    updateDashboard();
    
    alert('تم إضافة المستخدم بنجاح!');
}

// Edit user
function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    // For now, just show an alert with user info
    alert(`تعديل المستخدم: ${user.restaurantName}\nالبريد الإلكتروني: ${user.email}\nالحالة: ${getStatusText(user.status)}`);
    
    // TODO: Implement edit modal
}

// Delete user
function deleteUser(userId) {
    if (!confirm('هل أنت متأكد من حذف هذا المستخدم؟')) return;
    
    const user = users.find(u => u.id === userId);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) return;
    
    users.splice(userIndex, 1);
    saveData();
    addActivity('🗑️', `تم حذف مستخدم: ${user.restaurantName}`);
    
    loadUsers();
    updateDashboard();
    
    alert('تم حذف المستخدم بنجاح!');
}

// Load analytics
function loadAnalytics() {
    // Initialize charts
    initializeCharts();
}

// Initialize charts
function initializeCharts() {
    // Users Growth Chart
    const usersGrowthCtx = document.getElementById('usersGrowthChart');
    if (usersGrowthCtx) {
        new Chart(usersGrowthCtx, {
            type: 'line',
            data: {
                labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                datasets: [{
                    label: 'عدد المستخدمين',
                    data: [12, 19, 25, 32, 38, 45],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }
    
    // Orders Chart
    const ordersCtx = document.getElementById('ordersChart');
    if (ordersCtx) {
        new Chart(ordersCtx, {
            type: 'bar',
            data: {
                labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                datasets: [{
                    label: 'عدد الطلبات',
                    data: [65, 59, 80, 81, 56, 55],
                    backgroundColor: '#764ba2'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }
    
    // Restaurants Chart
    const restaurantsCtx = document.getElementById('restaurantsChart');
    if (restaurantsCtx) {
        new Chart(restaurantsCtx, {
            type: 'doughnut',
            data: {
                labels: ['مطاعم نشطة', 'مطاعم غير نشطة'],
                datasets: [{
                    data: [activeUsers, users.length - activeUsers],
                    backgroundColor: ['#667eea', '#95a5a6']
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }
    
    // Activity Chart
    const activityCtx = document.getElementById('activityChart');
    if (activityCtx) {
        new Chart(activityCtx, {
            type: 'radar',
            data: {
                labels: ['المستخدمين', 'الطلبات', 'الإيرادات', 'النشاط', 'الرضا'],
                datasets: [{
                    label: 'معدل النشاط',
                    data: [85, 70, 90, 75, 80],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.2)'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                }
            }
        });
    }
}

// Load settings
function loadSettings() {
    // Load current settings
    const systemName = localStorage.getItem('systemName') || 'Sardecoffeshop';
    const supportEmail = localStorage.getItem('supportEmail') || 'support@sardecoffeshop.com';
    const supportPhone = localStorage.getItem('supportPhone') || '+1234567890';
    const maxUsers = localStorage.getItem('maxUsers') || '100';
    const allowNewRegistrations = localStorage.getItem('allowNewRegistrations') === 'true';
    const autoBackup = localStorage.getItem('autoBackup') === 'true';
    const requireStrongPassword = localStorage.getItem('requireStrongPassword') === 'true';
    const twoFactorAuth = localStorage.getItem('twoFactorAuth') === 'true';
    const sessionTimeout = localStorage.getItem('sessionTimeout') === 'true';
    
    // Set form values
    document.getElementById('systemName').value = systemName;
    document.getElementById('supportEmail').value = supportEmail;
    document.getElementById('supportPhone').value = supportPhone;
    document.getElementById('maxUsers').value = maxUsers;
    document.getElementById('allowNewRegistrations').checked = allowNewRegistrations;
    document.getElementById('autoBackup').checked = autoBackup;
    document.getElementById('requireStrongPassword').checked = requireStrongPassword;
    document.getElementById('twoFactorAuth').checked = twoFactorAuth;
    document.getElementById('sessionTimeout').checked = sessionTimeout;
}

// Save settings
function saveSettings() {
    const systemName = document.getElementById('systemName').value;
    const supportEmail = document.getElementById('supportEmail').value;
    const supportPhone = document.getElementById('supportPhone').value;
    const maxUsers = document.getElementById('maxUsers').value;
    const allowNewRegistrations = document.getElementById('allowNewRegistrations').checked;
    const autoBackup = document.getElementById('autoBackup').checked;
    const requireStrongPassword = document.getElementById('requireStrongPassword').checked;
    const twoFactorAuth = document.getElementById('twoFactorAuth').checked;
    const sessionTimeout = document.getElementById('sessionTimeout').checked;
    
    // Save to localStorage
    localStorage.setItem('systemName', systemName);
    localStorage.setItem('supportEmail', supportEmail);
    localStorage.setItem('supportPhone', supportPhone);
    localStorage.setItem('maxUsers', maxUsers);
    localStorage.setItem('allowNewRegistrations', allowNewRegistrations);
    localStorage.setItem('autoBackup', autoBackup);
    localStorage.setItem('requireStrongPassword', requireStrongPassword);
    localStorage.setItem('twoFactorAuth', twoFactorAuth);
    localStorage.setItem('sessionTimeout', sessionTimeout);
    
    addActivity('⚙️', 'تم حفظ إعدادات النظام');
    alert('تم حفظ الإعدادات بنجاح!');
}

// Reset settings
function resetSettings() {
    if (confirm('هل تريد إعادة تعيين جميع الإعدادات؟')) {
        localStorage.removeItem('systemName');
        localStorage.removeItem('supportEmail');
        localStorage.removeItem('supportPhone');
        localStorage.removeItem('maxUsers');
        localStorage.removeItem('allowNewRegistrations');
        localStorage.removeItem('autoBackup');
        localStorage.removeItem('requireStrongPassword');
        localStorage.removeItem('twoFactorAuth');
        localStorage.removeItem('sessionTimeout');
        
        loadSettings();
        addActivity('🔄', 'تم إعادة تعيين إعدادات النظام');
        alert('تم إعادة تعيين الإعدادات!');
    }
}

// Helper functions
function addActivity(icon, text) {
    activities.push({
        icon: icon,
        text: text,
        timestamp: new Date().toISOString()
    });
    saveData();
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('ar-SA');
}

function getStatusText(status) {
    const statusMap = {
        'active': 'نشط',
        'inactive': 'غير نشط'
    };
    return statusMap[status] || status;
}

// Logout function
function logout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        window.location.href = 'app.html';
    }
} 