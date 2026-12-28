// Keep only one portfolio video playing at a time.
// Pausing the other videos prevents competing audio and playback.
const videos = document.querySelectorAll("video");

videos.forEach((video) => {
    video.addEventListener("play", () => {
        videos.forEach((otherVideo) => {
            if (otherVideo !== video) {
                otherVideo.pause();
            }
        });
    });
});

const homeAction = document.querySelector("#home-action");
const homeHeading = document.querySelector("#home h1");

// Demonstrate a simple button interaction on the home heading.
homeAction.addEventListener("click", () => {
    homeHeading.textContent = "Welcome to Freelance land!";
});

const menuToggle = document.querySelector("#menu-toggle");
const siteNav = document.querySelector("#site-nav");

// Synchronize the menu state with its CSS class and accessibility attributes.
function toggleMenu() {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "Close menu" : "Menu";
}

menuToggle.addEventListener("click", toggleMenu);

// Close the mobile menu after a navigation link is selected.
siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        if (menuToggle.getAttribute("aria-expanded") === "true") {
            toggleMenu();
        }
    });
});

const contactForm = document.querySelector("#contact-form");
const contactSubmit = document.querySelector("#contact-submit");
const formStatus = document.querySelector("#form-status");

// Submit the contact form without reloading the page.
contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    // Lock the form while the asynchronous request is in progress.
    contactForm.setAttribute("aria-busy", "true");
    contactSubmit.disabled = true;
    contactSubmit.classList.add("is-loading");
    contactSubmit.textContent = "Sending...";
    formStatus.textContent = "Sending your message...";

    try {
        const formData = new FormData(contactForm);
        // Convert the form fields to JSON for the FormSubmit AJAX endpoint.
        const response = await fetch("https://formsubmit.co/ajax/49emilabrt@gmail.com", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify(Object.fromEntries(formData.entries())),
        });
        const result = await response.json();

        // FormSubmit can return an unsuccessful result with an HTTP success status.
        if (!response.ok || (result.success !== true && result.success !== "true")) {
            throw new Error(result.message || `Request failed with status ${response.status}`);
        }

        formStatus.textContent = result.message || "Your message was sent successfully.";
        contactForm.reset();
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        formStatus.textContent = `Unable to send your message: ${message}`;
    } finally {
        // Restore the submit control regardless of success or failure.
        contactForm.setAttribute("aria-busy", "false");
        contactSubmit.disabled = false;
        contactSubmit.classList.remove("is-loading");
        contactSubmit.textContent = "Submit";
    }
});

function filterProjects(category) {
    const projects = document.querySelectorAll("#aboutme article");

    // Hide projects outside the selected category and stop hidden videos.
    projects.forEach((project) => {
        const isVisible = category === "all" || project.dataset.category === category;
        project.hidden = !isVisible;

        if (!isVisible) {
            const video = project.querySelector("video");
            if (video) {
                video.pause();
            }
        }
    });

    document.querySelectorAll(".project-filters button").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.category === category));
    });
}

document.querySelectorAll(".project-filters button").forEach((button) => {
    button.addEventListener("click", () => filterProjects(button.dataset.category));
});

const serverDataOutput = document.querySelector("#server-data-output");

// Fetch the sample post and show any request errors in the page.
async function loadSamplePost() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const post = await response.json();
        if (typeof post.title !== "string" || typeof post.body !== "string") {
            throw new Error("The server returned an unexpected response.");
        }

        const title = document.createElement("h3");
        title.textContent = post.title;

        const body = document.createElement("p");
        body.textContent = post.body;
        serverDataOutput.replaceChildren(title, body);
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        serverDataOutput.textContent = `Unable to load sample post: ${message}`;
    } finally {
        serverDataOutput.setAttribute("aria-busy", "false");
    }
}

// Skip the request if this page has no server-data output element.
if (serverDataOutput) {
    loadSamplePost();
}