
AOS.init({
  offset: 120,
  delay: 0,
  duration: 900,
  easing: 'ease', 
  once: false,
  mirror: false,
  anchorPlacement: 'top-bottom',

});

// Counter Design  
document.addEventListener("DOMContentLoaded", () => {
  function counter(id, start, end, duration) {
    let obj = document.getElementById(id),
      current = start,
      range = end - start,
      increment = end > start ? 1 : -1,
      step = Math.abs(Math.floor(duration / range)),
      timer = setInterval(() => {
        current += increment;
        obj.textContent = current;
        if (current == end) {
          clearInterval(timer);
        }
      }, step);
  }
  counter("count1", 0, 100, 10000);
  counter("count2", 0, 60, 10000);
  counter("count3", 0, 50, 10000);
  counter("count4", 100, 1500, 7000);
});