document.querySelectorAll(".priority-select").forEach(select => {
    select.addEventListener("change", function () {

        const card = this.closest(".task-card");

        // Remove urgent class first
        card.classList.remove("urgent");

        // If URGENT selected
        if (this.value === "URGENT") {
            card.classList.add("urgent");
        }
    });
});