
AOS.init({
    offset: 120,
    delay: 0,
    duration: 700,
    easing: 'ease',
    once: false,
    mirror: false,
    anchorPlacement: 'top-bottom',
});

window.onload = function () {
    let duration = 60; 
    const timerDisplay = document.getElementById("timer");

    if (timerDisplay) {
        const countdown = setInterval(() => {
            const minutes = Math.floor(duration / 60);
            const seconds = duration % 60;

            timerDisplay.textContent =
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

            duration--;

            if (duration < 0) {
                clearInterval(countdown);
                timerDisplay.textContent = "Time's up!";
            }
        }, 1000);
    }
};


document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;


            document.getElementById("message").textContent = "Logging in...";

            try {
                console.log("Sending login request with:", { username, password });
                const response = await fetch("https://localhost:7200/api/CrudApi/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password })
                });

                console.log("Response status:", response.status);

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }

                const result = await response.json();
                console.log("Response result:", result);

                document.getElementById("message").textContent = result.message;

                if (result.isSuccess) {
                    console.log("Login successful, attempting redirection...");


                    try {
                        console.log("Redirecting to absolute path");
                      
                        const origin = window.location.origin;

                        window.location.href = `${origin}/html/stuPanel.html`;
                    } catch (err) {
                        console.error("Absolute path redirection failed:", err);
                        try {
                            console.log("Trying relative path...");
                            window.location.href = "stuPanel.html";
                        } catch (err2) {
                            console.error("Relative path redirection failed:", err2);
                            document.getElementById("message").textContent = "Redirection failed. Please navigate manually to Student Panel.";
                        }
                    }
                }
            } catch (error) {
                console.error("Error during login:", error);
                document.getElementById("message").textContent = "Error: " + error.message;
            }
        });
    } else {
        console.error("loginForm element not found");
    }
});