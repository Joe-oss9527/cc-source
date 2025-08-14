var jc0 = E((Sc0) => {
    var {
        _optionalChain: cX1
    } = EA();
    Object.defineProperty(Sc0, "__esModule", {
        value: !0
    });
    var GI = jQ(),
        ol = EA(),
        aw9 = XB1(),
        lX1 = ml1(),
        sw9 = pl1(),
        Pc0 = Tc0();

    function rw9() {
        return function A(B, Q, Z) {
            let D = cX1([GI.getClient, "call", (J) => J(), "optionalAccess", (J) => J.getOptions, "call", (J) => J()]);
            if (!D || D.instrumenter !== "sentry" || cX1([B, "access", (J) => J.method, "optionalAccess", (J) => J.toUpperCase, "call", (J) => J()]) === "OPTIONS" || cX1([B, "access", (J) => J.method, "optionalAccess", (J) => J.toUpperCase, "call", (J) => J()]) === "HEAD") return Z();
            let G = B.headers && ol.isString(B.headers["sentry-trace"]) ? B.headers["sentry-trace"] : void 0,
                F = cX1([B, "access", (J) => J.headers, "optionalAccess", (J) => J.baggage]);
            if (!GI.hasTracingEnabled(D)) return Z();
            let [I, Y] = ol.extractPathForTransaction(B, {
                path: !0,
                method: !0
            }), W = GI.continueTrace({
                sentryTrace: G,
                baggage: F
            }, (J) => GI.startTransaction({
                name: I,
                op: "http.server",
                origin: "auto.http.node.tracingHandler",
                ...J,
                data: {
                    [GI.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: Y
                },
                metadata: {
                    ...J.metadata,
                    request: B
                }
            }, {
                request: ol.extractRequestData(B)
            }));
            GI.getCurrentScope().setSpan(W), Q.__sentry_transaction = W, Q.once("finish", () => {
                setImmediate(() => {
                    ol.addRequestDataToTransaction(W, B), GI.setHttpStatus(W, Q.statusCode), W.end()
                })
            }), Z()
        }
    }

    function ow9(A = {}) {
        let B;
        if ("include" in A) B = {
            include: A.include
        };
        else {
            let {
                ip: Q,
                request: Z,
                transaction: D,
                user: G
            } = A;
            if (Q || Z || D || G) B = {
                include: ol.dropUndefinedKeys({
                    ip: Q,
                    request: Z,
                    transaction: D,
                    user: G
                })
            }
        }
        return B
    }

    function tw9(A) {
        let B = ow9(A),
            Q = GI.getClient();
        if (Q && lX1.isAutoSessionTrackingEnabled(Q)) {
            Q.initSessionFlusher();
            let Z = GI.getCurrentScope();
            if (Z.getSession()) Z.setSession()
        }
        return function Z(D, G, F) {
            if (A && A.flushTimeout && A.flushTimeout > 0) {
                let I = G.end;
                G.end = function(Y, W, J) {
                    GI.flush(A.flushTimeout).then(() => {
                        I.call(this, Y, W, J)
                    }).then(null, (X) => {
                        aw9.DEBUG_BUILD && ol.logger.error(X), I.call(this, Y, W, J)
                    })
                }
            }
            GI.runWithAsyncContext(() => {
                let I = GI.getCurrentScope();
                I.setSDKProcessingMetadata({
                    request: D,
                    requestDataOptionsFromExpressHandler: B
                });
                let Y = GI.getClient();
                if (lX1.isAutoSessionTrackingEnabled(Y)) I.setRequestSession({
                    status: "ok"
                });
                G.once("finish", () => {
                    let W = GI.getClient();
                    if (lX1.isAutoSessionTrackingEnabled(W)) setImmediate(() => {
                        if (W && W._captureRequestSession) W._captureRequestSession()
                    })
                }), F()
            })
        }
    }

    function ew9(A) {
        let B = A.status || A.statusCode || A.status_code || A.output && A.output.statusCode;
        return B ? parseInt(B, 10) : 500
    }

    function A$9(A) {
        return ew9(A) >= 500
    }

    function B$9(A) {
        return function B(Q, Z, D, G) {
            if ((A && A.shouldHandleError || A$9)(Q)) {
                GI.withScope((I) => {
                    I.setSDKProcessingMetadata({
                        request: Z
                    });
                    let Y = D.__sentry_transaction;
                    if (Y && !GI.getActiveSpan()) I.setSpan(Y);
                    let W = GI.getClient();
                    if (W && lX1.isAutoSessionTrackingEnabled(W)) {
                        if (W._sessionFlusher !== void 0) {
                            let V = I.getRequestSession();
                            if (V && V.status !== void 0) V.status = "crashed"
                        }
                    }
                    let J = GI.captureException(Q, {
                        mechanism: {
                            type: "middleware",
                            handled: !1
                        }
                    });
                    D.sentry = J, G(Q)
                });
                return
            }
            G(Q)
        }
    }
    var Q$9 = sw9.trpcMiddleware;
    Sc0.extractRequestData = Pc0.extractRequestData;
    Sc0.parseRequest = Pc0.parseRequest;
    Sc0.errorHandler = B$9;
    Sc0.requestHandler = tw9;
    Sc0.tracingHandler = rw9;
    Sc0.trpcMiddleware = Q$9
});