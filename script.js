document.addEventListener("DOMContentLoaded", () => {
    const bookingForm = document.getElementById("bookingForm");
    const successCard = document.getElementById("formSuccess");

    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            const formData = new FormData(bookingForm);

            // AJAX submit for Netlify Form Handling
            fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams(formData).toString()
            })
            .then(() => {
                bookingForm.style.display = "none";
                successCard.style.display = "block";
            })
            .catch((error) => {
                console.error("Submission error:", error);
                alert("Something went wrong with the submission. Please try again.");
            });

            e.preventDefault();
        });
    }
});
