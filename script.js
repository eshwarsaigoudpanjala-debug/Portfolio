// DATA FOR PROJECTS
const projects = {
    calculator: {
        title: "Quantum Calculator",
        desc: "QuantumCalc is a next-generation scientific calculator built with a focus on precision and high-end UI. It features a responsive layout, dark/light mode integration, and a sophisticated mathematical expression evaluator. Users can switch between basic and scientific modes, track their calculation history, and enjoy smooth interactive transitions.",
        tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
        link: "../calci.html" // Points to the calci project in parent dir
    },
    atm: {
        title: "Apex ATM Simulator",
        desc: "A full-featured banking simulation that replicates the experience of using a modern ATM. Features include secure PIN entry, balance inquiry, deposit/withdrawal mechanics, and real-time transaction logging. The project demonstrates advanced DOM manipulation and state management in vanilla JavaScript.",
        tech: ["JavaScript", "Local Storage", "CSS Animations"],
        link: "#"
    },
    recipe: {
        title: "Gourmet Recipe Book",
        desc: "A digital sanctuary for food enthusiasts. This application allows users to browse through curated recipes, calculate ingredient portions dynamically, and save favorites. The design uses a card-based layout with glassmorphic elements to ensure the food visuals take center stage.",
        tech: ["Responsive Design", "JSON Data", "Modern CSS"],
        link: "#"
    }
};

// THEME TOGGLE LOGIC
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
if (savedTheme === "light") {
    body.setAttribute("data-theme", "light");
    themeToggle.textContent = "☀️";
}

themeToggle.onclick = () => {
    const isLight = body.getAttribute("data-theme") === "light";
    if (isLight) {
        body.removeAttribute("data-theme");
        themeToggle.textContent = "🌙";
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        body.setAttribute("data-theme", "light");
        themeToggle.textContent = "☀️";
        localStorage.setItem("portfolio-theme", "light");
    }
};

// PROJECT POPUP LOGIC
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupDesc = document.getElementById("popupDesc");
const projectLinks = document.getElementById("projectLinks");
const closeBtn = document.getElementById("closeBtn");

function openProject(key) {
    const project = projects[key];
    if (!project) return;

    popupTitle.innerText = project.title;
    popupDesc.innerText = project.desc;

    // Add tech tags
    let techHtml = '<div style="display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 25px;">';
    project.tech.forEach(t => {
        techHtml += `<span style="background: var(--card-bg); border: 1px solid var(--glass-border); padding: 5px 12px; border-radius: 15px; font-size: 0.8rem; color: var(--accent-primary);">${t}</span>`;
    });
    techHtml += '</div>';

    projectLinks.innerHTML = `
        ${techHtml}
        <div style="display: flex; gap: 15px;">
            <a href="${project.link}" target="_blank" class="btn primary-btn" style="padding: 10px 25px;">Launch Project</a>
        </div>
    `;

    popup.style.display = "flex";
}

closeBtn.onclick = () => {
    popup.style.display = "none";
};

window.onclick = (e) => {
    if (e.target === popup) popup.style.display = "none";
};

// SCROLL REVEAL ANIMATION
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            // Optional: Unobserve once shown
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll(".hidden").forEach((el) => {
    observer.observe(el);
});

// NAVBAR SCROLL EFFECT
window.onscroll = () => {
    const nav = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        nav.style.padding = "15px 10%";
        nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
    } else {
        nav.style.padding = "20px 10%";
        nav.style.boxShadow = "none";
    }
};

// ROLE SWAPPER LOGIC
const roles = [
    "Full stack Developer",
    "Open Innovator",
    "Team Apik Lead",
    "Campus Ambassador - Pinnacle labs",
    "Student volunteer - TGTF",
    "Intern at Osmania TBI"
];
let roleIndex = 0;
const roleElement = document.querySelector(".role");

function swapRoles() {
    roleElement.classList.add("fade-out");

    setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleElement.innerText = roles[roleIndex];
        roleElement.classList.remove("fade-out");
    }, 400); // Slightly faster fade for 1.5s interval
}

setInterval(swapRoles, 2000);

// AI CHAT LOGIC
const fab = document.getElementById("fab");
const aiChat = document.getElementById("aiChat");
const closeChat = document.getElementById("closeChat");
const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");
const chatMessages = document.getElementById("chatMessages");

fab.onclick = () => {
    aiChat.style.display = aiChat.style.display === "flex" ? "none" : "flex";
};

closeChat.onclick = () => {
    aiChat.style.display = "none";
};

