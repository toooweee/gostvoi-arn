import "./assets/styles/style.scss";

document.querySelectorAll(".project-nav__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const wrapper = btn
      .closest(".project-nav")
      .querySelector(".direction__list");
    const direction = btn.dataset.dir === "next" ? 1 : -1;
    const scrollAmount = wrapper.clientWidth * 0.2;

    wrapper.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });
  });
});
