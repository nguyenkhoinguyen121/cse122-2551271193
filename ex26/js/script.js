const formDangKy = document.getElementById("form-dang-ky");
const thongBaoThanhCong = document.getElementById("thong-bao-thanh-cong");

formDangKy.addEventListener("submit", function (suKien) {
    suKien.preventDefault();
    suKien.stopPropagation();

    if (!formDangKy.checkValidity()) {
        thongBaoThanhCong.classList.add("d-none");
        formDangKy.classList.add("was-validated");
        return;
    }

    formDangKy.classList.add("was-validated");
    thongBaoThanhCong.classList.remove("d-none");
    thongBaoThanhCong.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

formDangKy.addEventListener("reset", function () {
    window.setTimeout(function () {
        formDangKy.classList.remove("was-validated");
        thongBaoThanhCong.classList.add("d-none");
    }, 0);
});
