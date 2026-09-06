// Data alat kerja dan salker
const alatKerja = [
    { id: 1, nama: 'Body Harness', stock: 10, kategori: 'Alker' },
    { id: 2, nama: 'Helm', stock: 15, kategori: 'Alker' },
    { id: 3, nama: 'Sarung Tangan', stock: 20, kategori: 'Alker' },
    { id: 4, nama: 'Tas', stock: 8, kategori: 'Salker' },
    { id: 5, nama: 'Jas Hujan', stock: 12, kategori: 'Alker' },
    { id: 6, nama: 'Powerbank', stock: 6, kategori: 'Salker' },
    { id: 7, nama: 'Kabel Valins', stock: 10, kategori: 'Salker' },
    { id: 8, nama: 'Phonetest', stock: 5, kategori: 'Salker' },
    { id: 9, nama: 'Splicer', stock: 3, kategori: 'Salker' },
    { id: 10, nama: 'Toolkit Set', stock: 7, kategori: 'Salker' },
    { id: 11, nama: 'Fiber Stripper', stock: 8, kategori: 'Salker' },
    { id: 12, nama: 'Cleaver', stock: 4, kategori: 'Salker' },
    { id: 13, nama: 'One Click', stock: 5, kategori: 'Salker' },
    { id: 14, nama: 'Crimping Tool', stock: 6, kategori: 'Salker' },
    { id: 15, nama: 'Tone Checker', stock: 9, kategori: 'Salker' },
    { id: 16, nama: 'VFL (Senter)', stock: 11, kategori: 'Salker' },
    { id: 17, nama: 'Fiber Ranger (OTDR Mini)', stock: 2, kategori: 'Salker' }
];

// Data users (Teknisi, Korlap & OSA)
let dataUsers = [
    { id: 1, username: 'osa1', password: 'pass123', nama: 'Admin OSA', nip: 'OSA001', role: 'osa', telp: '08123456789' },
    { id: 2, username: 'korlap1', password: 'pass123', nama: 'Ahmad Korlap', nip: 'KOR001', role: 'korlap', telp: '08123456790' },
    { id: 3, username: 'korlap2', password: 'pass123', nama: 'Budi Korlap', nip: 'KOR002', role: 'korlap', telp: '08123456791' },
    { id: 4, username: 'teknisi1', password: 'pass123', nama: 'Candra Teknisi', nip: 'TEK001', role: 'teknisi', telp: '08123456792' },
    { id: 5, username: 'teknisi2', password: 'pass123', nama: 'Dedi Teknisi', nip: 'TEK002', role: 'teknisi', telp: '08123456793' },
    { id: 6, username: 'teknisi3', password: 'pass123', nama: 'Eko Teknisi', nip: 'TEK003', role: 'teknisi', telp: '08123456794' }
];

// Data peminjaman
let dataPeminjaman = [];

// Current logged in user
let currentUser = null;

// Load data from localStorage
function loadData() {
    const savedAlat = localStorage.getItem('alatKerja');
    const savedPeminjaman = localStorage.getItem('dataPeminjaman');
    const savedUsers = localStorage.getItem('dataUsers');
    
    if (savedAlat) {
        alatKerja.length = 0;
        alatKerja.push(...JSON.parse(savedAlat));
    }
    
    if (savedPeminjaman) {
        dataPeminjaman = JSON.parse(savedPeminjaman);
    }
    
    if (savedUsers) {
        dataUsers.length = 0;
        dataUsers.push(...JSON.parse(savedUsers));
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('alatKerja', JSON.stringify(alatKerja));
    localStorage.setItem('dataPeminjaman', JSON.stringify(dataPeminjaman));
    localStorage.setItem('dataUsers', JSON.stringify(dataUsers));
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainApp();
    } else {
        showLoginPage();
    }
});

// Show Login Page
function showLoginPage() {
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
}

// Show Main App
function showMainApp() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    
    // Update user info
    document.getElementById('userNameDisplay').textContent = currentUser.nama;
    const roleMap = {
        'osa': 'OSA (Admin)',
        'korlap': 'Korlap',
        'teknisi': 'Teknisi'
    };
    document.getElementById('userRoleDisplay').textContent = roleMap[currentUser.role] || currentUser.role;
    
    // Setup navigation based on role
    setupNavigation();
    
    // Set tanggal hari ini sebagai default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('tanggalPinjam').value = today;
    document.getElementById('tanggalKembali').value = today;
    
    // Render initial page
    renderDashboard();
    renderHistory();
    
    if (currentUser.role === 'teknisi') {
        renderChecklistPeminjaman();
        renderFormPengembalian();
    }
    
    if (currentUser.role === 'korlap' || currentUser.role === 'osa') {
        renderApprovalPinjam();
        renderApprovalKembali();
    }
    
    if (currentUser.role === 'osa') {
        renderUsersTable();
    }
}

// Login Form Handler
document.getElementById('formLogin').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const user = dataUsers.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showMainApp();
    } else {
        alert('Username atau password salah!');
    }
});

// Logout
function logout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        showLoginPage();
        
        // Reset form
        document.getElementById('formLogin').reset();
    }
}

// Setup Navigation based on Role
function setupNavigation() {
    const navMenu = document.getElementById('navMenu');
    navMenu.innerHTML = '';
    
    const menus = [
        { id: 'dashboard', label: 'Dashboard', roles: ['teknisi', 'korlap', 'osa'] },
        { id: 'users', label: 'Manajemen User', roles: ['osa'] },
        { id: 'pinjam', label: 'Peminjaman', roles: ['teknisi'] },
        { id: 'approval-pinjam', label: 'Approval Peminjaman', roles: ['korlap', 'osa'] },
        { id: 'kembali', label: 'Pengembalian', roles: ['teknisi'] },
        { id: 'approval-kembali', label: 'Approval Pengembalian', roles: ['korlap', 'osa'] },
        { id: 'history', label: 'Riwayat', roles: ['teknisi', 'korlap', 'osa'] }
    ];
    
    menus.forEach((menu, index) => {
        if (menu.roles.includes(currentUser.role)) {
            const btn = document.createElement('button');
            btn.className = 'nav-btn' + (index === 0 ? ' active' : '');
            btn.dataset.page = menu.id;
            btn.textContent = menu.label;
            btn.addEventListener('click', function() {
                navigateToPage(menu.id);
            });
            navMenu.appendChild(btn);
        }
    });
}

