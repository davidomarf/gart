(function () {
  const params = new URLSearchParams(window.location.search);
  const seedParam = params.get("seed");
  const match = seedParam && seedParam.match(/^(\d+)-(\d+)$/);

  if (match) {
    const randomSeed = Number(match[1]);
    const noiseSeed = Number(match[2]);
    if (Number.isSafeInteger(randomSeed) && Number.isSafeInteger(noiseSeed)) {
      window.RANDOM_SEED = randomSeed;
      window.NOISE_SEED = noiseSeed;
    }
  }

  function writeSeedsToUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set(
      "seed",
      `${window.RANDOM_SEED}-${window.NOISE_SEED}`
    );
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
  }

  const newSeeds = window.ginpar_newRandomSeeds;
  if (typeof newSeeds === "function") {
    window.ginpar_newRandomSeeds = function () {
      newSeeds();
      writeSeedsToUrl();
    };
  }

  const resetDraw = window.ginpar_resetDraw;
  if (typeof resetDraw === "function") {
    window.ginpar_resetDraw = function () {
      resetDraw();
      writeSeedsToUrl();
    };
  }

  writeSeedsToUrl();
})();
