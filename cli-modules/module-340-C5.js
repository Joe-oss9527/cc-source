var C5 = E((lo8, Ke0) => {
    var {
        defineProperty: wK1,
        getOwnPropertyDescriptor: nv9,
        getOwnPropertyNames: av9
    } = Object, sv9 = Object.prototype.hasOwnProperty, Xe0 = (A, B) => wK1(A, "name", {
        value: B,
        configurable: !0
    }), rv9 = (A, B) => {
        for (var Q in B) wK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ov9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of av9(B))
                if (!sv9.call(A, D) && D !== Q) wK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = nv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, tv9 = (A) => ov9(wK1({}, "__esModule", {
        value: !0
    }), A), Ve0 = {};
    rv9(Ve0, {
        getSmithyContext: () => ev9,
        normalizeProvider: () => Ab9
    });
    Ke0.exports = tv9(Ve0);
    var Je0 = We0(),
        ev9 = Xe0((A) => A[Je0.SMITHY_CONTEXT_KEY] || (A[Je0.SMITHY_CONTEXT_KEY] = {}), "getSmithyContext"),
        Ab9 = Xe0((A) => {
            if (typeof A === "function") return A;
            let B = Promise.resolve(A);
            return () => B
        }, "normalizeProvider")
});