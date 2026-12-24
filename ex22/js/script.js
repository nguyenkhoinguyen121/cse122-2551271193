const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

congGat.addEventListener("click", function () {
    const dangChonCheDoToi = document.body.classList.toggle("toi");

    congGat.setAttribute("aria-checked", String(dangChonCheDoToi));
    congGat.setAttribute(
        "aria-label",
        dangChonCheDoToi ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"
    );
    trangThai.textContent = dangChonCheDoToi
        ? "Trạng thái hiện tại: Chế độ Tối"
        : "Trạng thái hiện tại: Chế độ Sáng";
});
