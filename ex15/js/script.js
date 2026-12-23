const phepTinh = document.getElementById("phep-tinh");
const ketQua = document.getElementById("ket-qua");
const banPhim = document.querySelector(".ban-phim");

let bieuThuc = "";
let daTinh = false;

function bieuThucHienThi() {
    return bieuThuc
        .replace(/\*/g, "×")
        .replace(/\//g, "÷");
}

function capNhatManHinh() {
    phepTinh.textContent = bieuThucHienThi() || "0";
    if (!daTinh) {
        ketQua.textContent = "0";
    }
}

function themGiaTri(giaTri) {
    if (daTinh) {
        if (/^[0-9.]$/.test(giaTri)) {
            bieuThuc = "";
        }
        daTinh = false;
    }

    if (/^[+\-*/%]$/.test(giaTri)) {
        const kyHieu = { "*": "×", "/": "÷", "-": "−" }[giaTri] || giaTri;
        if (!bieuThuc) {
            if (giaTri === "-") {
                bieuThuc = "-";
            }
            capNhatManHinh();
            return;
        }
        if (/^[+\-*/%]$/.test(bieuThuc.slice(-1))) {
            bieuThuc = bieuThuc.slice(0, -1) + giaTri;
        } else {
            bieuThuc += giaTri;
        }
        capNhatManHinh();
        return;
    }

    if (giaTri === ".") {
        const phanCuoi = bieuThuc.split(/[+\-*/%()]/).pop();
        if (!phanCuoi.includes(".")) {
            bieuThuc += bieuThuc && !/^[+\-*/%(]$/.test(bieuThuc.slice(-1)) ? "." : "0.";
        }
        capNhatManHinh();
        return;
    }

    if (giaTri === "(" || giaTri === ")") {
        bieuThuc += giaTri;
        capNhatManHinh();
        return;
    }

    bieuThuc += giaTri;
    capNhatManHinh();
}

function xuLyNgoac() {
    if (!bieuThuc) {
        themGiaTri("(");
        return;
    }

    const moNgoac = (bieuThuc.match(/\(/g) || []).length;
    const dongNgoac = (bieuThuc.match(/\)/g) || []).length;
    if (moNgoac > dongNgoac && !/[+\-*/%(]$/.test(bieuThuc)) {
        themGiaTri(")");
    } else {
        themGiaTri("(");
    }
}

function phanTichBieuThuc(maNguon) {
    let viTri = 0;

    function boQuaKhoangTrang() {
        while (maNguon[viTri] === " ") {
            viTri++;
        }
    }

    function phanTichTong() {
        let giaTri = phanTichTich();
        while (true) {
            boQuaKhoangTrang();
            if (maNguon[viTri] === "+") {
                viTri++;
                giaTri += phanTichTich();
            } else if (maNguon[viTri] === "-") {
                viTri++;
                giaTri -= phanTichTich();
            } else {
                return giaTri;
            }
        }
    }

    function phanTichTich() {
        let giaTri = phanTichDon();
        while (true) {
            boQuaKhoangTrang();
            if (maNguon[viTri] === "*") {
                viTri++;
                giaTri *= phanTichDon();
            } else if (maNguon[viTri] === "/") {
                viTri++;
                const soChia = phanTichDon();
                if (soChia === 0) {
                    throw new Error("Không thể chia cho 0");
                }
                giaTri /= soChia;
            } else if (maNguon[viTri] === "%") {
                viTri++;
                const soDu = phanTichDon();
                giaTri %= soDu;
            } else {
                return giaTri;
            }
        }
    }

    function phanTichDon() {
        boQuaKhoangTrang();
        if (maNguon[viTri] === "+") {
            viTri++;
            return phanTichDon();
        }
        if (maNguon[viTri] === "-") {
            viTri++;
            return -phanTichDon();
        }
        if (maNguon[viTri] === "(") {
            viTri++;
            const giaTri = phanTichTong();
            boQuaKhoangTrang();
            if (maNguon[viTri] !== ")") {
                throw new Error("Thiếu ngoặc đóng");
            }
            viTri++;
            return giaTri;
        }

        const batDau = viTri;
        if (!/\d/.test(maNguon[viTri] || "")) {
            throw new Error("Biểu thức không hợp lệ");
        }
        while (/[\d.]/.test(maNguon[viTri] || "")) {
            viTri++;
        }
        const chuoiSo = maNguon.slice(batDau, viTri);
        if ((chuoiSo.match(/\./g) || []).length > 1) {
            throw new Error("Số không hợp lệ");
        }
        const giaTri = Number(chuoiSo);
        if (!Number.isFinite(giaTri)) {
            throw new Error("Số không hợp lệ");
        }
        return giaTri;
    }

    const ketQuaTinh = phanTichTong();
    boQuaKhoangTrang();
    if (viTri !== maNguon.length) {
        throw new Error("Biểu thức không hợp lệ");
    }
    return ketQuaTinh;
}

function tinhKetQua() {
    if (!bieuThuc) {
        ketQua.textContent = "0";
        return;
    }

    const maNguon = bieuThuc
        .replace(/×/g, "*")
        .replace(/÷/g, "/");

    try {
        const giaTri = phanTichBieuThuc(maNguon);
        if (!Number.isFinite(giaTri)) {
            throw new Error("Kết quả không hợp lệ");
        }
        const hienThi = Number.isInteger(giaTri)
            ? String(giaTri)
            : String(Number(giaTri.toFixed(10)));
        ketQua.textContent = hienThi;
        phepTinh.textContent = bieuThucHienThi();
        bieuThuc = hienThi;
        daTinh = true;
    } catch (loi) {
        ketQua.textContent = loi.message;
    }
}

banPhim.addEventListener("click", function (suKien) {
    const nut = suKien.target.closest("button");
    if (!nut) {
        return;
    }

    if (nut.dataset.action === "clear") {
        bieuThuc = "";
        daTinh = false;
        phepTinh.textContent = "0";
        ketQua.textContent = "0";
        return;
    }
    if (nut.dataset.action === "calculate") {
        tinhKetQua();
        return;
    }

    const giaTri = nut.dataset.value;
    if (giaTri === "(") {
        xuLyNgoac();
    } else if (giaTri === "×") {
        themGiaTri("*");
    } else if (giaTri === "÷") {
        themGiaTri("/");
    } else if (giaTri === "-") {
        themGiaTri("-");
    } else {
        themGiaTri(giaTri);
    }
});

document.addEventListener("keydown", function (suKien) {
    if (/^[0-9.]$/.test(suKien.key)) {
        themGiaTri(suKien.key);
    } else if (suKien.key === "+" || suKien.key === "-" || suKien.key === "%") {
        themGiaTri(suKien.key);
    } else if (suKien.key === "*") {
        themGiaTri("*");
    } else if (suKien.key === "/") {
        suKien.preventDefault();
        themGiaTri("/");
    } else if (suKien.key === "(" || suKien.key === ")") {
        themGiaTri(suKien.key);
    } else if (suKien.key === "Enter" || suKien.key === "=") {
        suKien.preventDefault();
        tinhKetQua();
    } else if (suKien.key === "Escape" || suKien.key === "Backspace") {
        if (suKien.key === "Escape") {
            bieuThuc = "";
            daTinh = false;
        } else {
            bieuThuc = bieuThuc.slice(0, -1);
            daTinh = false;
        }
        capNhatManHinh();
        ketQua.textContent = "0";
    }
});
