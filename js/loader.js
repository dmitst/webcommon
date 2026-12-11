(() => {
  const mainUrl = "https://dmitst.github.io/webcommon/index.html";
console.info("before loadMain");
  async function loadMain() {
    console.info(`Loading the shared page from ${mainUrl}...`);
    const extension = document.getElementById("localExtension");
    if (!extension) {
      console.error("The page is missing #localExtension.");
      throw new Error("The page is missing #localExtension.");
    }

    const response = await fetch(mainUrl);
    if (!response.ok) {
      console.error(`Could not load the shared page (${response.status}).`);
      throw new Error(`Could not load the shared page (${response.status}).`);
    }

    const html = await response.text();
    const main = new DOMParser().parseFromString(html, "text/html");
    const gameTile = main.querySelector(".gameTile");
    const remoteScript = main.querySelector("script[src]");
    if (!gameTile || !remoteScript) {
      console.error("The shared page is missing .gameTile or its script.");
      throw new Error("The shared page is missing .gameTile or its script.");
    }

    //document.title = main.title;
    for (const stylesheet of main.querySelectorAll('link[rel="stylesheet"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = new URL(stylesheet.getAttribute("href"), mainUrl);
      document.head.append(link);
    }
    for (const style of main.querySelectorAll("style")) {
      document.head.append(style.cloneNode(true));
    }

    document.body.innerHTML = main.body.innerHTML;
    document.getElementById("puzzleName").textContent = document.title;
    extension.hidden = false;
    document.querySelector(".gameTile").append(extension);

    const script = document.createElement("script");
    script.src = new URL(remoteScript.getAttribute("src"), mainUrl);
    script.async = false;
    await new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(
        new Error("Could not load the shared page's JavaScript.")
      );
      document.head.append(script);
    });
    if (typeof window.onload === "function") {
      window.onload();
    }
    if (typeof window.initPuzzle === "function") {
      window.initPuzzle();
    }
    console.info("The shared page has been loaded successfully.");
    window.dispatchEvent(new Event("webcommon:loaded"));
  }

  loadMain().catch((error) => {
    const message = document.createElement("p");
    message.setAttribute("role", "alert");
    message.textContent = error.message;
    document.body.replaceChildren(message);
  });

console.info("after loadMain");
})();
