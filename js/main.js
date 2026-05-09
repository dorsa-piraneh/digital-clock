/* ========================================================================================
                                     DOM ELEMENTS
======================================================================================== */
const hourElement = document.querySelector('.hour');
const minuteElement = document.querySelector('.minute');
const ampmElement = document.querySelector('.ampm');
const secondElement = document.querySelector('.second');
const month = document.querySelector('.month');
const dayOfWeek = document.querySelector('.day-of-week');
const dayOfMonth = document.querySelector('.day-of-month');

const menuBtn = document.querySelector('.menu i');
const formatBox = document.querySelector('.format');
const formatToggle = document.querySelector('#format-toggle');

/* ========================================================================================
                                     INITIAL STATE
======================================================================================== */

const monthsOfTheYear = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const daysOfTheWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

let is24Format = false;
/* ========================================================================================
                                     FUNCTIONS
======================================================================================== */
const updateClock = () => {
  const now = new Date();

  let hour = now.getHours(); // 00 - 23
  let minute = now.getMinutes();
  let second = now.getSeconds();
  let ampm = '';

  // فرمت 12 ساعته
  if (!is24Format) {
    ampm = hour < 12 ? 'AM' : 'PM';
    hour = hour > 12 ? hour % 12 : hour;
    hour = hour === 0 ? 12 : hour; // اگر ساعت 0 شد، 12 نمایش بده
  }

  // Time
  hourElement.textContent = hour < 10 ? `0${hour}` : hour;
  minuteElement.textContent = minute < 10 ? `0${minute}` : minute;
  secondElement.textContent = second < 10 ? `0${second}` : second;
  ampmElement.textContent = ampm;

  // Date
  month.textContent = `${monthsOfTheYear[now.getMonth()]},`;
  dayOfWeek.textContent = daysOfTheWeek[now.getDay() - 1];
  dayOfMonth.textContent = now.getDate();
};

const showFormatBox = () => formatBox.classList.remove('hidden');

const hideFormatBox = () => formatBox.classList.add('hidden');

/* ========================================================================================
                                     EVENT LISTENERS
======================================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  updateClock();
});

setInterval(updateClock, 1000);

menuBtn.addEventListener('click',  showFormatBox);

document.addEventListener('click', (event) => {
  if (!(event.target.closest('.format') || event.target.closest('.fa-solid'))) {
    hideFormatBox();
  }
});

formatToggle.addEventListener('change', (event) => {
  is24Format = event.target.checked;
  updateClock();
  setTimeout(() => {
    hideFormatBox();
  }, 3000);
});
