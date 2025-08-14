var il1 = E((fc0) => {
    Object.defineProperty(fc0, "__esModule", {
        value: !0
    });
    var YV = jQ(),
        kc0 = EA();

    function yc0(A) {
        return A && A.statusCode !== void 0
    }

    function W$9(A) {
        return A && A.error !== void 0
    }

    function J$9(A) {
        YV.captureException(A, {
            mechanism: {
                type: "hapi",
                handled: !1,
                data: {
                    function: "hapiErrorPlugin"
                }
            }
        })
    }
    var _c0 = {
            name: "SentryHapiErrorPlugin",
            version: YV.SDK_VERSION,
            register: async function(A) {
                A.events.on("request", (Q, Z) => {
                    let D = YV.getActiveTransaction();
                    if (W$9(Z)) J$9(Z.error);
                    if (D) D.setStatus("internal_error"), D.end()
                })
            }
        },
        xc0 = {
            name: "SentryHapiTracingPlugin",
            version: YV.SDK_VERSION,
            register: async function(A) {
                let B = A;
                B.ext("onPreHandler", (Q, Z) => {
                    let D = YV.continueTrace({
                        sentryTrace: Q.headers["sentry-trace"] || void 0,
                        baggage: Q.headers.baggage || void 0
                    }, (G) => {
                        return YV.startTransaction({
                            ...G,
                            op: "hapi.request",
                            name: Q.route.path,
                            description: `${Q.route.method} ${Q.path}`
                        })
                    });
                    return YV.getCurrentScope().setSpan(D), Z.continue
                }), B.ext("onPreResponse", (Q, Z) => {
                    let D = YV.getActiveTransaction();
                    if (Q.response && yc0(Q.response) && D) {
                        let G = Q.response;
                        G.header("sentry-trace", YV.spanToTraceHeader(D));
                        let F = kc0.dynamicSamplingContextToSentryBaggageHeader(YV.getDynamicSamplingContextFromSpan(D));
                        if (F) G.header("baggage", F)
                    }
                    return Z.continue
                }), B.ext("onPostHandler", (Q, Z) => {
                    let D = YV.getActiveTransaction();
                    if (D) {
                        if (Q.response && yc0(Q.response)) YV.setHttpStatus(D, Q.response.statusCode);
                        D.end()
                    }
                    return Z.continue
                })
            }
        },
        vc0 = "Hapi",
        X$9 = (A = {}) => {
            let B = A.server;
            return {
                name: vc0,
                setupOnce() {
                    if (!B) return;
                    kc0.fill(B, "start", (Q) => {
                        return async function() {
                            return await this.register(xc0), await this.register(_c0), Q.apply(this)
                        }
                    })
                }
            }
        },
        bc0 = YV.defineIntegration(X$9),
        V$9 = YV.convertIntegrationFnToClass(vc0, bc0);
    fc0.Hapi = V$9;
    fc0.hapiErrorPlugin = _c0;
    fc0.hapiIntegration = bc0;
    fc0.hapiTracingPlugin = xc0
});