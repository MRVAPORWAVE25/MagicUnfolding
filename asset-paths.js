(() => {
  const base = "https://raw.githubusercontent.com/MRVAPORWAVE25/MagicUnfolding/fd810189ec927474fe5394c5886880c0a091e378/";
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