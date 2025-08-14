var wy = E((dt8, UN) => {
    var {
        defineProperty: lK1,
        getOwnPropertyDescriptor: Nu9,
        getOwnPropertyNames: Lu9
    } = Object, Mu9 = Object.prototype.hasOwnProperty, On1 = (A, B) => lK1(A, "name", {
        value: B,
        configurable: !0
    }), Ru9 = (A, B) => {
        for (var Q in B) lK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Mn1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Lu9(B))
                if (!Mu9.call(A, D) && D !== Q) lK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Nu9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Uy = (A, B, Q) => (Mn1(A, B, "default"), Q && Mn1(Q, B, "default")), Ou9 = (A) => Mn1(lK1({}, "__esModule", {
        value: !0
    }), A), EN = {};
    Ru9(EN, {
        Uint8ArrayBlobAdapter: () => Rn1
    });
    UN.exports = Ou9(EN);
    var RAA = xp(),
        OAA = nB();

    function TAA(A, B = "utf-8") {
        if (B === "base64") return RAA.toBase64(A);
        return OAA.toUtf8(A)
    }
    On1(TAA, "transformToString");

    function PAA(A, B) {
        if (B === "base64") return Rn1.mutate(RAA.fromBase64(A));
        return Rn1.mutate(OAA.fromUtf8(A))
    }
    On1(PAA, "transformFromString");
    var Rn1 = class A extends Uint8Array {
        static {
            On1(this, "Uint8ArrayBlobAdapter")
        }
        static fromString(B, Q = "utf-8") {
            switch (typeof B) {
                case "string":
                    return PAA(B, Q);
                default:
                    throw new Error(`Unsupported conversion from ${typeof B} to Uint8ArrayBlobAdapter.`)
            }
        }
        static mutate(B) {
            return Object.setPrototypeOf(B, A.prototype), B
        }
        transformToString(B = "utf-8") {
            return TAA(this, B)
        }
    };
    Uy(EN, Vn1(), UN.exports);
    Uy(EN, w1A(), UN.exports);
    Uy(EN, y1A(), UN.exports);
    Uy(EN, x1A(), UN.exports);
    Uy(EN, u1A(), UN.exports);
    Uy(EN, UAA(), UN.exports);
    Uy(EN, MAA(), UN.exports);
    Uy(EN, Cy(), UN.exports)
});