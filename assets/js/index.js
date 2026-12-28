window.addEventListener("scroll", function () {
  let sections = document.querySelectorAll("section");

  let links = document.querySelectorAll(".nav-links a");
  for (let i = 0; i < sections.length; i++) {
    let top = sections[i].offsetTop;
    let height = sections[i].offsetHeight;
    let id = sections[i].getAttribute("id");
    if (window.scrollY >= top - 100 && window.scrollY < top + height - 100) {
      for (let j = 0; j < links.length; j++) {
        links[j].classList.remove("active");
      }
      document
        .querySelector(`.nav-links a[href= "#${id}"]`)
        .classList.add("active");
    }
  }
});

var toggleButtonEle = document.getElementById("theme-toggle-button");
toggleButtonEle.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");
});

var scrollBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", function () {
  var show = window.scrollY > 1000;

  scrollBtn.classList.toggle("opacity-0", !show);
  scrollBtn.classList.toggle("invisible", !show);
});
scrollBtn.addEventListener("click", function () {
  scrollTo({ top: 0 });
});

var settingsBtn = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");

settingsBtn.addEventListener("click", function () {
  var isHidden = sidebar.classList.toggle("translate-x-full");

  settingsBtn.setAttribute("aria-expanded", !isHidden);
  sidebar.setAttribute("aria-hidden", isHidden);
});
closeBtn.addEventListener("click", function () {
  sidebar.classList.add("translate-x-full");
  settingsBtn.setAttribute("aria-expanded", "false");
  sidebar.setAttribute("aria-hidden", "true");
});

var fontOptions = document.querySelectorAll(".font-option");
var fonts = {
  alexandria: "Alexandria",
  tajawal: "Tajawal",
  cairo: "Cairo",
};
for (let i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function (button) {
    var font = this.dataset.font;

    document.body.style.fontFamily = fonts[font];
    for (var j = 0; j < fontOptions.length; j++) {
      fontOptions[j].classList.remove("active");
      fontOptions[j].setAttribute("aria-checked", "false");
    }
    this.classList.add("active");
    this.setAttribute("aria-checked", "true");
    localStorage.setItem("selectedFont", font);
  });
}

var themes = [
  { primary: "#7367ff", secondary: "#8b5cf6", accent: "#a855f7" },
  { primary: "#f43f5e", secondary: "#f97316", accent: "#fb7185" },
  { primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { primary: "#3b82f6", secondary: "#06b6d4", accent: "#0ea5e9" },
  { primary: "#f97316", secondary: "#f59e0b", accent: "#fb923c" },
  { primary: "#ef4444", secondary: "#f43f5e", accent: "#dc2626" },
];

var grid = document.getElementById("theme-colors-grid");

function applyTheme(index) {
  var theme = themes[index];
  var root = document.documentElement;

  root.style.setProperty("--color-primary", theme.primary);
  root.style.setProperty("--color-secondary", theme.secondary);
  root.style.setProperty("--color-accent", theme.accent);

  localStorage.setItem("selectedTheme", index);
}

for (var i = 0; i < themes.length; i++) {
  var button = document.createElement("button");

  button.type = "button";
  button.className = "theme-color-btn";
  button.style.background = `linear-gradient(135deg, ${themes[i].primary}, ${themes[i].secondary})`;
  button.dataset.index = i;
  button.setAttribute("aria-label", "الثيم " + (i + 1));

  button.addEventListener("click", function () {
    var buttons = grid.querySelectorAll("button");

    for (var j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("selected");
    }

    this.classList.add("selected");
    applyTheme(this.dataset.index);
  });

  grid.appendChild(button);
}
var savedTheme = localStorage.getItem("selectedTheme");

if (savedTheme === null || !themes[savedTheme]) {
  savedTheme = 0;
}

applyTheme(savedTheme);

grid.children[savedTheme].classList.add("selected");

var resetBtn = document.getElementById("reset-settings");
resetBtn.addEventListener("click", function () {
  localStorage.removeItem("selectedFont");
  localStorage.removeItem("selectedTheme");

  location.reload();
});

var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");

var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");

var viewport = carousel.parentElement;
var currentIndex = 0;

function showCards() {
  for (var i = 0; i < cards.length; i++) {
    var position = (i - currentIndex + cards.length) % cards.length;

    cards[i].style.order = position;
    cards[i].style.display = position < 3 ? "flex" : "none";
  }
}
nextBtn.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % cards.length;

  showCards();
});

prevBtn.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;

  showCards();
});

showCards();

var filterBtnElm = document.querySelectorAll(".portfolio-filter");
var filtercardsElm = document.querySelectorAll(".portfolio-item");

for (var i = 0; i < filterBtnElm.length; i++) {
  filterBtnElm[i].addEventListener("click", function () {
    var category = this.dataset.filter;
    for (var k = 0; k < filterBtnElm.length; k++) {
      filterBtnElm[k].classList.remove("active");
      filterBtnElm[k].setAttribute("aria-pressed", "false");
    }
    this.classList.add("active");
    this.setAttribute("aria-pressed", "true");

    for (var j = 0; j < filtercardsElm.length; j++) {
      if (category == "all" || filtercardsElm[j].dataset.category == category) {
        filtercardsElm[j].style.display = "";
      } else {
        filtercardsElm[j].style.display = "none";
      }
    }
  });
}
