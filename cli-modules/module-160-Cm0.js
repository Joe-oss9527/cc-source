var Cm0 = E((Km0) => {
    Object.defineProperty(Km0, "__esModule", {
        value: !0
    });
    var cD = jQ(),
        aH = EA(),
        Ay = GV(),
        gC9 = Jl1(),
        Im0 = pl(),
        IB1 = Ul1(),
        Wm0 = UX1(),
        dK = uK(),
        Jm0 = "BrowserTracing",
        uC9 = {
            ...cD.TRACING_DEFAULTS,
            instrumentNavigation: !0,
            instrumentPageLoad: !0,
            markBackgroundSpan: !0,
            enableLongTask: !0,
            enableInp: !1,
            interactionsSampleRate: 1,
            _experiments: {},
            ...Wm0.defaultRequestInstrumentationOptions
        },
        mC9 = (A = {}) => {
            let B = Ay.DEBUG_BUILD ? !!(A.tracePropagationTargets || A.tracingOrigins) : !1;
            if (cD.addTracingExtensions(), !A.tracePropagationTargets && A.tracingOrigins) A.tracePropagationTargets = A.tracingOrigins;
            let Q = {
                    ...uC9,
                    ...A
                },
                Z = IB1.startTrackingWebVitals(),
                D = {};
            if (Q.enableInp) IB1.startTrackingINP(D, Q.interactionsSampleRate);
            if (Q.enableLongTask) IB1.startTrackingLongTasks();
            if (Q._experiments.enableInteractions) IB1.startTrackingInteractions();
            let G = {
                name: void 0,
                context: void 0
            };

            function F(I) {
                let Y = cD.getCurrentHub(),
                    {
                        beforeStartSpan: W,
                        idleTimeout: J,
                        finalTimeout: X,
                        heartbeatInterval: V
                    } = Q,
                    K = I.op === "pageload",
                    C;
                if (K) {
                    let L = K ? Nl1("sentry-trace") : "",
                        N = K ? Nl1("baggage") : void 0,
                        {
                            traceId: R,
                            dsc: O,
                            parentSpanId: P,
                            sampled: j
                        } = aH.propagationContextFromHeaders(L, N);
                    C = {
                        traceId: R,
                        parentSpanId: P,
                        parentSampled: j,
                        ...I,
                        metadata: {
                            ...I.metadata,
                            dynamicSamplingContext: O
                        },
                        trimEnd: !0
                    }
                } else C = {
                    trimEnd: !0,
                    ...I
                };
                let H = W ? W(C) : C;
                if (H.metadata = H.name !== C.name ? {
                        ...H.metadata,
                        source: "custom"
                    } : H.metadata, G.name = H.name, G.context = H, H.sampled === !1) Ay.DEBUG_BUILD && aH.logger.log(`[Tracing] Will not send ${H.op} transaction because of beforeNavigate.`);
                Ay.DEBUG_BUILD && aH.logger.log(`[Tracing] Starting ${H.op} transaction on scope`);
                let {
                    location: z
                } = dK.WINDOW, $ = cD.startIdleTransaction(Y, H, J, X, !0, {
                    location: z
                }, V, K);
                if (K && dK.WINDOW.document) {
                    if (dK.WINDOW.document.addEventListener("readystatechange", () => {
                            if (["interactive", "complete"].includes(dK.WINDOW.document.readyState)) $.sendAutoFinishSignal()
                        }), ["interactive", "complete"].includes(dK.WINDOW.document.readyState)) $.sendAutoFinishSignal()
                }
                return $.registerBeforeFinishCallback((L) => {
                    Z(), IB1.addPerformanceEntries(L)
                }), $
            }
            return {
                name: Jm0,
                setupOnce: () => {},
                afterAllSetup(I) {
                    let Y = I.getOptions(),
                        {
                            markBackgroundSpan: W,
                            traceFetch: J,
                            traceXHR: X,
                            shouldCreateSpanForRequest: V,
                            enableHTTPTimings: K,
                            _experiments: C
                        } = Q,
                        H = Y && Y.tracePropagationTargets,
                        z = H || Q.tracePropagationTargets;
                    if (Ay.DEBUG_BUILD && B && H) aH.logger.warn("[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used.");
                    let $, L = dK.WINDOW.location && dK.WINDOW.location.href;
                    if (I.on) I.on("startNavigationSpan", (N) => {
                        if ($) Ay.DEBUG_BUILD && aH.logger.log(`[Tracing] Finishing current transaction with op: ${cD.spanToJSON($).op}`), $.end();
                        $ = F({
                            op: "navigation",
                            ...N
                        })
                    }), I.on("startPageLoadSpan", (N) => {
                        if ($) Ay.DEBUG_BUILD && aH.logger.log(`[Tracing] Finishing current transaction with op: ${cD.spanToJSON($).op}`), $.end();
                        $ = F({
                            op: "pageload",
                            ...N
                        })
                    });
                    if (Q.instrumentPageLoad && I.emit && dK.WINDOW.location) {
                        let N = {
                            name: dK.WINDOW.location.pathname,
                            startTimestamp: aH.browserPerformanceTimeOrigin ? aH.browserPerformanceTimeOrigin / 1000 : void 0,
                            origin: "auto.pageload.browser",
                            attributes: {
                                [cD.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url"
                            }
                        };
                        Xm0(I, N)
                    }
                    if (Q.instrumentNavigation && I.emit && dK.WINDOW.location) aH.addHistoryInstrumentationHandler(({
                        to: N,
                        from: R
                    }) => {
                        if (R === void 0 && L && L.indexOf(N) !== -1) {
                            L = void 0;
                            return
                        }
                        if (R !== N) {
                            L = void 0;
                            let O = {
                                name: dK.WINDOW.location.pathname,
                                origin: "auto.navigation.browser",
                                attributes: {
                                    [cD.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url"
                                }
                            };
                            Vm0(I, O)
                        }
                    });
                    if (W) gC9.registerBackgroundTabDetection();
                    if (C.enableInteractions) dC9(Q, G);
                    if (Q.enableInp) lC9(D, G);
                    Wm0.instrumentOutgoingRequests({
                        traceFetch: J,
                        traceXHR: X,
                        tracePropagationTargets: z,
                        shouldCreateSpanForRequest: V,
                        enableHTTPTimings: K
                    })
                },
                options: Q
            }
        };

    function Xm0(A, B) {
        if (!A.emit) return;
        A.emit("startPageLoadSpan", B);
        let Q = cD.getActiveSpan();
        return (Q && cD.spanToJSON(Q).op) === "pageload" ? Q : void 0
    }

    function Vm0(A, B) {
        if (!A.emit) return;
        A.emit("startNavigationSpan", B);
        let Q = cD.getActiveSpan();
        return (Q && cD.spanToJSON(Q).op) === "navigation" ? Q : void 0
    }

    function Nl1(A) {
        let B = aH.getDomElement(`meta[name=${A}]`);
        return B ? B.getAttribute("content") : void 0
    }

    function dC9(A, B) {
        let Q, Z = () => {
            let {
                idleTimeout: D,
                finalTimeout: G,
                heartbeatInterval: F
            } = A, I = "ui.action.click", Y = cD.getActiveTransaction();
            if (Y && Y.op && ["navigation", "pageload"].includes(Y.op)) {
                Ay.DEBUG_BUILD && aH.logger.warn("[Tracing] Did not create ui.action.click transaction because a pageload or navigation transaction is in progress.");
                return
            }
            if (Q) Q.setFinishReason("interactionInterrupted"), Q.end(), Q = void 0;
            if (!B.name) {
                Ay.DEBUG_BUILD && aH.logger.warn("[Tracing] Did not create ui.action.click transaction because _latestRouteName is missing.");
                return
            }
            let {
                location: W
            } = dK.WINDOW, J = {
                name: B.name,
                op: "ui.action.click",
                trimEnd: !0,
                data: {
                    [cD.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: B.context ? pC9(B.context) : "url"
                }
            };
            Q = cD.startIdleTransaction(cD.getCurrentHub(), J, D, G, !0, {
                location: W
            }, F)
        };
        ["click"].forEach((D) => {
            if (dK.WINDOW.document) addEventListener(D, Z, {
                once: !1,
                capture: !0
            })
        })
    }

    function cC9(A) {
        return "duration" in A
    }
    var Ym0 = 10;

    function lC9(A, B) {
        let Q = ({
            entries: Z
        }) => {
            let D = cD.getClient(),
                G = D !== void 0 && D.getIntegrationByName !== void 0 ? D.getIntegrationByName("Replay") : void 0,
                F = G !== void 0 ? G.getReplayId() : void 0,
                I = cD.getActiveTransaction(),
                Y = cD.getCurrentScope(),
                W = Y !== void 0 ? Y.getUser() : void 0;
            Z.forEach((J) => {
                if (cC9(J)) {
                    let X = J.interactionId;
                    if (X === void 0) return;
                    let V = A[X],
                        K = J.duration,
                        C = J.startTime,
                        H = Object.keys(A),
                        z = H.length > 0 ? H.reduce(($, L) => {
                            return A[$].duration < A[L].duration ? $ : L
                        }) : void 0;
                    if (J.entryType === "first-input") {
                        if (H.map((L) => A[L]).some((L) => {
                                return L.duration === K && L.startTime === C
                            })) return
                    }
                    if (!X) return;
                    if (V) V.duration = Math.max(V.duration, K);
                    else if (H.length < Ym0 || z === void 0 || K > A[z].duration) {
                        let {
                            name: $,
                            context: L
                        } = B;
                        if ($ && L) {
                            if (z && Object.keys(A).length >= Ym0) delete A[z];
                            A[X] = {
                                routeName: $,
                                duration: K,
                                parentContext: L,
                                user: W,
                                activeTransaction: I,
                                replayId: F,
                                startTime: C
                            }
                        }
                    }
                }
            })
        };
        Im0.addPerformanceInstrumentationHandler("event", Q), Im0.addPerformanceInstrumentationHandler("first-input", Q)
    }

    function pC9(A) {
        let B = A.attributes && A.attributes[cD.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
            Q = A.data && A.data[cD.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
            Z = A.metadata && A.metadata.source;
        return B || Q || Z
    }
    Km0.BROWSER_TRACING_INTEGRATION_ID = Jm0;
    Km0.browserTracingIntegration = mC9;
    Km0.getMetaContent = Nl1;
    Km0.startBrowserTracingNavigationSpan = Vm0;
    Km0.startBrowserTracingPageLoadSpan = Xm0
});