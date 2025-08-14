var QYB = E((AYB) => {
    Object.defineProperty(AYB, "__esModule", {
        value: !0
    });
    AYB.numToUint8 = void 0;

    function Eg6(A) {
        return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255])
    }
    AYB.numToUint8 = Eg6
});