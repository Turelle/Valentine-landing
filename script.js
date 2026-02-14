// Кожне "відкрити" після "закрити" => наступний текст (по колу)

const variants = [
  {
    title: "Для тебе 💌",
    text: "Ти робиш мої дні теплішими.<br/>Дякую, що ти є. ❤️"
  },
  {
    title: "Маленьке зізнання",
    text: "З тобою навіть звичайний день<br/>стає святом. 💗"
  },
  {
    title: "Ти - супер",
    text: "Я дуже ціную тебе.<br/>І мені дуже з тобою пощастило. ✨"
  },
  {
    title: "Обіймашки",
    text: "Надсилаю тобі багато тепла<br/>і ніжності навіть через екран. 🤍"
  }
];

const toggleBtn = document.getElementById("toggleBtn");
const closeBtn  = document.getElementById("closeBtn");
const btnText   = document.querySelector(".btnText");

const msgTitle  = document.getElementById("msgTitle");
const msgText   = document.getElementById("msgText");

const flipWrap  = document.getElementById("flipWrap");
const frontHeart = document.getElementById("frontHeart");

let isOpen = false;
let index = -1; // щоб перше відкриття показало 0-й варіант

function setMessage(i) {
  msgTitle.textContent = variants[i].title;
  msgText.innerHTML = variants[i].text;
}

function playOneShotAnimations() {
  // burst: перезапуск анімації
  flipWrap.classList.remove("play-burst");
  void flipWrap.offsetWidth; // reflow, щоб анімація точно перезапустилась
  flipWrap.classList.add("play-burst");
  setTimeout(() => flipWrap.classList.remove("play-burst"), 1400);

  // pop heart
  frontHeart.classList.remove("pop");
  void frontHeart.offsetWidth;
  frontHeart.classList.add("pop");
  setTimeout(() => frontHeart.classList.remove("pop"), 700);
}

function openCard() {
  // кожне відкриття після закриття -> наступний варіант
  index = (index + 1) % variants.length;
  setMessage(index);

  document.body.classList.add("is-open");
  isOpen = true;

  btnText.textContent = "Закрити листівку";
  toggleBtn.setAttribute("aria-expanded", "true");

  playOneShotAnimations();
}

function closeCard() {
  document.body.classList.remove("is-open");
  isOpen = false;

  btnText.textContent = "Відкрити листівку";
  toggleBtn.setAttribute("aria-expanded", "false");
}

function toggleCard() {
  if (isOpen) closeCard();
  else openCard();
}

toggleBtn.addEventListener("click", toggleCard);
closeBtn.addEventListener("click", closeCard);

// На старті: показати перший варіант в HTML вже є, але можна синхронізувати
setMessage(0);
