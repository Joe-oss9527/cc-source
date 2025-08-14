var A91 = E((go8, bt0) => {
    var {
        defineProperty: XK1,
        getOwnPropertyDescriptor: Av9,
        getOwnPropertyNames: Bv9
    } = Object, Qv9 = Object.prototype.hasOwnProperty, JK1 = (A, B) => XK1(A, "name", {
        value: B,
        configurable: !0
    }), Zv9 = (A, B) => {
        for (var Q in B) XK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Dv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Bv9(B))
                if (!Qv9.call(A, D) && D !== Q) XK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Av9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Gv9 = (A) => Dv9(XK1({}, "__esModule", {
        value: !0
    }), A), kt0 = {};
    Zv9(kt0, {
        getHostHeaderPlugin: () => Iv9,
        hostHeaderMiddleware: () => xt0,
        hostHeaderMiddlewareOptions: () => vt0,
        resolveHostHeaderConfig: () => _t0
    });
    bt0.exports = Gv9(kt0);
    var Fv9 = VV();

    function _t0(A) {
        return A
    }
    JK1(_t0, "resolveHostHeaderConfig");
    var xt0 = JK1((A) => (B) => async (Q) => {
            if (!Fv9.HttpRequest.isInstance(Q.request)) return B(Q);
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
        vt0 = {
            name: "hostHeaderMiddleware",
            step: "build",
            priority: "low",
            tags: ["HOST"],
            override: !0
        },
        Iv9 = JK1((A) => ({
            applyToStack: JK1((B) => {
                B.add(xt0(A), vt0)
            }, "applyToStack")
        }), "getHostHeaderPlugin")
});