// Navigate to page
function navigateToPage(pageId) {
    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    
    // Show selected page
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    // Refresh data based on page
    if (pageId === 'dashboard') renderDashboard();
    if (pageId === 'users') renderUsersTable();
    if (pageId === 'pinjam') renderChecklistPeminjaman();
    if (pageId === 'approval-pinjam') renderApprovalPinjam();
    if (pageId === 'kembali') renderFormPengembalian();
    if (pageId === 'approval-kembali') renderApprovalKembali();
    if (pageId === 'history') renderHistory();
}

// Render Dashboard dengan tombol Edit & Delete (OSA only)
function renderDashboard() {
    const grid = document.getElementById('stockGrid');
    grid.innerHTML = '';
    
    // Show/hide tombol tambah alat untuk OSA
    const btnAddAlat = document.getElementById('btnAddAlat');
    if (btnAddAlat) {
        btnAddAlat.style.display = currentUser && currentUser.role === 'osa' ? 'inline-block' : 'none';
    }
    
    alatKerja.forEach(alat => {
        const card = document.createElement('div');
        card.className = 'stock-card';
        
        let statusClass = 'tersedia';
        let statusText = 'Tersedia';
        
        if (alat.stock === 0) {
            statusClass = 'habis';
            statusText = 'Habis';
        } else if (alat.stock <= 5) {
            statusClass = 'terbatas';
            statusText = 'Terbatas';
        }
        
        const actionButtons = currentUser && currentUser.role === 'osa' ? `
            <div class="card-actions">
                <button class="btn-edit-stock" onclick="openEditStock(${alat.id})" title="Edit">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293l6.5-6.5zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325z"/>
                    </svg>
                </button>
                <button class="btn-delete-stock" onclick="deleteAlat(${alat.id})" title="Hapus">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                        <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                    </svg>
                </button>
            </div>
        ` : '';
        
        card.innerHTML = `
            <div class="card-header">
                <h3>${alat.nama}</h3>
                ${actionButtons}
            </div>
            <div class="stock-info">
                <div>
                    <div class="stock-number">${alat.stock}</div>
                    <div class="stock-label">Unit</div>
                </div>
                <div>
                    <span class="stock-status ${statusClass}">${statusText}</span>
                    <div class="stock-label" style="margin-top: 10px;">${alat.kategori}</div>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Open Add Alat Modal
function openAddAlat() {
    document.getElementById('modalStockTitle').textContent = 'Tambah Alat Kerja Baru';
    document.getElementById('formEditStock').reset();
    document.getElementById('editAlatId').value = '';
    document.getElementById('editNamaAlat').readOnly = false;
    document.getElementById('editKategori').disabled = false;
    document.getElementById('modalEditStock').style.display = 'block';
}

// Open Edit Stock Modal
function openEditStock(alatId) {
    const alat = alatKerja.find(a => a.id === alatId);
    if (!alat) return;
    
    document.getElementById('modalStockTitle').textContent = 'Edit Alat Kerja';
    document.getElementById('editAlatId').value = alat.id;
    document.getElementById('editNamaAlat').value = alat.nama;
    document.getElementById('editNamaAlat').readOnly = false;
    document.getElementById('editKategori').value = alat.kategori;
    document.getElementById('editKategori').disabled = false;
    document.getElementById('editStock').value = alat.stock;
    
    document.getElementById('modalEditStock').style.display = 'block';
}

// Delete Alat
function deleteAlat(alatId) {
    const alat = alatKerja.find(a => a.id === alatId);
    if (!alat) return;
    
    // Cek apakah alat sedang dipinjam
    const sedangDipinjam = dataPeminjaman.some(p => 
        (p.status === 'approved' || p.status === 'pending' || p.status === 'pending_kembali') &&
        p.alatDipinjam.some(item => item.alatId === alatId)
    );
    
    if (sedangDipinjam) {
        showAlert('error', `Tidak bisa menghapus ${alat.nama} karena sedang dipinjam!`);
        return;
    }
    
    if (!confirm(`Apakah Anda yakin ingin menghapus alat "${alat.nama}"?`)) return;
    
    const index = alatKerja.findIndex(a => a.id === alatId);
    if (index !== -1) {
        alatKerja.splice(index, 1);
        saveData();
        renderDashboard();
        renderChecklistPeminjaman();
        showAlert('success', `Alat "${alat.nama}" berhasil dihapus`);
    }
}

// Form Edit/Add Stock Submit
document.getElementById('formEditStock').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const alatId = document.getElementById('editAlatId').value;
    const namaAlat = document.getElementById('editNamaAlat').value.trim();
    const kategori = document.getElementById('editKategori').value;
    const newStock = parseInt(document.getElementById('editStock').value);
    
    if (!namaAlat) {
        showAlert('error', 'Nama alat harus diisi!');
        return;
    }
    
    if (!kategori) {
        showAlert('error', 'Kategori harus dipilih!');
        return;
    }
    
    if (alatId) {
        // Edit existing
        const alat = alatKerja.find(a => a.id === parseInt(alatId));
        if (alat) {
            alat.nama = namaAlat;
            alat.kategori = kategori;
            alat.stock = newStock;
            showAlert('success', `Data alat "${namaAlat}" berhasil diupdate`);
        }
    } else {
        // Add new
        const newId = Math.max(...alatKerja.map(a => a.id), 0) + 1;
        alatKerja.push({
            id: newId,
            nama: namaAlat,
            stock: newStock,
            kategori: kategori
        });
        showAlert('success', `Alat "${namaAlat}" berhasil ditambahkan`);
    }
    
    saveData();
    renderDashboard();
    renderChecklistPeminjaman();
    closeModal('modalEditStock');
});

// Render Manajemen User (OSA only)
function renderUsersTable() {
    const tableDiv = document.getElementById('usersTable');
    
    if (dataUsers.length === 0) {
        tableDiv.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Belum ada data user</p>';
        return;
    }
    
    let html = `
        <table class="history-table">
            <thead>
                <tr>
                    <th>No</th>
                    <th>NIP</th>
                    <th>Nama</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>No. Telepon</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    dataUsers.forEach((user, index) => {
        const roleLabel = {
            'osa': 'OSA (Admin)',
            'korlap': 'Korlap',
            'teknisi': 'Teknisi'
        };
        
        const canDelete = user.id !== currentUser.id; // Tidak bisa hapus diri sendiri
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${user.nip}</td>
                <td>${user.nama}</td>
                <td>${user.username}</td>
                <td><span class="role-badge role-${user.role}">${roleLabel[user.role]}</span></td>
                <td>${user.telp || '-'}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="editUser(${user.id})">Edit</button>
                    ${canDelete ? `<button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">Hapus</button>` : ''}
                </td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    tableDiv.innerHTML = html;
}

// Open Add User Modal
function openAddUser() {
    document.getElementById('modalUserTitle').textContent = 'Tambah User';
    document.getElementById('formUser').reset();
    document.getElementById('userId').value = '';
    document.getElementById('userPassword').placeholder = 'Masukkan password';
    document.getElementById('userPassword').required = true;
    document.getElementById('modalUser').style.display = 'block';
}

// Edit User
function editUser(userId) {
    const user = dataUsers.find(u => u.id === userId);
    if (!user) return;
    
    document.getElementById('modalUserTitle').textContent = 'Edit User';
    document.getElementById('userId').value = user.id;
    document.getElementById('userNama').value = user.nama;
    document.getElementById('userNIP').value = user.nip;
    document.getElementById('userUsername').value = user.username;
    document.getElementById('userRole').value = user.role;
    document.getElementById('userPassword').value = '';
    document.getElementById('userPassword').placeholder = 'Kosongkan jika tidak ingin mengubah';
    document.getElementById('userPassword').required = false;
    document.getElementById('userTelp').value = user.telp || '';
    
    document.getElementById('modalUser').style.display = 'block';
}

// Delete User
function deleteUser(userId) {
    const user = dataUsers.find(u => u.id === userId);
    if (!user) return;
    
    if (user.id === currentUser.id) {
        showAlert('error', 'Anda tidak bisa menghapus akun sendiri!');
        return;
    }
    
    if (!confirm(`Apakah Anda yakin ingin menghapus user ${user.nama}?`)) return;
    
    const index = dataUsers.findIndex(u => u.id === userId);
    if (index !== -1) {
        dataUsers.splice(index, 1);
        saveData();
        renderUsersTable();
        showAlert('success', 'User berhasil dihapus');
    }
}

// Form User Submit
document.getElementById('formUser').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const userId = document.getElementById('userId').value;
    const nama = document.getElementById('userNama').value;
    const nip = document.getElementById('userNIP').value;
    const username = document.getElementById('userUsername').value;
    const role = document.getElementById('userRole').value;
    const password = document.getElementById('userPassword').value;
    const telp = document.getElementById('userTelp').value;
    
    // Check username duplicate
    const existingUser = dataUsers.find(u => u.username === username && u.id !== parseInt(userId));
    if (existingUser) {
        showAlert('error', 'Username sudah digunakan!');
        return;
    }
    
    if (userId) {
        // Edit existing
        const user = dataUsers.find(u => u.id === parseInt(userId));
        if (user) {
            user.nama = nama;
            user.nip = nip;
            user.username = username;
            user.role = role;
            if (password) user.password = password;
            user.telp = telp;
            
            // Update current user if editing self
            if (user.id === currentUser.id) {
                currentUser.nama = nama;
                currentUser.nip = nip;
                currentUser.username = username;
                currentUser.role = role;
                if (password) currentUser.password = password;
                currentUser.telp = telp;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
            }
            
            showAlert('success', 'Data user berhasil diupdate');
        }
    } else {
        // Add new
        if (!password) {
            showAlert('error', 'Password harus diisi untuk user baru');
            return;
        }
        
        const newId = Math.max(...dataUsers.map(u => u.id), 0) + 1;
        dataUsers.push({
            id: newId,
            username: username,
            password: password,
            nama: nama,
            nip: nip,
            role: role,
            telp: telp
        });
        
        showAlert('success', 'User baru berhasil ditambahkan');
    }
    
    saveData();
    renderUsersTable();
    closeModal('modalUser');
});

// Render Checklist Peminjaman
function renderChecklistPeminjaman() {
    const container = document.getElementById('checklistAlatPinjam');
    container.innerHTML = '';
    
    alatKerja.forEach(alat => {
        const item = document.createElement('div');
        item.className = 'checklist-item';
        
        const isDisabled = alat.stock === 0;
        
        item.innerHTML = `
            <div class="checklist-header">
                <label class="${isDisabled ? 'disabled' : ''}">
                    <input type="checkbox" 
                           class="alat-checkbox" 
                           data-alat-id="${alat.id}" 
                           data-alat-nama="${alat.nama}"
                           ${isDisabled ? 'disabled' : ''}
                           onchange="toggleJumlahInput(this)">
                    <span>${alat.nama}</span>
                    <span class="stock-badge ${alat.stock === 0 ? 'habis' : alat.stock <= 5 ? 'terbatas' : 'tersedia'}">
                        Stok: ${alat.stock}
                    </span>
                </label>
            </div>
            <div class="jumlah-input" id="jumlah-${alat.id}" style="display: none;">
                <label>Jumlah:</label>
                <input type="number" 
                       class="input-jumlah" 
                       data-alat-id="${alat.id}"
                       min="1" 
                       max="${alat.stock}" 
                       value="1">
            </div>
        `;
        
        container.appendChild(item);
    });
}

// Toggle jumlah input saat checkbox dicentang
function toggleJumlahInput(checkbox) {
    const alatId = checkbox.dataset.alatId;
    const jumlahDiv = document.getElementById(`jumlah-${alatId}`);
    
    if (checkbox.checked) {
        jumlahDiv.style.display = 'flex';
    } else {
        jumlahDiv.style.display = 'none';
    }
}

// Preview foto peminjaman
document.getElementById('fotoPinjam').addEventListener('change', function(e) {
    previewImage(e.target, 'previewPinjam');
});

// Preview foto pengembalian
document.getElementById('fotoKembali').addEventListener('change', function(e) {
    previewImage(e.target, 'previewKembali');
});

function previewImage(input, previewId) {
    const preview = document.getElementById(previewId);
    preview.innerHTML = '';
    
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            preview.appendChild(img);
        };
        
        reader.readAsDataURL(input.files[0]);
    }
}

