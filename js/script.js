
// Find the contact form
const contactForm = document.getElementById("contactForm");

// Listen for when someone submits the form
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
    // Stop the page from refreshing
    event.preventDefault();

    // Get the information entered by the visitor
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Find the message area
    const formMessage = document.getElementById("formMessage");

    // Check if any field is empty
    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all the fields.";
        formMessage.style.color = "red";

    } else if (!email.includes("@") || !email.includes(".")) {

        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "red";

    } else {

        formMessage.textContent = "Thank you! Your message has been received. ♡";
        formMessage.style.color = "green";

        // Clear the form
        contactForm.reset();
    }

});
}
function showProduct(productName, productPrice) {

    alert("You selected " + productName +
    "\nPrice: " + productPrice);

}
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}