function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = `msg ${type}-msg`;
    div.innerText = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChat() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    chatInput.value = "";

    // Add typing indicator
    const typingDiv = document.createElement("div");
    typingDiv.className = "typing";
    typingDiv.innerHTML = "<span></span><span></span><span></span>";
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simulated AI Logic
    setTimeout(() => {
        // Remove typing indicator
        chatMessages.removeChild(typingDiv);

        let response = "I'm still learning about Eshwar's specific journey! You can ask about his 'skills', 'experience', 'projects', 'certificates', or how to 'contact' him.";
        const lowText = text.toLowerCase();

        // 1. NAVIGATION LOGIC
        if (lowText.includes("take me to") || lowText.includes("go to") || lowText.includes("show me")) {
            if (lowText.includes("certif")) {
                document.getElementById("certificates").scrollIntoView({ behavior: "smooth" });
                response = "Sure! Taking you to the Hall of Certificates. 📜";
            } else if (lowText.includes("project")) {
                document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
                response = "On it! Moving to the Projects section. 🚀";
            } else if (lowText.includes("skill")) {
                document.getElementById("skills").scrollIntoView({ behavior: "smooth" });
                response = "Right away! Here are the Tools & Technologies. 🛠️";
            } else if (lowText.includes("experience")) {
                document.getElementById("experience").scrollIntoView({ behavior: "smooth" });
                response = "Navigating to Professional Experience... 💼";
            } else if (lowText.includes("about") || lowText.includes("story")) {
                document.getElementById("about").scrollIntoView({ behavior: "smooth" });
                response = "Here is the story behind the code. ✨";
            } else if (lowText.includes("contact")) {
                document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
                response = "Let's get in touch! Scrolling to the contact section. ✉️";
            }
        } 
        // 2. INFORMATION LOGIC
        else if (lowText.includes("skill") || lowText.includes("tech") || lowText.includes("stack")) {
            response = "Eshwar is proficient in a modern stack including HTML, CSS, JavaScript (ES6+), React.js, Node.js, and Python. He also works with AI tools like Gemini AI and Antigravity!";
        } else if (lowText.includes("project") || lowText.includes("work")) {
            response = "He has some impressive projects! 🚀 Notable ones include 'Fuel On Call', 'MoodTunes AI', 'Skillzy', and a 'Fake News Detection System'. Which one would you like to hear more about?";
        } else if (lowText.includes("fuel") || lowText.includes("call")) {
            response = "Fuel On Call is a cross-platform app for emergency fuel delivery with live GPS tracking, built using Node.js, Google Maps API, and Razorpay.";
        } else if (lowText.includes("mood") || lowText.includes("music") || lowText.includes("tune")) {
            response = "MoodTunes AI is an intelligent recommender that uses sentiment analysis to suggest songs based on your current emotional state in Telugu, Hindi, or English.";
        } else if (lowText.includes("skillzy")) {
            response = "Skillzy is an AI-powered platform using Gemini AI and Zoro AI to track professional skills and suggest personalized learning paths.";
        } else if (lowText.includes("certif")) {
            response = "Eshwar has a wide range of certifications from companies like Deloitte, Microsoft, and the Commonwealth Bank. You can see them all in the 'Hall of Certificates' section!";
        } else if (lowText.includes("contact") || lowText.includes("email") || lowText.includes("reach")) {
            response = "You can reach Eshwar at eshwarsaigoud.panjala@aurora.edu.in or find him on LinkedIn. He's always open to new opportunities!";
        } else if (lowText.includes("who") || lowText.includes("eshwar") || lowText.includes("about")) {
            response = "Eshwar Sai Goud Panjala is a Computer Science Engineering student specializing in AI & ML. He's an intern at Pinnacle Labs and Osmania TBI!";
        } else if (lowText.includes("hello") || lowText.includes("hi") || lowText.includes("hey")) {
            response = "Hello! 👋 I'm Eshwar's digital twin. How can I help you explore his portfolio today?";
        } else if (lowText.includes("experience") || lowText.includes("intern")) {
            response = "Eshwar has a rich experience background! He has interned as a C Programming and Web Development Intern at Pinnacle Labs, and is currently a Web Dev & Data Analytics Intern at Osmania TBI. He also serves as a Campus Ambassador for Pinnacle Labs and a Student Volunteer at The Good Talk Factory! 💼";
        }

        addMessage(response, "ai");
    }, 1200);
}

sendChat.onclick = handleChat;
chatInput.onkeydown = (e) => {
    if (e.key === "Enter") handleChat();
};

// ==========================================
// CUSTOM CURSOR LOGIC
// ==========================================
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows exactly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with a smooth delay
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Add hover effect for interactable elements
document.querySelectorAll("a, button, .cert-card, .project-img, .nav-links a, .fab, .skill-item").forEach(el => {
    el.addEventListener("mouseenter", () => {
        cursorOutline.classList.add("hover");
    });
    el.addEventListener("mouseleave", () => {
        cursorOutline.classList.remove("hover");
    });
});

// ==========================================
// SCROLL-SPY LOGIC
// ==========================================
const sectionsList = document.querySelectorAll("section, header[id='home']");
const navLinksArray = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sectionsList.forEach(section => {
        const sectionTop = section.offsetTop;
        // Offset by 300px to trigger slightly before the section hits the top
        if (window.scrollY >= (sectionTop - 300)) {
            current = section.getAttribute("id");
        }
    });

    navLinksArray.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });

    // Update Scroll Progress Bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.querySelector(".scroll-progress").style.width = scrolled + "%";
});

// CONTACT FORM SUBMISSION
const contactForm = document.querySelector(".contact-form");
const submitBtn = document.querySelector(".contact-submit");

if (contactForm) {
    contactForm.onsubmit = (e) => {
        e.preventDefault();
        const originalText = submitBtn.innerText;
        
        submitBtn.classList.add("success");
        submitBtn.innerHTML = '<span class="success-icon">✓</span> Message Sent!';
        
        // Reset after 3 seconds
        setTimeout(() => {
            submitBtn.classList.remove("success");
            submitBtn.innerText = originalText;
            contactForm.reset();
        }, 3000);
    };
}