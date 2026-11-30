function copyPhone() {
    const button = document.getElementById("phone-btn");

    navigator.clipboard.writeText("+639057768680");
    button.textContent = "Copied to Clipboard!";

    setTimeout(() => {
        button.textContent = "Phone: +63-905-776-8680";
    }, 2000);
}
