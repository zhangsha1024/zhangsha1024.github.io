(function () {
  "use strict";

  var links = document.querySelectorAll("a[data-labdex-downloads]");
  if (!links.length) return;

  var cacheKey = "labdex:downloadsAllTime:v1";
  var cacheLifetime = 60 * 60 * 1000;

  function isValidCount(count) {
    return Number.isSafeInteger(count) && count >= 0;
  }

  function render(count) {
    var label = "Dataset · " + count.toLocaleString("en-US") + " downloads";
    links.forEach(function (link) {
      link.textContent = label;
    });
  }

  try {
    var cached = JSON.parse(localStorage.getItem(cacheKey));
    if (cached && isValidCount(cached.count)) {
      // Keep even an expired count visible while refreshing, including on failure.
      render(cached.count);
      var age = Date.now() - cached.fetchedAt;
      if (Number.isFinite(cached.fetchedAt) && age >= 0 && age < cacheLifetime) return;
    }
  } catch (error) {
    // Storage may be unavailable or contain invalid JSON; use the HTML fallback.
  }

  fetch("https://huggingface.co/api/datasets/serandt/LabDex?expand=downloadsAllTime", {
    credentials: "omit"
  })
    .then(function (response) {
      if (!response.ok) throw new Error("Download count request failed");
      return response.json();
    })
    .then(function (data) {
      if (!data || !isValidCount(data.downloadsAllTime)) return;
      render(data.downloadsAllTime);
      try {
        localStorage.setItem(cacheKey, JSON.stringify({
          count: data.downloadsAllTime,
          fetchedAt: Date.now()
        }));
      } catch (error) {
        // A valid response can still be displayed when local storage is disabled.
      }
    })
    .catch(function () {
      // Retain the last valid count, or the fallback already present in the HTML.
    });
}());
