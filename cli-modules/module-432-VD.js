var VD = E((m15, y6A) => {
    var {
        defineProperty: nC1,
        getOwnPropertyDescriptor: lr9,
        getOwnPropertyNames: pr9
    } = Object, ir9 = Object.prototype.hasOwnProperty, nr9 = (A, B) => nC1(A, "name", {
        value: B,
        configurable: !0
    }), ar9 = (A, B) => {
        for (var Q in B) nC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sr9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of pr9(B))
                if (!ir9.call(A, D) && D !== Q) nC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = lr9(B, D)) || Z.enumerable
                })
        }
        return A
    }, rr9 = (A) => sr9(nC1({}, "__esModule", {
        value: !0
    }), A), S6A = {};
    ar9(S6A, {
        parseUrl: () => j6A
    });
    y6A.exports = rr9(S6A);
    var or9 = P6A(),
        j6A = nr9((A) => {
            if (typeof A === "string") return j6A(new URL(A));
            let {
                hostname: B,
                pathname: Q,
                port: Z,
                protocol: D,
                search: G
            } = A, F;
            if (G) F = or9.parseQueryString(G);
            return {
                hostname: B,
                port: Z ? parseInt(Z) : void 0,
                protocol: D,
                path: Q,
                query: F
            }
        }, "parseUrl")
});