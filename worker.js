importScripts(
    "src/morphic.js",
    "src/symbols.js",
    "src/widgets.js",
    "src/blocks.js",
    "src/threads.js",
    "src/objects.js",
    "src/scenes.js",
    "src/gui.js",
    "src/paint.js",
    "src/lists.js",
    "src/byob.js",
    "src/tables.js",
    "src/sketch.js",
    "src/video.js",
    "src/maps.js",
    "src/extensions.js",
    "src/xml.js",
    "src/store.js",
    "src/locale.js",
    "src/cloud.js",
    "src/api.js",
    "src/embroider.js",
    "src/sha512.js",
    "src/FileSaver.min.js",
    "src/santa.js"
);


world = new WorldMorph(new OffscreenCanvas(1000,1000));
new IDE_Morph().openIn(world);
setInterval(()=>{
    world.stepFrame();
},0);
self.onmessage = e=>{
    
}
