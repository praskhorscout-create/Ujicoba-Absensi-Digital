// Inisialisasi ikon saat pertama kali load
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
});

// Data Dummy Absensi
const dummyData = [
    { nama: "Budi Santoso", kelas: "X DKV 1", waktu: "07:05", status: "Hadir" },
    { nama: "Siti Aminah", kelas: "X Akuntansi", waktu: "07:12", status: "Hadir" },
    { nama: "Andi Wijaya", kelas: "X BD 2", waktu: "-", status: "Izin" },
    { nama: "Rina Permata", kelas: "X DKV 2", waktu: "07:00", status: "Hadir" }
];

const app = {
    // Fungsi Login
    login: () => {
        const roleSel = document.getElementById('role-select');
        const role = roleSel.value;
        const user = document.getElementById('username').value || "User";

        document.getElementById('login-page').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');

        document.getElementById('user-display').innerText = user.toUpperCase();
        document.getElementById('role-display').innerText = roleSel.options[roleSel.selectedIndex].text;

        app.route(role);
        lucide.createIcons();
    },

    // Pengaturan Tampilan berdasarkan Role
    route: (role) => {
        document.querySelectorAll('.role-section').forEach(s => s.classList.add('hidden'));
        
        if (role === 'siswa') {
            document.getElementById('view-siswa').classList.remove('hidden');
        } else {
            document.getElementById('view-management').classList.remove('hidden');
            app.renderTable();
            // Hanya admin yang bisa melihat tombol ekspor
            if (role === 'admin') {
                document.getElementById('admin-tools').classList.remove('hidden');
            } else {
                document.getElementById('admin-tools').classList.add('hidden');
            }
        }
    },

    // Menampilkan Tabel
    renderTable: () => {
        const tbody = document.getElementById('tableBody');
        tbody.innerHTML = dummyData.map(row => `
            <tr>
                <td><strong>${row.nama}</strong></td>
                <td>${row.kelas}</td>
                <td>${row.waktu}</td>
                <td><span style="color: ${row.status === 'Hadir' ? 'var(--soft-green)' : '#f59e0b'}; font-weight: 700;">${row.status}</span></td>
            </tr>
        `).join('');
    },

    // Fungsi Absen Siswa
    doAbsen: (type) => {
        const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        alert(`⚜️ Salam Pramuka!\nAbsen ${type} Berhasil dicatat pada jam ${now}.`);
    },

    // Fungsi Upload File
    handleUpload: (input) => {
        const file = input.files[0];
        if (!file) return;

        const ext = file.name.split('.').pop().toLowerCase();
        if (['csv', 'xlsx', 'xls'].includes(ext)) {
            document.getElementById('upload-status').innerHTML = `✔ File: ${file.name} (Siap diimpor)`;
            setTimeout(() => alert("Data berhasil diimpor ke sistem Praskhor!"), 800);
        } else {
            alert("Format salah! Gunakan file .csv atau .xlsx");
            input.value = "";
        }
    },

    // Ekspor ke PDF (Library jsPDF)
    exportPDF: () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text("Rekap Absensi Pramuka Praskhor", 14, 20);
        
        const tableRows = dummyData.map(d => [d.nama, d.kelas, d.waktu, d.status]);
        doc.autoTable({
            head: [['Nama Siswa', 'Kelas', 'Waktu', 'Status']],
            body: tableRows,
            startY: 30,
            theme: 'grid'
        });
        doc.save("Laporan_Absensi_Praskhor.pdf");
    },

    // Ekspor ke Excel (Library SheetJS)
    exportExcel: () => {
        const worksheet = XLSX.utils.json_to_sheet(dummyData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Absensi");
        XLSX.writeFile(workbook, "Laporan_Absensi_Praskhor.xlsx");
    },

    // Fungsi Keluar
    logout: () => {
        if (confirm('Yakin ingin keluar dari sistem?')) {
            location.reload();
        }
    }
};