const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const floatingWhatsApp = document.querySelector(".floating-whatsapp");

const whatsappMessages = {
  study: "Hello, I am interested in studying abroad.",
  medical: "Hello, I need assistance with medical treatment in India.",
  default: "Hello, I would like to know more about your services.",
};

const phoneNumber = "919904788254";

function whatsappUrl(message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitButton = form.querySelector("button[type='submit']");
    const formTitle =
      form.closest(".form-panel")?.querySelector("h2")?.textContent?.trim() ||
      form.closest(".contact-section")?.querySelector("h2")?.textContent?.trim() ||
      "Website inquiry";
    const formData = new FormData(form);
    const details = Array.from(formData.entries())
      .filter(([, value]) => String(value).trim() !== "" && !(value instanceof File && !value.name))
      .map(([key, value]) => {
        const label = key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (char) => char.toUpperCase());
        const text = value instanceof File ? value.name : value;
        return `${label}: ${text}`;
      })
      .join("\n");

    const message = `Hello EduMed Hub, I want to submit a ${formTitle}.\n\n${details}`;
    const status = form.querySelector(".form-status");
    if (status) {
      status.textContent = "Opening WhatsApp with your message...";
    }
    if (submitButton) {
      submitButton.disabled = true;
      setTimeout(() => {
        submitButton.disabled = false;
      }, 1200);
    }
    window.open(whatsappUrl(message), "_blank", "noreferrer");
    form.reset();
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    const activeEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!activeEntry || !floatingWhatsApp) return;

    const message = whatsappMessages[activeEntry.target.id] || whatsappMessages.default;
    floatingWhatsApp.href = whatsappUrl(message);
  },
  { threshold: [0.25, 0.45, 0.65] }
);

["home", "study", "medical", "contact"].forEach((id) => {
  const section = document.getElementById(id);
  if (section) observer.observe(section);
});
