var IGB = E((GGB) => {
    Object.defineProperty(GGB, "__esModule", {
        value: !0
    });
    GGB.numToUint8 = void 0;

    function lv6(A) {
        return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255])
    }
    GGB.numToUint8 = lv6
});