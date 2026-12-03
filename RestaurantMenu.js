// التنقل بين صفحات الموقع بأسلوب أساسي قريب من أساسيات الملف
function showPage(pageId) {
    // إخفاء جميع الصفحات
    var pages = document.querySelectorAll(".page");
    var i;

    for (i = 0; i < pages.length; i++) {
        pages[i].className = pages[i].className.replace(" active-page", "");
    }

    // إظهار الصفحة المطلوبة
    var selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        if (selectedPage.className.indexOf("active-page") === -1) {
            selectedPage.className += " active-page";
        }
    }

    // تحديث القائمة العلوية
    var links = document.querySelectorAll("nav a");
    var j;

    for (j = 0; j < links.length; j++) {
        links[j].className = links[j].className.replace(" active", "");

        if (links[j].getAttribute("data-page") === pageId) {
            if (links[j].className.indexOf("active") === -1) {
                links[j].className += " active";
            }
        }
    }

    // العودة إلى أعلى الصفحة
    window.scrollTo(0, 0);
}

// ربط أزرار القائمة بالتنقل
var navLinks = document.querySelectorAll("nav a");
var k;

for (k = 0; k < navLinks.length; k++) {
    navLinks[k].onclick = function(event) {
        if (event && event.preventDefault) {
            event.preventDefault();
        }

        var pageId = this.getAttribute("data-page");
        showPage(pageId);
    };
}