// Form Peminjaman Submit dengan Checklist
document.getElementById('formPinjam').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ambil semua checkbox yang dicentang
    const checkedBoxes = document.querySelectorAll('.alat-checkbox:checked');
    
    if (checkedBoxes.length === 0) {
        showAlert('error', 'Pilih minimal 1 alat untuk dipinjam!');
        return;
    }
    
    // Validasi jumlah dan stock
    const alatDipinjam = [];
    let valid = true;
    
    checkedBoxes.forEach(checkbox => {
        const alatId = parseInt(checkbox.dataset.alatId);
        const alat = alatKerja.find(a => a.id === alatId);
        const jumlahInput = document.querySelector(`.input-jumlah[data-alat-id="${alatId}"]`);
        const jumlah = parseInt(jumlahInput.value);
        
        if (!jumlah || jumlah < 1) {
            showAlert('error', `Jumlah untuk ${alat.nama} harus minimal 1!`);
            valid = false;
            return;
        }
        
        if (jumlah > alat.stock) {
            showAlert('error', `Stok ${alat.nama} tidak cukup! Tersedia: ${alat.stock} unit`);
            valid = false;
            return;
        }
        
        alatDipinjam.push({
            alatId: alatId,
            namaAlat: alat.nama,
            jumlah: jumlah
        });
    });
    
    if (!valid) return;
    
    const fotoInput = document.getElementById('fotoPinjam');
    if (!fotoInput.files[0]) {
        showAlert('error', 'Foto bukti peminjaman harus diupload!');
        return;
    }
    
    // Convert foto ke base64
    const reader = new FileReader();
    reader.onload = function(e) {
        const peminjaman = {
            id: Date.now(),
            userId: currentUser.id,
            namaPeminjam: currentUser.nama,
            nip: currentUser.nip,
            alatDipinjam: alatDipinjam,
            tanggalPinjam: document.getElementById('tanggalPinjam').value,
            fotoPinjam: e.target.result,
            keterangan: document.getElementById('keterangan').value,
            status: 'pending',
            statusPinjam: 'pending',
            approvalPinjam: null,
            catatanApprovalPinjam: null,
            tanggalKembali: null,
            fotoKembali: null,
            alatDikembalikan: [],
            statusKembali: null,
            approvalKembali: null,
            catatanApprovalKembali: null,
            keteranganKembali: null
        };
        
        // Simpan peminjaman (stock belum dikurangi, menunggu approval)
        dataPeminjaman.push(peminjaman);
        
        // Save to localStorage
        saveData();
        
        showAlert('success', 'Peminjaman berhasil diajukan! Menunggu approval dari Korlap/OSA.');
        
        // Reset form
        document.getElementById('formPinjam').reset();
        document.getElementById('previewPinjam').innerHTML = '';
        
        // Refresh
        renderChecklistPeminjaman();
    };
    
    reader.readAsDataURL(fotoInput.files[0]);
});

