const newDate = new Date(2026, 11, 31, 23, 59, 59);


const dateRef = document.querySelector(".date")
const hoursRef = document.querySelector(".hours")
const minutesRef = document.querySelector(".minutes")
const secondsRef = document.querySelector(".seconds")




setInterval(() => {
const curentDate = new Date()
const time = (newDate - curentDate);
const days = Math.floor(time / (1000 * 60 * 60 * 24));
const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
const secs = Math.floor((time % (1000 * 60)) / 1000);


dateRef.textContent = days<10 ? "0" + days : days
hoursRef.textContent = hours<10 ? "0" + hours : hours
minutesRef.textContent = mins<10 ? "0" + mins : mins
secondsRef.textContent = secs<10 ? "0" + secs : secs

}, 1000)