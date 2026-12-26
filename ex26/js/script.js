const formDangKy = document.getElementById("form-dang-ky");
const thongBao = document.getElementById("thong-bao");

formDangKy.addEventListener("submit", function (suKien) {
    suKien.preventDefault();

    if (!formDangKy.checkValidity()) {
        formDangKy.classList.add("was-validated");
        thongBao.classList.add("d-none");
        return;
    }

    thongBao.classList.remove("d-none");
});

formDangKy.addEventListener("reset", function () {
    window.setTimeout(function () {
        formDangKy.classList.remove("was-validated");
        thongBao.classList.add("d-none");
    }, 0);
});
