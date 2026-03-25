const pics = document.querySelectorAll("#pics img");
    const favourites = document.getElementById("favourites");
    const actions = document.getElementById("actions");
    const counter = document.getElementById("counter");

    let selectedimages = 0;
    let allImages = pics.length;

    pics.forEach((img, index) => {
      img.addEventListener("click", function() {
        if (img.dataset.selected === "true") return;

        selectedimages++;
        img.dataset.selected = "true";
        img.style.border = "2px solid white";
        favourites.appendChild(img);

        const li = document.createElement("li");
        li.textContent = `Moved ${img.src} to favorites`;
        actions.appendChild(li);

        alert(`Image ${index+1} selected as favorite number ${selectedimages}`);
        counter.textContent = `Remaining images: ${allImages - selectedimages}`;

        if (selectedimages === allImages) {
          alert("All images have been selected!");
        }
      });
    });

    favourites.addEventListener("click", function(e) {
      if (e.target.tagName === "IMG") {
        const images = e.target;
        images.dataset.selected = "false";
        images.style.border = "none";
        document.getElementById("pics").appendChild(images);

        const listt = document.createElement("li");
        listt.textContent = `Reverted ${images.src} back to the main list`;
        actions.appendChild(li);

        selectedimages--;
        counter.textContent = `Remaining images: ${allImages - selectedimages}`;
      }
    });

