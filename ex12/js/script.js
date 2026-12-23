const form = document.getElementById("form-lich");
const namOutput = document.getElementById("nam");
const thangOutput = document.getElementById("thang");
const ngayOutput = document.getElementById("ngay");
const thuOutput = document.getElementById("thu");
const loiChao = document.getElementById("loi-chao");
const nhapNgay = document.getElementById("nhap-ngay");
const nhapThang = document.getElementById("nhap-thang");
const nhapNam = document.getElementById("nhap-nam");

function capNhatLoiChao() {
    const gio = new Date().getHours();

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

function capNhatLich(ngay, thang, nam) {
    const ngayHopLe = new Date(nam, thang - 1, ngay);
    const laNgayHopLe =
        ngayHopLe.getFullYear() === nam &&
        ngayHopLe.getMonth() === thang - 1 &&
        ngayHopLe.getDate() === ngay;

    if (!laNgayHopLe) {
        alert("Ngày, tháng hoặc năm không hợp lệ.");
        return;
    }

    const thu = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(ngayHopLe);

    namOutput.textContent = nam;
    thangOutput.textContent = `Tháng ${thang}`;
    ngayOutput.textContent = ngay;
    thuOutput.textContent = thu.charAt(0).toUpperCase() + thu.slice(1);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = Number(nhapNgay.value);
    const thang = Number(nhapThang.value);
    const nam = Number(nhapNam.value);

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    capNhatLich(ngay, thang, nam);
});

capNhatLoiChao();