// Render Approval Peminjaman (Korlap only)
function renderApprovalPinjam() {
    const tableDiv = document.getElementById('approvalPinjamTable');
    
    const pendingList = dataPeminjaman.filter(p => p.statusPinjam === 'pending');
    
    if (pendingList.length === 0) {
        tableDiv.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Tidak ada peminjaman yang menunggu approval</p>';
        return;
    }
    
    let html = `
        <table class="history-table">
            <thead>
                <tr>
                    <th>Tanggal Pengajuan</th>
                    <th>Teknisi</th>
                    <th>NIP</th>
                    <th>Alat</th>
                    <th>Foto</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    pendingList.forEach(p => {
        let alatList = '<ul style="margin: 0; padding-left: 20px;">';
        p.alatDipinjam.forEach(item => {
            alatList += `<li>${item.namaAlat} (${item.jumlah} unit)</li>`;
        });
        alatList += '</ul>';
        
        html += `
            <tr>
                <td>${formatTanggal(p.tanggalPinjam)}</td>
                <td>${p.namaPeminjam}</td>
                <td>${p.nip}</td>
                <td>${alatList}</td>
                <td><img src="${p.fotoPinjam}" class="foto-thumb" onclick="showModal('${p.fotoPinjam}', 'Foto Peminjaman')" alt="Foto"></td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="openApprovalModal(${p.id}, 'pinjam')">Review</button>
                </td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    tableDiv.innerHTML = html;
}

