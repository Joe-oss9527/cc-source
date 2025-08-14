var bp2 = E((xp2) => {
    Object.defineProperty(xp2, "__esModule", {
        value: !0
    });
    xp2.hexToBinary = void 0;

    function _p2(A) {
        if (A >= 48 && A <= 57) return A - 48;
        if (A >= 97 && A <= 102) return A - 87;
        return A - 55
    }

    function uI6(A) {
        let B = new Uint8Array(A.length / 2),
            Q = 0;
        for (let Z = 0; Z < A.length; Z += 2) {
            let D = _p2(A.charCodeAt(Z)),
                G = _p2(A.charCodeAt(Z + 1));
            B[Q++] = D << 4 | G
        }
        return B
    }
    xp2.hexToBinary = uI6
});