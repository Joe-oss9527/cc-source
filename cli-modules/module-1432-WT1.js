var WT1 = E((vS2) => {
    Object.defineProperty(vS2, "__esModule", {
        value: !0
    });
    vS2.nextGreaterSquare = vS2.ldexp = void 0;

    function y16(A, B) {
        if (A === 0 || A === Number.POSITIVE_INFINITY || A === Number.NEGATIVE_INFINITY || Number.isNaN(A)) return A;
        return A * Math.pow(2, B)
    }
    vS2.ldexp = y16;

    function k16(A) {
        return A--, A |= A >> 1, A |= A >> 2, A |= A >> 4, A |= A >> 8, A |= A >> 16, A++, A
    }
    vS2.nextGreaterSquare = k16
});