var xK2 = E((f$5, _K2) => {
    var {
        defineProperty: NM1,
        getOwnPropertyDescriptor: Nb4,
        getOwnPropertyNames: Lb4
    } = Object, Mb4 = Object.prototype.hasOwnProperty, jZ0 = (A, B) => NM1(A, "name", {
        value: B,
        configurable: !0
    }), Rb4 = (A, B) => {
        for (var Q in B) NM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ob4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Lb4(B))
                if (!Mb4.call(A, D) && D !== Q) NM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Nb4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Tb4 = (A) => Ob4(NM1({}, "__esModule", {
        value: !0
    }), A), yK2 = {};
    Rb4(yK2, {
        escapeUri: () => kK2,
        escapeUriPath: () => Sb4
    });
    _K2.exports = Tb4(yK2);
    var kK2 = jZ0((A) => encodeURIComponent(A).replace(/[!'()*]/g, Pb4), "escapeUri"),
        Pb4 = jZ0((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        Sb4 = jZ0((A) => A.split("/").map(kK2).join("/"), "escapeUriPath")
});