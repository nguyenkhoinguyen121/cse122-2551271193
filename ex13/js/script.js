const gioHangChuc = document.getElementById("gio-hang-chuc");
const gioHangDonVi = document.getElementById("gio-hang-donvi");
const phutHangChuc = document.getElementById("phut-hang-chuc");
const phutHangDonVi = document.getElementById("phut-hang-donvi");
const giayHangChuc = document.getElementById("giay-hang-chuc");
const giayHangDonVi = document.getElementById("giay-hang-donvi");
const loiChao = document.getElementById("loi-chao");

function tachChuSo(so) {
    return {
        hangChuc: Math.floor(so / 10),
        hangDonVi: so % 10
    };
}

function capNhatDongHo() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    const gioChuSo = tachChuSo(gio);
    const phutChuSo = tachChuSo(phut);
    const giayChuSo = tachChuSo(giay);

    gioHangChuc.src = `images/${String(gioChuSo.hangChuc).padStart(2, "0")}.gif`;
    gioHangDonVi.src = `images/${String(gioChuSo.hangDonVi).padStart(2, "0")}.gif`;
    phutHangChuc.src = `images/${String(phutChuSo.hangChuc).padStart(2, "0")}.gif`;
    phutHangDonVi.src = `images/${String(phutChuSo.hangDonVi).padStart(2, "0")}.gif`;
    giayHangChuc.src = `images/${String(giayChuSo.hangChuc).padStart(2, "0")}.gif`;
    giayHangDonVi.src = `images/${String(giayChuSo.hangDonVi).padStart(2, "0")}.gif`;

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều";
    } else {
        loiChao.textContent = "Chào buổi tối";
    }
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
