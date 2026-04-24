// NAVIGATION
function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.add("hidden");
    });
    document.getElementById(sectionId).classList.remove("hidden");
}

// TASKS
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (!task) return;

    let li = document.createElement("li");
    li.textContent = task;

    li.onclick = () => li.style.textDecoration = "line-through";

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

// TIMER
let time = 1500;
let running = false;

function startTimer() {
    if (running) return;
    running = true;

    let interval = setInterval(() => {
        let min = Math.floor(time / 60);
        let sec = time % 60;

        document.getElementById("time").textContent =
            `${min}:${sec < 10 ? "0" : ""}${sec}`;

        time--;

        if (time < 0) {
            clearInterval(interval);
            alert("Break time!");
            running = false;
            time = 1500;
        }
    }, 1000);
}

// AI (requires backend running)
async function askAI() {
    let question = document.getElementById("question").value;

    let res = await fetch("http://localhost:3000/ask", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ question })
    });

    let data = await res.json();
    document.getElementById("answer").textContent = data.answer;
}
