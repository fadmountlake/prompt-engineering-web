function copyText() {
  // Mengambil teks dari elemen
  var textToCopy = document.getElementById("promptText").innerText;

  // Menyalin ke clipboard
  navigator.clipboard.writeText(textToCopy).then(
    function () {
      // Ubah tombol menjadi "Tersalin!"
      var btn = document.getElementById("copyBtn");
      btn.innerText = "Tersalin! ✅";
      btn.style.backgroundColor = "#22c55e";

      // Kembalikan tombol setelah 2 detik
      setTimeout(function () {
        btn.innerText = "Salin Prompt";
        btn.style.backgroundColor = "#2563eb";
      }, 2000);
    },
    function (err) {
      console.error("Gagal menyalin teks: ", err);
    }
  );
}
