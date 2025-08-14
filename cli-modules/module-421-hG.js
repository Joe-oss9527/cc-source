var hG = E((j15, d4A) => {
    var {
        defineProperty: gC1,
        getOwnPropertyDescriptor: qs9,
        getOwnPropertyNames: Ns9
    } = Object, Ls9 = Object.prototype.hasOwnProperty, g4A = (A, B) => gC1(A, "name", {
        value: B,
        configurable: !0
    }), Ms9 = (A, B) => {
        for (var Q in B) gC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Rs9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ns9(B))
                if (!Ls9.call(A, D) && D !== Q) gC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = qs9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Os9 = (A) => Rs9(gC1({}, "__esModule", {
        value: !0
    }), A), u4A = {};
    Ms9(u4A, {
        contentLengthMiddleware: () => la1,
        contentLengthMiddlewareOptions: () => m4A,
        getContentLengthPlugin: () => Ps9
    });
    d4A.exports = Os9(u4A);
    var Ts9 = f4A(),
        h4A = "content-length";

    function la1(A) {
        return (B) => async (Q) => {
            let Z = Q.request;
            if (Ts9.HttpRequest.isInstance(Z)) {
                let {
                    body: D,
                    headers: G
                } = Z;
                if (D && Object.keys(G).map((F) => F.toLowerCase()).indexOf(h4A) === -1) try {
                    let F = A(D);
                    Z.headers = {
                        ...Z.headers,
                        [h4A]: String(F)
                    }
                } catch (F) {}
            }
            return B({
                ...Q,
                request: Z
            })
        }
    }
    g4A(la1, "contentLengthMiddleware");
    var m4A = {
            step: "build",
            tags: ["SET_CONTENT_LENGTH", "CONTENT_LENGTH"],
            name: "contentLengthMiddleware",
            override: !0
        },
        Ps9 = g4A((A) => ({
            applyToStack: (B) => {
                B.add(la1(A.bodyLengthChecker), m4A)
            }
        }), "getContentLengthPlugin")
});