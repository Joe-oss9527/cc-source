var l0A = E((xt8, c0A) => {
    var {
        defineProperty: gK1,
        getOwnPropertyDescriptor: yg9,
        getOwnPropertyNames: kg9
    } = Object, _g9 = Object.prototype.hasOwnProperty, wn1 = (A, B) => gK1(A, "name", {
        value: B,
        configurable: !0
    }), xg9 = (A, B) => {
        for (var Q in B) gK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kg9(B))
                if (!_g9.call(A, D) && D !== Q) gK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yg9(B, D)) || Z.enumerable
                })
        }
        return A
    }, bg9 = (A) => vg9(gK1({}, "__esModule", {
        value: !0
    }), A), m0A = {};
    xg9(m0A, {
        escapeUri: () => d0A,
        escapeUriPath: () => hg9
    });
    c0A.exports = bg9(m0A);
    var d0A = wn1((A) => encodeURIComponent(A).replace(/[!'()*]/g, fg9), "escapeUri"),
        fg9 = wn1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        hg9 = wn1((A) => A.split("/").map(d0A).join("/"), "escapeUriPath")
});