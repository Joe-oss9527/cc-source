var Pg0 = E((Tg0) => {
    var {
        _optionalChain: eU
    } = EA();
    Object.defineProperty(Tg0, "__esModule", {
        value: !0
    });
    var Dl1 = jQ(),
        FV = EA(),
        BX1 = GV(),
        zX9 = rj();
    class QX1 {
        static __initStatic() {
            this.id = "Express"
        }
        constructor(A = {}) {
            this.name = QX1.id, this._router = A.router || A.app, this._methods = (Array.isArray(A.methods) ? A.methods : []).concat("use")
        }
        setupOnce(A, B) {
            if (!this._router) {
                BX1.DEBUG_BUILD && FV.logger.error("ExpressIntegration is missing an Express instance");
                return
            }
            if (zX9.shouldDisableAutoInstrumentation(B)) {
                BX1.DEBUG_BUILD && FV.logger.log("Express Integration is skipped because of instrumenter configuration.");
                return
            }
            wX9(this._router, this._methods), $X9(this._router)
        }
    }
    QX1.__initStatic();

    function Mg0(A, B) {
        let Q = A.length;
        switch (Q) {
            case 2:
                return function(Z, D) {
                    let G = D.__sentry_transaction;
                    if (G) {
                        let F = G.startChild({
                            description: A.name,
                            op: `middleware.express.${B}`,
                            origin: "auto.middleware.express"
                        });
                        D.once("finish", () => {
                            F.end()
                        })
                    }
                    return A.call(this, Z, D)
                };
            case 3:
                return function(Z, D, G) {
                    let F = D.__sentry_transaction,
                        I = eU([F, "optionalAccess", (Y) => Y.startChild, "call", (Y) => Y({
                            description: A.name,
                            op: `middleware.express.${B}`,
                            origin: "auto.middleware.express"
                        })]);
                    A.call(this, Z, D, function(...Y) {
                        eU([I, "optionalAccess", (W) => W.end, "call", (W) => W()]), G.call(this, ...Y)
                    })
                };
            case 4:
                return function(Z, D, G, F) {
                    let I = G.__sentry_transaction,
                        Y = eU([I, "optionalAccess", (W) => W.startChild, "call", (W) => W({
                            description: A.name,
                            op: `middleware.express.${B}`,
                            origin: "auto.middleware.express"
                        })]);
                    A.call(this, Z, D, G, function(...W) {
                        eU([Y, "optionalAccess", (J) => J.end, "call", (J) => J()]), F.call(this, ...W)
                    })
                };
            default:
                throw new Error(`Express middleware takes 2-4 arguments. Got: ${Q}`)
        }
    }

    function EX9(A, B) {
        return A.map((Q) => {
            if (typeof Q === "function") return Mg0(Q, B);
            if (Array.isArray(Q)) return Q.map((Z) => {
                if (typeof Z === "function") return Mg0(Z, B);
                return Z
            });
            return Q
        })
    }

    function UX9(A, B) {
        let Q = A[B];
        return A[B] = function(...Z) {
            return Q.call(this, ...EX9(Z, B))
        }, A
    }

    function wX9(A, B = []) {
        B.forEach((Q) => UX9(A, Q))
    }

    function $X9(A) {
        let B = "settings" in A;
        if (B && A._router === void 0 && A.lazyrouter) A.lazyrouter();
        let Q = B ? A._router : A;
        if (!Q) {
            BX1.DEBUG_BUILD && FV.logger.debug("Cannot instrument router for URL Parameterization (did not find a valid router)."), BX1.DEBUG_BUILD && FV.logger.debug("Routing instrumentation is currently only supported in Express 4.");
            return
        }
        let Z = Object.getPrototypeOf(Q),
            D = Z.process_params;
        Z.process_params = function G(F, I, Y, W, J) {
            if (!Y._reconstructedRoute) Y._reconstructedRoute = "";
            let {
                layerRoutePath: X,
                isRegex: V,
                isArray: K,
                numExtraSegments: C
            } = qX9(F);
            if (X || V || K) Y._hasParameters = !0;
            let H;
            if (X) H = X;
            else H = Og0(Y.originalUrl, Y._reconstructedRoute, F.path) || "";
            let z = H.split("/").filter((N) => N.length > 0 && (V || K || !N.includes("*"))).join("/");
            if (z && z.length > 0) Y._reconstructedRoute += `/${z}${V?"/":""}`;
            let $ = FV.getNumberOfUrlSegments(FV.stripUrlQueryAndFragment(Y.originalUrl || "")) + C,
                L = FV.getNumberOfUrlSegments(Y._reconstructedRoute);
            if ($ === L) {
                if (!Y._hasParameters) {
                    if (Y._reconstructedRoute !== Y.originalUrl) Y._reconstructedRoute = Y.originalUrl ? FV.stripUrlQueryAndFragment(Y.originalUrl) : Y.originalUrl
                }
                let N = W.__sentry_transaction,
                    R = N && Dl1.spanToJSON(N).data || {};
                if (N && R[Dl1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] !== "custom") {
                    let O = Y._reconstructedRoute || "/",
                        [P, j] = FV.extractPathForTransaction(Y, {
                            path: !0,
                            method: !0,
                            customRoute: O
                        });
                    N.updateName(P), N.setAttribute(Dl1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, j)
                }
            }
            return D.call(this, F, I, Y, W, J)
        }
    }
    var Rg0 = (A, B, Q) => {
        if (!A || !B || !Q || Object.keys(Q).length === 0 || eU([Q, "access", (W) => W[0], "optionalAccess", (W) => W.offset]) === void 0 || eU([Q, "access", (W) => W[0], "optionalAccess", (W) => W.offset]) === null) return;
        let Z = Q.sort((W, J) => W.offset - J.offset),
            G = new RegExp(B, `${B.flags}d`).exec(A);
        if (!G || !G.indices) return;
        let [, ...F] = G.indices;
        if (F.length !== Z.length) return;
        let I = A,
            Y = 0;
        return F.forEach((W, J) => {
            if (W) {
                let [X, V] = W, K = I.substring(0, X - Y), C = `:${Z[J].name}`, H = I.substring(V - Y);
                I = K + C + H, Y = Y + (V - X - C.length)
            }
        }), I
    };

    function qX9(A) {
        let B = eU([A, "access", (F) => F.route, "optionalAccess", (F) => F.path]),
            Q = FV.isRegExp(B),
            Z = Array.isArray(B);
        if (!B) {
            let [F] = FV.GLOBAL_OBJ.process.versions.node.split(".").map(Number);
            if (F >= 16) B = Rg0(A.path, A.regexp, A.keys)
        }
        if (!B) return {
            isRegex: Q,
            isArray: Z,
            numExtraSegments: 0
        };
        let D = Z ? Math.max(NX9(B) - FV.getNumberOfUrlSegments(A.path || ""), 0) : 0;
        return {
            layerRoutePath: LX9(Z, B),
            isRegex: Q,
            isArray: Z,
            numExtraSegments: D
        }
    }

    function NX9(A) {
        return A.reduce((B, Q) => {
            return B + FV.getNumberOfUrlSegments(Q.toString())
        }, 0)
    }

    function LX9(A, B) {
        if (A) return B.map((Q) => Q.toString()).join(",");
        return B && B.toString()
    }

    function Og0(A, B, Q) {
        let Z = FV.stripUrlQueryAndFragment(A || ""),
            D = eU([Z, "optionalAccess", (Y) => Y.split, "call", (Y) => Y("/"), "access", (Y) => Y.filter, "call", (Y) => Y((W) => !!W)]),
            G = 0,
            F = eU([B, "optionalAccess", (Y) => Y.split, "call", (Y) => Y("/"), "access", (Y) => Y.filter, "call", (Y) => Y((W) => !!W), "access", (Y) => Y.length]) || 0;
        return eU([Q, "optionalAccess", (Y) => Y.split, "call", (Y) => Y("/"), "access", (Y) => Y.filter, "call", (Y) => Y((W) => {
            if (eU([D, "optionalAccess", (J) => J[F + G]]) === W) return G += 1, !0;
            return !1
        }), "access", (Y) => Y.join, "call", (Y) => Y("/")])
    }
    Tg0.Express = QX1;
    Tg0.extractOriginalRoute = Rg0;
    Tg0.preventDuplicateSegments = Og0
});