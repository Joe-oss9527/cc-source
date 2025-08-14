var r91 = E(($B5, UVA) => {
    var {
        defineProperty: Fz1,
        getOwnPropertyDescriptor: HYQ,
        getOwnPropertyNames: zYQ
    } = Object, EYQ = Object.prototype.hasOwnProperty, Gz1 = (A, B) => Fz1(A, "name", {
        value: B,
        configurable: !0
    }), UYQ = (A, B) => {
        for (var Q in B) Fz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, wYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of zYQ(B))
                if (!EYQ.call(A, D) && D !== Q) Fz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = HYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, $YQ = (A) => wYQ(Fz1({}, "__esModule", {
        value: !0
    }), A), CVA = {};
    UYQ(CVA, {
        getHostHeaderPlugin: () => NYQ,
        hostHeaderMiddleware: () => zVA,
        hostHeaderMiddlewareOptions: () => EVA,
        resolveHostHeaderConfig: () => HVA
    });
    UVA.exports = $YQ(CVA);
    var qYQ = KVA();

    function HVA(A) {
        return A
    }
    Gz1(HVA, "resolveHostHeaderConfig");
    var zVA = Gz1((A) => (B) => async (Q) => {
            if (!qYQ.HttpRequest.isInstance(Q.request)) return B(Q);
            let {
                request: Z
            } = Q, {
                handlerProtocol: D = ""
            } = A.requestHandler.metadata || {};
            if (D.indexOf("h2") >= 0 && !Z.headers[":authority"]) delete Z.headers.host, Z.headers[":authority"] = Z.hostname + (Z.port ? ":" + Z.port : "");
            else if (!Z.headers.host) {
                let G = Z.hostname;
                if (Z.port != null) G += `:${Z.port}`;
                Z.headers.host = G
            }
            return B(Q)
        }, "hostHeaderMiddleware"),
        EVA = {
            name: "hostHeaderMiddleware",
            step: "build",
            priority: "low",
            tags: ["HOST"],
            override: !0
        },
        NYQ = Gz1((A) => ({
            applyToStack: Gz1((B) => {
                B.add(zVA(A), EVA)
            }, "applyToStack")
        }), "getHostHeaderPlugin")
});