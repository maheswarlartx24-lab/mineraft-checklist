
// GET THE 8 MAIN MISSION CHECKBOXES
const mainCheckboxes = [];

for (let i = 1; i <= 8; i++) {

    const checkbox = document.getElementById("m" + i);

    mainCheckboxes.push(checkbox);

    checkbox.disabled = true;
}


// UPDATE MAIN CHECKLIST
function updateProgress() {

    let completed = 0;

    mainCheckboxes.forEach((checkbox, index) => {

        checkbox.checked =
            localStorage.getItem("minecraftMission" + (index + 1)) === "true";

        if (checkbox.checked) {
            completed++;
        }

        const mission = checkbox.closest(".mission");

        if (mission) {
            mission.classList.toggle("completed", checkbox.checked);
        }

    });


    // CALCULATE PROGRESS
    const percentage = (completed / 8) * 100;


    // UPDATE PROGRESS BAR
    document.getElementById("progressBar").style.width =
        percentage + "%";


    // UPDATE PROGRESS TEXT
    document.getElementById("progressText").textContent =
        completed + " / 8 Missions Completed (" +
        Math.round(percentage) + "%)";


    // SUCCESS MESSAGE
    document.getElementById("successMessage").textContent =
        completed === 8
        ? "🏆 CONGRATULATIONS! MINECRAFT SURVIVAL COMPLETED! 🏆"
        : "";

}


// RESET ALL MISSIONS
function resetChecklist() {

    for (let page = 1; page <= 8; page++) {

        localStorage.removeItem("minecraftMission" + page);

        for (let topic = 0; topic < 20; topic++) {

            localStorage.removeItem(
                "minecraftPage" + page + "Topic" + topic
            );

        }

    }

    updateProgress();

}


// INITIAL UPDATE
updateProgress();


// UPDATE WHEN ANOTHER TAB CHANGES PROGRESS
window.addEventListener("storage", updateProgress);
