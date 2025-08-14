// Ambil tombol dan body
const toggleBtn = document.getElementById('toggleModeBtn');

// Saat tombol diklik
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  // Ubah teks tombol sesuai mode
  if (document.body.classList.contains('dark-mode')) {
    toggleBtn.textContent = '☀ White Mode';
  } else {
    toggleBtn.textContent = '🌙 Night Mode';
  }

  // Simpan preferensi di localStorage
  localStorage.setItem('mode', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Saat halaman dimuat, cek mode sebelumnya
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('mode') === 'dark') {
    document.body.classList.add('dark-mode');
    toggleBtn.textContent = '☀ White Mode';
  }
});
