document.getElementById("year").textContent =
  new Date().getFullYear();

const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const isLocal =
    location.protocol === "file:" ||
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1";

  if (isLocal) {
    statusMessage.className = "form-message";
    statusMessage.textContent =
      "This form works on our published website. " +
      "You can also email info@trueaiprinciples.ai directly.";

    statusMessage.focus();
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending…";

  form.setAttribute("aria-busy", "true");

  statusMessage.className = "form-message";
  statusMessage.textContent = "";

  try {
    const formData = new FormData(form);

    const response = await fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams(formData).toString()
    });

    if (!response.ok) {
      throw new Error("Submission failed");
    }

    form.reset();

    statusMessage.className = "form-message success";
    statusMessage.textContent =
      "Thanks for reaching out. We’ll be in touch.";
  } catch (error) {
    statusMessage.className = "form-message error";
    statusMessage.textContent =
      "Your message could not be sent. Please try again " +
      "or email info@trueaiprinciples.ai.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send message";

    form.removeAttribute("aria-busy");
    statusMessage.focus();
  }
});