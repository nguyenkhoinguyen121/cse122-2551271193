const danhSachSinhVien = [
    { maSV: "2251172001", hoTen: "Nguyễn Văn An", lop: "64KTPM1", diem: 8.6 },
    { maSV: "2251172002", hoTen: "Trần Thị Bình", lop: "64KTPM1", diem: 7.9 },
    { maSV: "2251172003", hoTen: "Lê Hoàng Cường", lop: "64KTPM2", diem: 6.5 },
    { maSV: "2251172004", hoTen: "Phạm Minh Dũng", lop: "64KTPM2", diem: 4.2 },
    { maSV: "2251172005", hoTen: "Hoàng Thu Hà", lop: "64CNTT1", diem: 9.1 },
    { maSV: "2251172006", hoTen: "Vũ Gia Hân", lop: "64CNTT1", diem: 8.2 },
    { maSV: "2251172007", hoTen: "Đỗ Minh Khôi", lop: "64KTPM1", diem: 5.8 },
    { maSV: "2251172008", hoTen: "Ngô Thu Lan", lop: "64KTPM2", diem: 7.4 },
    { maSV: "2251172009", hoTen: "Bùi Anh Minh", lop: "64CNTT1", diem: 6.9 },
    { maSV: "2251172010", hoTen: "Lý Thanh Nga", lop: "64KTPM1", diem: 8.8 },
    { maSV: "2251172011", hoTen: "Võ Quốc Phúc", lop: "64KTPM2", diem: 4.9 },
    { maSV: "2251172012", hoTen: "Đặng Mai Quỳnh", lop: "64CNTT1", diem: 7.1 },
    { maSV: "2251172013", hoTen: "Chu Đức Sơn", lop: "64KTPM1", diem: 9.0 },
    { maSV: "2251172014", hoTen: "Tôn Nữ Hương", lop: "64KTPM2", diem: 6.2 },
    { maSV: "2251172015", hoTen: "Nguyễn Bảo Vy", lop: "64CNTT1", diem: 8.4 }
];

const bangSinhVien = document.getElementById("bang-sinh-vien");
const phanTrang = document.getElementById("phan-trang");
const nutTruoc = document.getElementById("nut-truoc");
const nutSau = document.getElementById("nut-sau");
const soDongMoiTrang = 5;
let trangHienTai = 1;
const tongTrang = Math.ceil(danhSachSinhVien.length / soDongMoiTrang);

function hienThiTrang(trang) {
    trangHienTai = trang;
    const batDau = (trang - 1) * soDongMoiTrang;
    const danhSachTrang = danhSachSinhVien.slice(batDau, batDau + soDongMoiTrang);

    bangSinhVien.innerHTML = danhSachTrang.map(function (sinhVien, viTri) {
        const daDat = sinhVien.diem >= 5;
        return `
            <tr>
                <td>${batDau + viTri + 1}</td>
                <td>${sinhVien.maSV}</td>
                <td>${sinhVien.hoTen}</td>
                <td>${sinhVien.lop}</td>
                <td>${sinhVien.diem.toFixed(1)}</td>
                <td><span class="status-badge ${daDat ? "status-pass" : "status-retry"}">${daDat ? "Đạt" : "Thi lại"}</span></td>
            </tr>
        `;
    }).join("");

    for (let soTrang = 1; soTrang <= tongTrang; soTrang++) {
        document.getElementById(`trang-${soTrang}`).classList.toggle("active", soTrang === trang);
    }
    nutTruoc.classList.toggle("disabled", trang === 1);
    nutSau.classList.toggle("disabled", trang === tongTrang);
}

phanTrang.addEventListener("click", function (suKien) {
    const nutTrang = suKien.target.closest("[data-page]");
    if (nutTrang) {
        hienThiTrang(Number(nutTrang.dataset.page));
    } else if (suKien.target.id === "button-truoc" && trangHienTai > 1) {
        hienThiTrang(trangHienTai - 1);
    } else if (suKien.target.id === "button-sau" && trangHienTai < tongTrang) {
        hienThiTrang(trangHienTai + 1);
    }
});

hienThiTrang(1);
