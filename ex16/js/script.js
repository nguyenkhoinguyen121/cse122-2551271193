const thanhNhap = document.getElementById("thanh-nhap");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSachViec = document.getElementById("danh-sach-viec");
const chanTrang = document.getElementById("chan-trang");

let danhSach = [];

function maHoaHTML(chuoi) {
    return chuoi
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function capNhatDanSach() {
    danhSachViec.innerHTML = danhSach.map(function (viec) {
        return `
            <li class="${viec.hoanThanh ? "done" : ""}" data-id="${viec.id}">
                <span class="o-kiem" aria-hidden="true"></span>
                <span class="ten-viec">${maHoaHTML(viec.ten)}</span>
                <button class="nut-xoa" type="button" data-id="${viec.id}">Xoá</button>
            </li>
        `;
    }).join("");

    const soChuaHoanThanh = danhSach.filter(function (viec) {
        return !viec.hoanThanh;
    }).length;

    chanTrang.textContent = `Còn ${soChuaHoanThanh} việc chưa hoàn thành`;
}

thanhNhap.addEventListener("submit", function (suKien) {
    suKien.preventDefault();
    const tenViec = oNhapViec.value.trim();

    if (!tenViec) {
        oNhapViec.focus();
        return;
    }

    danhSach.push({
        id: Date.now(),
        ten: tenViec,
        hoanThanh: false
    });

    oNhapViec.value = "";
    oNhapViec.focus();
    capNhatDanSach();
});

danhSachViec.addEventListener("click", function (suKien) {
    const nutXoa = suKien.target.closest(".nut-xoa");
    if (nutXoa) {
        const id = Number(nutXoa.dataset.id);
        danhSach = danhSach.filter(function (viec) {
            return viec.id !== id;
        });
        capNhatDanSach();
        return;
    }

    const mucViec = suKien.target.closest("li");
    if (mucViec) {
        const id = Number(mucViec.dataset.id);
        danhSach = danhSach.map(function (viec) {
            if (viec.id === id) {
                return {
                    ...viec,
                    hoanThanh: !viec.hoanThanh
                };
            }
            return viec;
        });
        capNhatDanSach();
    }
});

capNhatDanSach();
