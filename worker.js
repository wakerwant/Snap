importScripts(
    "https://wakerwant.github.io/Snap/src/morphic.js",
    "https://wakerwant.github.io/Snap/src/symbols.js",
    "https://wakerwant.github.io/Snap/src/widgets.js",
    "https://wakerwant.github.io/Snap/src/blocks.js",
    "https://wakerwant.github.io/Snap/src/threads.js",
    "https://wakerwant.github.io/Snap/src/objects.js",
    "https://wakerwant.github.io/Snap/src/scenes.js",
    "https://wakerwant.github.io/Snap/src/gui.js",
    "https://wakerwant.github.io/Snap/src/paint.js",
    "https://wakerwant.github.io/Snap/src/lists.js",
    "https://wakerwant.github.io/Snap/src/byob.js",
    "https://wakerwant.github.io/Snap/src/tables.js",
    "https://wakerwant.github.io/Snap/src/sketch.js",
    "https://wakerwant.github.io/Snap/src/video.js",
    "https://wakerwant.github.io/Snap/src/maps.js",
    "https://wakerwant.github.io/Snap/src/extensions.js",
    "https://wakerwant.github.io/Snap/src/xml.js",
    "https://wakerwant.github.io/Snap/src/store.js",
    "https://wakerwant.github.io/Snap/src/locale.js",
    "https://wakerwant.github.io/Snap/src/cloud.js",
    "https://wakerwant.github.io/Snap/src/api.js",
    "https://wakerwant.github.io/Snap/src/embroider.js",
    "https://wakerwant.github.io/Snap/src/sha512.js",
    "https://wakerwant.github.io/Snap/src/FileSaver.min.js",
    "https://wakerwant.github.io/Snap/src/santa.js"
);


let world = new WorldMorph(new OffscreenCanvas(1000,1000));
let ide = new IDE_Morph();
ide.openIn(world);
setInterval(()=>{
    world.stepFrame();
},0);
function decodePacket(packet){
    let packetObjects = packet;
    while(packetObjects.find(v=>v.constructor === Object)){
        for(let i = 0; i < packetObjects.length; i++){
            let packet = packetObjects[i];
            let object = packet.constructor !== Object ? packet
                : packet.species === 'list' ? new List([])
                : Object.assign(new self[packet.species](packet.constructData),packet.objectData);
            if (object instanceof List){
                object.___p_data = packet.data;
            }
        }
    }
    for(let i = 0; i < packetObjects[i]; i++){
        let object = packetObjects[i];
        if(object.constructor === List){
            let packet = object.___p_data;
            object.contents = [];
            for(let j = 0; j < packet.data.length; j++){
                let data = packetObjects[packet.data[j]];
                object.contents.push(data);
            }
        }
    }
    return packetObjects[0];
}
self.onmessage = e=>{
    let data = e.data[0];
    switch(data.type){
        case 'load':
            ide.loadProjectXML(data.payload);
            break;
        case 'jsLoad':
            importScripts(data.name);
            break;
        case 'broadcast':
            new Process(null,ide.stage,()=>{},false).doBroadcast(data.message,new List([
                ['all'],
                decodePacket(data.payload)
            ]));
            break;
    }
}
