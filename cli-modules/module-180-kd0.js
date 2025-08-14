var kd0 = E((yd0) => {
    var {
        _optionalChain: WD
    } = EA();
    Object.defineProperty(yd0, "__esModule", {
        value: !0
    });
    var vl1 = jQ(),
        PX1 = EA(),
        nE9 = gf(),
        SX1 = Td0();

    function bl1(A) {
        let B = [],
            Q = !1;

        function Z(F) {
            if (B = [], Q) return;
            Q = !0, A(F)
        }
        B.push(Z);

        function D(F) {
            B.push(F)
        }

        function G(F) {
            let I = B.pop() || Z;
            try {
                I(F)
            } catch (Y) {
                Z(F)
            }
        }
        return {
            add: D,
            next: G
        }
    }
    class Pd0 {
        constructor() {
            let {
                Session: A
            } = W1("inspector");
            this._session = new A
        }
        configureAndConnect(A, B) {
            this._session.connect(), this._session.on("Debugger.paused", (Q) => {
                A(Q, () => {
                    this._session.post("Debugger.resume")
                })
            }), this._session.post("Debugger.enable"), this._session.post("Debugger.setPauseOnExceptions", {
                state: B ? "all" : "uncaught"
            })
        }
        setPauseOnExceptions(A) {
            this._session.post("Debugger.setPauseOnExceptions", {
                state: A ? "all" : "uncaught"
            })
        }
        getLocalVariables(A, B) {
            this._getProperties(A, (Q) => {
                let {
                    add: Z,
                    next: D
                } = bl1(B);
                for (let G of Q)
                    if (WD([G, "optionalAccess", (F) => F.value, "optionalAccess", (F) => F.objectId]) && WD([G, "optionalAccess", (F) => F.value, "access", (F) => F.className]) === "Array") {
                        let F = G.value.objectId;
                        Z((I) => this._unrollArray(F, G.name, I, D))
                    } else if (WD([G, "optionalAccess", (F) => F.value, "optionalAccess", (F) => F.objectId]) && WD([G, "optionalAccess", (F) => F.value, "optionalAccess", (F) => F.className]) === "Object") {
                    let F = G.value.objectId;
                    Z((I) => this._unrollObject(F, G.name, I, D))
                } else if (WD([G, "optionalAccess", (F) => F.value, "optionalAccess", (F) => F.value]) != null || WD([G, "optionalAccess", (F) => F.value, "optionalAccess", (F) => F.description]) != null) Z((F) => this._unrollOther(G, F, D));
                D({})
            })
        }
        _getProperties(A, B) {
            this._session.post("Runtime.getProperties", {
                objectId: A,
                ownProperties: !0
            }, (Q, Z) => {
                if (Q) B([]);
                else B(Z.result)
            })
        }
        _unrollArray(A, B, Q, Z) {
            this._getProperties(A, (D) => {
                Q[B] = D.filter((G) => G.name !== "length" && !isNaN(parseInt(G.name, 10))).sort((G, F) => parseInt(G.name, 10) - parseInt(F.name, 10)).map((G) => WD([G, "optionalAccess", (F) => F.value, "optionalAccess", (F) => F.value])), Z(Q)
            })
        }
        _unrollObject(A, B, Q, Z) {
            this._getProperties(A, (D) => {
                Q[B] = D.map((G) => [G.name, WD([G, "optionalAccess", (F) => F.value, "optionalAccess", (F) => F.value])]).reduce((G, [F, I]) => {
                    return G[F] = I, G
                }, {}), Z(Q)
            })
        }
        _unrollOther(A, B, Q) {
            if (WD([A, "optionalAccess", (Z) => Z.value, "optionalAccess", (Z) => Z.value]) != null) B[A.name] = A.value.value;
            else if (WD([A, "optionalAccess", (Z) => Z.value, "optionalAccess", (Z) => Z.description]) != null && WD([A, "optionalAccess", (Z) => Z.value, "optionalAccess", (Z) => Z.type]) !== "function") B[A.name] = `<${A.value.description}>`;
            Q(B)
        }
    }

    function aE9() {
        try {
            return new Pd0
        } catch (A) {
            return
        }
    }
    var Sd0 = "LocalVariables",
        sE9 = (A = {}, B = aE9()) => {
            let Q = new PX1.LRUMap(20),
                Z, D = !1;

            function G(Y, {
                params: {
                    reason: W,
                    data: J,
                    callFrames: X
                }
            }, V) {
                if (W !== "exception" && W !== "promiseRejection") {
                    V();
                    return
                }
                WD([Z, "optionalCall", (z) => z()]);
                let K = SX1.hashFromStack(Y, WD([J, "optionalAccess", (z) => z.description]));
                if (K == null) {
                    V();
                    return
                }
                let {
                    add: C,
                    next: H
                } = bl1((z) => {
                    Q.set(K, z), V()
                });
                for (let z = 0; z < Math.min(X.length, 5); z++) {
                    let {
                        scopeChain: $,
                        functionName: L,
                        this: N
                    } = X[z], R = $.find((P) => P.type === "local"), O = N.className === "global" || !N.className ? L : `${N.className}.${L}`;
                    if (WD([R, "optionalAccess", (P) => P.object, "access", (P) => P.objectId]) === void 0) C((P) => {
                        P[z] = {
                            function: O
                        }, H(P)
                    });
                    else {
                        let P = R.object.objectId;
                        C((j) => WD([B, "optionalAccess", (b) => b.getLocalVariables, "call", (b) => b(P, (y) => {
                            j[z] = {
                                function: O,
                                vars: y
                            }, H(j)
                        })]))
                    }
                }
                H([])
            }

            function F(Y) {
                let W = SX1.hashFrames(WD([Y, "optionalAccess", (V) => V.stacktrace, "optionalAccess", (V) => V.frames]));
                if (W === void 0) return;
                let J = Q.remove(W);
                if (J === void 0) return;
                let X = (WD([Y, "access", (V) => V.stacktrace, "optionalAccess", (V) => V.frames]) || []).filter((V) => V.function !== "new Promise");
                for (let V = 0; V < X.length; V++) {
                    let K = X.length - V - 1;
                    if (!X[K] || !J[V]) break;
                    if (J[V].vars === void 0 || X[K].in_app === !1 || !SX1.functionNamesMatch(X[K].function, J[V].function)) continue;
                    X[K].vars = J[V].vars
                }
            }

            function I(Y) {
                for (let W of WD([Y, "optionalAccess", (J) => J.exception, "optionalAccess", (J) => J.values]) || []) F(W);
                return Y
            }
            return {
                name: Sd0,
                setupOnce() {
                    let Y = vl1.getClient(),
                        W = WD([Y, "optionalAccess", (J) => J.getOptions, "call", (J) => J()]);
                    if (B && WD([W, "optionalAccess", (J) => J.includeLocalVariables])) {
                        if (nE9.NODE_VERSION.major < 18) {
                            PX1.logger.log("The `LocalVariables` integration is only supported on Node >= v18.");
                            return
                        }
                        let X = A.captureAllExceptions !== !1;
                        if (B.configureAndConnect((V, K) => G(W.stackParser, V, K), X), X) {
                            let V = A.maxExceptionsPerSecond || 50;
                            Z = SX1.createRateLimiter(V, () => {
                                PX1.logger.log("Local variables rate-limit lifted."), WD([B, "optionalAccess", (K) => K.setPauseOnExceptions, "call", (K) => K(!0)])
                            }, (K) => {
                                PX1.logger.log(`Local variables rate-limit exceeded. Disabling capturing of caught exceptions for ${K} seconds.`), WD([B, "optionalAccess", (C) => C.setPauseOnExceptions, "call", (C) => C(!1)])
                            })
                        }
                        D = !0
                    }
                },
                processEvent(Y) {
                    if (D) return I(Y);
                    return Y
                },
                _getCachedFramesCount() {
                    return Q.size
                },
                _getFirstCachedFrame() {
                    return Q.values()[0]
                }
            }
        },
        jd0 = vl1.defineIntegration(sE9),
        rE9 = vl1.convertIntegrationFnToClass(Sd0, jd0);
    yd0.LocalVariablesSync = rE9;
    yd0.createCallbackList = bl1;
    yd0.localVariablesSyncIntegration = jd0
});