// Render Form Pengembalian (untuk teknisi - hanya peminjaman yang sudah approved)
function renderFormPengembalian() {
    const select = document.getElementById('idPinjaman');
    select.innerHTML = '<option value="">-- Pilih Peminjaman Aktif --</option>';
    
    // Filter peminjaman yang sudah approved dan milik user yang login
    const peminjamanAktif = dataPeminjaman.filter(p => 
        p.userId === currentUser.id && 
        p.statusPinjam === 'approved' && 
        p.statusKembali !== 'approved'
    );
    
    peminjamanAktif.forEach(p => {
        const option = document.createElement('option');
        option.value = p.id;
        const namaAlat = p.alatDipinjam.map(a => a.namaAlat).join(', ');
        option.textContent = `${namaAlat} - ${formatTanggal(p.tanggalPinjam)}`;
        select.appendChild(option);
    });
}

// Show detail peminjaman dan checklist pengembalian
document.getElementById('idPinjaman').addEventListener('change', function() {
    const peminjamanId = parseInt(this.value);
    const peminjaman = dataPeminjaman.find(p => p.id === peminjamanId);
    const detailBox = document.getElementById('detailPinjaman');
    const checklistContainer = document.getElementById('checklistKembaliContainer');
    const checklistDiv = document.getElementById('checklistAlatKembali');
    
    if (peminjaman) {
        // Tampilkan detail
        let alatListHtml = '<ul>';
        peminjaman.alatDipinjam.forEach(item => {
            alatListHtml += `<li>${item.namaAlat}: ${item.jumlah} unit</li>`;
        });
        alatListHtml += '</ul>';
        
        detailBox.innerHTML = `
            <h4>Detail Peminjaman</h4>
            <p><strong>Tanggal Pinjam:</strong> ${formatTanggal(p.tanggalPinjam)}</p>
            <p><strong>Alat yang Dipinjam:</strong></p>
            ${alatListHtml}
            <p><strong>Keterangan:</strong> ${peminjaman.keterangan || '-'}</p>
            <img src="${peminjaman.fotoPinjam}" alt="Foto Peminjaman" onclick="showModal(this.src, 'Foto Peminjaman')">
        `;
        
        // Tampilkan checklist pengembalian
        checklistContainer.style.display = 'block';
        checklistDiv.innerHTML = '';
        
        peminjaman.alatDipinjam.forEach(item => {
            const checkItem = document.createElement('div');
            checkItem.className = 'checklist-item';
            
            checkItem.innerHTML = `
                <div class="checklist-header">
                    <label>
                        <input type="checkbox" 
                               class="alat-kembali-checkbox" 
                               data-alat-id="${item.alatId}" 
                               data-alat-nama="${item.namaAlat}"
                               data-max-jumlah="${item.jumlah}"
                               onchange="toggleJumlahKembaliInput(this)">
                        <span>${item.namaAlat}</span>
                        <span class="stock-badge">Dipinjam: ${item.jumlah} unit</span>
                    </label>
                </div>
                <div class="jumlah-input" id="jumlah-kembali-${item.alatId}" style="display: none;">
                    <label>Jumlah Dikembalikan:</label>
                    <input type="number" 
                           class="input-jumlah-kembali" 
                           data-alat-id="${item.alatId}"
                           min="1" 
                           max="${item.jumlah}" 
                           value="${item.jumlah}">
                </div>
                <div class="kondisi-input" id="kondisi-kembali-${item.alatId}" style="display: none;">
                    <label>Kondisi:</label>
                    <select class="select-kondisi" data-alat-id="${item.alatId}">
                        <option value="baik">Baik</option>
                        <option value="rusak_ringan">Rusak Ringan</option>
                        <option value="rusak_berat">Rusak Berat</option>
                    </select>
                </div>
            `;
            
            checklistDiv.appendChild(checkItem);
        });
    } else {
        detailBox.innerHTML = '';
        checklistContainer.style.display = 'none';
    }
});

// Toggle jumlah input saat checkbox pengembalian dicentang
function toggleJumlahKembaliInput(checkbox) {
    const alatId = checkbox.dataset.alatId;
    const jumlahDiv = document.getElementById(`jumlah-kembali-${alatId}`);
    const kondisiDiv = document.getElementById(`kondisi-kembali-${alatId}`);
    
    if (checkbox.checked) {
        jumlahDiv.style.display = 'flex';
        kondisiDiv.style.display = 'flex';
    } else {
        jumlahDiv.style.display = 'none';
        kondisiDiv.style.display = 'none';
    }
}

// Form Pengembalian Submit
document.getElementById('formKembali').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const peminjamanId = parseInt(document.getElementById('idPinjaman').value);
    const peminjaman = dataPeminjaman.find(p => p.id === peminjamanId);
    
    if (!peminjaman) {
        showAlert('error', 'Peminjaman tidak ditemukan!');
        return;
    }
    
    // Ambil semua checkbox yang dicentang
    const checkedBoxes = document.querySelectorAll('.alat-kembali-checkbox:checked');
    
    if (checkedBoxes.length === 0) {
        showAlert('error', 'Pilih minimal 1 alat untuk dikembalikan!');
        return;
    }
    
    const fotoInput = document.getElementById('fotoKembali');
    if (!fotoInput.files[0]) {
        showAlert('error', 'Foto bukti pengembalian harus diupload!');
        return;
    }
    
    // Kumpulkan data alat yang dikembalikan
    const alatDikembalikan = [];
    checkedBoxes.forEach(checkbox => {
        const alatId = parseInt(checkbox.dataset.alatId);
        const jumlahInput = document.querySelector(`.input-jumlah-kembali[data-alat-id="${alatId}"]`);
        const kondisiSelect = document.querySelector(`.select-kondisi[data-alat-id="${alatId}"]`);
        
        alatDikembalikan.push({
            alatId: alatId,
            namaAlat: checkbox.dataset.alatNama,
            jumlah: parseInt(jumlahInput.value),
            kondisi: kondisiSelect.value
        });
    });
    
    // Convert foto ke base64
    const reader = new FileReader();
    reader.onload = function(e) {
        // Update peminjaman
        peminjaman.tanggalKembali = document.getElementById('tanggalKembali').value;
        peminjaman.fotoKembali = e.target.result;
        peminjaman.alatDikembalikan = alatDikembalikan;
        peminjaman.keteranganKembali = document.getElementById('keteranganKembali').value;
        peminjaman.statusKembali = 'pending';
        peminjaman.status = 'pending_kembali';
        
        // Save to localStorage (stock belum dikembalikan, menunggu approval)
        saveData();
        
        showAlert('success', 'Pengembalian berhasil diajukan! Menunggu approval dari Korlap/OSA.');
        
        // Reset form
        document.getElementById('formKembali').reset();
        document.getElementById('previewKembali').innerHTML = '';
        document.getElementById('detailPinjaman').innerHTML = '';
        document.getElementById('checklistKembaliContainer').style.display = 'none';
        
        // Refresh
        renderFormPengembalian();
    };
    
    reader.readAsDataURL(fotoInput.files[0]);
});

