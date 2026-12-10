(function () {
  "use strict";

  const config = window.FUNCAT99_CONFIG || {};
  const textFields = ["name", "bio", "headline", "subheadline"];

  textFields.forEach(function (field) {
    if (typeof config[field] === "string") {
      document.getElementById(field).textContent = config[field];
    }
  });

  document.title = config.name && config.name !== "FUNCAT99"
    ? config.name + " | FUNCAT99"
    : "FUNCAT99";

  const avatar = document.getElementById("avatar");
  if (config.avatar) {
    avatar.addEventListener("error", function () {
      avatar.src = "images/avatar.webp";
    }, { once: true });
    avatar.src = config.avatar;
  }

  if (config.background) {
    const background = document.getElementById("background");
    background.addEventListener("error", function () {
      background.hidden = true;
    }, { once: true });
    background.src = config.background;
  }

  function httpsUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol === "https:" && !url.username && !url.password) {
        return url.href;
      }
    } catch (error) {
      return "";
    }
    return "";
  }

  document.querySelectorAll("[data-platform]").forEach(function (anchor) {
    const href = httpsUrl((config.links || {})[anchor.dataset.platform]);
    const status = anchor.querySelector(".status");

    if (href) {
      anchor.href = href;
      anchor.removeAttribute("aria-disabled");
    }

    if (href || anchor.dataset.platform === "facebook") {
      status.setAttribute("aria-hidden", "true");
      status.classList.add("arrow");
    } else {
      status.textContent = "待配置";
    }
  });
}());
