var VP = E((TR5, gN2) => {
    var fN2 = ["nodebuffer", "arraybuffer", "fragments"],
        hN2 = typeof Blob !== "undefined";
    if (hN2) fN2.push("blob");
    gN2.exports = {
        BINARY_TYPES: fN2,
        EMPTY_BUFFER: Buffer.alloc(0),
        GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
        hasBlob: hN2,
        kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
        kListener: Symbol("kListener"),
        kStatusCode: Symbol("status-code"),
        kWebSocket: Symbol("websocket"),
        NOOP: () => {}
    }
});