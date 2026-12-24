const anh = document.getElementById("anh-hieu-ung");
const nutHieuUng = document.querySelectorAll(".nut-hieu-ung");

const hieuUng = {
    gray: "grayscale(1)",
    xray: "invert(1) grayscale(1)",
    invert: "invert(1)",
    glow: "drop-shadow(0 0 14px #ffd700)",
    shadow: "drop-shadow(4px 4px 6px rgba(0, 0, 0, 0.55))",
    boldshadow: "drop-shadow(8px 8px 2px rgba(0, 0, 0, 0.8))",
    dropshadow: "drop-shadow(12px 12px 8px rgba(0, 0, 0, 0.45))",
    blur: "blur(3px)",
    wave: "url(#song)",
    mask: "contrast(1.8) brightness(0.85)",
    alpha: "opacity(0.4)"
};

function datHieuUng(effect) {
    anh.style.filter = "none";
    anh.style.transform = "none";
    anh.style.opacity = "1";

    if (effect === "fliph") {
        anh.style.transform = "scaleX(-1)";
    } else if (effect === "flipv") {
        anh.style.transform = "scaleY(-1)";
    } else if (effect === "wave") {
        anh.style.filter = hieuUng.wave;
        anh.style.transform = "skewX(6deg)";
    } else if (effect === "alpha") {
        anh.style.filter = "none";
        anh.style.opacity = "0.4";
    } else if (hieuUng[effect]) {
        anh.style.filter = hieuUng[effect];
    }
}

nutHieuUng.forEach(function (nut) {
    nut.addEventListener("click", function () {
        nutHieuUng.forEach(function (item) {
            item.classList.remove("dang-chon");
        });
        nut.classList.add("dang-chon");
        datHieuUng(nut.dataset.effect);
    });
});
