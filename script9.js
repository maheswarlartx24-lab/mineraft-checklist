
// PAGE 9 = MAIN MISSION 8
const PAGE_MISSION_NUMBER = 8;

const headings = document.querySelectorAll(".content h3");
const checklist = document.getElementById("headingChecklist");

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

function updateProgress() {

    const checkboxes = checklist.querySelectorAll("input");
    const total = checkboxes.length;

    const completed =
        checklist.querySelectorAll("input:checked").length;

    const percentage = total > 0 ? completed / total * 100 : 0;

    checkboxes.forEach((checkbox, index) => {
        localStorage.setItem(
            "minecraftPage" + PAGE_MISSION_NUMBER + "Topic" + index,
            checkbox.checked
        );
    });

    const finished = total > 0 && completed === total;

    localStorage.setItem(
        "minecraftMission" + PAGE_MISSION_NUMBER,
        finished
    );

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        completed + " / " + total +
        " Topics Completed (" + Math.round(percentage) + "%)";

    document.querySelectorAll(".mission").forEach(mission => {
        const checkbox = mission.querySelector("input");
        mission.classList.toggle("completed", checkbox.checked);
    });

    document.getElementById("successMessage").textContent =
        finished ? "🏆 MINECRAFT MASTER! ALL TOPICS COMPLETED! 🏆" : "";
}

function resetChecklist() {

    checklist.querySelectorAll("input").forEach(checkbox => {
        checkbox.checked = false;
    });

    updateProgress();
}

updateProgress();

window.addEventListener("storage", updateProgress);
