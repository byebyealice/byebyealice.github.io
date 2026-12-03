// 白天 / 夜里：按东京时间，早上 6 点到傍晚 6 点是白天，其余是夜里。
// 页面上要有一个 .scene，里面放 img.day 和 img.night 两张对齐的画；入夜时 .scene 加上 .night，夜里那张慢慢淡进来。
(() => {
  const hour = () => +new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tokyo", hour: "2-digit", hourCycle: "h23" }).format(new Date());
  const apply = first => document.querySelectorAll(".scene").forEach(s => {
    const night = hour() < 6 || hour() >= 18;
    if (first) s.classList.add("no-fade");
    s.classList.toggle("night", night);
    if (first) requestAnimationFrame(() => requestAnimationFrame(() => s.classList.remove("no-fade")));
  });
  apply(true);
  setInterval(() => apply(false), 60 * 1000);
})();
