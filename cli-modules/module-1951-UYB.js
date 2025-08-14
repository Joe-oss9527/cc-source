var UYB = E((pA3, EYB) => {
    var {
        defineProperty: hk1,
        getOwnPropertyDescriptor: xg6,
        getOwnPropertyNames: vg6
    } = Object, bg6 = Object.prototype.hasOwnProperty, VYB = (A, B) => hk1(A, "name", {
        value: B,
        configurable: !0
    }), fg6 = (A, B) => {
        for (var Q in B) hk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, hg6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of vg6(B))
                if (!bg6.call(A, D) && D !== Q) hk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = xg6(B, D)) || Z.enumerable
                })
        }
        return A
    }, gg6 = (A) => hg6(hk1({}, "__esModule", {
        value: !0
    }), A), KYB = {};
    fg6(KYB, {
        fromHex: () => HYB,
        toHex: () => zYB
    });
    EYB.exports = gg6(KYB);
    var CYB = {},
        fz0 = {};
    for (let A = 0; A < 256; A++) {
        let B = A.toString(16).toLowerCase();
        if (B.length === 1) B = `0${B}`;
        CYB[A] = B, fz0[B] = A
    }

    function HYB(A) {
        if (A.length % 2 !== 0) throw new Error("Hex encoded strings must have an even number length");
        let B = new Uint8Array(A.length / 2);
        for (let Q = 0; Q < A.length; Q += 2) {
            let Z = A.slice(Q, Q + 2).toLowerCase();
            if (Z in fz0) B[Q / 2] = fz0[Z];
            else throw new Error(`Cannot decode unrecognized sequence ${Z} as hexadecimal`)
        }
        return B
    }
    VYB(HYB, "fromHex");

    function zYB(A) {
        let B = "";
        for (let Q = 0; Q < A.byteLength; Q++) B += CYB[A[Q]];
        return B
    }
    VYB(zYB, "toHex")
});