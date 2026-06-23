document.addEventListener("DOMContentLoaded", () => {

    const cvBtn = document.getElementById("cv");
    const resumeBtn = document.getElementById("resume-btn");
    const toggle = document.getElementById("theme-toggle");
    const typingElement = document.getElementById("typing");

    if (cvBtn) {
        cvBtn.addEventListener("click", () => {
            window.open("Abhay.png", "_blank");
        });
    }

    if (resumeBtn) {
        resumeBtn.addEventListener("click", () => {
            window.open("abhay singh resume.pdf", "_blank");
        });
    }

    if (toggle) {
        toggle.addEventListener("click", () => {

            let theme =
                document.documentElement.getAttribute("data-theme");

            if (theme === "dark") {
                document.documentElement.setAttribute(
                    "data-theme",
                    "light"
                );
            } else {
                document.documentElement.setAttribute(
                    "data-theme",
                    "dark"
                );
            }
        });
    }

    const text =
        "AI/ML Student | Java Developer | Web Developer";

    let i = 0;

    function typing() {
        if (i < text.length) {
            typingElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, 80);
        }
    }

    typing();
});