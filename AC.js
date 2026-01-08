// Main Logic

hour = document.querySelector(".hour");
minute = document.querySelector(".minute");
second = document.querySelector(".second");

setInterval(() => {
    date = new Date();
    hourTime = date.getHours();
    minuteTime = date.getMinutes();
    secondTime = date.getSeconds();

    hRotation = 30*hourTime + minuteTime/2;
    mRotation = 6*minuteTime;
    sRotation = 6*secondTime;

    hour.style.transform = `rotate(${hRotation}deg)`;
    minute.style.transform = `rotate(${mRotation}deg)`;
    second.style.transform = `rotate(${sRotation}deg)`;

}, 1000);

// rotation to complete 1 cycle = 360 deg
// so, 12 hour = 360 deg and 1 hour = 30 deg
// in 60 min, rotation = 30 deg
// in 1 minute, rotation = 1/2 deg
// for m minutes, hour hand rotation = m/2
// rotation by hour hand in 1 hour = 30deg + rotation due to minute hand
// for h hours, hour hand rotation = 30h + m/2

// for minute hand, 60 min rotation = 360deg
// for 1 minute, rotation = 6deg
// for m minutes, rotation = 6m

// similarly, for second hand, rotation in s seconds is 6s deg