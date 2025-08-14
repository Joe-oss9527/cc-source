var CM1 = E((k$5, WK2) => {
    var {
        defineProperty: KM1,
        getOwnPropertyDescriptor: _v4,
        getOwnPropertyNames: xv4
    } = Object, vv4 = Object.prototype.hasOwnProperty, VM1 = (A, B) => KM1(A, "name", {
        value: B,
        configurable: !0
    }), bv4 = (A, B) => {
        for (var Q in B) KM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, fv4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of xv4(B))
                if (!vv4.call(A, D) && D !== Q) KM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = _v4(B, D)) || Z.enumerable
                })
        }
        return A
    }, hv4 = (A) => fv4(KM1({}, "__esModule", {
        value: !0
    }), A), GK2 = {};
    bv4(GK2, {
        getHostHeaderPlugin: () => uv4,
        hostHeaderMiddleware: () => IK2,
        hostHeaderMiddlewareOptions: () => YK2,
        resolveHostHeaderConfig: () => FK2
    });
    WK2.exports = hv4(GK2);
    var gv4 = TC();

    function FK2(A) {
        return A
    }
    VM1(FK2, "resolveHostHeaderConfig");
    var IK2 = VM1((A) => (B) => async (Q) => {
            if (!gv4.HttpRequest.isInstance(Q.request)) return B(Q);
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
        YK2 = {
            name: "hostHeaderMiddleware",
            step: "build",
            priority: "low",
            tags: ["HOST"],
            override: !0
        },
        uv4 = VM1((A) => ({
            applyToStack: VM1((B) => {
                B.add(IK2(A), YK2)
            }, "applyToStack")
        }), "getHostHeaderPlugin")
});