// ================= CONFIGURATION =================
    // 1. Apna password yahan set karein:
    const SECRET_PASSWORD = "rishu"; 

    // 2. Web3Forms se mili Access Key yahan paste karein:
    const WEB3FORMS_ACCESS_KEY = "a0e81e97-77c8-4f9e-a658-e4f2d6bc882b"; 
    // =================================================

    const passwordInput = document.getElementById("passwordInput");
    const errorMsg = document.getElementById("errorMsg");

    // Enter key se bhi unlock ho jaye
    passwordInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        checkPassword();
      }
    });

    function checkPassword() {
      const entered = passwordInput.value.trim();
      if (entered === SECRET_PASSWORD) {
        document.getElementById("lockScreen").classList.add("hidden");
        document.getElementById("letterScreen").classList.remove("hidden");
      } else {
        errorMsg.textContent = "Galat password hai, dobara try karein!";
        passwordInput.value = "";
      }
    }

    async function sendResponse(choice) {
      const yesBtn = document.getElementById("yesBtn");
      const noBtn = document.getElementById("noBtn");
      yesBtn.disabled = true;
      noBtn.disabled = true;

      // Silent API call to send email notification
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `Proposal Response: ${choice}`,
            from_name: "Proposal Website",
            Response: choice,
            Time: new Date().toLocaleString()
          })
        });
      } catch (error) {
        console.error("Notification error:", error);
      }

      // Update UI after click
      document.getElementById("actionArea").classList.add("hidden");
      const resultBox = document.getElementById("resultBox");
      resultBox.classList.remove("hidden");

      if (choice.includes("YES")) {
        document.getElementById("resultEmoji").textContent = "💖";
        document.getElementById("resultTitle").textContent = "❤️ I Love You Yaar ❤️";
        document.getElementById("resultDesc").textContent = "Sach mein bahut khush hu. Thanx!";
        launchHearts();
      } else {
        document.getElementById("resultEmoji").textContent = "🤍";
        document.getElementById("resultTitle").textContent = "Thank You For Being Honest";
        document.getElementById("resultDesc").textContent = "Main tumhare faisle ki poori izzat karta hoon. Apni feelings share karne ke liye shukriya.";
      }
    }

    function launchHearts() {
      for (let i = 0; i < 205; i++) {
        setTimeout(() => {
          const heart = document.createElement("div");
          heart.classList.add("heart");
          heart.textContent = ["❤️", "💖", "✨", "💕"][Math.floor(Math.random() * 4)];
          heart.style.left = Math.random() * 100 + "vw";
          heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
          document.body.appendChild(heart);
          setTimeout(() => heart.remove(), 5000);
        }, i * 150);
      }
    }