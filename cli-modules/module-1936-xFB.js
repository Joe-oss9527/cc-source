var xFB = E((RA3, _FB) => {
    var {
        defineProperty: Mk1,
        getOwnPropertyDescriptor: gf6,
        getOwnPropertyNames: uf6
    } = Object, mf6 = Object.prototype.hasOwnProperty, yFB = (A, B) => Mk1(A, "name", {
        value: B,
        configurable: !0
    }), df6 = (A, B) => {
        for (var Q in B) Mk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, cf6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of uf6(B))
                if (!mf6.call(A, D) && D !== Q) Mk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = gf6(B, D)) || Z.enumerable
                })
        }
        return A
    }, lf6 = (A) => cf6(Mk1({}, "__esModule", {
        value: !0
    }), A), kFB = {};
    df6(kFB, {
        getSmithyContext: () => pf6,
        normalizeProvider: () => if6
    });
    _FB.exports = lf6(kFB);
    var jFB = SFB(),
        pf6 = yFB((A) => A[jFB.SMITHY_CONTEXT_KEY] || (A[jFB.SMITHY_CONTEXT_KEY] = {}), "getSmithyContext"),
        if6 = yFB((A) => {
            if (typeof A === "function") return A;
            let B = Promise.resolve(A);
            return () => B
        }, "normalizeProvider")
});