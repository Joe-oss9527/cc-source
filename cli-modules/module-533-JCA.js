var JCA = E((mB5, WCA) => {
    var {
        defineProperty: Mz1,
        getOwnPropertyDescriptor: wJQ,
        getOwnPropertyNames: $JQ
    } = Object, qJQ = Object.prototype.hasOwnProperty, Vt1 = (A, B) => Mz1(A, "name", {
        value: B,
        configurable: !0
    }), NJQ = (A, B) => {
        for (var Q in B) Mz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, LJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $JQ(B))
                if (!qJQ.call(A, D) && D !== Q) Mz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wJQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, MJQ = (A) => LJQ(Mz1({}, "__esModule", {
        value: !0
    }), A), ICA = {};
    NJQ(ICA, {
        escapeUri: () => YCA,
        escapeUriPath: () => OJQ
    });
    WCA.exports = MJQ(ICA);
    var YCA = Vt1((A) => encodeURIComponent(A).replace(/[!'()*]/g, RJQ), "escapeUri"),
        RJQ = Vt1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        OJQ = Vt1((A) => A.split("/").map(YCA).join("/"), "escapeUriPath")
});