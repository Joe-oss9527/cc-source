var vVB = E((_VB) => {
    Object.defineProperty(_VB, "__esModule", {
        value: !0
    });
    _VB.numToUint8 = void 0;

    function Ip6(A) {
        return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255])
    }
    _VB.numToUint8 = Ip6
});