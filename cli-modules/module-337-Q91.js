var Q91 = E((mo8, lt0) => {
    var {
        defineProperty: CK1,
        getOwnPropertyDescriptor: Hv9,
        getOwnPropertyNames: zv9
    } = Object, Ev9 = Object.prototype.hasOwnProperty, KK1 = (A, B) => CK1(A, "name", {
        value: B,
        configurable: !0
    }), Uv9 = (A, B) => {
        for (var Q in B) CK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, wv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of zv9(B))
                if (!Ev9.call(A, D) && D !== Q) CK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Hv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, $v9 = (A) => wv9(CK1({}, "__esModule", {
        value: !0
    }), A), mt0 = {};
    Uv9(mt0, {
        addRecursionDetectionMiddlewareOptions: () => ct0,
        getRecursionDetectionPlugin: () => Mv9,
        recursionDetectionMiddleware: () => dt0
    });
    lt0.exports = $v9(mt0);
    var qv9 = VV(),
        Gn1 = "X-Amzn-Trace-Id",
        Nv9 = "AWS_LAMBDA_FUNCTION_NAME",
        Lv9 = "_X_AMZN_TRACE_ID",
        dt0 = KK1((A) => (B) => async (Q) => {
            let {
                request: Z
            } = Q;
            if (!qv9.HttpRequest.isInstance(Z) || A.runtime !== "node") return B(Q);
            let D = Object.keys(Z.headers ?? {}).find((Y) => Y.toLowerCase() === Gn1.toLowerCase()) ?? Gn1;
            if (Z.headers.hasOwnProperty(D)) return B(Q);
            let G = process.env[Nv9],
                F = process.env[Lv9],
                I = KK1((Y) => typeof Y === "string" && Y.length > 0, "nonEmptyString");
            if (I(G) && I(F)) Z.headers[Gn1] = F;
            return B({
                ...Q,
                request: Z
            })
        }, "recursionDetectionMiddleware"),
        ct0 = {
            step: "build",
            tags: ["RECURSION_DETECTION"],
            name: "recursionDetectionMiddleware",
            override: !0,
            priority: "low"
        },
        Mv9 = KK1((A) => ({
            applyToStack: KK1((B) => {
                B.add(dt0(A), ct0)
            }, "applyToStack")
        }), "getRecursionDetectionPlugin")
});