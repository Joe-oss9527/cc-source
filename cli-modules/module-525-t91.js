var t91 = E((TB5, dVA) => {
    var {
        defineProperty: Vz1,
        getOwnPropertyDescriptor: eYQ,
        getOwnPropertyNames: AWQ
    } = Object, BWQ = Object.prototype.hasOwnProperty, Xz1 = (A, B) => Vz1(A, "name", {
        value: B,
        configurable: !0
    }), QWQ = (A, B) => {
        for (var Q in B) Vz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ZWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of AWQ(B))
                if (!BWQ.call(A, D) && D !== Q) Vz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = eYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, DWQ = (A) => ZWQ(Vz1({}, "__esModule", {
        value: !0
    }), A), gVA = {};
    QWQ(gVA, {
        addRecursionDetectionMiddlewareOptions: () => mVA,
        getRecursionDetectionPlugin: () => YWQ,
        recursionDetectionMiddleware: () => uVA
    });
    dVA.exports = DWQ(gVA);
    var GWQ = hVA(),
        Wt1 = "X-Amzn-Trace-Id",
        FWQ = "AWS_LAMBDA_FUNCTION_NAME",
        IWQ = "_X_AMZN_TRACE_ID",
        uVA = Xz1((A) => (B) => async (Q) => {
            let {
                request: Z
            } = Q;
            if (!GWQ.HttpRequest.isInstance(Z) || A.runtime !== "node") return B(Q);
            let D = Object.keys(Z.headers ?? {}).find((Y) => Y.toLowerCase() === Wt1.toLowerCase()) ?? Wt1;
            if (Z.headers.hasOwnProperty(D)) return B(Q);
            let G = process.env[FWQ],
                F = process.env[IWQ],
                I = Xz1((Y) => typeof Y === "string" && Y.length > 0, "nonEmptyString");
            if (I(G) && I(F)) Z.headers[Wt1] = F;
            return B({
                ...Q,
                request: Z
            })
        }, "recursionDetectionMiddleware"),
        mVA = {
            step: "build",
            tags: ["RECURSION_DETECTION"],
            name: "recursionDetectionMiddleware",
            override: !0,
            priority: "low"
        },
        YWQ = Xz1((A) => ({
            applyToStack: Xz1((B) => {
                B.add(uVA(A), mVA)
            }, "applyToStack")
        }), "getRecursionDetectionPlugin")
});