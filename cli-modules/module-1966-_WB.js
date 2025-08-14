var _WB = E((F23, kWB) => {
    var {
        defineProperty: tk1,
        getOwnPropertyDescriptor: gm6,
        getOwnPropertyNames: um6
    } = Object, mm6 = Object.prototype.hasOwnProperty, sz0 = (A, B) => tk1(A, "name", {
        value: B,
        configurable: !0
    }), dm6 = (A, B) => {
        for (var Q in B) tk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, cm6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of um6(B))
                if (!mm6.call(A, D) && D !== Q) tk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = gm6(B, D)) || Z.enumerable
                })
        }
        return A
    }, lm6 = (A) => cm6(tk1({}, "__esModule", {
        value: !0
    }), A), jWB = {};
    dm6(jWB, {
        escapeUri: () => yWB,
        escapeUriPath: () => im6
    });
    kWB.exports = lm6(jWB);
    var yWB = sz0((A) => encodeURIComponent(A).replace(/[!'()*]/g, pm6), "escapeUri"),
        pm6 = sz0((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        im6 = sz0((A) => A.split("/").map(yWB).join("/"), "escapeUriPath")
});