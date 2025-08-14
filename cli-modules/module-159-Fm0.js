var Fm0 = E((Gm0) => {
    Object.defineProperty(Gm0, "__esModule", {
        value: !0
    });
    var Qw = jQ(),
        wO = EA(),
        ej = GV(),
        yC9 = Jl1(),
        Am0 = pl(),
        FB1 = Ul1(),
        Qm0 = UX1(),
        kC9 = eu0(),
        hf = uK(),
        Zm0 = "BrowserTracing",
        _C9 = {
            ...Qw.TRACING_DEFAULTS,
            markBackgroundTransactions: !0,
            routingInstrumentation: kC9.instrumentRoutingWithDefaults,
            startTransactionOnLocationChange: !0,
            startTransactionOnPageLoad: !0,
            enableLongTask: !0,
            enableInp: !1,
            interactionsSampleRate: 1,
            _experiments: {},
            ...Qm0.defaultRequestInstrumentationOptions
        },
        Bm0 = 10;
    class Dm0 {
        constructor(A) {
            if (this.name = Zm0, this._hasSetTracePropagationTargets = !1, Qw.addTracingExtensions(), ej.DEBUG_BUILD) this._hasSetTracePropagationTargets = !!(A && (A.tracePropagationTargets || A.tracingOrigins));
            if (this.options = {
                    ..._C9,
                    ...A
                }, this.options._experiments.enableLongTask !== void 0) this.options.enableLongTask = this.options._experiments.enableLongTask;
            if (A && !A.tracePropagationTargets && A.tracingOrigins) this.options.tracePropagationTargets = A.tracingOrigins;
            if (this._collectWebVitals = FB1.startTrackingWebVitals(), this._interactionIdToRouteNameMapping = {}, this.options.enableInp) FB1.startTrackingINP(this._interactionIdToRouteNameMapping, this.options.interactionsSampleRate);
            if (this.options.enableLongTask) FB1.startTrackingLongTasks();
            if (this.options._experiments.enableInteractions) FB1.startTrackingInteractions();
            this._latestRoute = {
                name: void 0,
                context: void 0
            }
        }
        setupOnce(A, B) {
            this._getCurrentHub = B;
            let Z = B().getClient(),
                D = Z && Z.getOptions(),
                {
                    routingInstrumentation: G,
                    startTransactionOnLocationChange: F,
                    startTransactionOnPageLoad: I,
                    markBackgroundTransactions: Y,
                    traceFetch: W,
                    traceXHR: J,
                    shouldCreateSpanForRequest: X,
                    enableHTTPTimings: V,
                    _experiments: K
                } = this.options,
                C = D && D.tracePropagationTargets,
                H = C || this.options.tracePropagationTargets;
            if (ej.DEBUG_BUILD && this._hasSetTracePropagationTargets && C) wO.logger.warn("[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used.");
            if (G((z) => {
                    let $ = this._createRouteTransaction(z);
                    return this.options._experiments.onStartRouteTransaction && this.options._experiments.onStartRouteTransaction($, z, B), $
                }, I, F), Y) yC9.registerBackgroundTabDetection();
            if (K.enableInteractions) this._registerInteractionListener();
            if (this.options.enableInp) this._registerInpInteractionListener();
            Qm0.instrumentOutgoingRequests({
                traceFetch: W,
                traceXHR: J,
                tracePropagationTargets: H,
                shouldCreateSpanForRequest: X,
                enableHTTPTimings: V
            })
        }
        _createRouteTransaction(A) {
            if (!this._getCurrentHub) {
                ej.DEBUG_BUILD && wO.logger.warn(`[Tracing] Did not create ${A.op} transaction because _getCurrentHub is invalid.`);
                return
            }
            let B = this._getCurrentHub(),
                {
                    beforeNavigate: Q,
                    idleTimeout: Z,
                    finalTimeout: D,
                    heartbeatInterval: G
                } = this.options,
                F = A.op === "pageload",
                I;
            if (F) {
                let V = F ? ql1("sentry-trace") : "",
                    K = F ? ql1("baggage") : void 0,
                    {
                        traceId: C,
                        dsc: H,
                        parentSpanId: z,
                        sampled: $
                    } = wO.propagationContextFromHeaders(V, K);
                I = {
                    traceId: C,
                    parentSpanId: z,
                    parentSampled: $,
                    ...A,
                    metadata: {
                        ...A.metadata,
                        dynamicSamplingContext: H
                    },
                    trimEnd: !0
                }
            } else I = {
                trimEnd: !0,
                ...A
            };
            let Y = typeof Q === "function" ? Q(I) : I,
                W = Y === void 0 ? {
                    ...I,
                    sampled: !1
                } : Y;
            if (W.metadata = W.name !== I.name ? {
                    ...W.metadata,
                    source: "custom"
                } : W.metadata, this._latestRoute.name = W.name, this._latestRoute.context = W, W.sampled === !1) ej.DEBUG_BUILD && wO.logger.log(`[Tracing] Will not send ${W.op} transaction because of beforeNavigate.`);
            ej.DEBUG_BUILD && wO.logger.log(`[Tracing] Starting ${W.op} transaction on scope`);
            let {
                location: J
            } = hf.WINDOW, X = Qw.startIdleTransaction(B, W, Z, D, !0, {
                location: J
            }, G, F);
            if (F) {
                if (hf.WINDOW.document) {
                    if (hf.WINDOW.document.addEventListener("readystatechange", () => {
                            if (["interactive", "complete"].includes(hf.WINDOW.document.readyState)) X.sendAutoFinishSignal()
                        }), ["interactive", "complete"].includes(hf.WINDOW.document.readyState)) X.sendAutoFinishSignal()
                }
            }
            return X.registerBeforeFinishCallback((V) => {
                this._collectWebVitals(), FB1.addPerformanceEntries(V)
            }), X
        }
        _registerInteractionListener() {
            let A, B = () => {
                let {
                    idleTimeout: Q,
                    finalTimeout: Z,
                    heartbeatInterval: D
                } = this.options, G = "ui.action.click", F = Qw.getActiveTransaction();
                if (F && F.op && ["navigation", "pageload"].includes(F.op)) {
                    ej.DEBUG_BUILD && wO.logger.warn("[Tracing] Did not create ui.action.click transaction because a pageload or navigation transaction is in progress.");
                    return
                }
                if (A) A.setFinishReason("interactionInterrupted"), A.end(), A = void 0;
                if (!this._getCurrentHub) {
                    ej.DEBUG_BUILD && wO.logger.warn("[Tracing] Did not create ui.action.click transaction because _getCurrentHub is invalid.");
                    return
                }
                if (!this._latestRoute.name) {
                    ej.DEBUG_BUILD && wO.logger.warn("[Tracing] Did not create ui.action.click transaction because _latestRouteName is missing.");
                    return
                }
                let I = this._getCurrentHub(),
                    {
                        location: Y
                    } = hf.WINDOW,
                    W = {
                        name: this._latestRoute.name,
                        op: "ui.action.click",
                        trimEnd: !0,
                        data: {
                            [Qw.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: this._latestRoute.context ? xC9(this._latestRoute.context) : "url"
                        }
                    };
                A = Qw.startIdleTransaction(I, W, Q, Z, !0, {
                    location: Y
                }, D)
            };
            ["click"].forEach((Q) => {
                if (hf.WINDOW.document) addEventListener(Q, B, {
                    once: !1,
                    capture: !0
                })
            })
        }
        _registerInpInteractionListener() {
            let A = ({
                entries: B
            }) => {
                let Q = Qw.getClient(),
                    Z = Q !== void 0 && Q.getIntegrationByName !== void 0 ? Q.getIntegrationByName("Replay") : void 0,
                    D = Z !== void 0 ? Z.getReplayId() : void 0,
                    G = Qw.getActiveTransaction(),
                    F = Qw.getCurrentScope(),
                    I = F !== void 0 ? F.getUser() : void 0;
                B.forEach((Y) => {
                    if (vC9(Y)) {
                        let W = Y.interactionId;
                        if (W === void 0) return;
                        let J = this._interactionIdToRouteNameMapping[W],
                            X = Y.duration,
                            V = Y.startTime,
                            K = Object.keys(this._interactionIdToRouteNameMapping),
                            C = K.length > 0 ? K.reduce((H, z) => {
                                return this._interactionIdToRouteNameMapping[H].duration < this._interactionIdToRouteNameMapping[z].duration ? H : z
                            }) : void 0;
                        if (Y.entryType === "first-input") {
                            if (K.map((z) => this._interactionIdToRouteNameMapping[z]).some((z) => {
                                    return z.duration === X && z.startTime === V
                                })) return
                        }
                        if (!W) return;
                        if (J) J.duration = Math.max(J.duration, X);
                        else if (K.length < Bm0 || C === void 0 || X > this._interactionIdToRouteNameMapping[C].duration) {
                            let H = this._latestRoute.name,
                                z = this._latestRoute.context;
                            if (H && z) {
                                if (C && Object.keys(this._interactionIdToRouteNameMapping).length >= Bm0) delete this._interactionIdToRouteNameMapping[C];
                                this._interactionIdToRouteNameMapping[W] = {
                                    routeName: H,
                                    duration: X,
                                    parentContext: z,
                                    user: I,
                                    activeTransaction: G,
                                    replayId: D,
                                    startTime: V
                                }
                            }
                        }
                    }
                })
            };
            Am0.addPerformanceInstrumentationHandler("event", A), Am0.addPerformanceInstrumentationHandler("first-input", A)
        }
    }

    function ql1(A) {
        let B = wO.getDomElement(`meta[name=${A}]`);
        return B ? B.getAttribute("content") : void 0
    }

    function xC9(A) {
        let B = A.attributes && A.attributes[Qw.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
            Q = A.data && A.data[Qw.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE],
            Z = A.metadata && A.metadata.source;
        return B || Q || Z
    }

    function vC9(A) {
        return "duration" in A
    }
    Gm0.BROWSER_TRACING_INTEGRATION_ID = Zm0;
    Gm0.BrowserTracing = Dm0;
    Gm0.getMetaContent = ql1
});