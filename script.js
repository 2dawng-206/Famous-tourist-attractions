window.onload = function () {
  console.log("Page loaded, adding tabindex attributes...");
  addTabIndex();
};

function addTabIndex() {
  const images = document.querySelectorAll("#thumbs img");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", i + 1);
  }
  console.log("Tabindex added for all images.");
  addEventListeners();
}

function addEventListeners() {
  const images = document.querySelectorAll("#thumbs img");
  const largeImage = document.getElementById("largeImage");
  const imageText = document.getElementById("imageText");

  for (let img of images) {
    img.onmouseover = function () {
      console.log("Mouse over:", img.alt);
      largeImage.style.backgroundImage = `url(${img.src})`;
      imageText.textContent = img.alt;
      imageText.style.color = "white";
    };

    img.onmouseleave = function () {
      console.log("Mouse leave:", img.alt);
      largeImage.style.backgroundImage = "";
      imageText.textContent = "Hover or focus on an image below to explore Vietnam!";
      imageText.style.color = "white";
    };

    img.onfocus = function () {
      console.log("Image focused:", img.alt);
      largeImage.style.backgroundImage = `url(${img.src})`;
      imageText.textContent = img.alt;
      imageText.style.color = "white";
    };

    img.onblur = function () {
      console.log("Image blur:", img.alt);
      largeImage.style.backgroundImage = "";
      imageText.textContent = "Hover or focus on an image below to explore Vietnam!";
      imageText.style.color = "white";
    };
  }
}
