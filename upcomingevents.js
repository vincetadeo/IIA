const listBtn = document.getElementById("listView");
const gridBtn = document.getElementById("gridView");
const eventsContainer = document.getElementById("eventsContainer");

listBtn.addEventListener("click", () => {
    eventsContainer.classList.remove("events-grid");
    eventsContainer.classList.add("events-list");
    listBtn.classList.add("active");
    gridBtn.classList.remove("active");
});

gridBtn.addEventListener("click", () => {
    eventsContainer.classList.remove("events-list");
    eventsContainer.classList.add("events-grid");
    gridBtn.classList.add("active");
    listBtn.classList.remove("active");
});