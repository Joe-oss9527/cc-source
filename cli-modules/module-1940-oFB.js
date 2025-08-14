var oFB = E((SA3, rFB) => {
    var {
        defineProperty: Pk1,
        getOwnPropertyDescriptor: Uh6,
        getOwnPropertyNames: wh6
    } = Object, $h6 = Object.prototype.hasOwnProperty, pFB = (A, B) => Pk1(A, "name", {
        value: B,
        configurable: !0
    }), qh6 = (A, B) => {
        for (var Q in B) Pk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Nh6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of wh6(B))
                if (!$h6.call(A, D) && D !== Q) Pk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Uh6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Lh6 = (A) => Nh6(Pk1({}, "__esModule", {
        value: !0
    }), A), iFB = {};
    qh6(iFB, {
        fromHex: () => aFB,
        toHex: () => sFB
    });
    rFB.exports = Lh6(iFB);
    var nFB = {},
        Mz0 = {};
    for (let A = 0; A < 256; A++) {
        let B = A.toString(16).toLowerCase();
        if (B.length === 1) B = `0${B}`;
        nFB[A] = B, Mz0[B] = A
    }

    function aFB(A) {
        if (A.length % 2 !== 0) throw new Error("Hex encoded strings must have an even number length");
        let B = new Uint8Array(A.length / 2);
        for (let Q = 0; Q < A.length; Q += 2) {
            let Z = A.slice(Q, Q + 2).toLowerCase();
            if (Z in Mz0) B[Q / 2] = Mz0[Z];
            else throw new Error(`Cannot decode unrecognized sequence ${Z} as hexadecimal`)
        }
        return B
    }
    pFB(aFB, "fromHex");

    function sFB(A) {
        let B = "";
        for (let Q = 0; Q < A.byteLength; Q++) B += nFB[A[Q]];
        return B
    }
    pFB(sFB, "toHex")
});