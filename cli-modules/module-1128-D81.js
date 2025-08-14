var D81 = E((MH5, $02) => {
    var {
        defineProperty: rq1,
        getOwnPropertyDescriptor: HI4,
        getOwnPropertyNames: zI4
    } = Object, EI4 = Object.prototype.hasOwnProperty, sq1 = (A, B) => rq1(A, "name", {
        value: B,
        configurable: !0
    }), UI4 = (A, B) => {
        for (var Q in B) rq1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, wI4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of zI4(B))
                if (!EI4.call(A, D) && D !== Q) rq1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = HI4(B, D)) || Z.enumerable
                })
        }
        return A
    }, $I4 = (A) => wI4(rq1({}, "__esModule", {
        value: !0
    }), A), z02 = {};
    UI4(z02, {
        getHostHeaderPlugin: () => NI4,
        hostHeaderMiddleware: () => U02,
        hostHeaderMiddlewareOptions: () => w02,
        resolveHostHeaderConfig: () => E02
    });
    $02.exports = $I4(z02);
    var qI4 = tJ();

    function E02(A) {
        return A
    }
    sq1(E02, "resolveHostHeaderConfig");
    var U02 = sq1((A) => (B) => async (Q) => {
            if (!qI4.HttpRequest.isInstance(Q.request)) return B(Q);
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
        w02 = {
            name: "hostHeaderMiddleware",
            step: "build",
            priority: "low",
            tags: ["HOST"],
            override: !0
        },
        NI4 = sq1((A) => ({
            applyToStack: sq1((B) => {
                B.add(U02(A), w02)
            }, "applyToStack")
        }), "getHostHeaderPlugin")
});