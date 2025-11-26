document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nama = document.getElementById('nama').value;
  const email = document.getElementById('email').value;
  const telepon = document.getElementById('telepon').value;
  const tanggal = document.getElementById('tanggal').value;
  const jumlah = parseInt(document.getElementById('jumlah').value);
  const paket = document.getElementById('paket').value;

  let harga = 0;
  if (paket === 'reguler') harga = 150000;
  else if (paket === 'sunrise') harga = 250000;
  else if (paket === 'camping') harga = 400000;

  const total = harga * jumlah;

  const hasil = document.getElementById('hasil');
  hasil.style.display = 'block';
  hasil.innerHTML = `
    <h3>Detail Pemesanan</h3>
    <p><b>Nama:</b> ${nama}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>No. HP:</b> ${telepon}</p>
    <p><b>Tanggal Pendakian:</b> ${tanggal}</p>
    <p><b>Paket:</b> ${paket.toUpperCase()}</p>
    <p><b>Jumlah Pendaki:</b> ${jumlah} orang</p>
    <p><b>Total Biaya:</b> Rp ${total.toLocaleString('id-ID')}</p>
    <p>✅ Pesanan Anda berhasil dibuat!</p>
  `;
});

// TOMBOL LIHAT PENGUNJUNG
document.getElementById("btnLihat").addEventListener("click", async function () {

    // URL backend Django Anda
    const url = "http://127.0.0.1:8000/api/pengunjung/";

    try {
        let response = await fetch(url);
        let data = await response.json();

        // tampilkan tabel
        document.getElementById("tabelPengunjung").style.display = "table";

        let tbody = document.getElementById("tbodyPengunjung");
        tbody.innerHTML = ""; // bersihkan isi lama

        data.forEach(item => {
            let row = `
                <tr>
                    <td>${item.nama_lengkap}</td>
                    <td>${item.email}</td>
                    <td>${item.nomor_hp}</td>
                    <td>${item.tanggal_pendakian ?? "-"}</td>
                    <td>${item.jumlah_pendaki ?? "-"}</td>
                    <td>${item.paket_pendakian ?? "-"}</td>
                </tr>
            `;
            tbody.innerHTML += row;
        });

    } catch (error) {
        alert("Gagal mengambil data pengunjung!");
        console.error(error);
    }
});
