var MA2 = E((yH5, LA2) => {
    var {
        defineProperty: IN1,
        getOwnPropertyDescriptor: XY4,
        getOwnPropertyNames: VY4
    } = Object, KY4 = Object.prototype.hasOwnProperty, D60 = (A, B) => IN1(A, "name", {
        value: B,
        configurable: !0
    }), CY4 = (A, B) => {
        for (var Q in B) IN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, HY4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of VY4(B))
                if (!KY4.call(A, D) && D !== Q) IN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = XY4(B, D)) || Z.enumerable
                })
        }
        return A
    }, zY4 = (A) => HY4(IN1({}, "__esModule", {
        value: !0
    }), A), qA2 = {};
    CY4(qA2, {
        escapeUri: () => NA2,
        escapeUriPath: () => UY4
    });
    LA2.exports = zY4(qA2);
    var NA2 = D60((A) => encodeURIComponent(A).replace(/[!'()*]/g, EY4), "escapeUri"),
        EY4 = D60((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        UY4 = D60((A) => A.split("/").map(NA2).join("/"), "escapeUriPath")
});