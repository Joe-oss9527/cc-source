var wM1 = E((x$5, EK2) => {
    var {
        defineProperty: UM1,
        getOwnPropertyDescriptor: av4,
        getOwnPropertyNames: sv4
    } = Object, rv4 = Object.prototype.hasOwnProperty, EM1 = (A, B) => UM1(A, "name", {
        value: B,
        configurable: !0
    }), ov4 = (A, B) => {
        for (var Q in B) UM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, tv4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of sv4(B))
                if (!rv4.call(A, D) && D !== Q) UM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = av4(B, D)) || Z.enumerable
                })
        }
        return A
    }, ev4 = (A) => tv4(UM1({}, "__esModule", {
        value: !0
    }), A), CK2 = {};
    ov4(CK2, {
        addRecursionDetectionMiddlewareOptions: () => zK2,
        getRecursionDetectionPlugin: () => Zb4,
        recursionDetectionMiddleware: () => HK2
    });
    EK2.exports = ev4(CK2);
    var Ab4 = TC(),
        SZ0 = "X-Amzn-Trace-Id",
        Bb4 = "AWS_LAMBDA_FUNCTION_NAME",
        Qb4 = "_X_AMZN_TRACE_ID",
        HK2 = EM1((A) => (B) => async (Q) => {
            let {
                request: Z
            } = Q;
            if (!Ab4.HttpRequest.isInstance(Z) || A.runtime !== "node") return B(Q);
            let D = Object.keys(Z.headers ?? {}).find((Y) => Y.toLowerCase() === SZ0.toLowerCase()) ?? SZ0;
            if (Z.headers.hasOwnProperty(D)) return B(Q);
            let G = process.env[Bb4],
                F = process.env[Qb4],
                I = EM1((Y) => typeof Y === "string" && Y.length > 0, "nonEmptyString");
            if (I(G) && I(F)) Z.headers[SZ0] = F;
            return B({
                ...Q,
                request: Z
            })
        }, "recursionDetectionMiddleware"),
        zK2 = {
            step: "build",
            tags: ["RECURSION_DETECTION"],
            name: "recursionDetectionMiddleware",
            override: !0,
            priority: "low"
        },
        Zb4 = EM1((A) => ({
            applyToStack: EM1((B) => {
                B.add(HK2(A), zK2)
            }, "applyToStack")
        }), "getRecursionDetectionPlugin")
});