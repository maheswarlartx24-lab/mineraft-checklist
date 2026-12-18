
// PAGE 2 = MAIN MISSION 1
const PAGE_MISSION_NUMBER = 1;

// GET HEADINGS
const headings = document.querySelectorAll(".content h3");
const checklist = document.getElementById("headingChecklist");

// CREATE CHECKBOXES
headings.forEach((heading, index) => {

    const div = document.createElement("div");
    div.className = "mission";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "heading" + index;

    checkbox.checked =
        localStorage.getItem(
            "minecraftPage" + PAGE_MISSION_NUMBER + "Topic" + index
        ) === "true";

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = heading.textContent;

    checkbox.addEventListener("change", updateProgress);

    div.appendChild(checkbox);
    div.appendChild(label);

    checklist.appendChild(div);
});


// UPDATE PROGRESS
function updateProgress() {

    const checkboxes = checklist.querySelectorAll("input");
    const total = checkboxes.length;

    const completed =
        checklist.querySelectorAll("input:checked").length;

    const percentage = total > 0 ? completed / total * 100 : 0;

    // SAVE TOPIC PROGRESS
    checkboxes.forEach((checkbox, index) => {

        localStorage.setItem(
            "minecraftPage" + PAGE_MISSION_NUMBER + "Topic" + index,
            checkbox.checked
        );

    });

    // SAVE MAIN MISSION STATUS
    const finished = total > 0 && completed === total;

    localStorage.setItem(
        "minecraftMission" + PAGE_MISSION_NUMBER,
        finished
    );

    // UPDATE PROGRESS BAR
    document.getElementById("progressBar").style.width =
        percentage + "%";

    // UPDATE PROGRESS TEXT
    document.getElementById("progressText").textContent =
        completed + " / " + total +
        " Topics Completed (" + Math.round(percentage) + "%)";

    // COMPLETED STYLE
    document.querySelectorAll(".mission").forEach(mission => {

        const checkbox = mission.querySelector("input");

        mission.classList.toggle("completed", checkbox.checked);

    });

    // SUCCESS MESSAGE
    document.getElementById("successMessage").textContent =
        finished ? "🏆 PAGE 2 COMPLETED! 🏆" : "";

}


// RESET THIS PAGE
function resetChecklist() {

    checklist.querySelectorAll("input").forEach(checkbox => {
        checkbox.checked = false;
    });

    updateProgress();

}


// INITIAL UPDATE
updateProgress();

window.addEventListener("storage", updateProgress);
