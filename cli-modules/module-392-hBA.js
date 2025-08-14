var hBA = E((Re8, fBA) => {
    var {
        defineProperty: KC1,
        getOwnPropertyDescriptor: Al9,
        getOwnPropertyNames: Bl9
    } = Object, Ql9 = Object.prototype.hasOwnProperty, Da1 = (A, B) => KC1(A, "name", {
        value: B,
        configurable: !0
    }), Zl9 = (A, B) => {
        for (var Q in B) KC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Dl9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Bl9(B))
                if (!Ql9.call(A, D) && D !== Q) KC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Al9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Gl9 = (A) => Dl9(KC1({}, "__esModule", {
        value: !0
    }), A), vBA = {};
    Zl9(vBA, {
        escapeUri: () => bBA,
        escapeUriPath: () => Il9
    });
    fBA.exports = Gl9(vBA);
    var bBA = Da1((A) => encodeURIComponent(A).replace(/[!'()*]/g, Fl9), "escapeUri"),
        Fl9 = Da1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        Il9 = Da1((A) => A.split("/").map(bBA).join("/"), "escapeUriPath")
});