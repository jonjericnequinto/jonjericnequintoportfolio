const btnEmpire = document.getElementById('expEmpireBtm');
const textEmpire = document.getElementById('expEmpireText');

btnEmpire.addEventListener('click', () => {
  textEmpire.classList.toggle('is-visible');
});

const btnFujitsu = document.getElementById('expFujitsuBtm');
const textFujitsu = document.getElementById('expFujitsuText');

btnFujitsu.addEventListener('click', () => {
  textFujitsu.classList.toggle('is-visible');
});

const btnAruze = document.getElementById('expAruzeBtm');
const textAruze = document.getElementById('expAruzeText');

btnAruze.addEventListener('click', () => {
  textAruze.classList.toggle('is-visible');
});

const btnPatimbao = document.getElementById('expPatimbaoBtm');
const textPatimbao = document.getElementById('expPatimbaoText');

btnPatimbao.addEventListener('click', () => {
  textPatimbao.classList.toggle('is-visible');
});