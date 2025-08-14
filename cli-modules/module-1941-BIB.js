var BIB = E((jA3, AIB) => {
    var {
        defineProperty: Sk1,
        getOwnPropertyDescriptor: Mh6,
        getOwnPropertyNames: Rh6
    } = Object, Oh6 = Object.prototype.hasOwnProperty, Rz0 = (A, B) => Sk1(A, "name", {
        value: B,
        configurable: !0
    }), Th6 = (A, B) => {
        for (var Q in B) Sk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ph6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Rh6(B))
                if (!Oh6.call(A, D) && D !== Q) Sk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Mh6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Sh6 = (A) => Ph6(Sk1({}, "__esModule", {
        value: !0
    }), A), tFB = {};
    Th6(tFB, {
        escapeUri: () => eFB,
        escapeUriPath: () => yh6
    });
    AIB.exports = Sh6(tFB);
    var eFB = Rz0((A) => encodeURIComponent(A).replace(/[!'()*]/g, jh6), "escapeUri"),
        jh6 = Rz0((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        yh6 = Rz0((A) => A.split("/").map(eFB).join("/"), "escapeUriPath")
});