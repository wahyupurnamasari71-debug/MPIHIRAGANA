# Folder Sounds - Lab Maya Hiragana

Lab Maya ini menggunakan Web Speech API bawaan browser.
Tidak memerlukan file audio eksternal.

Cara kerja:
- SpeechSynthesisUtterance dengan lang='ja-JP'
- Suara dari voice engine lokal OS
- Tidak memerlukan koneksi internet

Jika ingin menambahkan audio kustom:
- Simpan file .mp3 / .ogg di folder ini
- Panggil dari app.js menggunakan: new Audio('assets/sounds/namafile.mp3')

Contoh nama file yang disarankan:
  a.mp3, i.mp3, u.mp3, e.mp3, o.mp3
  ka.mp3, ki.mp3, dst.
