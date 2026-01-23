window.addEventListener("load", () => {
  const loader = document.querySelector(".loader-overlay");
  const content = document.querySelector(".page-wrpr");

  setTimeout(() => {
    loader.classList.add("curtain-up");

    setTimeout(() => {
      loader.style.display = "none";
      content.classList.remove("hidden");
    }, 1000);
  }, 2400);
});
