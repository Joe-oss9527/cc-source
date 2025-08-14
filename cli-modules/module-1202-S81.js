var S81 = E((cE5, H72) => {
    var {
        defineProperty: DL1,
        getOwnPropertyDescriptor: Iq4,
        getOwnPropertyNames: Yq4
    } = Object, Wq4 = Object.prototype.hasOwnProperty, ZL1 = (A, B) => DL1(A, "name", {
        value: B,
        configurable: !0
    }), Jq4 = (A, B) => {
        for (var Q in B) DL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Xq4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Yq4(B))
                if (!Wq4.call(A, D) && D !== Q) DL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Iq4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Vq4 = (A) => Xq4(DL1({}, "__esModule", {
        value: !0
    }), A), V72 = {};
    Jq4(V72, {
        addRecursionDetectionMiddlewareOptions: () => C72,
        getRecursionDetectionPlugin: () => zq4,
        recursionDetectionMiddleware: () => K72
    });
    H72.exports = Vq4(V72);
    var Kq4 = xV(),
        A30 = "X-Amzn-Trace-Id",
        Cq4 = "AWS_LAMBDA_FUNCTION_NAME",
        Hq4 = "_X_AMZN_TRACE_ID",
        K72 = ZL1((A) => (B) => async (Q) => {
            let {
                request: Z
            } = Q;
            if (!Kq4.HttpRequest.isInstance(Z) || A.runtime !== "node") return B(Q);
            let D = Object.keys(Z.headers ?? {}).find((Y) => Y.toLowerCase() === A30.toLowerCase()) ?? A30;
            if (Z.headers.hasOwnProperty(D)) return B(Q);
            let G = process.env[Cq4],
                F = process.env[Hq4],
                I = ZL1((Y) => typeof Y === "string" && Y.length > 0, "nonEmptyString");
            if (I(G) && I(F)) Z.headers[A30] = F;
            return B({
                ...Q,
                request: Z
            })
        }, "recursionDetectionMiddleware"),
        C72 = {
            step: "build",
            tags: ["RECURSION_DETECTION"],
            name: "recursionDetectionMiddleware",
            override: !0,
            priority: "low"
        },
        zq4 = ZL1((A) => ({
            applyToStack: ZL1((B) => {
                B.add(K72(A), C72)
            }, "applyToStack")
        }), "getRecursionDetectionPlugin")
});