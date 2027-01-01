(() => {
  const base = "https://raw.githubusercontent.com/MRVAPORWAVE25/MagicUnfolding/7bbd35b3d5be1d4c60be6bdc23055250f25bedfa/";
  const open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...args) {
    const resolved = new URL(url, location.href);
    const prefix = new URL("games/default/", location.href).pathname;
    if (resolved.origin === location.origin && resolved.pathname.startsWith(prefix)) {
      const path = resolved.pathname.slice(prefix.length);
      if (path !== "index.json") url = base + "games/default/" + path;
    }
    return open.call(this, method, url, ...args);
  };
})();