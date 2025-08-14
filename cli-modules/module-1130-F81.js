var F81 = E((OH5, P02) => {
    var {
        defineProperty: eq1,
        getOwnPropertyDescriptor: jI4,
        getOwnPropertyNames: yI4
    } = Object, kI4 = Object.prototype.hasOwnProperty, tq1 = (A, B) => eq1(A, "name", {
        value: B,
        configurable: !0
    }), _I4 = (A, B) => {
        for (var Q in B) eq1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xI4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yI4(B))
                if (!kI4.call(A, D) && D !== Q) eq1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jI4(B, D)) || Z.enumerable
                })
        }
        return A
    }, vI4 = (A) => xI4(eq1({}, "__esModule", {
        value: !0
    }), A), R02 = {};
    _I4(R02, {
        addRecursionDetectionMiddlewareOptions: () => T02,
        getRecursionDetectionPlugin: () => gI4,
        recursionDetectionMiddleware: () => O02
    });
    P02.exports = vI4(R02);
    var bI4 = tJ(),
        B60 = "X-Amzn-Trace-Id",
        fI4 = "AWS_LAMBDA_FUNCTION_NAME",
        hI4 = "_X_AMZN_TRACE_ID",
        O02 = tq1((A) => (B) => async (Q) => {
            let {
                request: Z
            } = Q;
            if (!bI4.HttpRequest.isInstance(Z) || A.runtime !== "node") return B(Q);
            let D = Object.keys(Z.headers ?? {}).find((Y) => Y.toLowerCase() === B60.toLowerCase()) ?? B60;
            if (Z.headers.hasOwnProperty(D)) return B(Q);
            let G = process.env[fI4],
                F = process.env[hI4],
                I = tq1((Y) => typeof Y === "string" && Y.length > 0, "nonEmptyString");
            if (I(G) && I(F)) Z.headers[B60] = F;
            return B({
                ...Q,
                request: Z
            })
        }, "recursionDetectionMiddleware"),
        T02 = {
            step: "build",
            tags: ["RECURSION_DETECTION"],
            name: "recursionDetectionMiddleware",
            override: !0,
            priority: "low"
        },
        gI4 = tq1((A) => ({
            applyToStack: tq1((B) => {
                B.add(O02(A), T02)
            }, "applyToStack")
        }), "getRecursionDetectionPlugin")
});