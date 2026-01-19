// Admin JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    if (document.body.classList.contains('admin-page')) {
        initAdmin();
    }
});

function initAdmin() {
    checkAdminLogin();
    setupAdminDashboard();
    setupDarkMode();
    setupLanguageSwitch();
    setupEmergencyAlert();
}

function checkAdminLogin() {
    const adminSession = Storage.get('admin_session');
    if (adminSession.length === 0 && !window.location.pathname.includes('admin-login.html')) {
        window.location.href = 'pages/admin-login.html';
    }
}

function adminLogin(username, password) {
    // Simple admin credentials (in real app, this would be secure)
    if (username === 'admin' && password === 'admin123') {
        Storage.set('admin_session', [{ username: 'admin', loggedIn: true }]);
        window.location.href = 'admin-dashboard.html';
    } else {
        showAlert('Invalid credentials', 'error');
    }
}

function setupAdminDashboard() {
    if (!document.getElementById('admin-dashboard')) return;
    
    updateDashboardStats();
    loadDonorsTable();
    loadRequestsTable();
    loadUsersTable();
}

function updateDashboardStats() {
    const users = Storage.get(DATA_KEYS.USERS);
    const donors = Storage.get(DATA_KEYS.DONORS);
    const requests = Storage.get(DATA_KEYS.REQUESTS);
    
    document.getElementById('total-users').textContent = users.length;
    document.getElementById('total-donors').textContent = donors.length;
    document.getElementById('total-requests').textContent = requests.length;
    document.getElementById('pending-requests').textContent = requests.filter(r => r.status === 'pending').length;
}

function loadDonorsTable() {
    const donors = Storage.get(DATA_KEYS.DONORS);
    const tbody = document.getElementById('donors-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    donors.forEach((donor, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${donor.name}</td>
            <td>${donor.bloodGroup}</td>
            <td>${donor.location}</td>
            <td>${donor.phone}</td>
            <td>
                <button class="btn btn-small" onclick="deleteDonor(${index})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadRequestsTable() {
    const requests = Storage.get(DATA_KEYS.REQUESTS);
    const tbody = document.getElementById('requests-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    requests.forEach((request, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${request.patientName}</td>
            <td>${request.bloodGroup}</td>
            <td>${request.hospital}</td>
            <td>${request.urgency}</td>
            <td>
                <select onchange="updateRequestStatus(${index}, this.value)">
                    <option value="pending" ${request.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="approved" ${request.status === 'approved' ? 'selected' : ''}>Approved</option>
                    <option value="fulfilled" ${request.status === 'fulfilled' ? 'selected' : ''}>Fulfilled</option>
                    <option value="rejected" ${request.status === 'rejected' ? 'selected' : ''}>Rejected</option>
                </select>
            </td>
            <td>
                <button class="btn btn-small" onclick="deleteRequest(${index})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadUsersTable() {
    const users = Storage.get(DATA_KEYS.USERS);
    const tbody = document.getElementById('users-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    users.forEach((user, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>
                <button class="btn btn-small" onclick="deleteUser(${index})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function deleteDonor(index) {
    if (confirm('Are you sure you want to delete this donor?')) {
        const donors = Storage.get(DATA_KEYS.DONORS);
        donors.splice(index, 1);
        Storage.set(DATA_KEYS.DONORS, donors);
        loadDonorsTable();
        updateDashboardStats();
    }
}

function deleteRequest(index) {
    if (confirm('Are you sure you want to delete this request?')) {
        const requests = Storage.get(DATA_KEYS.REQUESTS);
        requests.splice(index, 1);
        Storage.set(DATA_KEYS.REQUESTS, requests);
        loadRequestsTable();
        updateDashboardStats();
    }
}

function deleteUser(index) {
    if (confirm('Are you sure you want to delete this user?')) {
        const users = Storage.get(DATA_KEYS.USERS);
        users.splice(index, 1);
        Storage.set(DATA_KEYS.USERS, users);
        loadUsersTable();
        updateDashboardStats();
    }
}

function updateRequestStatus(index, status) {
    const requests = Storage.get(DATA_KEYS.REQUESTS);
    requests[index].status = status;
    Storage.set(DATA_KEYS.REQUESTS, requests);
    updateDashboardStats();
}

function setupDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (!darkModeToggle) return;
    
    const isDark = localStorage.getItem('dark_mode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }
    
    darkModeToggle.addEventListener('change', function() {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('dark_mode', this.checked);
    });
}

function setupLanguageSwitch() {
    const langSwitch = document.getElementById('language-switch');
    if (!langSwitch) return;
    
    const currentLang = localStorage.getItem(DATA_KEYS.LANGUAGE) || 'en';
    langSwitch.value = currentLang;
    
    langSwitch.addEventListener('change', function() {
        setLanguage(this.value);
        location.reload(); // Reload to apply language changes
    });
}

function setupEmergencyAlert() {
    const alertBtn = document.getElementById('send-emergency-alert');
    if (!alertBtn) return;
    
    alertBtn.addEventListener('click', function() {
        const message = document.getElementById('emergency-message').value;
        if (message.trim()) {
            // In real app, this would send to all users
            showEmergencyAlert(`EMERGENCY: ${message}`);
            document.getElementById('emergency-message').value = '';
        }
    });
}

function adminLogout() {
    Storage.remove('admin_session');
    window.location.href = 'pages/admin-login.html';
}

// Add dark mode styles
const darkModeStyles = `
.dark-mode {
    --primary-red: #ff6b6b;
    --secondary-red: #ee5a52;
    --white: #2c2c2c;
    --light-gray: #1a1a1a;
    --dark-gray: #f8f9fa;
    --black: #ffffff;
}

.dark-mode .card {
    background: rgba(44, 44, 44, 0.1);
    border-color: rgba(248, 249, 250, 0.2);
}

.dark-mode .footer {
    background: #2c2c2c;
}
`;

// Inject dark mode styles
const style = document.createElement('style');
style.textContent = darkModeStyles;
document.head.appendChild(style);