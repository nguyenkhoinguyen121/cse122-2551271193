const sidebarLinks = document.querySelectorAll(".sidebar-link");
const dashboardHeader = document.querySelector(".dashboard-header h1");
const nutTheme = document.getElementById("nut-theme");

const sectionTitles = {
    "tong-quan": "Bảng điều khiển học phần Web",
    "sinh-vien": "Danh sách sinh viên",
    "bai-tap": "Quản lý bài tập",
    "bao-cao": "Báo cáo học tập"
};

sidebarLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        sidebarLinks.forEach(function (item) {
            item.classList.remove("active");
        });
        link.classList.add("active");
        dashboardHeader.textContent = sectionTitles[link.dataset.section];
    });
});

nutTheme.addEventListener("click", function () {
    nutTheme.textContent = nutTheme.textContent.trim() === "+ Thêm"
        ? "Đã thêm"
        : "+ Thêm";
});
