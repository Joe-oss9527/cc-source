var IY0 = E((_S2) => {
    Object.defineProperty(_S2, "__esModule", {
        value: !0
    });
    _S2.getSignificand = _S2.getNormalBase2 = _S2.MIN_VALUE = _S2.MAX_NORMAL_EXPONENT = _S2.MIN_NORMAL_EXPONENT = _S2.SIGNIFICAND_WIDTH = void 0;
    _S2.SIGNIFICAND_WIDTH = 52;
    var N16 = 2146435072,
        L16 = 1048575,
        FY0 = 1023;
    _S2.MIN_NORMAL_EXPONENT = -FY0 + 1;
    _S2.MAX_NORMAL_EXPONENT = FY0;
    _S2.MIN_VALUE = Math.pow(2, -1022);

    function M16(A) {
        let B = new DataView(new ArrayBuffer(8));
        return B.setFloat64(0, A), ((B.getUint32(0) & N16) >> 20) - FY0
    }
    _S2.getNormalBase2 = M16;

    function R16(A) {
        let B = new DataView(new ArrayBuffer(8));
        B.setFloat64(0, A);
        let Q = B.getUint32(0),
            Z = B.getUint32(4);
        return (Q & L16) * Math.pow(2, 32) + Z
    }
    _S2.getSignificand = R16
});