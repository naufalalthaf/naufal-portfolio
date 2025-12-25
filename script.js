document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", (e) => {
    targetId = e.currentTarget.dataset.action;

    document.querySelectorAll("button").forEach(b => {
      b.classList.remove("active");
    });
    e.currentTarget.classList.add("active")

    document.querySelectorAll(".content").forEach(c=> {
      c.classList.remove("active")
    });
    document.getElementById(targetId).classList.add("active");
  });
});