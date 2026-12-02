const btnEmpire = document.getElementById('expEmpireBtm');
const textEmpire = document.getElementById('expEmpireText');

btnEmpire.addEventListener('click', () => {
  textEmpire.classList.toggle('is-visible');

  const isExpanded = btnEmpire.getAttribute("expanded") === "true";
  btnEmpire.setAttribute("expanded", String(!isExpanded));
  btnEmpire.textContent = isExpanded ? "+" : "-";
});

const btnFujitsu = document.getElementById('expFujitsuBtm');
const textFujitsu = document.getElementById('expFujitsuText');

btnFujitsu.addEventListener('click', () => {
  textFujitsu.classList.toggle('is-visible');

  const isExpanded = btnFujitsu.getAttribute("expanded") === "true";
  btnFujitsu.setAttribute("expanded", String(!isExpanded));
  btnFujitsu.textContent = isExpanded ? "+" : "-";
});

const btnAruze = document.getElementById('expAruzeBtm');
const textAruze = document.getElementById('expAruzeText');

btnAruze.addEventListener('click', () => {
  textAruze.classList.toggle('is-visible');

  const isExpanded = btnAruze.getAttribute("expanded") === "true";
  btnAruze.setAttribute("expanded", String(!isExpanded));
  btnAruze.textContent = isExpanded ? "+" : "-";
});

const btnPatimbao = document.getElementById('expPatimbaoBtm');
const textPatimbao = document.getElementById('expPatimbaoText');

btnPatimbao.addEventListener('click', () => {
  textPatimbao.classList.toggle('is-visible');

  const isExpanded = btnPatimbao.getAttribute("expanded") === "true";
  btnPatimbao.setAttribute("expanded", String(!isExpanded));
  btnPatimbao.textContent = isExpanded ? "+" : "-";
});

  const frames = ['images/contact1.png', 'images/contact2.png', 'images/contact3.png', 'images/contact4.png'];
  const fps = 12;
  const imgElement = document.getElementById('anim');

  // Preload images to prevent flickering
  frames.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  let currentFrame = 0;
  setInterval(() => {
    currentFrame = (currentFrame + 1) % frames.length;
    imgElement.src = frames[currentFrame];
  }, 1000 / fps);