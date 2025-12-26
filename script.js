   
    let enabled = false;
    let prankFinished = false;
    let index = 0;

    const container = document.getElementById("container");
    const jailImg = document.getElementById("jail");
    const sound = document.getElementById("sound");
    const prankBtn = document.getElementById("prankBtn");

    const messages = [
        "Wrong button 😜 Go to the next one!",
        "Haha! Missed again 😆",
        "Almost there 😏",
        "Last one maybe? 😂",
        "Here comes something interesting 😈"
    ];

    
    function moveButton() {
        const btnWidth = 150;
        const btnHeight = 60;

        let x, y, safe = false;

        while (!safe) {
            x = Math.random() * (window.innerWidth - btnWidth);
            y = Math.random() * (window.innerHeight - btnHeight);

            if (container.style.display === "none") {
                safe = true;
            } else {
                const rect = container.getBoundingClientRect();
                const overlap =
                    x < rect.right &&
                    x + btnWidth > rect.left &&
                    y < rect.bottom &&
                    y + btnHeight > rect.top;

                if (!overlap) safe = true;
            }
        }

        prankBtn.style.left = x + "px";
        prankBtn.style.top = y + "px";
    }

    function startPrank() {
        prankBtn.style.display = "block";
        moveButton();
    }

    
    function randomBackground() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        document.body.style.background = `rgb(${r}, ${g}, ${b})`;
    }

   
    function screenShake() {
        document.body.classList.add("shake");
        setTimeout(() => {
            document.body.classList.remove("shake");
        }, 400);
    }

    
    document.getElementById("enableSound").addEventListener("click", function () {
        sound.play().then(() => {
            sound.pause();
            sound.currentTime = 0;
            enabled = true;
            alert("Game started 😈 Catch the button!");
            startPrank();
        });
    });

    
    prankBtn.addEventListener("mouseenter", function () {
        randomBackground();
        screenShake();

        alert(messages[index]);

        if (index < messages.length - 1) {
            index++;
            moveButton();
        } else {
            prankBtn.style.display = "none";
            prankFinished = true;
            index = 0;

            
            container.style.display = "block";
            alert("Now hover on the image 😈");
        }
    });

   
    container.addEventListener("mouseenter", function () {
        if (!enabled || !prankFinished) return;

        jailImg.style.opacity = "1";
        sound.play();
        screenShake();
    });

    container.addEventListener("mouseleave", function () {
        jailImg.style.opacity = "0";
        sound.pause();
        sound.currentTime = 0;
    });