// Render Approval Pengembalian (Korlap only)
function renderApprovalKembali() {
    const tableDiv = document.getElementById('approvalKembaliTable');
    
    const pendingList = dataPeminjaman.filter(p => p.statusKembali === 'pending');
    
    if (pendingList.length === 0) {
        tableDiv.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Tidak ada pengembalian yang menunggu approval</p>';
        return;
    }
    
    let html = `
        <table class="history-table">
            <thead>
                <tr>
                    <th>Tanggal Pinjam</th>
                    <th>Tanggal Kembali</th>
                    <th>Teknisi</th>
                    <th>Alat Dikembalikan</th>
                    <th>Foto Pinjam</th>
                    <th>Foto Kembali</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    pendingList.forEach(p => {
        let alatList = '<ul style="margin: 0; padding-left: 20px;">';
        p.alatDikembalikan.forEach(item => {
            alatList += `<li>${item.namaAlat} (${item.jumlah}) - ${formatKondisi(item.kondisi)}</li>`;
        });
        alatList += '</ul>';
        
        html += `
            <tr>
                <td>${formatTanggal(p.tanggalPinjam)}</td>
                <td>${formatTanggal(p.tanggalKembali)}</td>
                <td>${p.namaPeminjam}</td>
                <td>${alatList}</td>
                <td><img src="${p.fotoPinjam}" class="foto-thumb" onclick="showModal('${p.fotoPinjam}', 'Foto Peminjaman')" alt="Foto"></td>
                <td><img src="${p.fotoKembali}" class="foto-thumb" onclick="showModal('${p.fotoKembali}', 'Foto Pengembalian')" alt="Foto"></td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="openApprovalModal(${p.id}, 'kembali')">Review</button>
                </td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    tableDiv.innerHTML = html;
}

// Open Approval Modal
function openApprovalModal(peminjamanId, type) {
    const peminjaman = dataPeminjaman.find(p => p.id === peminjamanId);
    if (!peminjaman) return;
    
    document.getElementById('approvalId').value = peminjamanId;
    document.getElementById('approvalType').value = type;
    document.getElementById('approvalCatatan').value = '';
    
    const contentDiv = document.getElementById('approvalDetailContent');
    
    if (type === 'pinjam') {
        document.getElementById('modalApprovalTitle').textContent = 'Approval Peminjaman';
        
        let alatList = '<ul>';
        peminjaman.alatDipinjam.forEach(item => {
            alatList += `<li>${item.namaAlat}: ${item.jumlah} unit</li>`;
        });
        alatList += '</ul>';
        
        contentDiv.innerHTML = `
            <div class="detail-box">
                <h4>Detail Peminjaman</h4>
                <p><strong>Teknisi:</strong> ${peminjaman.namaPeminjam} (${peminjaman.nip})</p>
                <p><strong>Tanggal Pinjam:</strong> ${formatTanggal(peminjaman.tanggalPinjam)}</p>
                <p><strong>Alat yang Dipinjam:</strong></p>
                ${alatList}
                <p><strong>Keterangan:</strong> ${peminjaman.keterangan || '-'}</p>
                <img src="${peminjaman.fotoPinjam}" alt="Foto Peminjaman" style="max-width: 100%; margin-top: 10px;" onclick="showModal(this.src, 'Foto Peminjaman')">
            </div>
        `;
    } else {
        document.getElementById('modalApprovalTitle').textContent = 'Approval Pengembalian';
        
        let alatPinjamList = '<ul>';
        peminjaman.alatDipinjam.forEach(item => {
            alatPinjamList += `<li>${item.namaAlat}: ${item.jumlah} unit</li>`;
        });
        alatPinjamList += '</ul>';
        
        let alatKembaliList = '<ul>';
        peminjaman.alatDikembalikan.forEach(item => {
            alatKembaliList += `<li>${item.namaAlat}: ${item.jumlah} unit - <span class="kondisi-${item.kondisi}">${formatKondisi(item.kondisi)}</span></li>`;
        });
        alatKembaliList += '</ul>';
        
        contentDiv.innerHTML = `
            <div class="detail-box">
                <h4>Detail Pengembalian</h4>
                <p><strong>Teknisi:</strong> ${peminjaman.namaPeminjam} (${peminjaman.nip})</p>
                <p><strong>Tanggal Pinjam:</strong> ${formatTanggal(peminjaman.tanggalPinjam)}</p>
                <p><strong>Tanggal Kembali:</strong> ${formatTanggal(peminjaman.tanggalKembali)}</p>
                <p><strong>Alat yang Dipinjam:</strong></p>
                ${alatPinjamList}
                <p><strong>Alat yang Dikembalikan:</strong></p>
                ${alatKembaliList}
                <p><strong>Keterangan:</strong> ${peminjaman.keteranganKembali || '-'}</p>
                <div style="display: flex; gap: 10px; margin-top: 10px;">
                    <img src="${peminjaman.fotoPinjam}" alt="Foto Peminjaman" style="max-width: 48%;" onclick="showModal(this.src, 'Foto Peminjaman')">
                    <img src="${peminjaman.fotoKembali}" alt="Foto Pengembalian" style="max-width: 48%;" onclick="showModal(this.src, 'Foto Pengembalian')">
                </div>
            </div>
        `;
    }
    
    document.getElementById('modalApproval').style.display = 'block';
}

