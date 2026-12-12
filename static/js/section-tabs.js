(function () {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  if (!tabs.length) return;

  function tabFromUrl() {
    const section = new URLSearchParams(window.location.search).get("section");
    return tabs.find((tab) => tab.id === `tab-${section}`) || tabs[0];
  }

  function updateUrl(tab, replace) {
    const section = tab.id.replace(/^tab-/, "");
    const url = new URL(window.location.href);
    if (url.searchParams.get("section") === section) return;

    url.searchParams.set("section", section);
    const address = `${url.pathname}${url.search}${url.hash}`;
    if (replace) {
      window.history.replaceState(window.history.state, "", address);
    } else {
      window.history.pushState({ section }, "", address);
    }
  }

  function selectTab(activeTab, moveFocus, updateAddress) {
    tabs.forEach((tab) => {
      const selected = tab === activeTab;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));

      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;
    });

    if (moveFocus) activeTab.focus();
    if (updateAddress) updateUrl(activeTab, false);
  }

  const initialTab = tabFromUrl();
  selectTab(initialTab, false, false);
  updateUrl(initialTab, true);

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab, false, true));

    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;

      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;

      event.preventDefault();
      selectTab(tabs[nextIndex], true, true);
    });
  });

  window.addEventListener("popstate", () => {
    selectTab(tabFromUrl(), false, false);
  });
})();
