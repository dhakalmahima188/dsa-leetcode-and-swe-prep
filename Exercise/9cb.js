const loadScript = (src, cb) => {
  let script = document.createElement("script");
  script.src = src;
  script.onload = cb(script);
  document.head.append(script);
};

loadScript("../script.js", (script) => {
  console.log("Loaded..", script);
});

//newPromise
const loadScriptPromise = (src) => {
    const loadPromise = new Promise((res, rej) => {
        let script = document.createElement("script");
        script.src = src;
        script.onload = res("Sucess..");
        document.head.append(script);
    }).then((msg) => console.log("Mes", msg));
}
loadScriptPromise("../script.js")



