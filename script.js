const form = document.getElementById('itemForm');
const input = document.getElementById('itemInput');
const errorMessage = document.getElementById('errorMessage');
const list = document.getElementById('daftar');

form.addEventListener("submit", function(event) {
    event.preventDefault(); // Agar form tidak me-reload halaman

    const inputValue = input.value.trim(); // Ambil teks dari input

    if (inputValue === "") { // Periksa apakah nilai input kosong
        errorMessage.textContent = "Field tidak boleh kosong"; // Ubah teks elemen #errorMessage
        input.classList.add("invalid"); // Tambahkan kelas invalid pada input
        input.classList.remove("valid");
        return; // Hentikan proses penambahan item
    } else {
        errorMessage.textContent = ""; // Hapus isi #errorMessage
        input.classList.remove("invalid");
        input.classList.add("valid");

        const listItem = document.createElement("li"); // Buat elemen list baru
        listItem.textContent = inputValue; // Isi teks elemen tersebut

        list.appendChild(listItem); // Tambahkan elemen baru ke dalam list

        input.value = ""; // Kosongkan kembali input
        input.classList.remove("valid");
    }
});