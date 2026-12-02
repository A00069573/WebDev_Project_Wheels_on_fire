document.getElementById('userform').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form from submitting
const firstName = document.getElementById("firstname").value.trim();
const lastName = document.getElementById("lastname").value.trim();
const email = document.getElementById("email").value.trim();
const reason = document.getElementById("inquiry").value.trim();
const message = document.getElementById("message").value.trim();
const feedback = document.getElementById("feedback");

    if (firstName === "" || lastName === "" ||
        email === "" || reason === "" || message === "" )
    {
        feedback.textContent = "Please fill in all fields.";
        return;
    }
    feedback.textContent = "Your form was submitted successfully!";

});
