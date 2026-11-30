// usage: node stills.cjs ID f1,f2,... outdir
const { bundle } = require("@remotion/bundler");
const { renderStill, selectComposition } = require("@remotion/renderer");
const path = require("path");
(async () => {
  const [id, frames, out] = process.argv.slice(2);
  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
  const browserExecutable = process.env.BX;
  const comp = await selectComposition({ serveUrl, id, browserExecutable });
  for (const f of frames.split(",").map(Number)) {
    await renderStill({ serveUrl, composition: comp, frame: f, output: `${out}/${id.toLowerCase()}_${f}.jpg`, imageFormat: "jpeg", scale: 0.4, browserExecutable });
    console.log("ok", f);
  }
})();
