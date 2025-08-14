var T81 = E((mE5, I72) => {
    var {
        defineProperty: BL1,
        getOwnPropertyDescriptor: i$4,
        getOwnPropertyNames: n$4
    } = Object, a$4 = Object.prototype.hasOwnProperty, AL1 = (A, B) => BL1(A, "name", {
        value: B,
        configurable: !0
    }), s$4 = (A, B) => {
        for (var Q in B) BL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, r$4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of n$4(B))
                if (!a$4.call(A, D) && D !== Q) BL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = i$4(B, D)) || Z.enumerable
                })
        }
        return A
    }, o$4 = (A) => r$4(BL1({}, "__esModule", {
        value: !0
    }), A), Z72 = {};
    s$4(Z72, {
        getHostHeaderPlugin: () => e$4,
        hostHeaderMiddleware: () => G72,
        hostHeaderMiddlewareOptions: () => F72,
        resolveHostHeaderConfig: () => D72
    });
    I72.exports = o$4(Z72);
    var t$4 = xV();

    function D72(A) {
        return A
    }
    AL1(D72, "resolveHostHeaderConfig");
    var G72 = AL1((A) => (B) => async (Q) => {
            if (!t$4.HttpRequest.isInstance(Q.request)) return B(Q);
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
        F72 = {
            name: "hostHeaderMiddleware",
            step: "build",
            priority: "low",
            tags: ["HOST"],
            override: !0
        },
        e$4 = AL1((A) => ({
            applyToStack: AL1((B) => {
                B.add(G72(A), F72)
            }, "applyToStack")
        }), "getHostHeaderPlugin")
});