// Approve/Reject Handler
function approveReject(action) {
    const peminjamanId = parseInt(document.getElementById('approvalId').value);
    const type = document.getElementById('approvalType').value;
    const catatan = document.getElementById('approvalCatatan').value;
    
    const peminjaman = dataPeminjaman.find(p => p.id === peminjamanId);
    if (!peminjaman) return;
    
    if (type === 'pinjam') {
        peminjaman.statusPinjam = action;
        peminjaman.approvalPinjam = currentUser.nama;
        peminjaman.catatanApprovalPinjam = catatan;
        
        if (action === 'approved') {
            // Kurangi stock saat approved
            peminjaman.alatDipinjam.forEach(item => {
                const alat = alatKerja.find(a => a.id === item.alatId);
                if (alat) {
                    alat.stock -= item.jumlah;
                }
            });
            peminjaman.status = 'approved';
            showAlert('success', 'Peminjaman telah disetujui dan stock telah dikurangi');
        } else {
            peminjaman.status = 'rejected';
            showAlert('success', 'Peminjaman telah ditolak');
        }
    } else {
        peminjaman.statusKembali = action;
        peminjaman.approvalKembali = currentUser.nama;
        peminjaman.catatanApprovalKembali = catatan;
        
        if (action === 'approved') {
            // Tambah stock saat approved
            peminjaman.alatDikembalikan.forEach(item => {
                const alat = alatKerja.find(a => a.id === item.alatId);
                if (alat) {
                    alat.stock += item.jumlah;
                }
            });
            
            // Update status peminjaman
            const totalDipinjam = peminjaman.alatDipinjam.reduce((sum, item) => sum + item.jumlah, 0);
            const totalDikembalikan = peminjaman.alatDikembalikan.reduce((sum, item) => sum + item.jumlah, 0);
            
            if (totalDikembalikan >= totalDipinjam) {
                peminjaman.status = 'dikembalikan';
            } else {
                peminjaman.status = 'sebagian_dikembalikan';
                // Update jumlah yang masih dipinjam
                peminjaman.alatDikembalikan.forEach(dikembalikan => {
                    const itemPinjam = peminjaman.alatDipinjam.find(a => a.alatId === dikembalikan.alatId);
                    if (itemPinjam) {
                        itemPinjam.jumlah -= dikembalikan.jumlah;
                    }
                });
                // Hapus item yang sudah dikembalikan semua
                peminjaman.alatDipinjam = peminjaman.alatDipinjam.filter(item => item.jumlah > 0);
            }
            
            showAlert('success', 'Pengembalian telah disetujui dan stock telah dikembalikan');
        } else {
            peminjaman.status = 'rejected_kembali';
            showAlert('success', 'Pengembalian telah ditolak');
        }
    }
    
    saveData();
    closeModal('modalApproval');
    
    // Refresh
    renderDashboard();
    if (type === 'pinjam') {
        renderApprovalPinjam();
    } else {
        renderApprovalKembali();
    }
    renderHistory();
}

