// Copy phone number to clipboard on Contact page
function copyPhone() {
    const button = document.getElementById("phone-btn");
    const phoneNumber = "+639057768680";
    // Copy email address to clipboard on Contact page
    function copyEmail() {
        const button = document.getElementById("email-btn");
        const emailAddress = "johnpaulzuzu@gmail.com";

        function showCopiedMessage() {
            button.textContent = "Email Copied!";
            setTimeout(() => {
                button.textContent = "Copy Email";
            }, 2000);
        }

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(emailAddress).then(showCopiedMessage).catch(fallbackCopy);
        } else {
            fallbackCopy();
        }

        function fallbackCopy() {
            const tempInput = document.createElement("textarea");
            tempInput.value = emailAddress;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand("copy");
            document.body.removeChild(tempInput);
            showCopiedMessage();
        }
    }
    function showCopiedMessage() {
        button.textContent = "Copied to Clipboard!";
        setTimeout(() => {
            button.textContent = "Phone: +63-905-776-8680";
        }, 2000);
    }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(phoneNumber).then(showCopiedMessage).catch(fallbackCopy);
    } else {
        fallbackCopy();
    }

    function fallbackCopy() {
        const tempInput = document.createElement("textarea");
        tempInput.value = phoneNumber;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showCopiedMessage();
    }
}

document.addEventListener("DOMContentLoaded", () => {

    // Animate skill bars on page load
    const skillBars = document.querySelectorAll(".bar-fill");
    skillBars.forEach((bar) => {
        const targetWidth = bar.style.width;
        bar.style.width = "0%";

        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 250);
    });

    // Scroll reveal for sections
    const revealSections = document.querySelectorAll(".reveal");

    function checkScrollReveal() {
        const triggerPoint = window.innerHeight - 60;

        revealSections.forEach((section) => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < triggerPoint) {
                section.classList.add("visible");
            }
        });
    }

    checkScrollReveal();
    window.addEventListener("scroll", checkScrollReveal);

    // Back-to-top button
    const backToTopBtn = document.getElementById("backToTop");

    if (backToTopBtn) {
        window.addEventListener("scroll", () => {
            backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
        });

        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Category filter on projects.html
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".card[data-category]");
    const projectSections = document.querySelectorAll(".project-section");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            const selectedCategory = button.dataset.filter;

            projectCards.forEach((card) => {
                if (selectedCategory === "all" || card.dataset.category === selectedCategory) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });

            projectSections.forEach((section) => {
                const visibleCards = section.querySelectorAll(".card:not(.hidden)");
                section.style.display = visibleCards.length === 0 ? "none" : "block";
            });
        });
    });
});