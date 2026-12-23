const bieuMau = document.getElementById("bieu-mau-dang-ky");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhanMatKhau = document.getElementById("xac-nhan-mat-khau");
const thongBaoTong = document.getElementById("thong-bao-tong");

function datTrangThai(input, hopLe, thongBao, loiCuThe) {
    const oThongBao = document.getElementById(`tb-${input.id}`);
    input.classList.remove("loi", "ok");
    oThongBao.classList.remove("loi", "ok");

    if (hopLe) {
        input.classList.add("ok");
        oThongBao.classList.add("ok");
        oThongBao.textContent = "✓ Hợp lệ";
    } else {
        input.classList.add("loi");
        oThongBao.classList.add("loi");
        oThongBao.textContent = `✗ ${loiCuThe || thongBao}`;
    }

    return hopLe;
}

function kiemTraHoTen() {
    const giaTri = hoTen.value.trim();
    if (!giaTri) {
        return datTrangThai(hoTen, false, "", "Họ và tên không được để trống");
    }
    if (giaTri.length < 2) {
        return datTrangThai(hoTen, false, "", "Họ và tên phải có ít nhất 2 ký tự");
    }
    return datTrangThai(hoTen, true);
}

function kiemTraEmail() {
    const giaTri = email.value.trim();
    const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!giaTri) {
        return datTrangThai(email, false, "", "Email không được để trống");
    }
    if (!mauEmail.test(giaTri)) {
        return datTrangThai(email, false, "", "Email không đúng định dạng");
    }
    return datTrangThai(email, true);
}

function kiemTraMatKhau() {
    const giaTri = matKhau.value;
    if (!giaTri) {
        return datTrangThai(matKhau, false, "", "Mật khẩu không được để trống");
    }
    if (giaTri.length < 6) {
        return datTrangThai(matKhau, false, "", "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(matKhau, true);
}

function kiemTraXacNhanMatKhau() {
    const giaTri = xacNhanMatKhau.value;
    if (!giaTri) {
        return datTrangThai(xacNhanMatKhau, false, "", "Vui lòng xác nhận mật khẩu");
    }
    if (giaTri !== matKhau.value) {
        return datTrangThai(xacNhanMatKhau, false, "", "Mật khẩu xác nhận không khớp");
    }
    return datTrangThai(xacNhanMatKhau, true);
}

function kiemTraTatCa() {
    return [
        kiemTraHoTen(),
        kiemTraEmail(),
        kiemTraMatKhau(),
        kiemTraXacNhanMatKhau()
    ].every(Boolean);
}

hoTen.addEventListener("input", kiemTraHoTen);
email.addEventListener("input", kiemTraEmail);
matKhau.addEventListener("input", function () {
    kiemTraMatKhau();
    if (xacNhanMatKhau.value) {
        kiemTraXacNhanMatKhau();
    }
});
xacNhanMatKhau.addEventListener("input", kiemTraXacNhanMatKhau);

bieuMau.addEventListener("submit", function (suKien) {
    suKien.preventDefault();
    if (kiemTraTatCa()) {
        thongBaoTong.style.color = "#16a34a";
        thongBaoTong.textContent = "✓ Đăng ký tài khoản hợp lệ";
    } else {
        thongBaoTong.style.color = "#dc2626";
        thongBaoTong.textContent = "✗ Vui lòng kiểm tra lại các trường";
    }
});
