document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".project-item");

    if (filterButtons.length > 0) {
        filterButtons.forEach((button) => {
            button.addEventListener("click", function () {
                filterButtons.forEach((btn) => btn.classList.remove("active"));
                this.classList.add("active");

                const category = this.getAttribute("data-filter");

                projectItems.forEach((item) => {
                    if (category === "all" || item.getAttribute("data-category") === category) {
                        item.style.display = "block";
                    } else {
                        item.style.display = "none";
                    }
                });
            });
        });
    }

    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const emailText = document.getElementById("emailText");

    if (copyEmailBtn && emailText) {
        copyEmailBtn.addEventListener("click", function () {
            navigator.clipboard.writeText(emailText.textContent.trim());
            copyEmailBtn.textContent = "Tersalin!";
            setTimeout(() => {
                copyEmailBtn.textContent = "Salin";
            }, 2000);
        });
    }
});