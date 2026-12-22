// Opens gallery images in a viewer. Without JavaScript the links open the image itself.
(function () {
  var viewer = document.querySelector(".viewer");
  var links = Array.prototype.slice.call(document.querySelectorAll(".gallery a"));
  if (!viewer || !viewer.showModal) return;
  var image = viewer.querySelector("img"), caption = viewer.querySelector("p"), current = 0;
  function show(i) {
    current = (i + links.length) % links.length;
    image.src = links[current].href;
    image.alt = links[current].querySelector("img").alt;
    caption.textContent = links[current].dataset.caption;
  }
  links.forEach(function (link, i) {
    link.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); show(i); viewer.showModal();
    });
  });
  viewer.addEventListener("click", function (e) {
    if (e.target.dataset.step) show(current + Number(e.target.dataset.step));
    else if (e.target === viewer || "close" in e.target.dataset) viewer.close();
  });
  viewer.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
  });
})();
