const modalPhanTu = document.querySelectorAll(".modal");

modalPhanTu.forEach(function (modal) {
    modal.addEventListener("shown.bs.modal", function () {
        modal.querySelector(".btn-close").focus();
    });
});
