
const goals = document.querySelectorAll(".goal");

const progressText = document.getElementById("progress");
const completedText = document.getElementById("completed");

function updateProgress() {

    let completedGoals = 0;

    goals.forEach(function(goal) {

        if (goal.checked) {
            completedGoals++;
        }

    });

    const percentage = (completedGoals / goals.length) * 100;

    progressText.textContent = percentage + "%";

    completedText.textContent =
        completedGoals + " / " + goals.length;

}

goals.forEach(function(goal) {

    goal.addEventListener("change", updateProgress);

});
