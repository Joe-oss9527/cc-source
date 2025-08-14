var F0A = E((Lt8, G0A) => {
    var {
        defineProperty: xK1,
        getOwnPropertyDescriptor: Oh9,
        getOwnPropertyNames: Th9
    } = Object, Ph9 = Object.prototype.hasOwnProperty, Cn1 = (A, B) => xK1(A, "name", {
        value: B,
        configurable: !0
    }), Sh9 = (A, B) => {
        for (var Q in B) xK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, jh9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Th9(B))
                if (!Ph9.call(A, D) && D !== Q) xK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Oh9(B, D)) || Z.enumerable
                })
        }
        return A
    }, yh9 = (A) => jh9(xK1({}, "__esModule", {
        value: !0
    }), A), Z0A = {};
    Sh9(Z0A, {
        escapeUri: () => D0A,
        escapeUriPath: () => _h9
    });
    G0A.exports = yh9(Z0A);
    var D0A = Cn1((A) => encodeURIComponent(A).replace(/[!'()*]/g, kh9), "escapeUri"),
        kh9 = Cn1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        _h9 = Cn1((A) => A.split("/").map(D0A).join("/"), "escapeUriPath")
});