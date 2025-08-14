var Ey = E((ft8, YAA) => {
    var {
        defineProperty: cK1,
        getOwnPropertyDescriptor: Qu9,
        getOwnPropertyNames: Zu9
    } = Object, Du9 = Object.prototype.hasOwnProperty, ZAA = (A, B) => cK1(A, "name", {
        value: B,
        configurable: !0
    }), Gu9 = (A, B) => {
        for (var Q in B) cK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Fu9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Zu9(B))
                if (!Du9.call(A, D) && D !== Q) cK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Qu9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Iu9 = (A) => Fu9(cK1({}, "__esModule", {
        value: !0
    }), A), DAA = {};
    Gu9(DAA, {
        fromHex: () => FAA,
        toHex: () => IAA
    });
    YAA.exports = Iu9(DAA);
    var GAA = {},
        Nn1 = {};
    for (let A = 0; A < 256; A++) {
        let B = A.toString(16).toLowerCase();
        if (B.length === 1) B = `0${B}`;
        GAA[A] = B, Nn1[B] = A
    }

    function FAA(A) {
        if (A.length % 2 !== 0) throw new Error("Hex encoded strings must have an even number length");
        let B = new Uint8Array(A.length / 2);
        for (let Q = 0; Q < A.length; Q += 2) {
            let Z = A.slice(Q, Q + 2).toLowerCase();
            if (Z in Nn1) B[Q / 2] = Nn1[Z];
            else throw new Error(`Cannot decode unrecognized sequence ${Z} as hexadecimal`)
        }
        return B
    }
    ZAA(FAA, "fromHex");

    function IAA(A) {
        let B = "";
        for (let Q = 0; Q < A.byteLength; Q++) B += GAA[A[Q]];
        return B
    }
    ZAA(IAA, "toHex")
});