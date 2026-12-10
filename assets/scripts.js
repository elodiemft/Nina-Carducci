document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.querySelector(".gallery");
  const images = Array.from(gallery.querySelectorAll(".gallery-item"));

  let activeTag = "all";
  let currentIndex = 0;
  let visibleImages = [...images];

  const tags = [...new Set(images.map((image) => image.dataset.galleryTag))];

  const tagsBar = document.createElement("ul");
  tagsBar.className = "my-4 tags-bar nav nav-pills";

  ["all", ...tags].forEach((tag) => {
    const li = document.createElement("li");
    li.className = "nav-item";

    const filter = document.createElement("span");
    filter.className = "nav-link";
    filter.dataset.imagesToggle = tag;
    filter.textContent = tag === "all" ? "Tous" : tag;

    if (tag === "all") {
      filter.classList.add("active", "active-tag");
    }

    filter.addEventListener("click", () => filterGallery(tag));

    li.appendChild(filter);
    tagsBar.appendChild(li);
  });

  gallery.prepend(tagsBar);

  const row = document.createElement("div");
  row.className = "gallery-items-row row";
  gallery.appendChild(row);

  images.forEach((image) => {
    const column = document.createElement("div");
    column.className = "item-column mb-4 col-12 col-sm-6 col-md-4";

    image.classList.add("img-fluid");

    column.appendChild(image);
    row.appendChild(column);

    image.addEventListener("click", () => openLightbox(image));
  });

  function filterGallery(tag) {
    activeTag = tag;

    tagsBar.querySelectorAll(".nav-link").forEach((filter) => {
      const isActive = filter.dataset.imagesToggle === activeTag;

      filter.classList.toggle("active", isActive);
      filter.classList.toggle("active-tag", isActive);
    });

    visibleImages = images.filter((image) => {
      const isVisible =
        activeTag === "all" || image.dataset.galleryTag === activeTag;

      const column = image.parentElement;
      column.style.display = isVisible ? "" : "none";

      if (isVisible) {
        column.animate(
          [
            { opacity: 0, transform: "scale(0.95)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          {
            duration: 300,
            easing: "ease-in-out",
          },
        );
      }
      return isVisible;
    });
  }

  gallery.insertAdjacentHTML(
    "beforeend",
    `
    <div class="modal fade"
         id="myAwesomeLightbox"
         tabindex="-1"
         aria-label="Aperçu de la photographie"
         aria-hidden="true">

      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-body">

            <div class="mg-prev"
     style="cursor:pointer;position:absolute;top:50%;left:-15px;background:white;">
  &lt;
</div>

            <img class="lightboxImage img-fluid" alt="" />

            <div class="mg-next"
     style="cursor:pointer;position:absolute;top:50%;right:-15px;background:white;">
  &gt;
</div>

          </div>
        </div>
      </div>
    </div>
  `,
  );

  const modalElement = document.querySelector("#myAwesomeLightbox");
  const modal = new bootstrap.Modal(modalElement);
  const lightboxImage = modalElement.querySelector(".lightboxImage");

  function updateLightbox() {
    const image = visibleImages[currentIndex];

    lightboxImage.src = image.dataset.full || image.src;
    lightboxImage.alt = image.alt;
  }

  function openLightbox(image) {
    currentIndex = visibleImages.indexOf(image);

    updateLightbox();
    modal.show();
  }

  function previousImage() {
    currentIndex =
      (currentIndex - 1 + visibleImages.length) % visibleImages.length;

    updateLightbox();
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % visibleImages.length;

    updateLightbox();
  }

  modalElement
    .querySelector(".mg-prev")
    .addEventListener("click", previousImage);

  modalElement.querySelector(".mg-next").addEventListener("click", nextImage);

  gallery.style.display = "";
  gallery.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 500,
    easing: "ease-in-out",
  });
});
