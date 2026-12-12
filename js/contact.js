/*
    Contact form: sends the message to email through the Web3Forms API.
    Shows success only when Web3Forms confirms the message was sent. On any
    failure the form keeps what the visitor typed.
    Author: Samuel Herman
    Date: 1 June 2025
*/
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    const responseMessage = document.getElementById("responseMessage");
    const submitButton = contactForm.querySelector('[type="submit"]');
    let hideTimer = null;

    // Shows a message in the success or error style, then hides it again
    function showMessage(text, type, hideAfterMs) {
        clearTimeout(hideTimer);
        responseMessage.textContent = text; // textContent, so the reply is never treated as HTML
        responseMessage.classList.remove("success", "error");
        responseMessage.classList.add(type, "show");
        hideTimer = setTimeout(function () {
            responseMessage.textContent = "";
            responseMessage.classList.remove("success", "error", "show");
        }, hideAfterMs);
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value,
            botcheck: document.getElementById("botcheck").checked
        };

        // Uses Web3Forms form to email service. A Web3Forms access key is meant
        // to be public; restrict it to samuelrherman.com in the Web3Forms dashboard.
        const apiEndpoint = "https://api.web3forms.com/submit";
        formData.access_key = "11bdb9f1-9596-4786-878f-e998f40963a5";

        submitButton.disabled = true;

        fetch(apiEndpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(formData)
        })
            .then(function (response) {
                return response.json().then(function (data) {
                    return { ok: response.ok, data: data };
                });
            })
            .then(function (result) {
                if (result.ok && result.data.success === true) {
                    contactForm.reset();
                    showMessage("Thank you! Your message was sent.", "success", 5000);
                } else {
                    // Rejected by Web3Forms: keep the visitor's text so nothing is lost
                    console.error("Contact form rejected:", result.data && result.data.message);
                    showMessage("Your message was not sent. Please try again later.", "error", 6000);
                }
            })
            .catch(function (error) {
                console.error("Error:", error);
                showMessage("Error submitting the form. Please check your connection and try again.", "error", 6000);
            })
            .finally(function () {
                submitButton.disabled = false;
            });
    });
});