// Render History
function renderHistory() {
    const historyDiv = document.getElementById('historyTable');
    
    // Filter berdasarkan role
    let filteredData = dataPeminjaman;
    if (currentUser.role === 'teknisi') {
        filteredData = dataPeminjaman.filter(p => p.userId === currentUser.id);
    }
    
    if (filteredData.length === 0) {
        historyDiv.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Belum ada data peminjaman</p>';
        return;
    }
    
    let html = `
        <table class="history-table">
            <thead>
                <tr>
                    <th>No</th>
                    <th>Tanggal Pinjam</th>
                    <th>Teknisi</th>
                    <th>Alat</th>
                    <th>Status</th>
                    <th>Approval</th>
                    <th>Foto</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    filteredData.forEach((p, index) => {
        let alatListPinjam = '<ul style="margin: 0; padding-left: 20px;">';
        p.alatDipinjam.forEach(item => {
            alatListPinjam += `<li>${item.namaAlat} (${item.jumlah})</li>`;
        });
        alatListPinjam += '</ul>';
        
        let statusText = '';
        let statusClass = '';
        
        if (p.status === 'pending') {
            statusText = 'Pending Approval Pinjam';
            statusClass = 'pending';
        } else if (p.status === 'approved') {
            statusText = 'Dipinjam';
            statusClass = 'approved';
        } else if (p.status === 'rejected') {
            statusText = 'Ditolak';
            statusClass = 'rejected';
        } else if (p.status === 'pending_kembali') {
            statusText = 'Pending Approval Kembali';
            statusClass = 'pending';
        } else if (p.status === 'dikembalikan') {
            statusText = 'Dikembalikan';
            statusClass = 'dikembalikan';
        } else if (p.status === 'sebagian_dikembalikan') {
            statusText = 'Sebagian Dikembalikan';
            statusClass = 'sebagian';
        }
        
        let approvalInfo = '-';
        if (p.statusPinjam === 'approved') {
            approvalInfo = `<span class="approval-badge approved">✓ ${p.approvalPinjam}</span>`;
        } else if (p.statusPinjam === 'rejected') {
            approvalInfo = `<span class="approval-badge rejected">✗ ${p.approvalPinjam}</span>`;
        }
        
        if (p.statusKembali === 'approved') {
            approvalInfo += `<br><span class="approval-badge approved">✓ Kembali: ${p.approvalKembali}</span>`;
        } else if (p.statusKembali === 'rejected') {
            approvalInfo += `<br><span class="approval-badge rejected">✗ Kembali: ${p.approvalKembali}</span>`;
        }
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${formatTanggal(p.tanggalPinjam)}</td>
                <td>${p.namaPeminjam}<br><small>${p.nip}</small></td>
                <td>${alatListPinjam}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>${approvalInfo}</td>
                <td>
                    <img src="${p.fotoPinjam}" class="foto-thumb" onclick="showModal('${p.fotoPinjam}', 'Foto Peminjaman')" alt="Foto Pinjam">
                    ${p.fotoKembali ? `<br><img src="${p.fotoKembali}" class="foto-thumb" onclick="showModal('${p.fotoKembali}', 'Foto Pengembalian')" alt="Foto Kembali">` : ''}
                </td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    historyDiv.innerHTML = html;
}

// Search and Filter History
document.getElementById('searchHistory').addEventListener('input', filterHistory);
document.getElementById('filterStatus').addEventListener('change', filterHistory);

function filterHistory() {
    const searchTerm = document.getElementById('searchHistory').value.toLowerCase();
    const statusFilter = document.getElementById('filterStatus').value;
    
    let filtered = dataPeminjaman;
    
    // Filter by role (teknisi hanya lihat miliknya sendiri)
    if (currentUser.role === 'teknisi') {
        filtered = filtered.filter(p => p.userId === currentUser.id);
    }
    // Korlap dan OSA bisa lihat semua
    
    // Filter by search and status
    filtered = filtered.filter(p => {
        const alatNames = p.alatDipinjam.map(a => a.namaAlat.toLowerCase()).join(' ');
        const matchSearch = p.namaPeminjam.toLowerCase().includes(searchTerm) || 
                          p.nip.toLowerCase().includes(searchTerm) ||
                          alatNames.includes(searchTerm);
        
        const matchStatus = !statusFilter || p.status === statusFilter;
        
        return matchSearch && matchStatus;
    });
    
    renderFilteredHistory(filtered);
}

function renderFilteredHistory(data) {
    const historyDiv = document.getElementById('historyTable');
    
    if (data.length === 0) {
        historyDiv.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Tidak ada data yang sesuai</p>';
        return;
    }
    
    let html = `
        <table class="history-table">
            <thead>
                <tr>
                    <th>No</th>
                    <th>Tanggal Pinjam</th>
                    <th>Teknisi</th>
                    <th>Alat</th>
                    <th>Status</th>
                    <th>Approval</th>
                    <th>Foto</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    data.forEach((p, index) => {
        let alatListPinjam = '<ul style="margin: 0; padding-left: 20px;">';
        p.alatDipinjam.forEach(item => {
            alatListPinjam += `<li>${item.namaAlat} (${item.jumlah})</li>`;
        });
        alatListPinjam += '</ul>';
        
        let statusText = '';
        let statusClass = '';
        
        if (p.status === 'pending') {
            statusText = 'Pending Approval Pinjam';
            statusClass = 'pending';
        } else if (p.status === 'approved') {
            statusText = 'Dipinjam';
            statusClass = 'approved';
        } else if (p.status === 'rejected') {
            statusText = 'Ditolak';
            statusClass = 'rejected';
        } else if (p.status === 'pending_kembali') {
            statusText = 'Pending Approval Kembali';
            statusClass = 'pending';
        } else if (p.status === 'dikembalikan') {
            statusText = 'Dikembalikan';
            statusClass = 'dikembalikan';
        } else if (p.status === 'sebagian_dikembalikan') {
            statusText = 'Sebagian Dikembalikan';
            statusClass = 'sebagian';
        }
        
        let approvalInfo = '-';
        if (p.statusPinjam === 'approved') {
            approvalInfo = `<span class="approval-badge approved">✓ ${p.approvalPinjam}</span>`;
        } else if (p.statusPinjam === 'rejected') {
            approvalInfo = `<span class="approval-badge rejected">✗ ${p.approvalPinjam}</span>`;
        }
        
        if (p.statusKembali === 'approved') {
            approvalInfo += `<br><span class="approval-badge approved">✓ Kembali: ${p.approvalKembali}</span>`;
        } else if (p.statusKembali === 'rejected') {
            approvalInfo += `<br><span class="approval-badge rejected">✗ Kembali: ${p.approvalKembali}</span>`;
        }
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${formatTanggal(p.tanggalPinjam)}</td>
                <td>${p.namaPeminjam}<br><small>${p.nip}</small></td>
                <td>${alatListPinjam}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>${approvalInfo}</td>
                <td>
                    <img src="${p.fotoPinjam}" class="foto-thumb" onclick="showModal('${p.fotoPinjam}', 'Foto Peminjaman')" alt="Foto Pinjam">
                    ${p.fotoKembali ? `<br><img src="${p.fotoKembali}" class="foto-thumb" onclick="showModal('${p.fotoKembali}', 'Foto Pengembalian')" alt="Foto Kembali">` : ''}
                </td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    historyDiv.innerHTML = html;
}

// Modal foto
function showModal(src, caption) {
    const modal = document.getElementById('modalFoto');
    const img = document.getElementById('imgModal');
    const captionText = document.getElementById('captionModal');
    
    modal.style.display = 'block';
    img.src = src;
    captionText.innerHTML = caption;
}

document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('modalFoto').style.display = 'none';
});

window.addEventListener('click', function(e) {
    const modal = document.getElementById('modalFoto');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Close Modal Helper
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Helper Functions
function formatTanggal(tanggal) {
    const date = new Date(tanggal);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
}

function formatKondisi(kondisi) {
    const kondisiMap = {
        'baik': 'Baik',
        'rusak_ringan': 'Rusak Ringan',
        'rusak_berat': 'Rusak Berat'
    };
    return kondisiMap[kondisi] || kondisi;
}

function showAlert(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const activePage = document.querySelector('.page.active');
    if (activePage) {
        activePage.insertBefore(alertDiv, activePage.firstChild);
    }
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}
