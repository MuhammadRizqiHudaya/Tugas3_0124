function kirimData() {
    var nama = document.getElementById("nama").value;
    var nim = document.getElementById("nim").value;
    var angkatan = document.getElementById("angkatan").value;
    var peminatan = document.querySelector("input[name='peminatan']:checked");
    var tanggal = document.getElementById("tanggal").value;
    var alamat = document.getElementById("alamat").value;

    // Validasi semua field
    if (!nama || !nim || !angkatan || !peminatan || !tanggal || !alamat) {
        alert("Mohon lengkapi semua data terlebih dahulu!");
        return;
    }

    alert(
        "Data Berhasil Dikirim!\n\n" +
        "Nama       : " + nama + "\n" +
        "NIM        : " + nim + "\n" +
        "Angkatan   : " + angkatan + "\n" +
        "Peminatan  : " + peminatan.value + "\n" +
        "Tanggal    : " + tanggal + "\n" +
        "Alamat     : " + alamat
    );

    clearForm();
}

function clearForm() {
    document.getElementById("nama").value = "";
    document.getElementById("nim").value = "";
    document.getElementById("angkatan").value = "";
    document.getElementById("tanggal").value = "";
    document.getElementById("alamat").value = "";

    var radios = document.querySelectorAll("input[name='peminatan']");
    radios.forEach(r => r.checked = false);
}