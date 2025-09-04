  document.addEventListener("DOMContentLoaded", function () {

if (window.innerWidth > 991) {
    const backgroundImages = [
      "url('https://cdn.prod.website-files.com/67b338bc53859433ab3e98e1/6836f72b4b33e66420ed54de_squares_hover.jpg')",
      "url('https://images.pexels.com/photos/259265/pexels-photo-259265.jpeg')",
      "url('https://images.pexels.com/photos/2554128/pexels-photo-2554128.jpeg')",
      "url('https://images.pexels.com/photos/1474993/pexels-photo-1474993.jpeg')"
    ];

  backgroundImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });


    const flexBlock = document.querySelector(".flippage_block");
    const backflippers = document.querySelectorAll(".backflipper");


    backflippers.forEach((flipper, index) => {
      flipper.addEventListener("mouseenter", function () {
        flexBlock.style.backgroundImage = backgroundImages[index] || "";
        flexBlock.style.backgroundSize = "cover";
        flexBlock.style.backgroundPosition = "center";
      });

      flipper.addEventListener("mouseleave", function () {
        flexBlock.style.backgroundImage = ""; // or set to original/default image
      });
    });
}

  });
