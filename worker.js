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
