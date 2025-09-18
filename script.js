const line = document.getElementById("line");
const colorPicker = document.getElementById("colorPicker");
const thickness = document.getElementById("thickness");

colorPicker.oninput = () => {
  line.style.backgroundColor = colorPicker.value;
};

thickness.oninput = () => {
  line.style.height = thickness.value + "px";
};

let isDragging = false;

function moveLine(x, y) {
  line.style.left = x + "px";
  line.style.top = y + "px";
}

// Desktop
line.addEventListener("mousedown", () => {
  isDragging = true;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    moveLine(e.clientX, e.clientY);
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

// Mobile
line.addEventListener("touchstart", () => {
  isDragging = true;
});

document.addEventListener("touchmove", (e) => {
  if (isDragging) {
    e.preventDefault();
    const touch = e.touches[0];
    moveLine(touch.clientX, touch.clientY);
  }
});

document.addEventListener("touchend", () => {
  isDragging = false;
});

function switchScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.style.display = "none");
  document.getElementById(id).style.display = "block";
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker registrato"))
    .catch(err => console.error("Errore Service Worker:", err));
}
