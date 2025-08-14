var JJB = E((J23, Q_1) => {
    var {
        defineProperty: A_1,
        getOwnPropertyDescriptor: Md6,
        getOwnPropertyNames: Rd6
    } = Object, Od6 = Object.prototype.hasOwnProperty, ZE0 = (A, B) => A_1(A, "name", {
        value: B,
        configurable: !0
    }), Td6 = (A, B) => {
        for (var Q in B) A_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, BE0 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Rd6(B))
                if (!Od6.call(A, D) && D !== Q) A_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Md6(B, D)) || Z.enumerable
                })
        }
        return A
    }, DJB = (A, B, Q) => (BE0(A, B, "default"), Q && BE0(Q, B, "default")), Pd6 = (A) => BE0(A_1({}, "__esModule", {
        value: !0
    }), A), B_1 = {};
    Td6(B_1, {
        Uint8ArrayBlobAdapter: () => QE0
    });
    Q_1.exports = Pd6(B_1);
    var GJB = lz0(),
        FJB = OWB();

    function IJB(A, B = "utf-8") {
        if (B === "base64") return GJB.toBase64(A);
        return FJB.toUtf8(A)
    }
    ZE0(IJB, "transformToString");

    function YJB(A, B) {
        if (B === "base64") return QE0.mutate(GJB.fromBase64(A));
        return QE0.mutate(FJB.fromUtf8(A))
    }
    ZE0(YJB, "transformFromString");
    var WJB = class A extends Uint8Array {
        static fromString(B, Q = "utf-8") {
            switch (typeof B) {
                case "string":
                    return YJB(B, Q);
                default:
                    throw new Error(`Unsupported conversion from ${typeof B} to Uint8ArrayBlobAdapter.`)
            }
        }
        static mutate(B) {
            return Object.setPrototypeOf(B, A.prototype), B
        }
        transformToString(B = "utf-8") {
            return IJB(this, B)
        }
    };
    ZE0(WJB, "Uint8ArrayBlobAdapter");
    var QE0 = WJB;
    DJB(B_1, SWB(), Q_1.exports);
    DJB(B_1, ZJB(), Q_1.exports)
});