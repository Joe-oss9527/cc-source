var UX1 = E((ru0) => {
    Object.defineProperty(ru0, "__esModule", {
        value: !0
    });
    var Aw = jQ(),
        Bw = EA(),
        zC9 = wl1(),
        EC9 = pl(),
        UC9 = uK(),
        EX1 = ["localhost", /^\/(?!\/)/],
        $l1 = {
            traceFetch: !0,
            traceXHR: !0,
            enableHTTPTimings: !0,
            tracingOrigins: EX1,
            tracePropagationTargets: EX1
        };

    function wC9(A) {
        let {
            traceFetch: B,
            traceXHR: Q,
            tracePropagationTargets: Z,
            tracingOrigins: D,
            shouldCreateSpanForRequest: G,
            enableHTTPTimings: F
        } = {
            traceFetch: $l1.traceFetch,
            traceXHR: $l1.traceXHR,
            ...A
        }, I = typeof G === "function" ? G : (J) => !0, Y = (J) => nu0(J, Z || D), W = {};
        if (B) Bw.addFetchInstrumentationHandler((J) => {
            let X = zC9.instrumentFetchRequest(J, I, Y, W);
            if (X) {
                let V = su0(J.fetchData.url),
                    K = V ? Bw.parseUrl(V).host : void 0;
                X.setAttributes({
                    "http.url": V,
                    "server.address": K
                })
            }
            if (F && X) pu0(X)
        });
        if (Q) Bw.addXhrInstrumentationHandler((J) => {
            let X = au0(J, I, Y, W);
            if (F && X) pu0(X)
        })
    }

    function $C9(A) {
        return A.entryType === "resource" && "initiatorType" in A && typeof A.nextHopProtocol === "string" && (A.initiatorType === "fetch" || A.initiatorType === "xmlhttprequest")
    }

    function pu0(A) {
        let {
            url: B
        } = Aw.spanToJSON(A).data || {};
        if (!B || typeof B !== "string") return;
        let Q = EC9.addPerformanceInstrumentationHandler("resource", ({
            entries: Z
        }) => {
            Z.forEach((D) => {
                if ($C9(D) && D.name.endsWith(B)) qC9(D).forEach((F) => A.setAttribute(...F)), setTimeout(Q)
            })
        })
    }

    function iu0(A) {
        let B = "unknown",
            Q = "unknown",
            Z = "";
        for (let D of A) {
            if (D === "/") {
                [B, Q] = A.split("/");
                break
            }
            if (!isNaN(Number(D))) {
                B = Z === "h" ? "http" : Z, Q = A.split(Z)[1];
                break
            }
            Z += D
        }
        if (Z === A) B = Z;
        return {
            name: B,
            version: Q
        }
    }

    function GN(A = 0) {
        return ((Bw.browserPerformanceTimeOrigin || performance.timeOrigin) + A) / 1000
    }

    function qC9(A) {
        let {
            name: B,
            version: Q
        } = iu0(A.nextHopProtocol), Z = [];
        if (Z.push(["network.protocol.version", Q], ["network.protocol.name", B]), !Bw.browserPerformanceTimeOrigin) return Z;
        return [...Z, ["http.request.redirect_start", GN(A.redirectStart)],
            ["http.request.fetch_start", GN(A.fetchStart)],
            ["http.request.domain_lookup_start", GN(A.domainLookupStart)],
            ["http.request.domain_lookup_end", GN(A.domainLookupEnd)],
            ["http.request.connect_start", GN(A.connectStart)],
            ["http.request.secure_connection_start", GN(A.secureConnectionStart)],
            ["http.request.connection_end", GN(A.connectEnd)],
            ["http.request.request_start", GN(A.requestStart)],
            ["http.request.response_start", GN(A.responseStart)],
            ["http.request.response_end", GN(A.responseEnd)]
        ]
    }

    function nu0(A, B) {
        return Bw.stringMatchesSomePattern(A, B || EX1)
    }

    function au0(A, B, Q, Z) {
        let D = A.xhr,
            G = D && D[Bw.SENTRY_XHR_DATA_KEY];
        if (!Aw.hasTracingEnabled() || !D || D.__sentry_own_request__ || !G) return;
        let F = B(G.url);
        if (A.endTimestamp && F) {
            let K = D.__sentry_xhr_span_id__;
            if (!K) return;
            let C = Z[K];
            if (C && G.status_code !== void 0) Aw.setHttpStatus(C, G.status_code), C.end(), delete Z[K];
            return
        }
        let I = Aw.getCurrentScope(),
            Y = Aw.getIsolationScope(),
            W = su0(G.url),
            J = W ? Bw.parseUrl(W).host : void 0,
            X = F ? Aw.startInactiveSpan({
                name: `${G.method} ${G.url}`,
                onlyIfParent: !0,
                attributes: {
                    type: "xhr",
                    "http.method": G.method,
                    "http.url": W,
                    url: G.url,
                    "server.address": J,
                    [Aw.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.http.browser"
                },
                op: "http.client"
            }) : void 0;
        if (X) D.__sentry_xhr_span_id__ = X.spanContext().spanId, Z[D.__sentry_xhr_span_id__] = X;
        let V = Aw.getClient();
        if (D.setRequestHeader && Q(G.url) && V) {
            let {
                traceId: K,
                spanId: C,
                sampled: H,
                dsc: z
            } = {
                ...Y.getPropagationContext(),
                ...I.getPropagationContext()
            }, $ = X ? Aw.spanToTraceHeader(X) : Bw.generateSentryTraceHeader(K, C, H), L = Bw.dynamicSamplingContextToSentryBaggageHeader(z || (X ? Aw.getDynamicSamplingContextFromSpan(X) : Aw.getDynamicSamplingContextFromClient(K, V, I)));
            NC9(D, $, L)
        }
        return X
    }

    function NC9(A, B, Q) {
        try {
            if (A.setRequestHeader("sentry-trace", B), Q) A.setRequestHeader(Bw.BAGGAGE_HEADER_NAME, Q)
        } catch (Z) {}
    }

    function su0(A) {
        try {
            return new URL(A, UC9.WINDOW.location.origin).href
        } catch (B) {
            return
        }
    }
    ru0.DEFAULT_TRACE_PROPAGATION_TARGETS = EX1;
    ru0.defaultRequestInstrumentationOptions = $l1;
    ru0.extractNetworkProtocol = iu0;
    ru0.instrumentOutgoingRequests = wC9;
    ru0.shouldAttachHeaders = nu0;
    ru0.xhrCallback = au0
});
var eu0 = E((tu0) => {
    Object.defineProperty(tu0, "__esModule", {
        value: !0
    });
    var DB1 = EA(),
        ou0 = GV(),
        GB1 = uK();

    function SC9(A, B = !0, Q = !0) {
        if (!GB1.WINDOW || !GB1.WINDOW.location) {
            ou0.DEBUG_BUILD && DB1.logger.warn("Could not initialize routing instrumentation due to invalid location");
            return
        }
        let Z = GB1.WINDOW.location.href,
            D;
        if (B) D = A({
            name: GB1.WINDOW.location.pathname,
            startTimestamp: DB1.browserPerformanceTimeOrigin ? DB1.browserPerformanceTimeOrigin / 1000 : void 0,
            op: "pageload",
            origin: "auto.pageload.browser",
            metadata: {
                source: "url"
            }
        });
        if (Q) DB1.addHistoryInstrumentationHandler(({
            to: G,
            from: F
        }) => {
            if (F === void 0 && Z && Z.indexOf(G) !== -1) {
                Z = void 0;
                return
            }
            if (F !== G) {
                if (Z = void 0, D) ou0.DEBUG_BUILD && DB1.logger.log(`[Tracing] Finishing current transaction with op: ${D.op}`), D.end();
                D = A({
                    name: GB1.WINDOW.location.pathname,
                    op: "navigation",
                    origin: "auto.navigation.browser",
                    metadata: {
                        source: "url"
                    }
                })
            }
        })
    }
    tu0.instrumentRoutingWithDefaults = SC9
});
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
var Em0 = E((zm0, YB1) => {
    Object.defineProperty(zm0, "__esModule", {
        value: !0
    });
    var Hm0 = jQ(),
        il = EA();

    function oC9() {
        let A = Hm0.getMainCarrier();
        if (!A.__SENTRY__) return;
        let B = {
                mongodb() {
                    return new(il.dynamicRequire(YB1, "./node/integrations/mongo")).Mongo
                },
                mongoose() {
                    return new(il.dynamicRequire(YB1, "./node/integrations/mongo")).Mongo
                },
                mysql() {
                    return new(il.dynamicRequire(YB1, "./node/integrations/mysql")).Mysql
                },
                pg() {
                    return new(il.dynamicRequire(YB1, "./node/integrations/postgres")).Postgres
                }
            },
            Q = Object.keys(B).filter((Z) => !!il.loadModule(Z)).map((Z) => {
                try {
                    return B[Z]()
                } catch (D) {
                    return
                }
            }).filter((Z) => Z);
        if (Q.length > 0) A.__SENTRY__.integrations = [...A.__SENTRY__.integrations || [], ...Q]
    }

    function tC9() {
        if (Hm0.addTracingExtensions(), il.isNodeEnv()) oC9()
    }
    zm0.addExtensionMethods = tC9
});
var Ml1 = E((Nm0) => {
    Object.defineProperty(Nm0, "__esModule", {
        value: !0
    });
    var $O = jQ(),
        Um0 = EA(),
        AH9 = Pg0(),
        BH9 = jg0(),
        QH9 = kg0(),
        ZH9 = vg0(),
        DH9 = hg0(),
        GH9 = mg0(),
        FH9 = lg0(),
        IH9 = ig0(),
        wm0 = Fm0(),
        Ll1 = Cm0(),
        $m0 = UX1(),
        wX1 = pl(),
        qm0 = wl1(),
        YH9 = Em0();
    Nm0.IdleTransaction = $O.IdleTransaction;
    Nm0.Span = $O.Span;
    Nm0.SpanStatus = $O.SpanStatus;
    Nm0.Transaction = $O.Transaction;
    Nm0.extractTraceparentData = $O.extractTraceparentData;
    Nm0.getActiveTransaction = $O.getActiveTransaction;
    Nm0.hasTracingEnabled = $O.hasTracingEnabled;
    Nm0.spanStatusfromHttpCode = $O.spanStatusfromHttpCode;
    Nm0.startIdleTransaction = $O.startIdleTransaction;
    Nm0.TRACEPARENT_REGEXP = Um0.TRACEPARENT_REGEXP;
    Nm0.stripUrlQueryAndFragment = Um0.stripUrlQueryAndFragment;
    Nm0.Express = AH9.Express;
    Nm0.Postgres = BH9.Postgres;
    Nm0.Mysql = QH9.Mysql;
    Nm0.Mongo = ZH9.Mongo;
    Nm0.Prisma = DH9.Prisma;
    Nm0.GraphQL = GH9.GraphQL;
    Nm0.Apollo = FH9.Apollo;
    Nm0.lazyLoadedNodePerformanceMonitoringIntegrations = IH9.lazyLoadedNodePerformanceMonitoringIntegrations;
    Nm0.BROWSER_TRACING_INTEGRATION_ID = wm0.BROWSER_TRACING_INTEGRATION_ID;
    Nm0.BrowserTracing = wm0.BrowserTracing;
    Nm0.browserTracingIntegration = Ll1.browserTracingIntegration;
    Nm0.startBrowserTracingNavigationSpan = Ll1.startBrowserTracingNavigationSpan;
    Nm0.startBrowserTracingPageLoadSpan = Ll1.startBrowserTracingPageLoadSpan;
    Nm0.defaultRequestInstrumentationOptions = $m0.defaultRequestInstrumentationOptions;
    Nm0.instrumentOutgoingRequests = $m0.instrumentOutgoingRequests;
    Nm0.addClsInstrumentationHandler = wX1.addClsInstrumentationHandler;
    Nm0.addFidInstrumentationHandler = wX1.addFidInstrumentationHandler;
    Nm0.addLcpInstrumentationHandler = wX1.addLcpInstrumentationHandler;
    Nm0.addPerformanceInstrumentationHandler = wX1.addPerformanceInstrumentationHandler;
    Nm0.addTracingHeadersToFetchRequest = qm0.addTracingHeadersToFetchRequest;
    Nm0.instrumentFetchRequest = qm0.instrumentFetchRequest;
    Nm0.addExtensionMethods = YH9.addExtensionMethods
});
var Mm0 = E((Lm0) => {
    Object.defineProperty(Lm0, "__esModule", {
        value: !0
    });
    var dH9 = Ml1(),
        cH9 = EA();

    function lH9() {
        let A = dH9.lazyLoadedNodePerformanceMonitoringIntegrations.map((B) => {
            try {
                return B()
            } catch (Q) {
                return
            }
        }).filter((B) => !!B);
        if (A.length === 0) cH9.logger.warn("Performance monitoring integrations could not be automatically loaded.");
        return A.filter((B) => !!B.loadDependency())
    }
    Lm0.autoDiscoverNodePerformanceMonitoringIntegrations = lH9
});
var Rl1 = E((Tm0) => {
    Object.defineProperty(Tm0, "__esModule", {
        value: !0
    });
    var iH9 = W1("os"),
        nH9 = W1("util"),
        Rm0 = jQ();
    class Om0 extends Rm0.ServerRuntimeClient {
        constructor(A) {
            Rm0.applySdkMetadata(A, "node"), A.transportOptions = {
                textEncoder: new nH9.TextEncoder,
                ...A.transportOptions
            };
            let B = {
                ...A,
                platform: "node",
                runtime: {
                    name: "node",
                    version: global.process.version
                },
                serverName: A.serverName || global.process.env.SENTRY_NAME || iH9.hostname()
            };
            super(B)
        }
    }
    Tm0.NodeClient = Om0
});
var km0 = E((ym0) => {
    var {
        _nullishCoalesce: Pm0
    } = EA();
    Object.defineProperty(ym0, "__esModule", {
        value: !0
    });
    var Sm0 = W1("http");
    W1("https");
    var FN = Symbol("AgentBaseInternalState");
    class jm0 extends Sm0.Agent {
        constructor(A) {
            super(A);
            this[FN] = {}
        }
        isSecureEndpoint(A) {
            if (A) {
                if (typeof A.secureEndpoint === "boolean") return A.secureEndpoint;
                if (typeof A.protocol === "string") return A.protocol === "https:"
            }
            let {
                stack: B
            } = new Error;
            if (typeof B !== "string") return !1;
            return B.split(`
`).some((Q) => Q.indexOf("(https.js:") !== -1 || Q.indexOf("node:https:") !== -1)
        }
        createSocket(A, B, Q) {
            let Z = {
                ...B,
                secureEndpoint: this.isSecureEndpoint(B)
            };
            Promise.resolve().then(() => this.connect(A, Z)).then((D) => {
                if (D instanceof Sm0.Agent) return D.addRequest(A, Z);
                this[FN].currentSocket = D, super.createSocket(A, B, Q)
            }, Q)
        }
        createConnection() {
            let A = this[FN].currentSocket;
            if (this[FN].currentSocket = void 0, !A) throw new Error("No socket was returned in the `connect()` function");
            return A
        }
        get defaultPort() {
            return Pm0(this[FN].defaultPort, () => this.protocol === "https:" ? 443 : 80)
        }
        set defaultPort(A) {
            if (this[FN]) this[FN].defaultPort = A
        }
        get protocol() {
            return Pm0(this[FN].protocol, () => this.isSecureEndpoint() ? "https:" : "http:")
        }
        set protocol(A) {
            if (this[FN]) this[FN].protocol = A
        }
    }
    ym0.Agent = jm0
});
var xm0 = E((_m0) => {
    Object.defineProperty(_m0, "__esModule", {
        value: !0
    });
    var rH9 = EA();

    function $X1(...A) {
        rH9.logger.log("[https-proxy-agent:parse-proxy-response]", ...A)
    }

    function oH9(A) {
        return new Promise((B, Q) => {
            let Z = 0,
                D = [];

            function G() {
                let J = A.read();
                if (J) W(J);
                else A.once("readable", G)
            }

            function F() {
                A.removeListener("end", I), A.removeListener("error", Y), A.removeListener("readable", G)
            }

            function I() {
                F(), $X1("onend"), Q(new Error("Proxy connection ended before receiving CONNECT response"))
            }

            function Y(J) {
                F(), $X1("onerror %o", J), Q(J)
            }

            function W(J) {
                D.push(J), Z += J.length;
                let X = Buffer.concat(D, Z),
                    V = X.indexOf(`\r
\r
`);
                if (V === -1) {
                    $X1("have not received end of HTTP headers yet..."), G();
                    return
                }
                let K = X.slice(0, V).toString("ascii").split(`\r
`),
                    C = K.shift();
                if (!C) return A.destroy(), Q(new Error("No header received from proxy CONNECT response"));
                let H = C.split(" "),
                    z = +H[1],
                    $ = H.slice(2).join(" "),
                    L = {};
                for (let N of K) {
                    if (!N) continue;
                    let R = N.indexOf(":");
                    if (R === -1) return A.destroy(), Q(new Error(`Invalid header from proxy CONNECT response: "${N}"`));
                    let O = N.slice(0, R).toLowerCase(),
                        P = N.slice(R + 1).trimStart(),
                        j = L[O];
                    if (typeof j === "string") L[O] = [j, P];
                    else if (Array.isArray(j)) j.push(P);
                    else L[O] = P
                }
                $X1("got proxy server response: %o %o", C, L), F(), B({
                    connect: {
                        statusCode: z,
                        statusText: $,
                        headers: L
                    },
                    buffered: X
                })
            }
            A.on("error", Y), A.on("end", I), G()
        })
    }
    _m0.parseProxyResponse = oH9
});
var hm0 = E((fm0) => {
    var {
        _nullishCoalesce: eH9,
        _optionalChain: Az9
    } = EA();
    Object.defineProperty(fm0, "__esModule", {
        value: !0
    });
    var WB1 = W1("net"),
        vm0 = W1("tls"),
        Bz9 = W1("url"),
        Qz9 = EA(),
        Zz9 = km0(),
        Dz9 = xm0();

    function JB1(...A) {
        Qz9.logger.log("[https-proxy-agent]", ...A)
    }
    class Ol1 extends Zz9.Agent {
        static __initStatic() {
            this.protocols = ["http", "https"]
        }
        constructor(A, B) {
            super(B);
            this.options = {}, this.proxy = typeof A === "string" ? new Bz9.URL(A) : A, this.proxyHeaders = eH9(Az9([B, "optionalAccess", (D) => D.headers]), () => ({})), JB1("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
            let Q = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                Z = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
            this.connectOpts = {
                ALPNProtocols: ["http/1.1"],
                ...B ? bm0(B, "headers") : null,
                host: Q,
                port: Z
            }
        }
        async connect(A, B) {
            let {
                proxy: Q
            } = this;
            if (!B.host) throw new TypeError('No "host" provided');
            let Z;
            if (Q.protocol === "https:") {
                JB1("Creating `tls.Socket`: %o", this.connectOpts);
                let X = this.connectOpts.servername || this.connectOpts.host;
                Z = vm0.connect({
                    ...this.connectOpts,
                    servername: X && WB1.isIP(X) ? void 0 : X
                })
            } else JB1("Creating `net.Socket`: %o", this.connectOpts), Z = WB1.connect(this.connectOpts);
            let D = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
                    ...this.proxyHeaders
                },
                G = WB1.isIPv6(B.host) ? `[${B.host}]` : B.host,
                F = `CONNECT ${G}:${B.port} HTTP/1.1\r
`;
            if (Q.username || Q.password) {
                let X = `${decodeURIComponent(Q.username)}:${decodeURIComponent(Q.password)}`;
                D["Proxy-Authorization"] = `Basic ${Buffer.from(X).toString("base64")}`
            }
            if (D.Host = `${G}:${B.port}`, !D["Proxy-Connection"]) D["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
            for (let X of Object.keys(D)) F += `${X}: ${D[X]}\r
`;
            let I = Dz9.parseProxyResponse(Z);
            Z.write(`${F}\r
`);
            let {
                connect: Y,
                buffered: W
            } = await I;
            if (A.emit("proxyConnect", Y), this.emit("proxyConnect", Y, A), Y.statusCode === 200) {
                if (A.once("socket", Gz9), B.secureEndpoint) {
                    JB1("Upgrading socket connection to TLS");
                    let X = B.servername || B.host;
                    return vm0.connect({
                        ...bm0(B, "host", "path", "port"),
                        socket: Z,
                        servername: WB1.isIP(X) ? void 0 : X
                    })
                }
                return Z
            }
            Z.destroy();
            let J = new WB1.Socket({
                writable: !1
            });
            return J.readable = !0, A.once("socket", (X) => {
                JB1("Replaying proxy buffer for failed request"), X.push(W), X.push(null)
            }), J
        }
    }
    Ol1.__initStatic();

    function Gz9(A) {
        A.resume()
    }

    function bm0(A, ...B) {
        let Q = {},
            Z;
        for (Z in A)
            if (!B.includes(Z)) Q[Z] = A[Z];
        return Q
    }
    fm0.HttpsProxyAgent = Ol1
});
var Pl1 = E((mm0) => {
    var {
        _nullishCoalesce: Tl1
    } = EA();
    Object.defineProperty(mm0, "__esModule", {
        value: !0
    });
    var Iz9 = W1("http"),
        Yz9 = W1("https"),
        Wz9 = W1("stream"),
        um0 = W1("url"),
        Jz9 = W1("zlib"),
        gm0 = jQ(),
        Xz9 = EA(),
        Vz9 = hm0(),
        Kz9 = 32768;

    function Cz9(A) {
        return new Wz9.Readable({
            read() {
                this.push(A), this.push(null)
            }
        })
    }

    function Hz9(A) {
        let B;
        try {
            B = new um0.URL(A.url)
        } catch (Y) {
            return Xz9.consoleSandbox(() => {
                console.warn("[@sentry/node]: Invalid dsn or tunnel option, will not send any events. The tunnel option must be a full URL when used.")
            }), gm0.createTransport(A, () => Promise.resolve({}))
        }
        let Q = B.protocol === "https:",
            Z = zz9(B, A.proxy || (Q ? process.env.https_proxy : void 0) || process.env.http_proxy),
            D = Q ? Yz9 : Iz9,
            G = A.keepAlive === void 0 ? !1 : A.keepAlive,
            F = Z ? new Vz9.HttpsProxyAgent(Z) : new D.Agent({
                keepAlive: G,
                maxSockets: 30,
                timeout: 2000
            }),
            I = Ez9(A, Tl1(A.httpModule, () => D), F);
        return gm0.createTransport(A, I)
    }

    function zz9(A, B) {
        let {
            no_proxy: Q
        } = process.env;
        if (Q && Q.split(",").some((D) => A.host.endsWith(D) || A.hostname.endsWith(D))) return;
        else return B
    }

    function Ez9(A, B, Q) {
        let {
            hostname: Z,
            pathname: D,
            port: G,
            protocol: F,
            search: I
        } = new um0.URL(A.url);
        return function Y(W) {
            return new Promise((J, X) => {
                let V = Cz9(W.body),
                    K = {
                        ...A.headers
                    };
                if (W.body.length > Kz9) K["content-encoding"] = "gzip", V = V.pipe(Jz9.createGzip());
                let C = B.request({
                    method: "POST",
                    agent: Q,
                    headers: K,
                    hostname: Z,
                    path: `${D}${I}`,
                    port: G,
                    protocol: F,
                    ca: A.caCerts
                }, (H) => {
                    H.on("data", () => {}), H.on("end", () => {}), H.setEncoding("utf8");
                    let z = Tl1(H.headers["retry-after"], () => null),
                        $ = Tl1(H.headers["x-sentry-rate-limits"], () => null);
                    J({
                        statusCode: H.statusCode,
                        headers: {
                            "retry-after": z,
                            "x-sentry-rate-limits": Array.isArray($) ? $[0] : $
                        }
                    })
                });
                C.on("error", X), V.pipe(C)
            })
        }
    }
    mm0.makeNodeTransport = Hz9
});
var gf = E((dm0) => {
    Object.defineProperty(dm0, "__esModule", {
        value: !0
    });
    var wz9 = EA(),
        $z9 = wz9.parseSemver(process.versions.node);
    dm0.NODE_VERSION = $z9
});
var im0 = E((pm0) => {
    var {
        _optionalChain: Nz9
    } = EA();
    Object.defineProperty(pm0, "__esModule", {
        value: !0
    });
    var cm0 = W1("domain"),
        uf = jQ();

    function lm0() {
        return cm0.active
    }

    function Lz9() {
        let A = lm0();
        if (!A) return;
        return uf.ensureHubOnCarrier(A), uf.getHubFromCarrier(A)
    }

    function Mz9(A) {
        let B = {};
        return uf.ensureHubOnCarrier(B, A), uf.getHubFromCarrier(B)
    }

    function Rz9(A, B) {
        let Q = lm0();
        if (Q && Nz9([B, "optionalAccess", (F) => F.reuseExisting])) return A();
        let Z = cm0.create(),
            D = Q ? uf.getHubFromCarrier(Q) : void 0,
            G = Mz9(D);
        return uf.setHubOnCarrier(Z, G), Z.bind(() => {
            return A()
        })()
    }

    function Oz9() {
        uf.setAsyncContextStrategy({
            getCurrentHub: Lz9,
            runWithAsyncContext: Rz9
        })
    }
    pm0.setDomainAsyncContextStrategy = Oz9
});
var am0 = E((nm0) => {
    var {
        _optionalChain: Pz9
    } = EA();
    Object.defineProperty(nm0, "__esModule", {
        value: !0
    });
    var Sl1 = jQ(),
        Sz9 = W1("async_hooks"),
        qX1;

    function jz9() {
        if (!qX1) qX1 = new Sz9.AsyncLocalStorage;

        function A() {
            return qX1.getStore()
        }

        function B(Z) {
            let D = {};
            return Sl1.ensureHubOnCarrier(D, Z), Sl1.getHubFromCarrier(D)
        }

        function Q(Z, D) {
            let G = A();
            if (G && Pz9([D, "optionalAccess", (I) => I.reuseExisting])) return Z();
            let F = B(G);
            return qX1.run(F, () => {
                return Z()
            })
        }
        Sl1.setAsyncContextStrategy({
            getCurrentHub: A,
            runWithAsyncContext: Q
        })
    }
    nm0.setHooksAsyncContextStrategy = jz9
});
var rm0 = E((sm0) => {
    Object.defineProperty(sm0, "__esModule", {
        value: !0
    });
    var kz9 = gf(),
        _z9 = im0(),
        xz9 = am0();

    function vz9() {
        if (kz9.NODE_VERSION.major >= 14) xz9.setHooksAsyncContextStrategy();
        else _z9.setDomainAsyncContextStrategy()
    }
    sm0.setNodeAsyncContextStrategy = vz9
});
var LX1 = E((Ad0) => {
    Object.defineProperty(Ad0, "__esModule", {
        value: !0
    });
    var fz9 = W1("util"),
        NX1 = jQ(),
        om0 = EA(),
        tm0 = "Console",
        hz9 = () => {
            return {
                name: tm0,
                setupOnce() {},
                setup(A) {
                    om0.addConsoleInstrumentationHandler(({
                        args: B,
                        level: Q
                    }) => {
                        if (NX1.getClient() !== A) return;
                        NX1.addBreadcrumb({
                            category: "console",
                            level: om0.severityLevelFromString(Q),
                            message: fz9.format.apply(void 0, B)
                        }, {
                            input: [...B],
                            level: Q
                        })
                    })
                }
            }
        },
        em0 = NX1.defineIntegration(hz9),
        gz9 = NX1.convertIntegrationFnToClass(tm0, em0);
    Ad0.Console = gz9;
    Ad0.consoleIntegration = em0
});
var MX1 = E((Jd0) => {
    var {
        _optionalChain: mf
    } = EA();
    Object.defineProperty(Jd0, "__esModule", {
        value: !0
    });
    var dz9 = W1("child_process"),
        Qd0 = W1("fs"),
        sH = W1("os"),
        cz9 = W1("path"),
        Zd0 = W1("util"),
        Dd0 = jQ(),
        Gd0 = Zd0.promisify(Qd0.readFile),
        Fd0 = Zd0.promisify(Qd0.readdir),
        Id0 = "Context",
        lz9 = (A = {}) => {
            let B, Q = {
                app: !0,
                os: !0,
                device: !0,
                culture: !0,
                cloudResource: !0,
                ...A
            };
            async function Z(G) {
                if (B === void 0) B = D();
                let F = iz9(await B);
                return G.contexts = {
                    ...G.contexts,
                    app: {
                        ...F.app,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.app])
                    },
                    os: {
                        ...F.os,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.os])
                    },
                    device: {
                        ...F.device,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.device])
                    },
                    culture: {
                        ...F.culture,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.culture])
                    },
                    cloud_resource: {
                        ...F.cloud_resource,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.cloud_resource])
                    }
                }, G
            }
            async function D() {
                let G = {};
                if (Q.os) G.os = await nz9();
                if (Q.app) G.app = sz9();
                if (Q.device) G.device = Wd0(Q.device);
                if (Q.culture) {
                    let F = az9();
                    if (F) G.culture = F
                }
                if (Q.cloudResource) G.cloud_resource = BE9();
                return G
            }
            return {
                name: Id0,
                setupOnce() {},
                processEvent(G) {
                    return Z(G)
                }
            }
        },
        Yd0 = Dd0.defineIntegration(lz9),
        pz9 = Dd0.convertIntegrationFnToClass(Id0, Yd0);

    function iz9(A) {
        if (mf([A, "optionalAccess", (B) => B.app, "optionalAccess", (B) => B.app_memory])) A.app.app_memory = process.memoryUsage().rss;
        if (mf([A, "optionalAccess", (B) => B.device, "optionalAccess", (B) => B.free_memory])) A.device.free_memory = sH.freemem();
        return A
    }
    async function nz9() {
        let A = sH.platform();
        switch (A) {
            case "darwin":
                return ez9();
            case "linux":
                return AE9();
            default:
                return {
                    name: rz9[A] || A, version: sH.release()
                }
        }
    }

    function az9() {
        try {
            if (typeof process.versions.icu !== "string") return;
            let A = new Date(900000000);
            if (new Intl.DateTimeFormat("es", {
                    month: "long"
                }).format(A) === "enero") {
                let Q = Intl.DateTimeFormat().resolvedOptions();
                return {
                    locale: Q.locale,
                    timezone: Q.timeZone
                }
            }
        } catch (A) {}
        return
    }

    function sz9() {
        let A = process.memoryUsage().rss;
        return {
            app_start_time: new Date(Date.now() - process.uptime() * 1000).toISOString(),
            app_memory: A
        }
    }

    function Wd0(A) {
        let B = {},
            Q;
        try {
            Q = sH.uptime && sH.uptime()
        } catch (Z) {}
        if (typeof Q === "number") B.boot_time = new Date(Date.now() - Q * 1000).toISOString();
        if (B.arch = sH.arch(), A === !0 || A.memory) B.memory_size = sH.totalmem(), B.free_memory = sH.freemem();
        if (A === !0 || A.cpu) {
            let Z = sH.cpus();
            if (Z && Z.length) {
                let D = Z[0];
                B.processor_count = Z.length, B.cpu_description = D.model, B.processor_frequency = D.speed
            }
        }
        return B
    }
    var rz9 = {
            aix: "IBM AIX",
            freebsd: "FreeBSD",
            openbsd: "OpenBSD",
            sunos: "SunOS",
            win32: "Windows"
        },
        oz9 = [{
            name: "fedora-release",
            distros: ["Fedora"]
        }, {
            name: "redhat-release",
            distros: ["Red Hat Linux", "Centos"]
        }, {
            name: "redhat_version",
            distros: ["Red Hat Linux"]
        }, {
            name: "SuSE-release",
            distros: ["SUSE Linux"]
        }, {
            name: "lsb-release",
            distros: ["Ubuntu Linux", "Arch Linux"]
        }, {
            name: "debian_version",
            distros: ["Debian"]
        }, {
            name: "debian_release",
            distros: ["Debian"]
        }, {
            name: "arch-release",
            distros: ["Arch Linux"]
        }, {
            name: "gentoo-release",
            distros: ["Gentoo Linux"]
        }, {
            name: "novell-release",
            distros: ["SUSE Linux"]
        }, {
            name: "alpine-release",
            distros: ["Alpine Linux"]
        }],
        tz9 = {
            alpine: (A) => A,
            arch: (A) => IN(/distrib_release=(.*)/, A),
            centos: (A) => IN(/release ([^ ]+)/, A),
            debian: (A) => A,
            fedora: (A) => IN(/release (..)/, A),
            mint: (A) => IN(/distrib_release=(.*)/, A),
            red: (A) => IN(/release ([^ ]+)/, A),
            suse: (A) => IN(/VERSION = (.*)\n/, A),
            ubuntu: (A) => IN(/distrib_release=(.*)/, A)
        };

    function IN(A, B) {
        let Q = A.exec(B);
        return Q ? Q[1] : void 0
    }
    async function ez9() {
        let A = {
            kernel_version: sH.release(),
            name: "Mac OS X",
            version: `10.${Number(sH.release().split(".")[0])-4}`
        };
        try {
            let B = await new Promise((Q, Z) => {
                dz9.execFile("/usr/bin/sw_vers", (D, G) => {
                    if (D) {
                        Z(D);
                        return
                    }
                    Q(G)
                })
            });
            A.name = IN(/^ProductName:\s+(.*)$/m, B), A.version = IN(/^ProductVersion:\s+(.*)$/m, B), A.build = IN(/^BuildVersion:\s+(.*)$/m, B)
        } catch (B) {}
        return A
    }

    function Bd0(A) {
        return A.split(" ")[0].toLowerCase()
    }
    async function AE9() {
        let A = {
            kernel_version: sH.release(),
            name: "Linux"
        };
        try {
            let B = await Fd0("/etc"),
                Q = oz9.find((I) => B.includes(I.name));
            if (!Q) return A;
            let Z = cz9.join("/etc", Q.name),
                D = (await Gd0(Z, {
                    encoding: "utf-8"
                })).toLowerCase(),
                {
                    distros: G
                } = Q;
            A.name = G.find((I) => D.indexOf(Bd0(I)) >= 0) || G[0];
            let F = Bd0(A.name);
            A.version = tz9[F](D)
        } catch (B) {}
        return A
    }

    function BE9() {
        if (process.env.VERCEL) return {
            "cloud.provider": "vercel",
            "cloud.region": process.env.VERCEL_REGION
        };
        else if (process.env.AWS_REGION) return {
            "cloud.provider": "aws",
            "cloud.region": process.env.AWS_REGION,
            "cloud.platform": process.env.AWS_EXECUTION_ENV
        };
        else if (process.env.GCP_PROJECT) return {
            "cloud.provider": "gcp"
        };
        else if (process.env.ALIYUN_REGION_ID) return {
            "cloud.provider": "alibaba_cloud",
            "cloud.region": process.env.ALIYUN_REGION_ID
        };
        else if (process.env.WEBSITE_SITE_NAME && process.env.REGION_NAME) return {
            "cloud.provider": "azure",
            "cloud.region": process.env.REGION_NAME
        };
        else if (process.env.IBM_CLOUD_REGION) return {
            "cloud.provider": "ibm_cloud",
            "cloud.region": process.env.IBM_CLOUD_REGION
        };
        else if (process.env.TENCENTCLOUD_REGION) return {
            "cloud.provider": "tencent_cloud",
            "cloud.region": process.env.TENCENTCLOUD_REGION,
            "cloud.account.id": process.env.TENCENTCLOUD_APPID,
            "cloud.availability_zone": process.env.TENCENTCLOUD_ZONE
        };
        else if (process.env.NETLIFY) return {
            "cloud.provider": "netlify"
        };
        else if (process.env.FLY_REGION) return {
            "cloud.provider": "fly.io",
            "cloud.region": process.env.FLY_REGION
        };
        else if (process.env.DYNO) return {
            "cloud.provider": "heroku"
        };
        else return
    }
    Jd0.Context = pz9;
    Jd0.getDeviceContext = Wd0;
    Jd0.nodeContextIntegration = Yd0;
    Jd0.readDirAsync = Fd0;
    Jd0.readFileAsync = Gd0
});
var OX1 = E((Hd0) => {
    var {
        _optionalChain: jl1
    } = EA();
    Object.defineProperty(Hd0, "__esModule", {
        value: !0
    });
    var IE9 = W1("fs"),
        Xd0 = jQ(),
        Vd0 = EA(),
        RX1 = new Vd0.LRUMap(100),
        YE9 = 7,
        Kd0 = "ContextLines";

    function WE9(A) {
        return new Promise((B, Q) => {
            IE9.readFile(A, "utf8", (Z, D) => {
                if (Z) Q(Z);
                else B(D)
            })
        })
    }
    var JE9 = (A = {}) => {
            let B = A.frameContextLines !== void 0 ? A.frameContextLines : YE9;
            return {
                name: Kd0,
                setupOnce() {},
                processEvent(Q) {
                    return VE9(Q, B)
                }
            }
        },
        Cd0 = Xd0.defineIntegration(JE9),
        XE9 = Xd0.convertIntegrationFnToClass(Kd0, Cd0);
    async function VE9(A, B) {
        let Q = {},
            Z = [];
        if (B > 0 && jl1([A, "access", (D) => D.exception, "optionalAccess", (D) => D.values]))
            for (let D of A.exception.values) {
                if (!jl1([D, "access", (G) => G.stacktrace, "optionalAccess", (G) => G.frames])) continue;
                for (let G = D.stacktrace.frames.length - 1; G >= 0; G--) {
                    let F = D.stacktrace.frames[G];
                    if (F.filename && !Q[F.filename] && !RX1.get(F.filename)) Z.push(CE9(F.filename)), Q[F.filename] = 1
                }
            }
        if (Z.length > 0) await Promise.all(Z);
        if (B > 0 && jl1([A, "access", (D) => D.exception, "optionalAccess", (D) => D.values])) {
            for (let D of A.exception.values)
                if (D.stacktrace && D.stacktrace.frames) await KE9(D.stacktrace.frames, B)
        }
        return A
    }

    function KE9(A, B) {
        for (let Q of A)
            if (Q.filename && Q.context_line === void 0) {
                let Z = RX1.get(Q.filename);
                if (Z) try {
                    Vd0.addContextToFrame(Z, Q, B)
                } catch (D) {}
            }
    }
    async function CE9(A) {
        let B = RX1.get(A);
        if (B === null) return null;
        if (B !== void 0) return B;
        let Q = null;
        try {
            Q = (await WE9(A)).split(`
`)
        } catch (Z) {}
        return RX1.set(A, Q), Q
    }
    Hd0.ContextLines = XE9;
    Hd0.contextLinesIntegration = Cd0
});
var XB1 = E((zd0) => {
    Object.defineProperty(zd0, "__esModule", {
        value: !0
    });
    var EE9 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
    zd0.DEBUG_BUILD = EE9
});
var $d0 = E((wd0) => {
    var {
        _optionalChain: YN
    } = EA();
    Object.defineProperty(wd0, "__esModule", {
        value: !0
    });
    var yl1 = W1("url"),
        wE9 = gf();

    function $E9(A) {
        let {
            protocol: B,
            hostname: Q,
            port: Z
        } = Ud0(A), D = A.path ? A.path : "/";
        return `${B}//${Q}${Z}${D}`
    }

    function Ed0(A) {
        let {
            protocol: B,
            hostname: Q,
            port: Z
        } = Ud0(A), D = A.pathname || "/", G = A.auth ? qE9(A.auth) : "";
        return `${B}//${G}${Q}${Z}${D}`
    }

    function qE9(A) {
        let [B, Q] = A.split(":");
        return `${B?"[Filtered]":""}:${Q?"[Filtered]":""}@`
    }

    function NE9(A, B, Q) {
        if (!A) return A;
        let [Z, D] = A.split(" ");
        if (B.host && !B.protocol) B.protocol = YN([Q, "optionalAccess", (G) => G.agent, "optionalAccess", (G) => G.protocol]), D = Ed0(B);
        if (YN([D, "optionalAccess", (G) => G.startsWith, "call", (G) => G("///")])) D = D.slice(2);
        return `${Z} ${D}`
    }

    function kl1(A) {
        let B = {
            protocol: A.protocol,
            hostname: typeof A.hostname === "string" && A.hostname.startsWith("[") ? A.hostname.slice(1, -1) : A.hostname,
            hash: A.hash,
            search: A.search,
            pathname: A.pathname,
            path: `${A.pathname||""}${A.search||""}`,
            href: A.href
        };
        if (A.port !== "") B.port = Number(A.port);
        if (A.username || A.password) B.auth = `${A.username}:${A.password}`;
        return B
    }

    function LE9(A, B) {
        let Q, Z;
        if (typeof B[B.length - 1] === "function") Q = B.pop();
        if (typeof B[0] === "string") Z = kl1(new yl1.URL(B[0]));
        else if (B[0] instanceof yl1.URL) Z = kl1(B[0]);
        else {
            Z = B[0];
            try {
                let D = new yl1.URL(Z.path || "", `${Z.protocol||"http:"}//${Z.hostname}`);
                Z = {
                    pathname: D.pathname,
                    search: D.search,
                    hash: D.hash,
                    ...Z
                }
            } catch (D) {}
        }
        if (B.length === 2) Z = {
            ...Z,
            ...B[1]
        };
        if (Z.protocol === void 0)
            if (wE9.NODE_VERSION.major > 8) Z.protocol = YN([YN([A, "optionalAccess", (D) => D.globalAgent]), "optionalAccess", (D) => D.protocol]) || YN([Z.agent, "optionalAccess", (D) => D.protocol]) || YN([Z._defaultAgent, "optionalAccess", (D) => D.protocol]);
            else Z.protocol = YN([Z.agent, "optionalAccess", (D) => D.protocol]) || YN([Z._defaultAgent, "optionalAccess", (D) => D.protocol]) || YN([YN([A, "optionalAccess", (D) => D.globalAgent]), "optionalAccess", (D) => D.protocol]);
        if (Q) return [Z, Q];
        else return [Z]
    }

    function Ud0(A) {
        let B = A.protocol || "",
            Q = A.hostname || A.host || "",
            Z = !A.port || A.port === 80 || A.port === 443 || /^(.*):(\d+)$/.test(Q) ? "" : `:${A.port}`;
        return {
            protocol: B,
            hostname: Q,
            port: Z
        }
    }
    wd0.cleanSpanDescription = NE9;
    wd0.extractRawUrl = $E9;
    wd0.extractUrl = Ed0;
    wd0.normalizeRequestArgs = LE9;
    wd0.urlToOptions = kl1
});
var TX1 = E((Md0) => {
    var {
        _optionalChain: nl
    } = EA();
    Object.defineProperty(Md0, "__esModule", {
        value: !0
    });
    var fW = jQ(),
        cK = EA(),
        _l1 = XB1(),
        SE9 = gf(),
        VB1 = $d0(),
        jE9 = (A = {}) => {
            let {
                breadcrumbs: B,
                tracing: Q,
                shouldCreateSpanForRequest: Z
            } = A, D = {
                breadcrumbs: B,
                tracing: Q === !1 ? !1 : cK.dropUndefinedKeys({
                    enableIfHasTracingEnabled: Q === !0 ? void 0 : !0,
                    shouldCreateSpanForRequest: Z
                })
            };
            return new df(D)
        },
        yE9 = fW.defineIntegration(jE9);
    class df {
        static __initStatic() {
            this.id = "Http"
        }
        __init() {
            this.name = df.id
        }
        constructor(A = {}) {
            df.prototype.__init.call(this), this._breadcrumbs = typeof A.breadcrumbs === "undefined" ? !0 : A.breadcrumbs, this._tracing = !A.tracing ? void 0 : A.tracing === !0 ? {} : A.tracing
        }
        setupOnce(A, B) {
            let Q = nl([B, "call", (Y) => Y(), "access", (Y) => Y.getClient, "call", (Y) => Y(), "optionalAccess", (Y) => Y.getOptions, "call", (Y) => Y()]),
                Z = Nd0(this._tracing, Q);
            if (!this._breadcrumbs && !Z) return;
            if (Q && Q.instrumenter !== "sentry") {
                _l1.DEBUG_BUILD && cK.logger.log("HTTP Integration is skipped because of instrumenter configuration.");
                return
            }
            let D = Ld0(Z, this._tracing, Q),
                G = nl([Q, "optionalAccess", (Y) => Y.tracePropagationTargets]) || nl([this, "access", (Y) => Y._tracing, "optionalAccess", (Y) => Y.tracePropagationTargets]),
                F = W1("http"),
                I = qd0(F, this._breadcrumbs, D, G);
            if (cK.fill(F, "get", I), cK.fill(F, "request", I), SE9.NODE_VERSION.major > 8) {
                let Y = W1("https"),
                    W = qd0(Y, this._breadcrumbs, D, G);
                cK.fill(Y, "get", W), cK.fill(Y, "request", W)
            }
        }
    }
    df.__initStatic();

    function qd0(A, B, Q, Z) {
        let D = new cK.LRUMap(100),
            G = new cK.LRUMap(100),
            F = (W) => {
                if (Q === void 0) return !0;
                let J = D.get(W);
                if (J !== void 0) return J;
                let X = Q(W);
                return D.set(W, X), X
            },
            I = (W) => {
                if (Z === void 0) return !0;
                let J = G.get(W);
                if (J !== void 0) return J;
                let X = cK.stringMatchesSomePattern(W, Z);
                return G.set(W, X), X
            };

        function Y(W, J, X, V) {
            if (!fW.getCurrentHub().getIntegration(df)) return;
            fW.addBreadcrumb({
                category: "http",
                data: {
                    status_code: V && V.statusCode,
                    ...J
                },
                type: "http"
            }, {
                event: W,
                request: X,
                response: V
            })
        }
        return function W(J) {
            return function X(...V) {
                let K = VB1.normalizeRequestArgs(A, V),
                    C = K[0],
                    H = VB1.extractRawUrl(C),
                    z = VB1.extractUrl(C),
                    $ = fW.getClient();
                if (fW.isSentryRequestUrl(z, $)) return J.apply(A, K);
                let L = fW.getCurrentScope(),
                    N = fW.getIsolationScope(),
                    R = fW.getActiveSpan(),
                    O = _E9(z, C),
                    P = F(H) ? nl([R, "optionalAccess", (j) => j.startChild, "call", (j) => j({
                        op: "http.client",
                        origin: "auto.http.node.http",
                        description: `${O["http.method"]} ${O.url}`,
                        data: O
                    })]) : void 0;
                if ($ && I(H)) {
                    let {
                        traceId: j,
                        spanId: b,
                        sampled: y,
                        dsc: c
                    } = {
                        ...N.getPropagationContext(),
                        ...L.getPropagationContext()
                    }, h = P ? fW.spanToTraceHeader(P) : cK.generateSentryTraceHeader(j, b, y), a = cK.dynamicSamplingContextToSentryBaggageHeader(c || (P ? fW.getDynamicSamplingContextFromSpan(P) : fW.getDynamicSamplingContextFromClient(j, $, L)));
                    kE9(C, z, h, a)
                } else _l1.DEBUG_BUILD && cK.logger.log(`[Tracing] Not adding sentry-trace header to outgoing request (${z}) due to mismatching tracePropagationTargets option.`);
                return J.apply(A, K).once("response", function(j) {
                    let b = this;
                    if (B) Y("response", O, b, j);
                    if (P) {
                        if (j.statusCode) fW.setHttpStatus(P, j.statusCode);
                        P.updateName(VB1.cleanSpanDescription(fW.spanToJSON(P).description || "", C, b) || ""), P.end()
                    }
                }).once("error", function() {
                    let j = this;
                    if (B) Y("error", O, j);
                    if (P) fW.setHttpStatus(P, 500), P.updateName(VB1.cleanSpanDescription(fW.spanToJSON(P).description || "", C, j) || ""), P.end()
                })
            }
        }
    }

    function kE9(A, B, Q, Z) {
        if ((A.headers || {})["sentry-trace"]) return;
        _l1.DEBUG_BUILD && cK.logger.log(`[Tracing] Adding sentry-trace header ${Q} to outgoing request to "${B}": `), A.headers = {
            ...A.headers,
            "sentry-trace": Q,
            ...Z && Z.length > 0 && {
                baggage: xE9(A, Z)
            }
        }
    }

    function _E9(A, B) {
        let Q = B.method || "GET",
            Z = {
                url: A,
                "http.method": Q
            };
        if (B.hash) Z["http.fragment"] = B.hash.substring(1);
        if (B.search) Z["http.query"] = B.search.substring(1);
        return Z
    }

    function xE9(A, B) {
        if (!A.headers || !A.headers.baggage) return B;
        else if (!B) return A.headers.baggage;
        else if (Array.isArray(A.headers.baggage)) return [...A.headers.baggage, B];
        return [A.headers.baggage, B]
    }

    function Nd0(A, B) {
        return A === void 0 ? !1 : A.enableIfHasTracingEnabled ? fW.hasTracingEnabled(B) : !0
    }

    function Ld0(A, B, Q) {
        return A ? nl([B, "optionalAccess", (D) => D.shouldCreateSpanForRequest]) || nl([Q, "optionalAccess", (D) => D.shouldCreateSpanForRequest]) : () => !1
    }
    Md0.Http = df;
    Md0._getShouldCreateSpanForRequest = Ld0;
    Md0._shouldCreateSpans = Nd0;
    Md0.httpIntegration = yE9
});
var Td0 = E((Od0) => {
    Object.defineProperty(Od0, "__esModule", {
        value: !0
    });

    function gE9(A, B, Q) {
        let Z = 0,
            D = 5,
            G = 0;
        return setInterval(() => {
            if (G === 0) {
                if (Z > A) {
                    if (D *= 2, Q(D), D > 86400) D = 86400;
                    G = D
                }
            } else if (G -= 1, G === 0) B();
            Z = 0
        }, 1000).unref(), () => {
            Z += 1
        }
    }

    function xl1(A) {
        return A !== void 0 && (A.length === 0 || A === "?" || A === "<anonymous>")
    }

    function uE9(A, B) {
        return A === B || xl1(A) && xl1(B)
    }

    function Rd0(A) {
        if (A === void 0) return;
        return A.slice(-10).reduce((B, Q) => `${B},${Q.function},${Q.lineno},${Q.colno}`, "")
    }

    function mE9(A, B) {
        if (B === void 0) return;
        return Rd0(A(B, 1))
    }
    Od0.createRateLimiter = gE9;
    Od0.functionNamesMatch = uE9;
    Od0.hashFrames = Rd0;
    Od0.hashFromStack = mE9;
    Od0.isAnonymous = xl1
});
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
var jX1 = E((xd0) => {
    Object.defineProperty(xd0, "__esModule", {
        value: !0
    });
    var _d0 = kd0(),
        AU9 = _d0.LocalVariablesSync,
        BU9 = _d0.localVariablesSyncIntegration;
    xd0.LocalVariables = AU9;
    xd0.localVariablesIntegration = BU9
});
var yX1 = E((ud0) => {
    Object.defineProperty(ud0, "__esModule", {
        value: !0
    });
    var vd0 = W1("fs"),
        bd0 = W1("path"),
        fd0 = jQ(),
        fl1, hd0 = "Modules";

    function DU9() {
        try {
            return W1.cache ? Object.keys(W1.cache) : []
        } catch (A) {
            return []
        }
    }

    function GU9() {
        let A = W1.main && W1.main.paths || [],
            B = DU9(),
            Q = {},
            Z = {};
        return B.forEach((D) => {
            let G = D,
                F = () => {
                    let I = G;
                    if (G = bd0.dirname(I), !G || I === G || Z[I]) return;
                    if (A.indexOf(G) < 0) return F();
                    let Y = bd0.join(I, "package.json");
                    if (Z[I] = !0, !vd0.existsSync(Y)) return F();
                    try {
                        let W = JSON.parse(vd0.readFileSync(Y, "utf8"));
                        Q[W.name] = W.version
                    } catch (W) {}
                };
            F()
        }), Q
    }

    function FU9() {
        if (!fl1) fl1 = GU9();
        return fl1
    }
    var IU9 = () => {
            return {
                name: hd0,
                setupOnce() {},
                processEvent(A) {
                    return A.modules = {
                        ...A.modules,
                        ...FU9()
                    }, A
                }
            }
        },
        gd0 = fd0.defineIntegration(IU9),
        YU9 = fd0.convertIntegrationFnToClass(hd0, gd0);
    ud0.Modules = YU9;
    ud0.modulesIntegration = gd0
});
var gl1 = E((md0) => {
    Object.defineProperty(md0, "__esModule", {
        value: !0
    });
    var XU9 = jQ(),
        kX1 = EA(),
        hl1 = XB1(),
        VU9 = 2000;

    function KU9(A) {
        kX1.consoleSandbox(() => {
            console.error(A)
        });
        let B = XU9.getClient();
        if (B === void 0) hl1.DEBUG_BUILD && kX1.logger.warn("No NodeClient was defined, we are exiting the process now."), global.process.exit(1);
        let Q = B.getOptions(),
            Z = Q && Q.shutdownTimeout && Q.shutdownTimeout > 0 && Q.shutdownTimeout || VU9;
        B.close(Z).then((D) => {
            if (!D) hl1.DEBUG_BUILD && kX1.logger.warn("We reached the timeout for emptying the request buffer, still exiting now!");
            global.process.exit(1)
        }, (D) => {
            hl1.DEBUG_BUILD && kX1.logger.error(D)
        })
    }
    md0.logAndExitProcess = KU9
});
var xX1 = E((id0) => {
    Object.defineProperty(id0, "__esModule", {
        value: !0
    });
    var _X1 = jQ(),
        HU9 = EA(),
        zU9 = XB1(),
        dd0 = gl1(),
        cd0 = "OnUncaughtException",
        EU9 = (A = {}) => {
            let B = {
                exitEvenIfOtherHandlersAreRegistered: !0,
                ...A
            };
            return {
                name: cd0,
                setupOnce() {},
                setup(Q) {
                    global.process.on("uncaughtException", pd0(Q, B))
                }
            }
        },
        ld0 = _X1.defineIntegration(EU9),
        UU9 = _X1.convertIntegrationFnToClass(cd0, ld0);

    function pd0(A, B) {
        let Z = !1,
            D = !1,
            G = !1,
            F, I = A.getOptions();
        return Object.assign((Y) => {
            let W = dd0.logAndExitProcess;
            if (B.onFatalError) W = B.onFatalError;
            else if (I.onFatalError) W = I.onFatalError;
            let X = global.process.listeners("uncaughtException").reduce((K, C) => {
                    if (C.name === "domainUncaughtExceptionClear" || C.tag && C.tag === "sentry_tracingErrorCallback" || C._errorHandler) return K;
                    else return K + 1
                }, 0) === 0,
                V = B.exitEvenIfOtherHandlersAreRegistered || X;
            if (!Z) {
                if (F = Y, Z = !0, _X1.getClient() === A) _X1.captureException(Y, {
                    originalException: Y,
                    captureContext: {
                        level: "fatal"
                    },
                    mechanism: {
                        handled: !1,
                        type: "onuncaughtexception"
                    }
                });
                if (!G && V) G = !0, W(Y)
            } else if (V) {
                if (G) zU9.DEBUG_BUILD && HU9.logger.warn("uncaught exception after calling fatal error shutdown callback - this is bad! forcing shutdown"), dd0.logAndExitProcess(Y);
                else if (!D) D = !0, setTimeout(() => {
                    if (!G) G = !0, W(F, Y)
                }, 2000)
            }
        }, {
            _errorHandler: !0
        })
    }
    id0.OnUncaughtException = UU9;
    id0.makeErrorHandler = pd0;
    id0.onUncaughtExceptionIntegration = ld0
});
var bX1 = E((od0) => {
    Object.defineProperty(od0, "__esModule", {
        value: !0
    });
    var vX1 = jQ(),
        nd0 = EA(),
        NU9 = gl1(),
        ad0 = "OnUnhandledRejection",
        LU9 = (A = {}) => {
            let B = A.mode || "warn";
            return {
                name: ad0,
                setupOnce() {},
                setup(Q) {
                    global.process.on("unhandledRejection", rd0(Q, {
                        mode: B
                    }))
                }
            }
        },
        sd0 = vX1.defineIntegration(LU9),
        MU9 = vX1.convertIntegrationFnToClass(ad0, sd0);

    function rd0(A, B) {
        return function Q(Z, D) {
            if (vX1.getClient() !== A) return;
            vX1.captureException(Z, {
                originalException: D,
                captureContext: {
                    extra: {
                        unhandledPromiseRejection: !0
                    }
                },
                mechanism: {
                    handled: !1,
                    type: "onunhandledrejection"
                }
            }), RU9(Z, B)
        }
    }

    function RU9(A, B) {
        let Q = "This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason:";
        if (B.mode === "warn") nd0.consoleSandbox(() => {
            console.warn(Q), console.error(A && A.stack ? A.stack : A)
        });
        else if (B.mode === "strict") nd0.consoleSandbox(() => {
            console.warn(Q)
        }), NU9.logAndExitProcess(A)
    }
    od0.OnUnhandledRejection = MU9;
    od0.makeUnhandledPromiseHandler = rd0;
    od0.onUnhandledRejectionIntegration = sd0
});
var fX1 = E((Qc0) => {
    Object.defineProperty(Qc0, "__esModule", {
        value: !0
    });
    var SU9 = W1("http"),
        jU9 = W1("url"),
        td0 = jQ(),
        al = EA(),
        ed0 = "Spotlight",
        yU9 = (A = {}) => {
            let B = {
                sidecarUrl: A.sidecarUrl || "http://localhost:8969/stream"
            };
            return {
                name: ed0,
                setupOnce() {},
                setup(Q) {
                    if (typeof process === "object" && process.env) al.logger.warn("[Spotlight] It seems you're not in dev mode. Do you really want to have Spotlight enabled?");
                    _U9(Q, B)
                }
            }
        },
        Ac0 = td0.defineIntegration(yU9),
        kU9 = td0.convertIntegrationFnToClass(ed0, Ac0);

    function _U9(A, B) {
        let Q = xU9(B.sidecarUrl);
        if (!Q) return;
        let Z = 0;
        if (typeof A.on !== "function") {
            al.logger.warn("[Spotlight] Cannot connect to spotlight due to missing method on SDK client (`client.on`)");
            return
        }
        A.on("beforeEnvelope", (D) => {
            if (Z > 3) {
                al.logger.warn("[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests");
                return
            }
            let G = al.serializeEnvelope(D),
                I = Bc0()({
                    method: "POST",
                    path: Q.pathname,
                    hostname: Q.hostname,
                    port: Q.port,
                    headers: {
                        "Content-Type": "application/x-sentry-envelope"
                    }
                }, (Y) => {
                    Y.on("data", () => {}), Y.on("end", () => {}), Y.setEncoding("utf8")
                });
            I.on("error", () => {
                Z++, al.logger.warn("[Spotlight] Failed to send envelope to Spotlight Sidecar")
            }), I.write(G), I.end()
        })
    }

    function xU9(A) {
        try {
            return new jU9.URL(`${A}`)
        } catch (B) {
            al.logger.warn(`[Spotlight] Invalid sidecar URL: ${A}`);
            return
        }
    }

    function Bc0() {
        let {
            request: A
        } = SU9;
        if (vU9(A)) return A.__sentry_original__;
        return A
    }

    function vU9(A) {
        return "__sentry_original__" in A
    }
    Qc0.Spotlight = kU9;
    Qc0.getNativeHttpRequest = Bc0;
    Qc0.spotlightIntegration = Ac0
});
var gX1 = E((Zc0) => {
    var {
        _optionalChain: hX1
    } = EA();
    Object.defineProperty(Zc0, "__esModule", {
        value: !0
    });
    var bG = jQ(),
        cf = EA(),
        gU9 = gf();
    Zc0.ChannelName = void 0;
    (function(A) {
        A.RequestCreate = "undici:request:create";
        let Q = "undici:request:headers";
        A.RequestEnd = Q;
        let Z = "undici:request:error";
        A.RequestError = Z
    })(Zc0.ChannelName || (Zc0.ChannelName = {}));
    var uU9 = (A) => {
            return new IV(A)
        },
        mU9 = bG.defineIntegration(uU9);
    class IV {
        static __initStatic() {
            this.id = "Undici"
        }
        __init() {
            this.name = IV.id
        }
        __init2() {
            this._createSpanUrlMap = new cf.LRUMap(100)
        }
        __init3() {
            this._headersUrlMap = new cf.LRUMap(100)
        }
        constructor(A = {}) {
            IV.prototype.__init.call(this), IV.prototype.__init2.call(this), IV.prototype.__init3.call(this), IV.prototype.__init4.call(this), IV.prototype.__init5.call(this), IV.prototype.__init6.call(this), this._options = {
                breadcrumbs: A.breadcrumbs === void 0 ? !0 : A.breadcrumbs,
                tracing: A.tracing,
                shouldCreateSpanForRequest: A.shouldCreateSpanForRequest
            }
        }
        setupOnce(A) {
            if (gU9.NODE_VERSION.major < 16) return;
            let B;
            try {
                B = W1("diagnostics_channel")
            } catch (Q) {}
            if (!B || !B.subscribe) return;
            B.subscribe(Zc0.ChannelName.RequestCreate, this._onRequestCreate), B.subscribe(Zc0.ChannelName.RequestEnd, this._onRequestEnd), B.subscribe(Zc0.ChannelName.RequestError, this._onRequestError)
        }
        _shouldCreateSpan(A) {
            if (this._options.tracing === !1 || this._options.tracing === void 0 && !bG.hasTracingEnabled()) return !1;
            if (this._options.shouldCreateSpanForRequest === void 0) return !0;
            let B = this._createSpanUrlMap.get(A);
            if (B !== void 0) return B;
            let Q = this._options.shouldCreateSpanForRequest(A);
            return this._createSpanUrlMap.set(A, Q), Q
        }
        __init4() {
            this._onRequestCreate = (A) => {
                if (!hX1([bG.getClient, "call", (J) => J(), "optionalAccess", (J) => J.getIntegration, "call", (J) => J(IV)])) return;
                let {
                    request: B
                } = A, Q = B.origin ? B.origin.toString() + B.path : B.path, Z = bG.getClient();
                if (!Z) return;
                if (bG.isSentryRequestUrl(Q, Z) || B.__sentry_span__ !== void 0) return;
                let D = Z.getOptions(),
                    G = bG.getCurrentScope(),
                    F = bG.getIsolationScope(),
                    I = bG.getActiveSpan(),
                    Y = this._shouldCreateSpan(Q) ? cU9(I, B, Q) : void 0;
                if (Y) B.__sentry_span__ = Y;
                if (((J) => {
                        if (D.tracePropagationTargets === void 0) return !0;
                        let X = this._headersUrlMap.get(J);
                        if (X !== void 0) return X;
                        let V = cf.stringMatchesSomePattern(J, D.tracePropagationTargets);
                        return this._headersUrlMap.set(J, V), V
                    })(Q)) {
                    let {
                        traceId: J,
                        spanId: X,
                        sampled: V,
                        dsc: K
                    } = {
                        ...F.getPropagationContext(),
                        ...G.getPropagationContext()
                    }, C = Y ? bG.spanToTraceHeader(Y) : cf.generateSentryTraceHeader(J, X, V), H = cf.dynamicSamplingContextToSentryBaggageHeader(K || (Y ? bG.getDynamicSamplingContextFromSpan(Y) : bG.getDynamicSamplingContextFromClient(J, Z, G)));
                    dU9(B, C, H)
                }
            }
        }
        __init5() {
            this._onRequestEnd = (A) => {
                if (!hX1([bG.getClient, "call", (G) => G(), "optionalAccess", (G) => G.getIntegration, "call", (G) => G(IV)])) return;
                let {
                    request: B,
                    response: Q
                } = A, Z = B.origin ? B.origin.toString() + B.path : B.path;
                if (bG.isSentryRequestUrl(Z, bG.getClient())) return;
                let D = B.__sentry_span__;
                if (D) bG.setHttpStatus(D, Q.statusCode), D.end();
                if (this._options.breadcrumbs) bG.addBreadcrumb({
                    category: "http",
                    data: {
                        method: B.method,
                        status_code: Q.statusCode,
                        url: Z
                    },
                    type: "http"
                }, {
                    event: "response",
                    request: B,
                    response: Q
                })
            }
        }
        __init6() {
            this._onRequestError = (A) => {
                if (!hX1([bG.getClient, "call", (D) => D(), "optionalAccess", (D) => D.getIntegration, "call", (D) => D(IV)])) return;
                let {
                    request: B
                } = A, Q = B.origin ? B.origin.toString() + B.path : B.path;
                if (bG.isSentryRequestUrl(Q, bG.getClient())) return;
                let Z = B.__sentry_span__;
                if (Z) Z.setStatus("internal_error"), Z.end();
                if (this._options.breadcrumbs) bG.addBreadcrumb({
                    category: "http",
                    data: {
                        method: B.method,
                        url: Q
                    },
                    level: "error",
                    type: "http"
                }, {
                    event: "error",
                    request: B
                })
            }
        }
    }
    IV.__initStatic();

    function dU9(A, B, Q) {
        let Z;
        if (Array.isArray(A.headers)) Z = A.headers.some((D) => D === "sentry-trace");
        else Z = A.headers.split(`\r
`).some((G) => G.startsWith("sentry-trace:"));
        if (Z) return;
        if (A.addHeader("sentry-trace", B), Q) A.addHeader("baggage", Q)
    }

    function cU9(A, B, Q) {
        let Z = cf.parseUrl(Q),
            D = B.method || "GET",
            G = {
                "http.method": D
            };
        if (Z.search) G["http.query"] = Z.search;
        if (Z.hash) G["http.fragment"] = Z.hash;
        return hX1([A, "optionalAccess", (F) => F.startChild, "call", (F) => F({
            op: "http.client",
            origin: "auto.http.node.undici",
            description: `${D} ${cf.getSanitizedUrlString(Z)}`,
            data: G
        })])
    }
    Zc0.Undici = IV;
    Zc0.nativeNodeFetchintegration = mU9
});
var ul1 = E((Fc0) => {
    Object.defineProperty(Fc0, "__esModule", {
        value: !0
    });
    var Dc0 = W1("path"),
        iU9 = EA();

    function Gc0(A) {
        return A.replace(/^[A-Z]:/, "").replace(/\\/g, "/")
    }

    function nU9(A = process.argv[1] ? iU9.dirname(process.argv[1]) : process.cwd(), B = Dc0.sep === "\\") {
        let Q = B ? Gc0(A) : A;
        return (Z) => {
            if (!Z) return;
            let D = B ? Gc0(Z) : Z,
                {
                    dir: G,
                    base: F,
                    ext: I
                } = Dc0.posix.parse(D);
            if (I === ".js" || I === ".mjs" || I === ".cjs") F = F.slice(0, I.length * -1);
            if (!G) G = ".";
            let Y = G.lastIndexOf("/node_modules");
            if (Y > -1) return `${G.slice(Y+14).replace(/\//g,".")}:${F}`;
            if (G.startsWith(Q)) {
                let W = G.slice(Q.length + 1).replace(/\//g, ".");
                if (W) W += ":";
                return W += F, W
            }
            return F
        }
    }
    Fc0.createGetModuleFromFilename = nU9
});
var ml1 = E((Xc0) => {
    var {
        _optionalChain: sU9
    } = EA();
    Object.defineProperty(Xc0, "__esModule", {
        value: !0
    });
    var rH = jQ(),
        lf = EA(),
        rU9 = rm0(),
        oU9 = Rl1(),
        tU9 = LX1(),
        eU9 = MX1(),
        Aw9 = OX1(),
        Bw9 = TX1(),
        Qw9 = jX1(),
        Zw9 = yX1(),
        Dw9 = xX1(),
        Gw9 = bX1(),
        Fw9 = fX1(),
        Iw9 = gX1(),
        Yw9 = ul1(),
        Ww9 = Pl1(),
        Ic0 = [rH.inboundFiltersIntegration(), rH.functionToStringIntegration(), rH.linkedErrorsIntegration(), rH.requestDataIntegration(), tU9.consoleIntegration(), Bw9.httpIntegration(), Iw9.nativeNodeFetchintegration(), Dw9.onUncaughtExceptionIntegration(), Gw9.onUnhandledRejectionIntegration(), Aw9.contextLinesIntegration(), Qw9.localVariablesIntegration(), eU9.nodeContextIntegration(), Zw9.modulesIntegration()];

    function Yc0(A) {
        let B = rH.getMainCarrier(),
            Q = sU9([B, "access", (Z) => Z.__SENTRY__, "optionalAccess", (Z) => Z.integrations]) || [];
        return [...Ic0, ...Q]
    }

    function Jw9(A = {}) {
        if (rU9.setNodeAsyncContextStrategy(), A.defaultIntegrations === void 0) A.defaultIntegrations = Yc0();
        if (A.dsn === void 0 && process.env.SENTRY_DSN) A.dsn = process.env.SENTRY_DSN;
        let B = process.env.SENTRY_TRACES_SAMPLE_RATE;
        if (A.tracesSampleRate === void 0 && B) {
            let Z = parseFloat(B);
            if (isFinite(Z)) A.tracesSampleRate = Z
        }
        if (A.release === void 0) {
            let Z = Wc0();
            if (Z !== void 0) A.release = Z;
            else A.autoSessionTracking = !1
        }
        if (A.environment === void 0 && process.env.SENTRY_ENVIRONMENT) A.environment = process.env.SENTRY_ENVIRONMENT;
        if (A.autoSessionTracking === void 0 && A.dsn !== void 0) A.autoSessionTracking = !0;
        if (A.instrumenter === void 0) A.instrumenter = "sentry";
        let Q = {
            ...A,
            stackParser: lf.stackParserFromStackParserOptions(A.stackParser || Jc0),
            integrations: rH.getIntegrationsToSetup(A),
            transport: A.transport || Ww9.makeNodeTransport
        };
        if (rH.initAndBind(A.clientClass || oU9.NodeClient, Q), A.autoSessionTracking) Vw9();
        if (Kw9(), A.spotlight) {
            let Z = rH.getClient();
            if (Z && Z.addIntegration) {
                let D = Z.getOptions().integrations;
                for (let G of D) Z.addIntegration(G);
                Z.addIntegration(Fw9.spotlightIntegration({
                    sidecarUrl: typeof A.spotlight === "string" ? A.spotlight : void 0
                }))
            }
        }
    }

    function Xw9(A) {
        if (A === void 0) return !1;
        let B = A && A.getOptions();
        if (B && B.autoSessionTracking !== void 0) return B.autoSessionTracking;
        return !1
    }

    function Wc0(A) {
        if (process.env.SENTRY_RELEASE) return process.env.SENTRY_RELEASE;
        if (lf.GLOBAL_OBJ.SENTRY_RELEASE && lf.GLOBAL_OBJ.SENTRY_RELEASE.id) return lf.GLOBAL_OBJ.SENTRY_RELEASE.id;
        return process.env.GITHUB_SHA || process.env.COMMIT_REF || process.env.VERCEL_GIT_COMMIT_SHA || process.env.VERCEL_GITHUB_COMMIT_SHA || process.env.VERCEL_GITLAB_COMMIT_SHA || process.env.VERCEL_BITBUCKET_COMMIT_SHA || process.env.ZEIT_GITHUB_COMMIT_SHA || process.env.ZEIT_GITLAB_COMMIT_SHA || process.env.ZEIT_BITBUCKET_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || A
    }
    var Jc0 = lf.createStackParser(lf.nodeStackLineParser(Yw9.createGetModuleFromFilename()));

    function Vw9() {
        rH.startSession(), process.on("beforeExit", () => {
            let A = rH.getIsolationScope().getSession();
            if (A && !["exited", "crashed"].includes(A.status)) rH.endSession()
        })
    }

    function Kw9() {
        let A = (process.env.SENTRY_USE_ENVIRONMENT || "").toLowerCase();
        if (!["false", "n", "no", "off", "0"].includes(A)) {
            let B = process.env.SENTRY_TRACE,
                Q = process.env.SENTRY_BAGGAGE,
                Z = lf.propagationContextFromHeaders(B, Q);
            rH.getCurrentScope().setPropagationContext(Z)
        }
    }
    Xc0.defaultIntegrations = Ic0;
    Xc0.defaultStackParser = Jc0;
    Xc0.getDefaultIntegrations = Yc0;
    Xc0.getSentryRelease = Wc0;
    Xc0.init = Jw9;
    Xc0.isAutoSessionTrackingEnabled = Xw9
});
var Kc0 = E((Vc0) => {
    Object.defineProperty(Vc0, "__esModule", {
        value: !0
    });
    var uX1 = W1("fs"),
        dl1 = W1("path");

    function $w9(A) {
        let B = dl1.resolve(A);
        if (!uX1.existsSync(B)) throw new Error(`Cannot read contents of ${B}. Directory does not exist.`);
        if (!uX1.statSync(B).isDirectory()) throw new Error(`Cannot read contents of ${B}, because it is not a directory.`);
        let Q = (Z) => {
            return uX1.readdirSync(Z).reduce((D, G) => {
                let F = dl1.join(Z, G);
                if (uX1.statSync(F).isDirectory()) return D.concat(Q(F));
                return D.push(F), D
            }, [])
        };
        return Q(B).map((Z) => dl1.relative(B, Z))
    }
    Vc0.deepReadDirSync = $w9
});
var Cc0 = E((Nw9) => {
    /*! @sentry/node 7.120.3 (5a833b4) | https://github.com/getsentry/sentry-javascript */
    Nw9.base64WorkerScript = "aW1wb3J0IHsgU2Vzc2lvbiB9IGZyb20gJ2luc3BlY3Rvcic7CmltcG9ydCB7IHdvcmtlckRhdGEsIHBhcmVudFBvcnQgfSBmcm9tICd3b3JrZXJfdGhyZWFkcyc7CmltcG9ydCB7IHBvc2l4LCBzZXAgfSBmcm9tICdwYXRoJzsKaW1wb3J0ICogYXMgaHR0cCBmcm9tICdodHRwJzsKaW1wb3J0ICogYXMgaHR0cHMgZnJvbSAnaHR0cHMnOwppbXBvcnQgeyBSZWFkYWJsZSB9IGZyb20gJ3N0cmVhbSc7CmltcG9ydCB7IFVSTCB9IGZyb20gJ3VybCc7CmltcG9ydCB7IGNyZWF0ZUd6aXAgfSBmcm9tICd6bGliJzsKaW1wb3J0ICogYXMgbmV0IGZyb20gJ25ldCc7CmltcG9ydCAqIGFzIHRscyBmcm9tICd0bHMnOwoKLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC91bmJvdW5kLW1ldGhvZApjb25zdCBvYmplY3RUb1N0cmluZyA9IE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmc7CgovKioKICogQ2hlY2tzIHdoZXRoZXIgZ2l2ZW4gdmFsdWUncyB0eXBlIGlzIG9uZSBvZiBhIGZldyBFcnJvciBvciBFcnJvci1saWtlCiAqIHtAbGluayBpc0Vycm9yfS4KICoKICogQHBhcmFtIHdhdCBBIHZhbHVlIHRvIGJlIGNoZWNrZWQuCiAqIEByZXR1cm5zIEEgYm9vbGVhbiByZXByZXNlbnRpbmcgdGhlIHJlc3VsdC4KICovCmZ1bmN0aW9uIGlzRXJyb3Iod2F0KSB7CiAgc3dpdGNoIChvYmplY3RUb1N0cmluZy5jYWxsKHdhdCkpIHsKICAgIGNhc2UgJ1tvYmplY3QgRXJyb3JdJzoKICAgIGNhc2UgJ1tvYmplY3QgRXhjZXB0aW9uXSc6CiAgICBjYXNlICdbb2JqZWN0IERPTUV4Y2VwdGlvbl0nOgogICAgICByZXR1cm4gdHJ1ZTsKICAgIGRlZmF1bHQ6CiAgICAgIHJldHVybiBpc0luc3RhbmNlT2Yod2F0LCBFcnJvcik7CiAgfQp9Ci8qKgogKiBDaGVja3Mgd2hldGhlciBnaXZlbiB2YWx1ZSBpcyBhbiBpbnN0YW5jZSBvZiB0aGUgZ2l2ZW4gYnVpbHQtaW4gY2xhc3MuCiAqCiAqIEBwYXJhbSB3YXQgVGhlIHZhbHVlIHRvIGJlIGNoZWNrZWQKICogQHBhcmFtIGNsYXNzTmFtZQogKiBAcmV0dXJucyBBIGJvb2xlYW4gcmVwcmVzZW50aW5nIHRoZSByZXN1bHQuCiAqLwpmdW5jdGlvbiBpc0J1aWx0aW4od2F0LCBjbGFzc05hbWUpIHsKICByZXR1cm4gb2JqZWN0VG9TdHJpbmcuY2FsbCh3YXQpID09PSBgW29iamVjdCAke2NsYXNzTmFtZX1dYDsKfQoKLyoqCiAqIENoZWNrcyB3aGV0aGVyIGdpdmVuIHZhbHVlJ3MgdHlwZSBpcyBhIHN0cmluZwogKiB7QGxpbmsgaXNTdHJpbmd9LgogKgogKiBAcGFyYW0gd2F0IEEgdmFsdWUgdG8gYmUgY2hlY2tlZC4KICogQHJldHVybnMgQSBib29sZWFuIHJlcHJlc2VudGluZyB0aGUgcmVzdWx0LgogKi8KZnVuY3Rpb24gaXNTdHJpbmcod2F0KSB7CiAgcmV0dXJuIGlzQnVpbHRpbih3YXQsICdTdHJpbmcnKTsKfQoKLyoqCiAqIENoZWNrcyB3aGV0aGVyIGdpdmVuIHZhbHVlJ3MgdHlwZSBpcyBhbiBvYmplY3QgbGl0ZXJhbCwgb3IgYSBjbGFzcyBpbnN0YW5jZS4KICoge0BsaW5rIGlzUGxhaW5PYmplY3R9LgogKgogKiBAcGFyYW0gd2F0IEEgdmFsdWUgdG8gYmUgY2hlY2tlZC4KICogQHJldHVybnMgQSBib29sZWFuIHJlcHJlc2VudGluZyB0aGUgcmVzdWx0LgogKi8KZnVuY3Rpb24gaXNQbGFpbk9iamVjdCh3YXQpIHsKICByZXR1cm4gaXNCdWlsdGluKHdhdCwgJ09iamVjdCcpOwp9CgovKioKICogQ2hlY2tzIHdoZXRoZXIgZ2l2ZW4gdmFsdWUncyB0eXBlIGlzIGFuIEV2ZW50IGluc3RhbmNlCiAqIHtAbGluayBpc0V2ZW50fS4KICoKICogQHBhcmFtIHdhdCBBIHZhbHVlIHRvIGJlIGNoZWNrZWQuCiAqIEByZXR1cm5zIEEgYm9vbGVhbiByZXByZXNlbnRpbmcgdGhlIHJlc3VsdC4KICovCmZ1bmN0aW9uIGlzRXZlbnQod2F0KSB7CiAgcmV0dXJuIHR5cGVvZiBFdmVudCAhPT0gJ3VuZGVmaW5lZCcgJiYgaXNJbnN0YW5jZU9mKHdhdCwgRXZlbnQpOwp9CgovKioKICogQ2hlY2tzIHdoZXRoZXIgZ2l2ZW4gdmFsdWUncyB0eXBlIGlzIGFuIEVsZW1lbnQgaW5zdGFuY2UKICoge0BsaW5rIGlzRWxlbWVudH0uCiAqCiAqIEBwYXJhbSB3YXQgQSB2YWx1ZSB0byBiZSBjaGVja2VkLgogKiBAcmV0dXJucyBBIGJvb2xlYW4gcmVwcmVzZW50aW5nIHRoZSByZXN1bHQuCiAqLwpmdW5jdGlvbiBpc0VsZW1lbnQod2F0KSB7CiAgcmV0dXJuIHR5cGVvZiBFbGVtZW50ICE9PSAndW5kZWZpbmVkJyAmJiBpc0luc3RhbmNlT2Yod2F0LCBFbGVtZW50KTsKfQoKLyoqCiAqIENoZWNrcyB3aGV0aGVyIGdpdmVuIHZhbHVlIGhhcyBhIHRoZW4gZnVuY3Rpb24uCiAqIEBwYXJhbSB3YXQgQSB2YWx1ZSB0byBiZSBjaGVja2VkLgogKi8KZnVuY3Rpb24gaXNUaGVuYWJsZSh3YXQpIHsKICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLXVuc2FmZS1tZW1iZXItYWNjZXNzCiAgcmV0dXJuIEJvb2xlYW4od2F0ICYmIHdhdC50aGVuICYmIHR5cGVvZiB3YXQudGhlbiA9PT0gJ2Z1bmN0aW9uJyk7Cn0KCi8qKgogKiBDaGVja3Mgd2hldGhlciBnaXZlbiB2YWx1ZSdzIHR5cGUgaXMgYSBTeW50aGV0aWNFdmVudAogKiB7QGxpbmsgaXNTeW50aGV0aWNFdmVudH0uCiAqCiAqIEBwYXJhbSB3YXQgQSB2YWx1ZSB0byBiZSBjaGVja2VkLgogKiBAcmV0dXJucyBBIGJvb2xlYW4gcmVwcmVzZW50aW5nIHRoZSByZXN1bHQuCiAqLwpmdW5jdGlvbiBpc1N5bnRoZXRpY0V2ZW50KHdhdCkgewogIHJldHVybiBpc1BsYWluT2JqZWN0KHdhdCkgJiYgJ25hdGl2ZUV2ZW50JyBpbiB3YXQgJiYgJ3ByZXZlbnREZWZhdWx0JyBpbiB3YXQgJiYgJ3N0b3BQcm9wYWdhdGlvbicgaW4gd2F0Owp9CgovKioKICogQ2hlY2tzIHdoZXRoZXIgZ2l2ZW4gdmFsdWUgaXMgTmFOCiAqIHtAbGluayBpc05hTn0uCiAqCiAqIEBwYXJhbSB3YXQgQSB2YWx1ZSB0byBiZSBjaGVja2VkLgogKiBAcmV0dXJucyBBIGJvb2xlYW4gcmVwcmVzZW50aW5nIHRoZSByZXN1bHQuCiAqLwpmdW5jdGlvbiBpc05hTiQxKHdhdCkgewogIHJldHVybiB0eXBlb2Ygd2F0ID09PSAnbnVtYmVyJyAmJiB3YXQgIT09IHdhdDsKfQoKLyoqCiAqIENoZWNrcyB3aGV0aGVyIGdpdmVuIHZhbHVlJ3MgdHlwZSBpcyBhbiBpbnN0YW5jZSBvZiBwcm92aWRlZCBjb25zdHJ1Y3Rvci4KICoge0BsaW5rIGlzSW5zdGFuY2VPZn0uCiAqCiAqIEBwYXJhbSB3YXQgQSB2YWx1ZSB0byBiZSBjaGVja2VkLgogKiBAcGFyYW0gYmFzZSBBIGNvbnN0cnVjdG9yIHRvIGJlIHVzZWQgaW4gYSBjaGVjay4KICogQHJldHVybnMgQSBib29sZWFuIHJlcHJlc2VudGluZyB0aGUgcmVzdWx0LgogKi8KZnVuY3Rpb24gaXNJbnN0YW5jZU9mKHdhdCwgYmFzZSkgewogIHRyeSB7CiAgICByZXR1cm4gd2F0IGluc3RhbmNlb2YgYmFzZTsKICB9IGNhdGNoIChfZSkgewogICAgcmV0dXJuIGZhbHNlOwogIH0KfQoKLyoqCiAqIENoZWNrcyB3aGV0aGVyIGdpdmVuIHZhbHVlJ3MgdHlwZSBpcyBhIFZ1ZSBWaWV3TW9kZWwuCiAqCiAqIEBwYXJhbSB3YXQgQSB2YWx1ZSB0byBiZSBjaGVja2VkLgogKiBAcmV0dXJucyBBIGJvb2xlYW4gcmVwcmVzZW50aW5nIHRoZSByZXN1bHQuCiAqLwpmdW5jdGlvbiBpc1Z1ZVZpZXdNb2RlbCh3YXQpIHsKICAvLyBOb3QgdXNpbmcgT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZyBiZWNhdXNlIGluIFZ1ZSAzIGl0IHdvdWxkIHJlYWQgdGhlIGluc3RhbmNlJ3MgU3ltYm9sKFN5bWJvbC50b1N0cmluZ1RhZykgcHJvcGVydHkuCiAgcmV0dXJuICEhKHR5cGVvZiB3YXQgPT09ICdvYmplY3QnICYmIHdhdCAhPT0gbnVsbCAmJiAoKHdhdCApLl9faXNWdWUgfHwgKHdhdCApLl9pc1Z1ZSkpOwp9CgovKiogSW50ZXJuYWwgZ2xvYmFsIHdpdGggY29tbW9uIHByb3BlcnRpZXMgYW5kIFNlbnRyeSBleHRlbnNpb25zICAqLwoKLy8gVGhlIGNvZGUgYmVsb3cgZm9yICdpc0dsb2JhbE9iaicgYW5kICdHTE9CQUxfT0JKJyB3YXMgY29waWVkIGZyb20gY29yZS1qcyBiZWZvcmUgbW9kaWZpY2F0aW9uCi8vIGh0dHBzOi8vZ2l0aHViLmNvbS96bG9pcm9jay9jb3JlLWpzL2Jsb2IvMWI5NDRkZjU1MjgyY2RjOTljOTBkYjVmNDllYjBiNmVkYTJjYzBhMy9wYWNrYWdlcy9jb3JlLWpzL2ludGVybmFscy9nbG9iYWwuanMKLy8gY29yZS1qcyBoYXMgdGhlIGZvbGxvd2luZyBsaWNlbmNlOgovLwovLyBDb3B5cmlnaHQgKGMpIDIwMTQtMjAyMiBEZW5pcyBQdXNoa2FyZXYKLy8KLy8gUGVybWlzc2lvbiBpcyBoZXJlYnkgZ3JhbnRlZCwgZnJlZSBvZiBjaGFyZ2UsIHRvIGFueSBwZXJzb24gb2J0YWluaW5nIGEgY29weQovLyBvZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb24gZmlsZXMgKHRoZSAiU29mdHdhcmUiKSwgdG8gZGVhbAovLyBpbiB0aGUgU29mdHdhcmUgd2l0aG91dCByZXN0cmljdGlvbiwgaW5jbHVkaW5nIHdpdGhvdXQgbGltaXRhdGlvbiB0aGUgcmlnaHRzCi8vIHRvIHVzZSwgY29weSwgbW9kaWZ5LCBtZXJnZSwgcHVibGlzaCwgZGlzdHJpYnV0ZSwgc3VibGljZW5zZSwgYW5kL29yIHNlbGwKLy8gY29waWVzIG9mIHRoZSBTb2Z0d2FyZSwgYW5kIHRvIHBlcm1pdCBwZXJzb25zIHRvIHdob20gdGhlIFNvZnR3YXJlIGlzCi8vIGZ1cm5pc2hlZCB0byBkbyBzbywgc3ViamVjdCB0byB0aGUgZm9sbG93aW5nIGNvbmRpdGlvbnM6Ci8vCi8vIFRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIHNoYWxsIGJlIGluY2x1ZGVkIGluCi8vIGFsbCBjb3BpZXMgb3Igc3Vic3RhbnRpYWwgcG9ydGlvbnMgb2YgdGhlIFNvZnR3YXJlLgovLwovLyBUSEUgU09GVFdBUkUgSVMgUFJPVklERUQgIkFTIElTIiwgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwgRVhQUkVTUyBPUgovLyBJTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSwKLy8gRklUTkVTUyBGT1IgQSBQQVJUSUNVTEFSIFBVUlBPU0UgQU5EIE5PTklORlJJTkdFTUVOVC4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFCi8vIEFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkgQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVIKLy8gTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwgVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSwKLy8gT1VUIE9GIE9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgU09GVFdBUkUgT1IgVEhFIFVTRSBPUiBPVEhFUiBERUFMSU5HUyBJTgovLyBUSEUgU09GVFdBUkUuCgovKiogUmV0dXJucyAnb2JqJyBpZiBpdCdzIHRoZSBnbG9iYWwgb2JqZWN0LCBvdGhlcndpc2UgcmV0dXJucyB1bmRlZmluZWQgKi8KZnVuY3Rpb24gaXNHbG9iYWxPYmoob2JqKSB7CiAgcmV0dXJuIG9iaiAmJiBvYmouTWF0aCA9PSBNYXRoID8gb2JqIDogdW5kZWZpbmVkOwp9CgovKiogR2V0J3MgdGhlIGdsb2JhbCBvYmplY3QgZm9yIHRoZSBjdXJyZW50IEphdmFTY3JpcHQgcnVudGltZSAqLwpjb25zdCBHTE9CQUxfT0JKID0KICAodHlwZW9mIGdsb2JhbFRoaXMgPT0gJ29iamVjdCcgJiYgaXNHbG9iYWxPYmooZ2xvYmFsVGhpcykpIHx8CiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLXJlc3RyaWN0ZWQtZ2xvYmFscwogICh0eXBlb2Ygd2luZG93ID09ICdvYmplY3QnICYmIGlzR2xvYmFsT2JqKHdpbmRvdykpIHx8CiAgKHR5cGVvZiBzZWxmID09ICdvYmplY3QnICYmIGlzR2xvYmFsT2JqKHNlbGYpKSB8fAogICh0eXBlb2YgZ2xvYmFsID09ICdvYmplY3QnICYmIGlzR2xvYmFsT2JqKGdsb2JhbCkpIHx8CiAgKGZ1bmN0aW9uICgpIHsKICAgIHJldHVybiB0aGlzOwogIH0pKCkgfHwKICB7fTsKCi8qKgogKiBAZGVwcmVjYXRlZCBVc2UgR0xPQkFMX09CSiBpbnN0ZWFkIG9yIFdJTkRPVyBmcm9tIEBzZW50cnkvYnJvd3Nlci4gVGhpcyB3aWxsIGJlIHJlbW92ZWQgaW4gdjgKICovCmZ1bmN0aW9uIGdldEdsb2JhbE9iamVjdCgpIHsKICByZXR1cm4gR0xPQkFMX09CSiA7Cn0KCi8qKgogKiBSZXR1cm5zIGEgZ2xvYmFsIHNpbmdsZXRvbiBjb250YWluZWQgaW4gdGhlIGdsb2JhbCBgX19TRU5UUllfX2Agb2JqZWN0LgogKgogKiBJZiB0aGUgc2luZ2xldG9uIGRvZXNuJ3QgYWxyZWFkeSBleGlzdCBpbiBgX19TRU5UUllfX2AsIGl0IHdpbGwgYmUgY3JlYXRlZCB1c2luZyB0aGUgZ2l2ZW4gZmFjdG9yeQogKiBmdW5jdGlvbiBhbmQgYWRkZWQgdG8gdGhlIGBfX1NFTlRSWV9fYCBvYmplY3QuCiAqCiAqIEBwYXJhbSBuYW1lIG5hbWUgb2YgdGhlIGdsb2JhbCBzaW5nbGV0b24gb24gX19TRU5UUllfXwogKiBAcGFyYW0gY3JlYXRvciBjcmVhdG9yIEZhY3RvcnkgZnVuY3Rpb24gdG8gY3JlYXRlIHRoZSBzaW5nbGV0b24gaWYgaXQgZG9lc24ndCBhbHJlYWR5IGV4aXN0IG9uIGBfX1NFTlRSWV9fYAogKiBAcGFyYW0gb2JqIChPcHRpb25hbCkgVGhlIGdsb2JhbCBvYmplY3Qgb24gd2hpY2ggdG8gbG9vayBmb3IgYF9fU0VOVFJZX19gLCBpZiBub3QgYEdMT0JBTF9PQkpgJ3MgcmV0dXJuIHZhbHVlCiAqIEByZXR1cm5zIHRoZSBzaW5nbGV0b24KICovCmZ1bmN0aW9uIGdldEdsb2JhbFNpbmdsZXRvbihuYW1lLCBjcmVhdG9yLCBvYmopIHsKICBjb25zdCBnYmwgPSAob2JqIHx8IEdMT0JBTF9PQkopIDsKICBjb25zdCBfX1NFTlRSWV9fID0gKGdibC5fX1NFTlRSWV9fID0gZ2JsLl9fU0VOVFJZX18gfHwge30pOwogIGNvbnN0IHNpbmdsZXRvbiA9IF9fU0VOVFJZX19bbmFtZV0gfHwgKF9fU0VOVFJZX19bbmFtZV0gPSBjcmVhdG9yKCkpOwogIHJldHVybiBzaW5nbGV0b247Cn0KCi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgpjb25zdCBXSU5ET1cgPSBnZXRHbG9iYWxPYmplY3QoKTsKCmNvbnN0IERFRkFVTFRfTUFYX1NUUklOR19MRU5HVEggPSA4MDsKCi8qKgogKiBHaXZlbiBhIGNoaWxkIERPTSBlbGVtZW50LCByZXR1cm5zIGEgcXVlcnktc2VsZWN0b3Igc3RhdGVtZW50IGRlc2NyaWJpbmcgdGhhdAogKiBhbmQgaXRzIGFuY2VzdG9ycwogKiBlLmcuIFtIVE1MRWxlbWVudF0gPT4gYm9keSA+IGRpdiA+IGlucHV0I2Zvby5idG5bbmFtZT1iYXpdCiAqIEByZXR1cm5zIGdlbmVyYXRlZCBET00gcGF0aAogKi8KZnVuY3Rpb24gaHRtbFRyZWVBc1N0cmluZygKICBlbGVtLAogIG9wdGlvbnMgPSB7fSwKKSB7CiAgaWYgKCFlbGVtKSB7CiAgICByZXR1cm4gJzx1bmtub3duPic7CiAgfQoKICAvLyB0cnkvY2F0Y2ggYm90aDoKICAvLyAtIGFjY2Vzc2luZyBldmVudC50YXJnZXQgKHNlZSBnZXRzZW50cnkvcmF2ZW4tanMjODM4LCAjNzY4KQogIC8vIC0gYGh0bWxUcmVlQXNTdHJpbmdgIGJlY2F1c2UgaXQncyBjb21wbGV4LCBhbmQganVzdCBhY2Nlc3NpbmcgdGhlIERPTSBpbmNvcnJlY3RseQogIC8vIC0gY2FuIHRocm93IGFuIGV4Y2VwdGlvbiBpbiBzb21lIGNpcmN1bXN0YW5jZXMuCiAgdHJ5IHsKICAgIGxldCBjdXJyZW50RWxlbSA9IGVsZW0gOwogICAgY29uc3QgTUFYX1RSQVZFUlNFX0hFSUdIVCA9IDU7CiAgICBjb25zdCBvdXQgPSBbXTsKICAgIGxldCBoZWlnaHQgPSAwOwogICAgbGV0IGxlbiA9IDA7CiAgICBjb25zdCBzZXBhcmF0b3IgPSAnID4gJzsKICAgIGNvbnN0IHNlcExlbmd0aCA9IHNlcGFyYXRvci5sZW5ndGg7CiAgICBsZXQgbmV4dFN0cjsKICAgIGNvbnN0IGtleUF0dHJzID0gQXJyYXkuaXNBcnJheShvcHRpb25zKSA/IG9wdGlvbnMgOiBvcHRpb25zLmtleUF0dHJzOwogICAgY29uc3QgbWF4U3RyaW5nTGVuZ3RoID0gKCFBcnJheS5pc0FycmF5KG9wdGlvbnMpICYmIG9wdGlvbnMubWF4U3RyaW5nTGVuZ3RoKSB8fCBERUZBVUxUX01BWF9TVFJJTkdfTEVOR1RIOwoKICAgIHdoaWxlIChjdXJyZW50RWxlbSAmJiBoZWlnaHQrKyA8IE1BWF9UUkFWRVJTRV9IRUlHSFQpIHsKICAgICAgbmV4dFN0ciA9IF9odG1sRWxlbWVudEFzU3RyaW5nKGN1cnJlbnRFbGVtLCBrZXlBdHRycyk7CiAgICAgIC8vIGJhaWwgb3V0IGlmCiAgICAgIC8vIC0gbmV4dFN0ciBpcyB0aGUgJ2h0bWwnIGVsZW1lbnQKICAgICAgLy8gLSB0aGUgbGVuZ3RoIG9mIHRoZSBzdHJpbmcgdGhhdCB3b3VsZCBiZSBjcmVhdGVkIGV4Y2VlZHMgbWF4U3RyaW5nTGVuZ3RoCiAgICAgIC8vICAgKGlnbm9yZSB0aGlzIGxpbWl0IGlmIHdlIGFyZSBvbiB0aGUgZmlyc3QgaXRlcmF0aW9uKQogICAgICBpZiAobmV4dFN0ciA9PT0gJ2h0bWwnIHx8IChoZWlnaHQgPiAxICYmIGxlbiArIG91dC5sZW5ndGggKiBzZXBMZW5ndGggKyBuZXh0U3RyLmxlbmd0aCA+PSBtYXhTdHJpbmdMZW5ndGgpKSB7CiAgICAgICAgYnJlYWs7CiAgICAgIH0KCiAgICAgIG91dC5wdXNoKG5leHRTdHIpOwoKICAgICAgbGVuICs9IG5leHRTdHIubGVuZ3RoOwogICAgICBjdXJyZW50RWxlbSA9IGN1cnJlbnRFbGVtLnBhcmVudE5vZGU7CiAgICB9CgogICAgcmV0dXJuIG91dC5yZXZlcnNlKCkuam9pbihzZXBhcmF0b3IpOwogIH0gY2F0Y2ggKF9vTykgewogICAgcmV0dXJuICc8dW5rbm93bj4nOwogIH0KfQoKLyoqCiAqIFJldHVybnMgYSBzaW1wbGUsIHF1ZXJ5LXNlbGVjdG9yIHJlcHJlc2VudGF0aW9uIG9mIGEgRE9NIGVsZW1lbnQKICogZS5nLiBbSFRNTEVsZW1lbnRdID0+IGlucHV0I2Zvby5idG5bbmFtZT1iYXpdCiAqIEByZXR1cm5zIGdlbmVyYXRlZCBET00gcGF0aAogKi8KZnVuY3Rpb24gX2h0bWxFbGVtZW50QXNTdHJpbmcoZWwsIGtleUF0dHJzKSB7CiAgY29uc3QgZWxlbSA9IGVsCgo7CgogIGNvbnN0IG91dCA9IFtdOwogIGxldCBjbGFzc05hbWU7CiAgbGV0IGNsYXNzZXM7CiAgbGV0IGtleTsKICBsZXQgYXR0cjsKICBsZXQgaTsKCiAgaWYgKCFlbGVtIHx8ICFlbGVtLnRhZ05hbWUpIHsKICAgIHJldHVybiAnJzsKICB9CgogIC8vIEB0cy1leHBlY3QtZXJyb3IgV0lORE9XIGhhcyBIVE1MRWxlbWVudAogIGlmIChXSU5ET1cuSFRNTEVsZW1lbnQpIHsKICAgIC8vIElmIHVzaW5nIHRoZSBjb21wb25lbnQgbmFtZSBhbm5vdGF0aW9uIHBsdWdpbiwgdGhpcyB2YWx1ZSBtYXkgYmUgYXZhaWxhYmxlIG9uIHRoZSBET00gbm9kZQogICAgaWYgKGVsZW0gaW5zdGFuY2VvZiBIVE1MRWxlbWVudCAmJiBlbGVtLmRhdGFzZXQgJiYgZWxlbS5kYXRhc2V0WydzZW50cnlDb21wb25lbnQnXSkgewogICAgICByZXR1cm4gZWxlbS5kYXRhc2V0WydzZW50cnlDb21wb25lbnQnXTsKICAgIH0KICB9CgogIG91dC5wdXNoKGVsZW0udGFnTmFtZS50b0xvd2VyQ2FzZSgpKTsKCiAgLy8gUGFpcnMgb2YgYXR0cmlidXRlIGtleXMgZGVmaW5lZCBpbiBgc2VyaWFsaXplQXR0cmlidXRlYCBhbmQgdGhlaXIgdmFsdWVzIG9uIGVsZW1lbnQuCiAgY29uc3Qga2V5QXR0clBhaXJzID0KICAgIGtleUF0dHJzICYmIGtleUF0dHJzLmxlbmd0aAogICAgICA/IGtleUF0dHJzLmZpbHRlcihrZXlBdHRyID0+IGVsZW0uZ2V0QXR0cmlidXRlKGtleUF0dHIpKS5tYXAoa2V5QXR0ciA9PiBba2V5QXR0ciwgZWxlbS5nZXRBdHRyaWJ1dGUoa2V5QXR0cildKQogICAgICA6IG51bGw7CgogIGlmIChrZXlBdHRyUGFpcnMgJiYga2V5QXR0clBhaXJzLmxlbmd0aCkgewogICAga2V5QXR0clBhaXJzLmZvckVhY2goa2V5QXR0clBhaXIgPT4gewogICAgICBvdXQucHVzaChgWyR7a2V5QXR0clBhaXJbMF19PSIke2tleUF0dHJQYWlyWzFdfSJdYCk7CiAgICB9KTsKICB9IGVsc2UgewogICAgaWYgKGVsZW0uaWQpIHsKICAgICAgb3V0LnB1c2goYCMke2VsZW0uaWR9YCk7CiAgICB9CgogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHByZWZlci1jb25zdAogICAgY2xhc3NOYW1lID0gZWxlbS5jbGFzc05hbWU7CiAgICBpZiAoY2xhc3NOYW1lICYmIGlzU3RyaW5nKGNsYXNzTmFtZSkpIHsKICAgICAgY2xhc3NlcyA9IGNsYXNzTmFtZS5zcGxpdCgvXHMrLyk7CiAgICAgIGZvciAoaSA9IDA7IGkgPCBjbGFzc2VzLmxlbmd0aDsgaSsrKSB7CiAgICAgICAgb3V0LnB1c2goYC4ke2NsYXNzZXNbaV19YCk7CiAgICAgIH0KICAgIH0KICB9CiAgY29uc3QgYWxsb3dlZEF0dHJzID0gWydhcmlhLWxhYmVsJywgJ3R5cGUnLCAnbmFtZScsICd0aXRsZScsICdhbHQnXTsKICBmb3IgKGkgPSAwOyBpIDwgYWxsb3dlZEF0dHJzLmxlbmd0aDsgaSsrKSB7CiAgICBrZXkgPSBhbGxvd2VkQXR0cnNbaV07CiAgICBhdHRyID0gZWxlbS5nZXRBdHRyaWJ1dGUoa2V5KTsKICAgIGlmIChhdHRyKSB7CiAgICAgIG91dC5wdXNoKGBbJHtrZXl9PSIke2F0dHJ9Il1gKTsKICAgIH0KICB9CiAgcmV0dXJuIG91dC5qb2luKCcnKTsKfQoKLyoqCiAqIFRoaXMgc2VydmVzIGFzIGEgYnVpbGQgdGltZSBmbGFnIHRoYXQgd2lsbCBiZSB0cnVlIGJ5IGRlZmF1bHQsIGJ1dCBmYWxzZSBpbiBub24tZGVidWcgYnVpbGRzIG9yIGlmIHVzZXJzIHJlcGxhY2UgYF9fU0VOVFJZX0RFQlVHX19gIGluIHRoZWlyIGdlbmVyYXRlZCBjb2RlLgogKgogKiBBVFRFTlRJT046IFRoaXMgY29uc3RhbnQgbXVzdCBuZXZlciBjcm9zcyBwYWNrYWdlIGJvdW5kYXJpZXMgKGkuZS4gYmUgZXhwb3J0ZWQpIHRvIGd1YXJhbnRlZSB0aGF0IGl0IGNhbiBiZSB1c2VkIGZvciB0cmVlIHNoYWtpbmcuCiAqLwpjb25zdCBERUJVR19CVUlMRCQxID0gKHR5cGVvZiBfX1NFTlRSWV9ERUJVR19fID09PSAndW5kZWZpbmVkJyB8fCBfX1NFTlRSWV9ERUJVR19fKTsKCi8qKiBQcmVmaXggZm9yIGxvZ2dpbmcgc3RyaW5ncyAqLwpjb25zdCBQUkVGSVggPSAnU2VudHJ5IExvZ2dlciAnOwoKY29uc3QgQ09OU09MRV9MRVZFTFMgPSBbCiAgJ2RlYnVnJywKICAnaW5mbycsCiAgJ3dhcm4nLAogICdlcnJvcicsCiAgJ2xvZycsCiAgJ2Fzc2VydCcsCiAgJ3RyYWNlJywKXSA7CgovKiogVGhpcyBtYXkgYmUgbXV0YXRlZCBieSB0aGUgY29uc29sZSBpbnN0cnVtZW50YXRpb24uICovCmNvbnN0IG9yaWdpbmFsQ29uc29sZU1ldGhvZHMKCiA9IHt9OwoKLyoqIEpTRG9jICovCgovKioKICogVGVtcG9yYXJpbHkgZGlzYWJsZSBzZW50cnkgY29uc29sZSBpbnN0cnVtZW50YXRpb25zLgogKgogKiBAcGFyYW0gY2FsbGJhY2sgVGhlIGZ1bmN0aW9uIHRvIHJ1biBhZ2FpbnN0IHRoZSBvcmlnaW5hbCBgY29uc29sZWAgbWVzc2FnZXMKICogQHJldHVybnMgVGhlIHJlc3VsdHMgb2YgdGhlIGNhbGxiYWNrCiAqLwpmdW5jdGlvbiBjb25zb2xlU2FuZGJveChjYWxsYmFjaykgewogIGlmICghKCdjb25zb2xlJyBpbiBHTE9CQUxfT0JKKSkgewogICAgcmV0dXJuIGNhbGxiYWNrKCk7CiAgfQoKICBjb25zdCBjb25zb2xlID0gR0xPQkFMX09CSi5jb25zb2xlIDsKICBjb25zdCB3cmFwcGVkRnVuY3MgPSB7fTsKCiAgY29uc3Qgd3JhcHBlZExldmVscyA9IE9iamVjdC5rZXlzKG9yaWdpbmFsQ29uc29sZU1ldGhvZHMpIDsKCiAgLy8gUmVzdG9yZSBhbGwgd3JhcHBlZCBjb25zb2xlIG1ldGhvZHMKICB3cmFwcGVkTGV2ZWxzLmZvckVhY2gobGV2ZWwgPT4gewogICAgY29uc3Qgb3JpZ2luYWxDb25zb2xlTWV0aG9kID0gb3JpZ2luYWxDb25zb2xlTWV0aG9kc1tsZXZlbF0gOwogICAgd3JhcHBlZEZ1bmNzW2xldmVsXSA9IGNvbnNvbGVbbGV2ZWxdIDsKICAgIGNvbnNvbGVbbGV2ZWxdID0gb3JpZ2luYWxDb25zb2xlTWV0aG9kOwogIH0pOwoKICB0cnkgewogICAgcmV0dXJuIGNhbGxiYWNrKCk7CiAgfSBmaW5hbGx5IHsKICAgIC8vIFJldmVydCByZXN0b3JhdGlvbiB0byB3cmFwcGVkIHN0YXRlCiAgICB3cmFwcGVkTGV2ZWxzLmZvckVhY2gobGV2ZWwgPT4gewogICAgICBjb25zb2xlW2xldmVsXSA9IHdyYXBwZWRGdW5jc1tsZXZlbF0gOwogICAgfSk7CiAgfQp9CgpmdW5jdGlvbiBtYWtlTG9nZ2VyKCkgewogIGxldCBlbmFibGVkID0gZmFsc2U7CiAgY29uc3QgbG9nZ2VyID0gewogICAgZW5hYmxlOiAoKSA9PiB7CiAgICAgIGVuYWJsZWQgPSB0cnVlOwogICAgfSwKICAgIGRpc2FibGU6ICgpID0+IHsKICAgICAgZW5hYmxlZCA9IGZhbHNlOwogICAgfSwKICAgIGlzRW5hYmxlZDogKCkgPT4gZW5hYmxlZCwKICB9OwoKICBpZiAoREVCVUdfQlVJTEQkMSkgewogICAgQ09OU09MRV9MRVZFTFMuZm9yRWFjaChuYW1lID0+IHsKICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnkKICAgICAgbG9nZ2VyW25hbWVdID0gKC4uLmFyZ3MpID0+IHsKICAgICAgICBpZiAoZW5hYmxlZCkgewogICAgICAgICAgY29uc29sZVNhbmRib3goKCkgPT4gewogICAgICAgICAgICBHTE9CQUxfT0JKLmNvbnNvbGVbbmFtZV0oYCR7UFJFRklYfVske25hbWV9XTpgLCAuLi5hcmdzKTsKICAgICAgICAgIH0pOwogICAgICAgIH0KICAgICAgfTsKICAgIH0pOwogIH0gZWxzZSB7CiAgICBDT05TT0xFX0xFVkVMUy5mb3JFYWNoKG5hbWUgPT4gewogICAgICBsb2dnZXJbbmFtZV0gPSAoKSA9PiB1bmRlZmluZWQ7CiAgICB9KTsKICB9CgogIHJldHVybiBsb2dnZXIgOwp9Cgpjb25zdCBsb2dnZXIgPSBtYWtlTG9nZ2VyKCk7CgovKioKICogUmVuZGVycyB0aGUgc3RyaW5nIHJlcHJlc2VudGF0aW9uIG9mIHRoaXMgRHNuLgogKgogKiBCeSBkZWZhdWx0LCB0aGlzIHdpbGwgcmVuZGVyIHRoZSBwdWJsaWMgcmVwcmVzZW50YXRpb24gd2l0aG91dCB0aGUgcGFzc3dvcmQKICogY29tcG9uZW50LiBUbyBnZXQgdGhlIGRlcHJlY2F0ZWQgcHJpdmF0ZSByZXByZXNlbnRhdGlvbiwgc2V0IGB3aXRoUGFzc3dvcmRgCiAqIHRvIHRydWUuCiAqCiAqIEBwYXJhbSB3aXRoUGFzc3dvcmQgV2hlbiBzZXQgdG8gdHJ1ZSwgdGhlIHBhc3N3b3JkIHdpbGwgYmUgaW5jbHVkZWQuCiAqLwpmdW5jdGlvbiBkc25Ub1N0cmluZyhkc24sIHdpdGhQYXNzd29yZCA9IGZhbHNlKSB7CiAgY29uc3QgeyBob3N0LCBwYXRoLCBwYXNzLCBwb3J0LCBwcm9qZWN0SWQsIHByb3RvY29sLCBwdWJsaWNLZXkgfSA9IGRzbjsKICByZXR1cm4gKAogICAgYCR7cHJvdG9jb2x9Oi8vJHtwdWJsaWNLZXl9JHt3aXRoUGFzc3dvcmQgJiYgcGFzcyA/IGA6JHtwYXNzfWAgOiAnJ31gICsKICAgIGBAJHtob3N0fSR7cG9ydCA/IGA6JHtwb3J0fWAgOiAnJ30vJHtwYXRoID8gYCR7cGF0aH0vYCA6IHBhdGh9JHtwcm9qZWN0SWR9YAogICk7Cn0KCi8qKiBBbiBlcnJvciBlbWl0dGVkIGJ5IFNlbnRyeSBTREtzIGFuZCByZWxhdGVkIHV0aWxpdGllcy4gKi8KY2xhc3MgU2VudHJ5RXJyb3IgZXh0ZW5kcyBFcnJvciB7CiAgLyoqIERpc3BsYXkgbmFtZSBvZiB0aGlzIGVycm9yIGluc3RhbmNlLiAqLwoKICAgY29uc3RydWN0b3IoIG1lc3NhZ2UsIGxvZ0xldmVsID0gJ3dhcm4nKSB7CiAgICBzdXBlcihtZXNzYWdlKTt0aGlzLm1lc3NhZ2UgPSBtZXNzYWdlOwogICAgdGhpcy5uYW1lID0gbmV3LnRhcmdldC5wcm90b3R5cGUuY29uc3RydWN0b3IubmFtZTsKICAgIC8vIFRoaXMgc2V0cyB0aGUgcHJvdG90eXBlIHRvIGJlIGBFcnJvcmAsIG5vdCBgU2VudHJ5RXJyb3JgLiBJdCdzIHVuY2xlYXIgd2h5IHdlIGRvIHRoaXMsIGJ1dCBjb21tZW50aW5nIHRoaXMgbGluZQogICAgLy8gb3V0IGNhdXNlcyB2YXJpb3VzIChzZWVtaW5nbHkgdG90YWxseSB1bnJlbGF0ZWQpIHBsYXl3cmlnaHQgdGVzdHMgY29uc2lzdGVudGx5IHRpbWUgb3V0LiBGWUksIHRoaXMgbWFrZXMKICAgIC8vIGluc3RhbmNlcyBvZiBgU2VudHJ5RXJyb3JgIGZhaWwgYG9iaiBpbnN0YW5jZW9mIFNlbnRyeUVycm9yYCBjaGVja3MuCiAgICBPYmplY3Quc2V0UHJvdG90eXBlT2YodGhpcywgbmV3LnRhcmdldC5wcm90b3R5cGUpOwogICAgdGhpcy5sb2dMZXZlbCA9IGxvZ0xldmVsOwogIH0KfQoKLyoqCiAqIEVuY29kZXMgZ2l2ZW4gb2JqZWN0IGludG8gdXJsLWZyaWVuZGx5IGZvcm1hdAogKgogKiBAcGFyYW0gb2JqZWN0IEFuIG9iamVjdCB0aGF0IGNvbnRhaW5zIHNlcmlhbGl6YWJsZSB2YWx1ZXMKICogQHJldHVybnMgc3RyaW5nIEVuY29kZWQKICovCmZ1bmN0aW9uIHVybEVuY29kZShvYmplY3QpIHsKICByZXR1cm4gT2JqZWN0LmtleXMob2JqZWN0KQogICAgLm1hcChrZXkgPT4gYCR7ZW5jb2RlVVJJQ29tcG9uZW50KGtleSl9PSR7ZW5jb2RlVVJJQ29tcG9uZW50KG9iamVjdFtrZXldKX1gKQogICAgLmpvaW4oJyYnKTsKfQoKLyoqCiAqIFRyYW5zZm9ybXMgYW55IGBFcnJvcmAgb3IgYEV2ZW50YCBpbnRvIGEgcGxhaW4gb2JqZWN0IHdpdGggYWxsIG9mIHRoZWlyIGVudW1lcmFibGUgcHJvcGVydGllcywgYW5kIHNvbWUgb2YgdGhlaXIKICogbm9uLWVudW1lcmFibGUgcHJvcGVydGllcyBhdHRhY2hlZC4KICoKICogQHBhcmFtIHZhbHVlIEluaXRpYWwgc291cmNlIHRoYXQgd2UgaGF2ZSB0byB0cmFuc2Zvcm0gaW4gb3JkZXIgZm9yIGl0IHRvIGJlIHVzYWJsZSBieSB0aGUgc2VyaWFsaXplcgogKiBAcmV0dXJucyBBbiBFdmVudCBvciBFcnJvciB0dXJuZWQgaW50byBhbiBvYmplY3QgLSBvciB0aGUgdmFsdWUgYXJndXJtZW50IGl0c2VsZiwgd2hlbiB2YWx1ZSBpcyBuZWl0aGVyIGFuIEV2ZW50IG5vcgogKiAgYW4gRXJyb3IuCiAqLwpmdW5jdGlvbiBjb252ZXJ0VG9QbGFpbk9iamVjdCgKICB2YWx1ZSwKKQoKIHsKICBpZiAoaXNFcnJvcih2YWx1ZSkpIHsKICAgIHJldHVybiB7CiAgICAgIG1lc3NhZ2U6IHZhbHVlLm1lc3NhZ2UsCiAgICAgIG5hbWU6IHZhbHVlLm5hbWUsCiAgICAgIHN0YWNrOiB2YWx1ZS5zdGFjaywKICAgICAgLi4uZ2V0T3duUHJvcGVydGllcyh2YWx1ZSksCiAgICB9OwogIH0gZWxzZSBpZiAoaXNFdmVudCh2YWx1ZSkpIHsKICAgIGNvbnN0IG5ld09iagoKID0gewogICAgICB0eXBlOiB2YWx1ZS50eXBlLAogICAgICB0YXJnZXQ6IHNlcmlhbGl6ZUV2ZW50VGFyZ2V0KHZhbHVlLnRhcmdldCksCiAgICAgIGN1cnJlbnRUYXJnZXQ6IHNlcmlhbGl6ZUV2ZW50VGFyZ2V0KHZhbHVlLmN1cnJlbnRUYXJnZXQpLAogICAgICAuLi5nZXRPd25Qcm9wZXJ0aWVzKHZhbHVlKSwKICAgIH07CgogICAgaWYgKHR5cGVvZiBDdXN0b21FdmVudCAhPT0gJ3VuZGVmaW5lZCcgJiYgaXNJbnN0YW5jZU9mKHZhbHVlLCBDdXN0b21FdmVudCkpIHsKICAgICAgbmV3T2JqLmRldGFpbCA9IHZhbHVlLmRldGFpbDsKICAgIH0KCiAgICByZXR1cm4gbmV3T2JqOwogIH0gZWxzZSB7CiAgICByZXR1cm4gdmFsdWU7CiAgfQp9CgovKiogQ3JlYXRlcyBhIHN0cmluZyByZXByZXNlbnRhdGlvbiBvZiB0aGUgdGFyZ2V0IG9mIGFuIGBFdmVudGAgb2JqZWN0ICovCmZ1bmN0aW9uIHNlcmlhbGl6ZUV2ZW50VGFyZ2V0KHRhcmdldCkgewogIHRyeSB7CiAgICByZXR1cm4gaXNFbGVtZW50KHRhcmdldCkgPyBodG1sVHJlZUFzU3RyaW5nKHRhcmdldCkgOiBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwodGFyZ2V0KTsKICB9IGNhdGNoIChfb08pIHsKICAgIHJldHVybiAnPHVua25vd24+JzsKICB9Cn0KCi8qKiBGaWx0ZXJzIG91dCBhbGwgYnV0IGFuIG9iamVjdCdzIG93biBwcm9wZXJ0aWVzICovCmZ1bmN0aW9uIGdldE93blByb3BlcnRpZXMob2JqKSB7CiAgaWYgKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIG9iaiAhPT0gbnVsbCkgewogICAgY29uc3QgZXh0cmFjdGVkUHJvcHMgPSB7fTsKICAgIGZvciAoY29uc3QgcHJvcGVydHkgaW4gb2JqKSB7CiAgICAgIGlmIChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wZXJ0eSkpIHsKICAgICAgICBleHRyYWN0ZWRQcm9wc1twcm9wZXJ0eV0gPSAob2JqIClbcHJvcGVydHldOwogICAgICB9CiAgICB9CiAgICByZXR1cm4gZXh0cmFjdGVkUHJvcHM7CiAgfSBlbHNlIHsKICAgIHJldHVybiB7fTsKICB9Cn0KCi8qKgogKiBHaXZlbiBhbnkgb2JqZWN0LCByZXR1cm4gYSBuZXcgb2JqZWN0IGhhdmluZyByZW1vdmVkIGFsbCBmaWVsZHMgd2hvc2UgdmFsdWUgd2FzIGB1bmRlZmluZWRgLgogKiBXb3JrcyByZWN1cnNpdmVseSBvbiBvYmplY3RzIGFuZCBhcnJheXMuCiAqCiAqIEF0dGVudGlvbjogVGhpcyBmdW5jdGlvbiBrZWVwcyBjaXJjdWxhciByZWZlcmVuY2VzIGluIHRoZSByZXR1cm5lZCBvYmplY3QuCiAqLwpmdW5jdGlvbiBkcm9wVW5kZWZpbmVkS2V5cyhpbnB1dFZhbHVlKSB7CiAgLy8gVGhpcyBtYXAga2VlcHMgdHJhY2sgb2Ygd2hhdCBhbHJlYWR5IHZpc2l0ZWQgbm9kZXMgbWFwIHRvLgogIC8vIE91ciBTZXQgLSBiYXNlZCBtZW1vQnVpbGRlciBkb2Vzbid0IHdvcmsgaGVyZSBiZWNhdXNlIHdlIHdhbnQgdG8gdGhlIG91dHB1dCBvYmplY3QgdG8gaGF2ZSB0aGUgc2FtZSBjaXJjdWxhcgogIC8vIHJlZmVyZW5jZXMgYXMgdGhlIGlucHV0IG9iamVjdC4KICBjb25zdCBtZW1vaXphdGlvbk1hcCA9IG5ldyBNYXAoKTsKCiAgLy8gVGhpcyBmdW5jdGlvbiBqdXN0IHByb3hpZXMgYF9kcm9wVW5kZWZpbmVkS2V5c2AgdG8ga2VlcCB0aGUgYG1lbW9CdWlsZGVyYCBvdXQgb2YgdGhpcyBmdW5jdGlvbidzIEFQSQogIHJldHVybiBfZHJvcFVuZGVmaW5lZEtleXMoaW5wdXRWYWx1ZSwgbWVtb2l6YXRpb25NYXApOwp9CgpmdW5jdGlvbiBfZHJvcFVuZGVmaW5lZEtleXMoaW5wdXRWYWx1ZSwgbWVtb2l6YXRpb25NYXApIHsKICBpZiAoaXNQb2pvKGlucHV0VmFsdWUpKSB7CiAgICAvLyBJZiB0aGlzIG5vZGUgaGFzIGFscmVhZHkgYmVlbiB2aXNpdGVkIGR1ZSB0byBhIGNpcmN1bGFyIHJlZmVyZW5jZSwgcmV0dXJuIHRoZSBvYmplY3QgaXQgd2FzIG1hcHBlZCB0byBpbiB0aGUgbmV3IG9iamVjdAogICAgY29uc3QgbWVtb1ZhbCA9IG1lbW9pemF0aW9uTWFwLmdldChpbnB1dFZhbHVlKTsKICAgIGlmIChtZW1vVmFsICE9PSB1bmRlZmluZWQpIHsKICAgICAgcmV0dXJuIG1lbW9WYWwgOwogICAgfQoKICAgIGNvbnN0IHJldHVyblZhbHVlID0ge307CiAgICAvLyBTdG9yZSB0aGUgbWFwcGluZyBvZiB0aGlzIHZhbHVlIGluIGNhc2Ugd2UgdmlzaXQgaXQgYWdhaW4sIGluIGNhc2Ugb2YgY2lyY3VsYXIgZGF0YQogICAgbWVtb2l6YXRpb25NYXAuc2V0KGlucHV0VmFsdWUsIHJldHVyblZhbHVlKTsKCiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhpbnB1dFZhbHVlKSkgewogICAgICBpZiAodHlwZW9mIGlucHV0VmFsdWVba2V5XSAhPT0gJ3VuZGVmaW5lZCcpIHsKICAgICAgICByZXR1cm5WYWx1ZVtrZXldID0gX2Ryb3BVbmRlZmluZWRLZXlzKGlucHV0VmFsdWVba2V5XSwgbWVtb2l6YXRpb25NYXApOwogICAgICB9CiAgICB9CgogICAgcmV0dXJuIHJldHVyblZhbHVlIDsKICB9CgogIGlmIChBcnJheS5pc0FycmF5KGlucHV0VmFsdWUpKSB7CiAgICAvLyBJZiB0aGlzIG5vZGUgaGFzIGFscmVhZHkgYmVlbiB2aXNpdGVkIGR1ZSB0byBhIGNpcmN1bGFyIHJlZmVyZW5jZSwgcmV0dXJuIHRoZSBhcnJheSBpdCB3YXMgbWFwcGVkIHRvIGluIHRoZSBuZXcgb2JqZWN0CiAgICBjb25zdCBtZW1vVmFsID0gbWVtb2l6YXRpb25NYXAuZ2V0KGlucHV0VmFsdWUpOwogICAgaWYgKG1lbW9WYWwgIT09IHVuZGVmaW5lZCkgewogICAgICByZXR1cm4gbWVtb1ZhbCA7CiAgICB9CgogICAgY29uc3QgcmV0dXJuVmFsdWUgPSBbXTsKICAgIC8vIFN0b3JlIHRoZSBtYXBwaW5nIG9mIHRoaXMgdmFsdWUgaW4gY2FzZSB3ZSB2aXNpdCBpdCBhZ2FpbiwgaW4gY2FzZSBvZiBjaXJjdWxhciBkYXRhCiAgICBtZW1vaXphdGlvbk1hcC5zZXQoaW5wdXRWYWx1ZSwgcmV0dXJuVmFsdWUpOwoKICAgIGlucHV0VmFsdWUuZm9yRWFjaCgoaXRlbSkgPT4gewogICAgICByZXR1cm5WYWx1ZS5wdXNoKF9kcm9wVW5kZWZpbmVkS2V5cyhpdGVtLCBtZW1vaXphdGlvbk1hcCkpOwogICAgfSk7CgogICAgcmV0dXJuIHJldHVyblZhbHVlIDsKICB9CgogIHJldHVybiBpbnB1dFZhbHVlOwp9CgpmdW5jdGlvbiBpc1Bvam8oaW5wdXQpIHsKICBpZiAoIWlzUGxhaW5PYmplY3QoaW5wdXQpKSB7CiAgICByZXR1cm4gZmFsc2U7CiAgfQoKICB0cnkgewogICAgY29uc3QgbmFtZSA9IChPYmplY3QuZ2V0UHJvdG90eXBlT2YoaW5wdXQpICkuY29uc3RydWN0b3IubmFtZTsKICAgIHJldHVybiAhbmFtZSB8fCBuYW1lID09PSAnT2JqZWN0JzsKICB9IGNhdGNoIChlKSB7CiAgICByZXR1cm4gdHJ1ZTsKICB9Cn0KCi8qKgogKiBEb2VzIHRoaXMgZmlsZW5hbWUgbG9vayBsaWtlIGl0J3MgcGFydCBvZiB0aGUgYXBwIGNvZGU/CiAqLwpmdW5jdGlvbiBmaWxlbmFtZUlzSW5BcHAoZmlsZW5hbWUsIGlzTmF0aXZlID0gZmFsc2UpIHsKICBjb25zdCBpc0ludGVybmFsID0KICAgIGlzTmF0aXZlIHx8CiAgICAoZmlsZW5hbWUgJiYKICAgICAgLy8gSXQncyBub3QgaW50ZXJuYWwgaWYgaXQncyBhbiBhYnNvbHV0ZSBsaW51eCBwYXRoCiAgICAgICFmaWxlbmFtZS5zdGFydHNXaXRoKCcvJykgJiYKICAgICAgLy8gSXQncyBub3QgaW50ZXJuYWwgaWYgaXQncyBhbiBhYnNvbHV0ZSB3aW5kb3dzIHBhdGgKICAgICAgIWZpbGVuYW1lLm1hdGNoKC9eW0EtWl06LykgJiYKICAgICAgLy8gSXQncyBub3QgaW50ZXJuYWwgaWYgdGhlIHBhdGggaXMgc3RhcnRpbmcgd2l0aCBhIGRvdAogICAgICAhZmlsZW5hbWUuc3RhcnRzV2l0aCgnLicpICYmCiAgICAgIC8vIEl0J3Mgbm90IGludGVybmFsIGlmIHRoZSBmcmFtZSBoYXMgYSBwcm90b2NvbC4gSW4gbm9kZSwgdGhpcyBpcyB1c3VhbGx5IHRoZSBjYXNlIGlmIHRoZSBmaWxlIGdvdCBwcmUtcHJvY2Vzc2VkIHdpdGggYSBidW5kbGVyIGxpa2Ugd2VicGFjawogICAgICAhZmlsZW5hbWUubWF0Y2goL15bYS16QS1aXShbYS16QS1aMC05LlwtK10pKjpcL1wvLykpOyAvLyBTY2hlbWEgZnJvbTogaHR0cHM6Ly9zdGFja292ZXJmbG93LmNvbS9hLzM2NDE3ODIKCiAgLy8gaW5fYXBwIGlzIGFsbCB0aGF0J3Mgbm90IGFuIGludGVybmFsIE5vZGUgZnVuY3Rpb24gb3IgYSBtb2R1bGUgd2l0aGluIG5vZGVfbW9kdWxlcwogIC8vIG5vdGUgdGhhdCBpc05hdGl2ZSBhcHBlYXJzIHRvIHJldHVybiB0cnVlIGV2ZW4gZm9yIG5vZGUgY29yZSBsaWJyYXJpZXMKICAvLyBzZWUgaHR0cHM6Ly9naXRodWIuY29tL2dldHNlbnRyeS9yYXZlbi1ub2RlL2lzc3Vlcy8xNzYKCiAgcmV0dXJuICFpc0ludGVybmFsICYmIGZpbGVuYW1lICE9PSB1bmRlZmluZWQgJiYgIWZpbGVuYW1lLmluY2x1ZGVzKCdub2RlX21vZHVsZXMvJyk7Cn0KCmNvbnN0IFNUQUNLVFJBQ0VfRlJBTUVfTElNSVQgPSA1MDsKY29uc3QgU1RSSVBfRlJBTUVfUkVHRVhQID0gL2NhcHR1cmVNZXNzYWdlfGNhcHR1cmVFeGNlcHRpb24vOwoKLyoqCiAqIFJlbW92ZXMgU2VudHJ5IGZyYW1lcyBmcm9tIHRoZSB0b3AgYW5kIGJvdHRvbSBvZiB0aGUgc3RhY2sgaWYgcHJlc2VudCBhbmQgZW5mb3JjZXMgYSBsaW1pdCBvZiBtYXggbnVtYmVyIG9mIGZyYW1lcy4KICogQXNzdW1lcyBzdGFjayBpbnB1dCBpcyBvcmRlcmVkIGZyb20gdG9wIHRvIGJvdHRvbSBhbmQgcmV0dXJucyB0aGUgcmV2ZXJzZSByZXByZXNlbnRhdGlvbiBzbyBjYWxsIHNpdGUgb2YgdGhlCiAqIGZ1bmN0aW9uIHRoYXQgY2F1c2VkIHRoZSBjcmFzaCBpcyB0aGUgbGFzdCBmcmFtZSBpbiB0aGUgYXJyYXkuCiAqIEBoaWRkZW4KICovCmZ1bmN0aW9uIHN0cmlwU2VudHJ5RnJhbWVzQW5kUmV2ZXJzZShzdGFjaykgewogIGlmICghc3RhY2subGVuZ3RoKSB7CiAgICByZXR1cm4gW107CiAgfQoKICBjb25zdCBsb2NhbFN0YWNrID0gQXJyYXkuZnJvbShzdGFjayk7CgogIC8vIElmIHN0YWNrIHN0YXJ0cyB3aXRoIG9uZSBvZiBvdXIgQVBJIGNhbGxzLCByZW1vdmUgaXQgKHN0YXJ0cywgbWVhbmluZyBpdCdzIHRoZSB0b3Agb2YgdGhlIHN0YWNrIC0gYWthIGxhc3QgY2FsbCkKICBpZiAoL3NlbnRyeVdyYXBwZWQvLnRlc3QobG9jYWxTdGFja1tsb2NhbFN0YWNrLmxlbmd0aCAtIDFdLmZ1bmN0aW9uIHx8ICcnKSkgewogICAgbG9jYWxTdGFjay5wb3AoKTsKICB9CgogIC8vIFJldmVyc2luZyBpbiB0aGUgbWlkZGxlIG9mIHRoZSBwcm9jZWR1cmUgYWxsb3dzIHVzIHRvIGp1c3QgcG9wIHRoZSB2YWx1ZXMgb2ZmIHRoZSBzdGFjawogIGxvY2FsU3RhY2sucmV2ZXJzZSgpOwoKICAvLyBJZiBzdGFjayBlbmRzIHdpdGggb25lIG9mIG91ciBpbnRlcm5hbCBBUEkgY2FsbHMsIHJlbW92ZSBpdCAoZW5kcywgbWVhbmluZyBpdCdzIHRoZSBib3R0b20gb2YgdGhlIHN0YWNrIC0gYWthIHRvcC1tb3N0IGNhbGwpCiAgaWYgKFNUUklQX0ZSQU1FX1JFR0VYUC50ZXN0KGxvY2FsU3RhY2tbbG9jYWxTdGFjay5sZW5ndGggLSAxXS5mdW5jdGlvbiB8fCAnJykpIHsKICAgIGxvY2FsU3RhY2sucG9wKCk7CgogICAgLy8gV2hlbiB1c2luZyBzeW50aGV0aWMgZXZlbnRzLCB3ZSB3aWxsIGhhdmUgYSAyIGxldmVscyBkZWVwIHN0YWNrLCBhcyBgbmV3IEVycm9yKCdTZW50cnkgc3ludGhldGljRXhjZXB0aW9uJylgCiAgICAvLyBpcyBwcm9kdWNlZCB3aXRoaW4gdGhlIGh1YiBpdHNlbGYsIG1ha2luZyBpdDoKICAgIC8vCiAgICAvLyAgIFNlbnRyeS5jYXB0dXJlRXhjZXB0aW9uKCkKICAgIC8vICAgZ2V0Q3VycmVudEh1YigpLmNhcHR1cmVFeGNlcHRpb24oKQogICAgLy8KICAgIC8vIGluc3RlYWQgb2YganVzdCB0aGUgdG9wIGBTZW50cnlgIGNhbGwgaXRzZWxmLgogICAgLy8gVGhpcyBmb3JjZXMgdXMgdG8gcG9zc2libHkgc3RyaXAgYW4gYWRkaXRpb25hbCBmcmFtZSBpbiB0aGUgZXhhY3Qgc2FtZSB3YXMgYXMgYWJvdmUuCiAgICBpZiAoU1RSSVBfRlJBTUVfUkVHRVhQLnRlc3QobG9jYWxTdGFja1tsb2NhbFN0YWNrLmxlbmd0aCAtIDFdLmZ1bmN0aW9uIHx8ICcnKSkgewogICAgICBsb2NhbFN0YWNrLnBvcCgpOwogICAgfQogIH0KCiAgcmV0dXJuIGxvY2FsU3RhY2suc2xpY2UoMCwgU1RBQ0tUUkFDRV9GUkFNRV9MSU1JVCkubWFwKGZyYW1lID0+ICh7CiAgICAuLi5mcmFtZSwKICAgIGZpbGVuYW1lOiBmcmFtZS5maWxlbmFtZSB8fCBsb2NhbFN0YWNrW2xvY2FsU3RhY2subGVuZ3RoIC0gMV0uZmlsZW5hbWUsCiAgICBmdW5jdGlvbjogZnJhbWUuZnVuY3Rpb24gfHwgJz8nLAogIH0pKTsKfQoKY29uc3QgZGVmYXVsdEZ1bmN0aW9uTmFtZSA9ICc8YW5vbnltb3VzPic7CgovKioKICogU2FmZWx5IGV4dHJhY3QgZnVuY3Rpb24gbmFtZSBmcm9tIGl0c2VsZgogKi8KZnVuY3Rpb24gZ2V0RnVuY3Rpb25OYW1lKGZuKSB7CiAgdHJ5IHsKICAgIGlmICghZm4gfHwgdHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7CiAgICAgIHJldHVybiBkZWZhdWx0RnVuY3Rpb25OYW1lOwogICAgfQogICAgcmV0dXJuIGZuLm5hbWUgfHwgZGVmYXVsdEZ1bmN0aW9uTmFtZTsKICB9IGNhdGNoIChlKSB7CiAgICAvLyBKdXN0IGFjY2Vzc2luZyBjdXN0b20gcHJvcHMgaW4gc29tZSBTZWxlbml1bSBlbnZpcm9ubWVudHMKICAgIC8vIGNhbiBjYXVzZSBhICJQZXJtaXNzaW9uIGRlbmllZCIgZXhjZXB0aW9uIChzZWUgcmF2ZW4tanMjNDk1KS4KICAgIHJldHVybiBkZWZhdWx0RnVuY3Rpb25OYW1lOwogIH0KfQoKLyoqCiAqIFVVSUQ0IGdlbmVyYXRvcgogKgogKiBAcmV0dXJucyBzdHJpbmcgR2VuZXJhdGVkIFVVSUQ0LgogKi8KZnVuY3Rpb24gdXVpZDQoKSB7CiAgY29uc3QgZ2JsID0gR0xPQkFMX09CSiA7CiAgY29uc3QgY3J5cHRvID0gZ2JsLmNyeXB0byB8fCBnYmwubXNDcnlwdG87CgogIGxldCBnZXRSYW5kb21CeXRlID0gKCkgPT4gTWF0aC5yYW5kb20oKSAqIDE2OwogIHRyeSB7CiAgICBpZiAoY3J5cHRvICYmIGNyeXB0by5yYW5kb21VVUlEKSB7CiAgICAgIHJldHVybiBjcnlwdG8ucmFuZG9tVVVJRCgpLnJlcGxhY2UoLy0vZywgJycpOwogICAgfQogICAgaWYgKGNyeXB0byAmJiBjcnlwdG8uZ2V0UmFuZG9tVmFsdWVzKSB7CiAgICAgIGdldFJhbmRvbUJ5dGUgPSAoKSA9PiB7CiAgICAgICAgLy8gY3J5cHRvLmdldFJhbmRvbVZhbHVlcyBtaWdodCByZXR1cm4gdW5kZWZpbmVkIGluc3RlYWQgb2YgdGhlIHR5cGVkIGFycmF5CiAgICAgICAgLy8gaW4gb2xkIENocm9taXVtIHZlcnNpb25zIChlLmcuIDIzLjAuMTIzNS4wICgxNTE0MjIpKQogICAgICAgIC8vIEhvd2V2ZXIsIGB0eXBlZEFycmF5YCBpcyBzdGlsbCBmaWxsZWQgaW4tcGxhY2UuCiAgICAgICAgLy8gQHNlZSBodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9BUEkvQ3J5cHRvL2dldFJhbmRvbVZhbHVlcyN0eXBlZGFycmF5CiAgICAgICAgY29uc3QgdHlwZWRBcnJheSA9IG5ldyBVaW50OEFycmF5KDEpOwogICAgICAgIGNyeXB0by5nZXRSYW5kb21WYWx1ZXModHlwZWRBcnJheSk7CiAgICAgICAgcmV0dXJuIHR5cGVkQXJyYXlbMF07CiAgICAgIH07CiAgICB9CiAgfSBjYXRjaCAoXykgewogICAgLy8gc29tZSBydW50aW1lcyBjYW4gY3Jhc2ggaW52b2tpbmcgY3J5cHRvCiAgICAvLyBodHRwczovL2dpdGh1Yi5jb20vZ2V0c2VudHJ5L3NlbnRyeS1qYXZhc2NyaXB0L2lzc3Vlcy84OTM1CiAgfQoKICAvLyBodHRwOi8vc3RhY2tvdmVyZmxvdy5jb20vcXVlc3Rpb25zLzEwNTAzNC9ob3ctdG8tY3JlYXRlLWEtZ3VpZC11dWlkLWluLWphdmFzY3JpcHQvMjExNzUyMyMyMTE3NTIzCiAgLy8gQ29uY2F0ZW5hdGluZyB0aGUgZm9sbG93aW5nIG51bWJlcnMgYXMgc3RyaW5ncyByZXN1bHRzIGluICcxMDAwMDAwMDEwMDA0MDAwODAwMDEwMDAwMDAwMDAwMCcKICByZXR1cm4gKChbMWU3XSApICsgMWUzICsgNGUzICsgOGUzICsgMWUxMSkucmVwbGFjZSgvWzAxOF0vZywgYyA9PgogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWJpdHdpc2UKICAgICgoYyApIF4gKChnZXRSYW5kb21CeXRlKCkgJiAxNSkgPj4gKChjICkgLyA0KSkpLnRvU3RyaW5nKDE2KSwKICApOwp9CgovKioKICogQ2hlY2tzIHdoZXRoZXIgdGhlIGdpdmVuIGlucHV0IGlzIGFscmVhZHkgYW4gYXJyYXksIGFuZCBpZiBpdCBpc24ndCwgd3JhcHMgaXQgaW4gb25lLgogKgogKiBAcGFyYW0gbWF5YmVBcnJheSBJbnB1dCB0byB0dXJuIGludG8gYW4gYXJyYXksIGlmIG5lY2Vzc2FyeQogKiBAcmV0dXJucyBUaGUgaW5wdXQsIGlmIGFscmVhZHkgYW4gYXJyYXksIG9yIGFuIGFycmF5IHdpdGggdGhlIGlucHV0IGFzIHRoZSBvbmx5IGVsZW1lbnQsIGlmIG5vdAogKi8KZnVuY3Rpb24gYXJyYXlpZnkobWF5YmVBcnJheSkgewogIHJldHVybiBBcnJheS5pc0FycmF5KG1heWJlQXJyYXkpID8gbWF5YmVBcnJheSA6IFttYXliZUFycmF5XTsKfQoKLyogZXNsaW50LWRpc2FibGUgQHR5cGVzY3JpcHQtZXNsaW50L25vLXVuc2FmZS1tZW1iZXItYWNjZXNzICovCi8qIGVzbGludC1kaXNhYmxlIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnkgKi8KCi8qKgogKiBIZWxwZXIgdG8gZGVjeWNsZSBqc29uIG9iamVjdHMKICovCmZ1bmN0aW9uIG1lbW9CdWlsZGVyKCkgewogIGNvbnN0IGhhc1dlYWtTZXQgPSB0eXBlb2YgV2Vha1NldCA9PT0gJ2Z1bmN0aW9uJzsKICBjb25zdCBpbm5lciA9IGhhc1dlYWtTZXQgPyBuZXcgV2Vha1NldCgpIDogW107CiAgZnVuY3Rpb24gbWVtb2l6ZShvYmopIHsKICAgIGlmIChoYXNXZWFrU2V0KSB7CiAgICAgIGlmIChpbm5lci5oYXMob2JqKSkgewogICAgICAgIHJldHVybiB0cnVlOwogICAgICB9CiAgICAgIGlubmVyLmFkZChvYmopOwogICAgICByZXR1cm4gZmFsc2U7CiAgICB9CiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L3ByZWZlci1mb3Itb2YKICAgIGZvciAobGV0IGkgPSAwOyBpIDwgaW5uZXIubGVuZ3RoOyBpKyspIHsKICAgICAgY29uc3QgdmFsdWUgPSBpbm5lcltpXTsKICAgICAgaWYgKHZhbHVlID09PSBvYmopIHsKICAgICAgICByZXR1cm4gdHJ1ZTsKICAgICAgfQogICAgfQogICAgaW5uZXIucHVzaChvYmopOwogICAgcmV0dXJuIGZhbHNlOwogIH0KCiAgZnVuY3Rpb24gdW5tZW1vaXplKG9iaikgewogICAgaWYgKGhhc1dlYWtTZXQpIHsKICAgICAgaW5uZXIuZGVsZXRlKG9iaik7CiAgICB9IGVsc2UgewogICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGlubmVyLmxlbmd0aDsgaSsrKSB7CiAgICAgICAgaWYgKGlubmVyW2ldID09PSBvYmopIHsKICAgICAgICAgIGlubmVyLnNwbGljZShpLCAxKTsKICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgICAgfQogICAgfQogIH0KICByZXR1cm4gW21lbW9pemUsIHVubWVtb2l6ZV07Cn0KCi8qKgogKiBSZWN1cnNpdmVseSBub3JtYWxpemVzIHRoZSBnaXZlbiBvYmplY3QuCiAqCiAqIC0gQ3JlYXRlcyBhIGNvcHkgdG8gcHJldmVudCBvcmlnaW5hbCBpbnB1dCBtdXRhdGlvbgogKiAtIFNraXBzIG5vbi1lbnVtZXJhYmxlIHByb3BlcnRpZXMKICogLSBXaGVuIHN0cmluZ2lmeWluZywgY2FsbHMgYHRvSlNPTmAgaWYgaW1wbGVtZW50ZWQKICogLSBSZW1vdmVzIGNpcmN1bGFyIHJlZmVyZW5jZXMKICogLSBUcmFuc2xhdGVzIG5vbi1zZXJpYWxpemFibGUgdmFsdWVzIChgdW5kZWZpbmVkYC9gTmFOYC9mdW5jdGlvbnMpIHRvIHNlcmlhbGl6YWJsZSBmb3JtYXQKICogLSBUcmFuc2xhdGVzIGtub3duIGdsb2JhbCBvYmplY3RzL2NsYXNzZXMgdG8gYSBzdHJpbmcgcmVwcmVzZW50YXRpb25zCiAqIC0gVGFrZXMgY2FyZSBvZiBgRXJyb3JgIG9iamVjdCBzZXJpYWxpemF0aW9uCiAqIC0gT3B0aW9uYWxseSBsaW1pdHMgZGVwdGggb2YgZmluYWwgb3V0cHV0CiAqIC0gT3B0aW9uYWxseSBsaW1pdHMgbnVtYmVyIG9mIHByb3BlcnRpZXMvZWxlbWVudHMgaW5jbHVkZWQgaW4gYW55IHNpbmdsZSBvYmplY3QvYXJyYXkKICoKICogQHBhcmFtIGlucHV0IFRoZSBvYmplY3QgdG8gYmUgbm9ybWFsaXplZC4KICogQHBhcmFtIGRlcHRoIFRoZSBtYXggZGVwdGggdG8gd2hpY2ggdG8gbm9ybWFsaXplIHRoZSBvYmplY3QuIChBbnl0aGluZyBkZWVwZXIgc3RyaW5naWZpZWQgd2hvbGUuKQogKiBAcGFyYW0gbWF4UHJvcGVydGllcyBUaGUgbWF4IG51bWJlciBvZiBlbGVtZW50cyBvciBwcm9wZXJ0aWVzIHRvIGJlIGluY2x1ZGVkIGluIGFueSBzaW5nbGUgYXJyYXkgb3IKICogb2JqZWN0IGluIHRoZSBub3JtYWxsaXplZCBvdXRwdXQuCiAqIEByZXR1cm5zIEEgbm9ybWFsaXplZCB2ZXJzaW9uIG9mIHRoZSBvYmplY3QsIG9yIGAiKipub24tc2VyaWFsaXphYmxlKioiYCBpZiBhbnkgZXJyb3JzIGFyZSB0aHJvd24gZHVyaW5nIG5vcm1hbGl6YXRpb24uCiAqLwovLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueQpmdW5jdGlvbiBub3JtYWxpemUoaW5wdXQsIGRlcHRoID0gMTAwLCBtYXhQcm9wZXJ0aWVzID0gK0luZmluaXR5KSB7CiAgdHJ5IHsKICAgIC8vIHNpbmNlIHdlJ3JlIGF0IHRoZSBvdXRlcm1vc3QgbGV2ZWwsIHdlIGRvbid0IHByb3ZpZGUgYSBrZXkKICAgIHJldHVybiB2aXNpdCgnJywgaW5wdXQsIGRlcHRoLCBtYXhQcm9wZXJ0aWVzKTsKICB9IGNhdGNoIChlcnIpIHsKICAgIHJldHVybiB7IEVSUk9SOiBgKipub24tc2VyaWFsaXphYmxlKiogKCR7ZXJyfSlgIH07CiAgfQp9CgovKioKICogVmlzaXRzIGEgbm9kZSB0byBwZXJmb3JtIG5vcm1hbGl6YXRpb24gb24gaXQKICoKICogQHBhcmFtIGtleSBUaGUga2V5IGNvcnJlc3BvbmRpbmcgdG8gdGhlIGdpdmVuIG5vZGUKICogQHBhcmFtIHZhbHVlIFRoZSBub2RlIHRvIGJlIHZpc2l0ZWQKICogQHBhcmFtIGRlcHRoIE9wdGlvbmFsIG51bWJlciBpbmRpY2F0aW5nIHRoZSBtYXhpbXVtIHJlY3Vyc2lvbiBkZXB0aAogKiBAcGFyYW0gbWF4UHJvcGVydGllcyBPcHRpb25hbCBtYXhpbXVtIG51bWJlciBvZiBwcm9wZXJ0aWVzL2VsZW1lbnRzIGluY2x1ZGVkIGluIGFueSBzaW5nbGUgb2JqZWN0L2FycmF5CiAqIEBwYXJhbSBtZW1vIE9wdGlvbmFsIE1lbW8gY2xhc3MgaGFuZGxpbmcgZGVjeWNsaW5nCiAqLwpmdW5jdGlvbiB2aXNpdCgKICBrZXksCiAgdmFsdWUsCiAgZGVwdGggPSArSW5maW5pdHksCiAgbWF4UHJvcGVydGllcyA9ICtJbmZpbml0eSwKICBtZW1vID0gbWVtb0J1aWxkZXIoKSwKKSB7CiAgY29uc3QgW21lbW9pemUsIHVubWVtb2l6ZV0gPSBtZW1vOwoKICAvLyBHZXQgdGhlIHNpbXBsZSBjYXNlcyBvdXQgb2YgdGhlIHdheSBmaXJzdAogIGlmICgKICAgIHZhbHVlID09IG51bGwgfHwgLy8gdGhpcyBtYXRjaGVzIG51bGwgYW5kIHVuZGVmaW5lZCAtPiBlcWVxIG5vdCBlcWVxZXEKICAgIChbJ251bWJlcicsICdib29sZWFuJywgJ3N0cmluZyddLmluY2x1ZGVzKHR5cGVvZiB2YWx1ZSkgJiYgIWlzTmFOJDEodmFsdWUpKQogICkgewogICAgcmV0dXJuIHZhbHVlIDsKICB9CgogIGNvbnN0IHN0cmluZ2lmaWVkID0gc3RyaW5naWZ5VmFsdWUoa2V5LCB2YWx1ZSk7CgogIC8vIEFueXRoaW5nIHdlIGNvdWxkIHBvdGVudGlhbGx5IGRpZyBpbnRvIG1vcmUgKG9iamVjdHMgb3IgYXJyYXlzKSB3aWxsIGhhdmUgY29tZSBiYWNrIGFzIGAiW29iamVjdCBYWFhYXSJgLgogIC8vIEV2ZXJ5dGhpbmcgZWxzZSB3aWxsIGhhdmUgYWxyZWFkeSBiZWVuIHNlcmlhbGl6ZWQsIHNvIGlmIHdlIGRvbid0IHNlZSB0aGF0IHBhdHRlcm4sIHdlJ3JlIGRvbmUuCiAgaWYgKCFzdHJpbmdpZmllZC5zdGFydHNXaXRoKCdbb2JqZWN0ICcpKSB7CiAgICByZXR1cm4gc3RyaW5naWZpZWQ7CiAgfQoKICAvLyBGcm9tIGhlcmUgb24sIHdlIGNhbiBhc3NlcnQgdGhhdCBgdmFsdWVgIGlzIGVpdGhlciBhbiBvYmplY3Qgb3IgYW4gYXJyYXkuCgogIC8vIERvIG5vdCBub3JtYWxpemUgb2JqZWN0cyB0aGF0IHdlIGtub3cgaGF2ZSBhbHJlYWR5IGJlZW4gbm9ybWFsaXplZC4gQXMgYSBnZW5lcmFsIHJ1bGUsIHRoZQogIC8vICJfX3NlbnRyeV9za2lwX25vcm1hbGl6YXRpb25fXyIgcHJvcGVydHkgc2hvdWxkIG9ubHkgYmUgdXNlZCBzcGFyaW5nbHkgYW5kIG9ubHkgc2hvdWxkIG9ubHkgYmUgc2V0IG9uIG9iamVjdHMgdGhhdAogIC8vIGhhdmUgYWxyZWFkeSBiZWVuIG5vcm1hbGl6ZWQuCiAgaWYgKCh2YWx1ZSApWydfX3NlbnRyeV9za2lwX25vcm1hbGl6YXRpb25fXyddKSB7CiAgICByZXR1cm4gdmFsdWUgOwogIH0KCiAgLy8gV2UgY2FuIHNldCBgX19zZW50cnlfb3ZlcnJpZGVfbm9ybWFsaXphdGlvbl9kZXB0aF9fYCBvbiBhbiBvYmplY3QgdG8gZW5zdXJlIHRoYXQgZnJvbSB0aGVyZQogIC8vIFdlIGtlZXAgYSBjZXJ0YWluIGFtb3VudCBvZiBkZXB0aC4KICAvLyBUaGlzIHNob3VsZCBiZSB1c2VkIHNwYXJpbmdseSwgZS5nLiB3ZSB1c2UgaXQgZm9yIHRoZSByZWR1eCBpbnRlZ3JhdGlvbiB0byBlbnN1cmUgd2UgZ2V0IGEgY2VydGFpbiBhbW91bnQgb2Ygc3RhdGUuCiAgY29uc3QgcmVtYWluaW5nRGVwdGggPQogICAgdHlwZW9mICh2YWx1ZSApWydfX3NlbnRyeV9vdmVycmlkZV9ub3JtYWxpemF0aW9uX2RlcHRoX18nXSA9PT0gJ251bWJlcicKICAgICAgPyAoKHZhbHVlIClbJ19fc2VudHJ5X292ZXJyaWRlX25vcm1hbGl6YXRpb25fZGVwdGhfXyddICkKICAgICAgOiBkZXB0aDsKCiAgLy8gV2UncmUgYWxzbyBkb25lIGlmIHdlJ3ZlIHJlYWNoZWQgdGhlIG1heCBkZXB0aAogIGlmIChyZW1haW5pbmdEZXB0aCA9PT0gMCkgewogICAgLy8gQXQgdGhpcyBwb2ludCB3ZSBrbm93IGBzZXJpYWxpemVkYCBpcyBhIHN0cmluZyBvZiB0aGUgZm9ybSBgIltvYmplY3QgWFhYWF0iYC4gQ2xlYW4gaXQgdXAgc28gaXQncyBqdXN0IGAiW1hYWFhdImAuCiAgICByZXR1cm4gc3RyaW5naWZpZWQucmVwbGFjZSgnb2JqZWN0ICcsICcnKTsKICB9CgogIC8vIElmIHdlJ3ZlIGFscmVhZHkgdmlzaXRlZCB0aGlzIGJyYW5jaCwgYmFpbCBvdXQsIGFzIGl0J3MgY2lyY3VsYXIgcmVmZXJlbmNlLiBJZiBub3QsIG5vdGUgdGhhdCB3ZSdyZSBzZWVpbmcgaXQgbm93LgogIGlmIChtZW1vaXplKHZhbHVlKSkgewogICAgcmV0dXJuICdbQ2lyY3VsYXIgfl0nOwogIH0KCiAgLy8gSWYgdGhlIHZhbHVlIGhhcyBhIGB0b0pTT05gIG1ldGhvZCwgd2UgY2FsbCBpdCB0byBleHRyYWN0IG1vcmUgaW5mb3JtYXRpb24KICBjb25zdCB2YWx1ZVdpdGhUb0pTT04gPSB2YWx1ZSA7CiAgaWYgKHZhbHVlV2l0aFRvSlNPTiAmJiB0eXBlb2YgdmFsdWVXaXRoVG9KU09OLnRvSlNPTiA9PT0gJ2Z1bmN0aW9uJykgewogICAgdHJ5IHsKICAgICAgY29uc3QganNvblZhbHVlID0gdmFsdWVXaXRoVG9KU09OLnRvSlNPTigpOwogICAgICAvLyBXZSBuZWVkIHRvIG5vcm1hbGl6ZSB0aGUgcmV0dXJuIHZhbHVlIG9mIGAudG9KU09OKClgIGluIGNhc2UgaXQgaGFzIGNpcmN1bGFyIHJlZmVyZW5jZXMKICAgICAgcmV0dXJuIHZpc2l0KCcnLCBqc29uVmFsdWUsIHJlbWFpbmluZ0RlcHRoIC0gMSwgbWF4UHJvcGVydGllcywgbWVtbyk7CiAgICB9IGNhdGNoIChlcnIpIHsKICAgICAgLy8gcGFzcyAoVGhlIGJ1aWx0LWluIGB0b0pTT05gIGZhaWxlZCwgYnV0IHdlIGNhbiBzdGlsbCB0cnkgdG8gZG8gaXQgb3Vyc2VsdmVzKQogICAgfQogIH0KCiAgLy8gQXQgdGhpcyBwb2ludCB3ZSBrbm93IHdlIGVpdGhlciBoYXZlIGFuIG9iamVjdCBvciBhbiBhcnJheSwgd2UgaGF2ZW4ndCBzZWVuIGl0IGJlZm9yZSwgYW5kIHdlJ3JlIGdvaW5nIHRvIHJlY3Vyc2UKICAvLyBiZWNhdXNlIHdlIGhhdmVuJ3QgeWV0IHJlYWNoZWQgdGhlIG1heCBkZXB0aC4gQ3JlYXRlIGFuIGFjY3VtdWxhdG9yIHRvIGhvbGQgdGhlIHJlc3VsdHMgb2YgdmlzaXRpbmcgZWFjaAogIC8vIHByb3BlcnR5L2VudHJ5LCBhbmQga2VlcCB0cmFjayBvZiB0aGUgbnVtYmVyIG9mIGl0ZW1zIHdlIGFkZCB0byBpdC4KICBjb25zdCBub3JtYWxpemVkID0gKEFycmF5LmlzQXJyYXkodmFsdWUpID8gW10gOiB7fSkgOwogIGxldCBudW1BZGRlZCA9IDA7CgogIC8vIEJlZm9yZSB3ZSBiZWdpbiwgY29udmVydGBFcnJvcmAgYW5kYEV2ZW50YCBpbnN0YW5jZXMgaW50byBwbGFpbiBvYmplY3RzLCBzaW5jZSBzb21lIG9mIGVhY2ggb2YgdGhlaXIgcmVsZXZhbnQKICAvLyBwcm9wZXJ0aWVzIGFyZSBub24tZW51bWVyYWJsZSBhbmQgb3RoZXJ3aXNlIHdvdWxkIGdldCBtaXNzZWQuCiAgY29uc3QgdmlzaXRhYmxlID0gY29udmVydFRvUGxhaW5PYmplY3QodmFsdWUgKTsKCiAgZm9yIChjb25zdCB2aXNpdEtleSBpbiB2aXNpdGFibGUpIHsKICAgIC8vIEF2b2lkIGl0ZXJhdGluZyBvdmVyIGZpZWxkcyBpbiB0aGUgcHJvdG90eXBlIGlmIHRoZXkndmUgc29tZWhvdyBiZWVuIGV4cG9zZWQgdG8gZW51bWVyYXRpb24uCiAgICBpZiAoIU9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbCh2aXNpdGFibGUsIHZpc2l0S2V5KSkgewogICAgICBjb250aW51ZTsKICAgIH0KCiAgICBpZiAobnVtQWRkZWQgPj0gbWF4UHJvcGVydGllcykgewogICAgICBub3JtYWxpemVkW3Zpc2l0S2V5XSA9ICdbTWF4UHJvcGVydGllcyB+XSc7CiAgICAgIGJyZWFrOwogICAgfQoKICAgIC8vIFJlY3Vyc2l2ZWx5IHZpc2l0IGFsbCB0aGUgY2hpbGQgbm9kZXMKICAgIGNvbnN0IHZpc2l0VmFsdWUgPSB2aXNpdGFibGVbdmlzaXRLZXldOwogICAgbm9ybWFsaXplZFt2aXNpdEtleV0gPSB2aXNpdCh2aXNpdEtleSwgdmlzaXRWYWx1ZSwgcmVtYWluaW5nRGVwdGggLSAxLCBtYXhQcm9wZXJ0aWVzLCBtZW1vKTsKCiAgICBudW1BZGRlZCsrOwogIH0KCiAgLy8gT25jZSB3ZSd2ZSB2aXNpdGVkIGFsbCB0aGUgYnJhbmNoZXMsIHJlbW92ZSB0aGUgcGFyZW50IGZyb20gbWVtbyBzdG9yYWdlCiAgdW5tZW1vaXplKHZhbHVlKTsKCiAgLy8gUmV0dXJuIGFjY3VtdWxhdGVkIHZhbHVlcwogIHJldHVybiBub3JtYWxpemVkOwp9CgovKiBlc2xpbnQtZGlzYWJsZSBjb21wbGV4aXR5ICovCi8qKgogKiBTdHJpbmdpZnkgdGhlIGdpdmVuIHZhbHVlLiBIYW5kbGVzIHZhcmlvdXMga25vd24gc3BlY2lhbCB2YWx1ZXMgYW5kIHR5cGVzLgogKgogKiBOb3QgbWVhbnQgdG8gYmUgdXNlZCBvbiBzaW1wbGUgcHJpbWl0aXZlcyB3aGljaCBhbHJlYWR5IGhhdmUgYSBzdHJpbmcgcmVwcmVzZW50YXRpb24sIGFzIGl0IHdpbGwsIGZvciBleGFtcGxlLCB0dXJuCiAqIHRoZSBudW1iZXIgMTIzMSBpbnRvICJbT2JqZWN0IE51bWJlcl0iLCBub3Igb24gYG51bGxgLCBhcyBpdCB3aWxsIHRocm93LgogKgogKiBAcGFyYW0gdmFsdWUgVGhlIHZhbHVlIHRvIHN0cmluZ2lmeQogKiBAcmV0dXJucyBBIHN0cmluZ2lmaWVkIHJlcHJlc2VudGF0aW9uIG9mIHRoZSBnaXZlbiB2YWx1ZQogKi8KZnVuY3Rpb24gc3RyaW5naWZ5VmFsdWUoCiAga2V5LAogIC8vIHRoaXMgdHlwZSBpcyBhIHRpbnkgYml0IG9mIGEgY2hlYXQsIHNpbmNlIHRoaXMgZnVuY3Rpb24gZG9lcyBoYW5kbGUgTmFOICh3aGljaCBpcyB0ZWNobmljYWxseSBhIG51bWJlciksIGJ1dCBmb3IKICAvLyBvdXIgaW50ZXJuYWwgdXNlLCBpdCdsbCBkbwogIHZhbHVlLAopIHsKICB0cnkgewogICAgaWYgKGtleSA9PT0gJ2RvbWFpbicgJiYgdmFsdWUgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiAodmFsdWUgKS5fZXZlbnRzKSB7CiAgICAgIHJldHVybiAnW0RvbWFpbl0nOwogICAgfQoKICAgIGlmIChrZXkgPT09ICdkb21haW5FbWl0dGVyJykgewogICAgICByZXR1cm4gJ1tEb21haW5FbWl0dGVyXSc7CiAgICB9CgogICAgLy8gSXQncyBzYWZlIHRvIHVzZSBgZ2xvYmFsYCwgYHdpbmRvd2AsIGFuZCBgZG9jdW1lbnRgIGhlcmUgaW4gdGhpcyBtYW5uZXIsIGFzIHdlIGFyZSBhc3NlcnRpbmcgdXNpbmcgYHR5cGVvZmAgZmlyc3QKICAgIC8vIHdoaWNoIHdvbid0IHRocm93IGlmIHRoZXkgYXJlIG5vdCBwcmVzZW50LgoKICAgIGlmICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJyAmJiB2YWx1ZSA9PT0gZ2xvYmFsKSB7CiAgICAgIHJldHVybiAnW0dsb2JhbF0nOwogICAgfQoKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1yZXN0cmljdGVkLWdsb2JhbHMKICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiB2YWx1ZSA9PT0gd2luZG93KSB7CiAgICAgIHJldHVybiAnW1dpbmRvd10nOwogICAgfQoKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1yZXN0cmljdGVkLWdsb2JhbHMKICAgIGlmICh0eXBlb2YgZG9jdW1lbnQgIT09ICd1bmRlZmluZWQnICYmIHZhbHVlID09PSBkb2N1bWVudCkgewogICAgICByZXR1cm4gJ1tEb2N1bWVudF0nOwogICAgfQoKICAgIGlmIChpc1Z1ZVZpZXdNb2RlbCh2YWx1ZSkpIHsKICAgICAgcmV0dXJuICdbVnVlVmlld01vZGVsXSc7CiAgICB9CgogICAgLy8gUmVhY3QncyBTeW50aGV0aWNFdmVudCB0aGluZ3kKICAgIGlmIChpc1N5bnRoZXRpY0V2ZW50KHZhbHVlKSkgewogICAgICByZXR1cm4gJ1tTeW50aGV0aWNFdmVudF0nOwogICAgfQoKICAgIGlmICh0eXBlb2YgdmFsdWUgPT09ICdudW1iZXInICYmIHZhbHVlICE9PSB2YWx1ZSkgewogICAgICByZXR1cm4gJ1tOYU5dJzsKICAgIH0KCiAgICBpZiAodHlwZW9mIHZhbHVlID09PSAnZnVuY3Rpb24nKSB7CiAgICAgIHJldHVybiBgW0Z1bmN0aW9uOiAke2dldEZ1bmN0aW9uTmFtZSh2YWx1ZSl9XWA7CiAgICB9CgogICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ3N5bWJvbCcpIHsKICAgICAgcmV0dXJuIGBbJHtTdHJpbmcodmFsdWUpfV1gOwogICAgfQoKICAgIC8vIHN0cmluZ2lmaWVkIEJpZ0ludHMgYXJlIGluZGlzdGluZ3Vpc2hhYmxlIGZyb20gcmVndWxhciBudW1iZXJzLCBzbyB3ZSBuZWVkIHRvIGxhYmVsIHRoZW0gdG8gYXZvaWQgY29uZnVzaW9uCiAgICBpZiAodHlwZW9mIHZhbHVlID09PSAnYmlnaW50JykgewogICAgICByZXR1cm4gYFtCaWdJbnQ6ICR7U3RyaW5nKHZhbHVlKX1dYDsKICAgIH0KCiAgICAvLyBOb3cgdGhhdCB3ZSd2ZSBrbm9ja2VkIG91dCBhbGwgdGhlIHNwZWNpYWwgY2FzZXMgYW5kIHRoZSBwcmltaXRpdmVzLCBhbGwgd2UgaGF2ZSBsZWZ0IGFyZSBvYmplY3RzLiBTaW1wbHkgY2FzdGluZwogICAgLy8gdGhlbSB0byBzdHJpbmdzIG1lYW5zIHRoYXQgaW5zdGFuY2VzIG9mIGNsYXNzZXMgd2hpY2ggaGF2ZW4ndCBkZWZpbmVkIHRoZWlyIGB0b1N0cmluZ1RhZ2Agd2lsbCBqdXN0IGNvbWUgb3V0IGFzCiAgICAvLyBgIltvYmplY3QgT2JqZWN0XSJgLiBJZiB3ZSBpbnN0ZWFkIGxvb2sgYXQgdGhlIGNvbnN0cnVjdG9yJ3MgbmFtZSAod2hpY2ggaXMgdGhlIHNhbWUgYXMgdGhlIG5hbWUgb2YgdGhlIGNsYXNzKSwKICAgIC8vIHdlIGNhbiBtYWtlIHN1cmUgdGhhdCBvbmx5IHBsYWluIG9iamVjdHMgY29tZSBvdXQgdGhhdCB3YXkuCiAgICBjb25zdCBvYmpOYW1lID0gZ2V0Q29uc3RydWN0b3JOYW1lKHZhbHVlKTsKCiAgICAvLyBIYW5kbGUgSFRNTCBFbGVtZW50cwogICAgaWYgKC9eSFRNTChcdyopRWxlbWVudCQvLnRlc3Qob2JqTmFtZSkpIHsKICAgICAgcmV0dXJuIGBbSFRNTEVsZW1lbnQ6ICR7b2JqTmFtZX1dYDsKICAgIH0KCiAgICByZXR1cm4gYFtvYmplY3QgJHtvYmpOYW1lfV1gOwogIH0gY2F0Y2ggKGVycikgewogICAgcmV0dXJuIGAqKm5vbi1zZXJpYWxpemFibGUqKiAoJHtlcnJ9KWA7CiAgfQp9Ci8qIGVzbGludC1lbmFibGUgY29tcGxleGl0eSAqLwoKZnVuY3Rpb24gZ2V0Q29uc3RydWN0b3JOYW1lKHZhbHVlKSB7CiAgY29uc3QgcHJvdG90eXBlID0gT2JqZWN0LmdldFByb3RvdHlwZU9mKHZhbHVlKTsKCiAgcmV0dXJuIHByb3RvdHlwZSA/IHByb3RvdHlwZS5jb25zdHJ1Y3Rvci5uYW1lIDogJ251bGwgcHJvdG90eXBlJzsKfQoKLyoqCiAqIE5vcm1hbGl6ZXMgVVJMcyBpbiBleGNlcHRpb25zIGFuZCBzdGFja3RyYWNlcyB0byBhIGJhc2UgcGF0aCBzbyBTZW50cnkgY2FuIGZpbmdlcnByaW50CiAqIGFjcm9zcyBwbGF0Zm9ybXMgYW5kIHdvcmtpbmcgZGlyZWN0b3J5LgogKgogKiBAcGFyYW0gdXJsIFRoZSBVUkwgdG8gYmUgbm9ybWFsaXplZC4KICogQHBhcmFtIGJhc2VQYXRoIFRoZSBhcHBsaWNhdGlvbiBiYXNlIHBhdGguCiAqIEByZXR1cm5zIFRoZSBub3JtYWxpemVkIFVSTC4KICovCmZ1bmN0aW9uIG5vcm1hbGl6ZVVybFRvQmFzZSh1cmwsIGJhc2VQYXRoKSB7CiAgY29uc3QgZXNjYXBlZEJhc2UgPSBiYXNlUGF0aAogICAgLy8gQmFja3NsYXNoIHRvIGZvcndhcmQKICAgIC5yZXBsYWNlKC9cXC9nLCAnLycpCiAgICAvLyBFc2NhcGUgUmVnRXhwIHNwZWNpYWwgY2hhcmFjdGVycwogICAgLnJlcGxhY2UoL1t8XFx7fSgpW1xdXiQrKj8uXS9nLCAnXFwkJicpOwoKICBsZXQgbmV3VXJsID0gdXJsOwogIHRyeSB7CiAgICBuZXdVcmwgPSBkZWNvZGVVUkkodXJsKTsKICB9IGNhdGNoIChfT28pIHsKICAgIC8vIFNvbWV0aW1lIHRoaXMgYnJlYWtzCiAgfQogIHJldHVybiAoCiAgICBuZXdVcmwKICAgICAgLnJlcGxhY2UoL1xcL2csICcvJykKICAgICAgLnJlcGxhY2UoL3dlYnBhY2s6XC8/L2csICcnKSAvLyBSZW1vdmUgaW50ZXJtZWRpYXRlIGJhc2UgcGF0aAogICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHNlbnRyeS1pbnRlcm5hbC9zZGsvbm8tcmVnZXhwLWNvbnN0cnVjdG9yCiAgICAgIC5yZXBsYWNlKG5ldyBSZWdFeHAoYChmaWxlOi8vKT8vKiR7ZXNjYXBlZEJhc2V9LypgLCAnaWcnKSwgJ2FwcDovLy8nKQogICk7Cn0KCi8vIFNsaWdodGx5IG1vZGlmaWVkIChubyBJRTggc3VwcG9ydCwgRVM2KSBhbmQgdHJhbnNjcmliZWQgdG8gVHlwZVNjcmlwdAoKLy8gU3BsaXQgYSBmaWxlbmFtZSBpbnRvIFtyb290LCBkaXIsIGJhc2VuYW1lLCBleHRdLCB1bml4IHZlcnNpb24KLy8gJ3Jvb3QnIGlzIGp1c3QgYSBzbGFzaCwgb3Igbm90aGluZy4KY29uc3Qgc3BsaXRQYXRoUmUgPSAvXihcUys6XFx8XC8/KShbXHNcU10qPykoKD86XC57MSwyfXxbXi9cXF0rP3wpKFwuW14uL1xcXSp8KSkoPzpbL1xcXSopJC87Ci8qKiBKU0RvYyAqLwpmdW5jdGlvbiBzcGxpdFBhdGgoZmlsZW5hbWUpIHsKICAvLyBUcnVuY2F0ZSBmaWxlcyBuYW1lcyBncmVhdGVyIHRoYW4gMTAyNCBjaGFyYWN0ZXJzIHRvIGF2b2lkIHJlZ2V4IGRvcwogIC8vIGh0dHBzOi8vZ2l0aHViLmNvbS9nZXRzZW50cnkvc2VudHJ5LWphdmFzY3JpcHQvcHVsbC84NzM3I2Rpc2N1c3Npb25fcjEyODU3MTkxNzIKICBjb25zdCB0cnVuY2F0ZWQgPSBmaWxlbmFtZS5sZW5ndGggPiAxMDI0ID8gYDx0cnVuY2F0ZWQ+JHtmaWxlbmFtZS5zbGljZSgtMTAyNCl9YCA6IGZpbGVuYW1lOwogIGNvbnN0IHBhcnRzID0gc3BsaXRQYXRoUmUuZXhlYyh0cnVuY2F0ZWQpOwogIHJldHVybiBwYXJ0cyA/IHBhcnRzLnNsaWNlKDEpIDogW107Cn0KCi8qKiBKU0RvYyAqLwpmdW5jdGlvbiBkaXJuYW1lKHBhdGgpIHsKICBjb25zdCByZXN1bHQgPSBzcGxpdFBhdGgocGF0aCk7CiAgY29uc3Qgcm9vdCA9IHJlc3VsdFswXTsKICBsZXQgZGlyID0gcmVzdWx0WzFdOwoKICBpZiAoIXJvb3QgJiYgIWRpcikgewogICAgLy8gTm8gZGlybmFtZSB3aGF0c29ldmVyCiAgICByZXR1cm4gJy4nOwogIH0KCiAgaWYgKGRpcikgewogICAgLy8gSXQgaGFzIGEgZGlybmFtZSwgc3RyaXAgdHJhaWxpbmcgc2xhc2gKICAgIGRpciA9IGRpci5zbGljZSgwLCBkaXIubGVuZ3RoIC0gMSk7CiAgfQoKICByZXR1cm4gcm9vdCArIGRpcjsKfQoKLyogZXNsaW50LWRpc2FibGUgQHR5cGVzY3JpcHQtZXNsaW50L2V4cGxpY2l0LWZ1bmN0aW9uLXJldHVybi10eXBlICovCgovKiogU3luY1Byb21pc2UgaW50ZXJuYWwgc3RhdGVzICovCnZhciBTdGF0ZXM7IChmdW5jdGlvbiAoU3RhdGVzKSB7CiAgLyoqIFBlbmRpbmcgKi8KICBjb25zdCBQRU5ESU5HID0gMDsgU3RhdGVzW1N0YXRlc1siUEVORElORyJdID0gUEVORElOR10gPSAiUEVORElORyI7CiAgLyoqIFJlc29sdmVkIC8gT0sgKi8KICBjb25zdCBSRVNPTFZFRCA9IDE7IFN0YXRlc1tTdGF0ZXNbIlJFU09MVkVEIl0gPSBSRVNPTFZFRF0gPSAiUkVTT0xWRUQiOwogIC8qKiBSZWplY3RlZCAvIEVycm9yICovCiAgY29uc3QgUkVKRUNURUQgPSAyOyBTdGF0ZXNbU3RhdGVzWyJSRUpFQ1RFRCJdID0gUkVKRUNURURdID0gIlJFSkVDVEVEIjsKfSkoU3RhdGVzIHx8IChTdGF0ZXMgPSB7fSkpOwoKLy8gT3ZlcmxvYWRzIHNvIHdlIGNhbiBjYWxsIHJlc29sdmVkU3luY1Byb21pc2Ugd2l0aG91dCBhcmd1bWVudHMgYW5kIGdlbmVyaWMgYXJndW1lbnQKCi8qKgogKiBDcmVhdGVzIGEgcmVzb2x2ZWQgc3luYyBwcm9taXNlLgogKgogKiBAcGFyYW0gdmFsdWUgdGhlIHZhbHVlIHRvIHJlc29sdmUgdGhlIHByb21pc2Ugd2l0aAogKiBAcmV0dXJucyB0aGUgcmVzb2x2ZWQgc3luYyBwcm9taXNlCiAqLwpmdW5jdGlvbiByZXNvbHZlZFN5bmNQcm9taXNlKHZhbHVlKSB7CiAgcmV0dXJuIG5ldyBTeW5jUHJvbWlzZShyZXNvbHZlID0+IHsKICAgIHJlc29sdmUodmFsdWUpOwogIH0pOwp9CgovKioKICogQ3JlYXRlcyBhIHJlamVjdGVkIHN5bmMgcHJvbWlzZS4KICoKICogQHBhcmFtIHZhbHVlIHRoZSB2YWx1ZSB0byByZWplY3QgdGhlIHByb21pc2Ugd2l0aAogKiBAcmV0dXJucyB0aGUgcmVqZWN0ZWQgc3luYyBwcm9taXNlCiAqLwpmdW5jdGlvbiByZWplY3RlZFN5bmNQcm9taXNlKHJlYXNvbikgewogIHJldHVybiBuZXcgU3luY1Byb21pc2UoKF8sIHJlamVjdCkgPT4gewogICAgcmVqZWN0KHJlYXNvbik7CiAgfSk7Cn0KCi8qKgogKiBUaGVuYWJsZSBjbGFzcyB0aGF0IGJlaGF2ZXMgbGlrZSBhIFByb21pc2UgYW5kIGZvbGxvd3MgaXQncyBpbnRlcmZhY2UKICogYnV0IGlzIG5vdCBhc3luYyBpbnRlcm5hbGx5CiAqLwpjbGFzcyBTeW5jUHJvbWlzZSB7CgogICBjb25zdHJ1Y3RvcigKICAgIGV4ZWN1dG9yLAogICkge1N5bmNQcm9taXNlLnByb3RvdHlwZS5fX2luaXQuY2FsbCh0aGlzKTtTeW5jUHJvbWlzZS5wcm90b3R5cGUuX19pbml0Mi5jYWxsKHRoaXMpO1N5bmNQcm9taXNlLnByb3RvdHlwZS5fX2luaXQzLmNhbGwodGhpcyk7U3luY1Byb21pc2UucHJvdG90eXBlLl9faW5pdDQuY2FsbCh0aGlzKTsKICAgIHRoaXMuX3N0YXRlID0gU3RhdGVzLlBFTkRJTkc7CiAgICB0aGlzLl9oYW5kbGVycyA9IFtdOwoKICAgIHRyeSB7CiAgICAgIGV4ZWN1dG9yKHRoaXMuX3Jlc29sdmUsIHRoaXMuX3JlamVjdCk7CiAgICB9IGNhdGNoIChlKSB7CiAgICAgIHRoaXMuX3JlamVjdChlKTsKICAgIH0KICB9CgogIC8qKiBKU0RvYyAqLwogICB0aGVuKAogICAgb25mdWxmaWxsZWQsCiAgICBvbnJlamVjdGVkLAogICkgewogICAgcmV0dXJuIG5ldyBTeW5jUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7CiAgICAgIHRoaXMuX2hhbmRsZXJzLnB1c2goWwogICAgICAgIGZhbHNlLAogICAgICAgIHJlc3VsdCA9PiB7CiAgICAgICAgICBpZiAoIW9uZnVsZmlsbGVkKSB7CiAgICAgICAgICAgIC8vIFRPRE86IMKvXF8o44OEKV8vwq8KICAgICAgICAgICAgLy8gVE9ETzogRklYTUUKICAgICAgICAgICAgcmVzb2x2ZShyZXN1bHQgKTsKICAgICAgICAgIH0gZWxzZSB7CiAgICAgICAgICAgIHRyeSB7CiAgICAgICAgICAgICAgcmVzb2x2ZShvbmZ1bGZpbGxlZChyZXN1bHQpKTsKICAgICAgICAgICAgfSBjYXRjaCAoZSkgewogICAgICAgICAgICAgIHJlamVjdChlKTsKICAgICAgICAgICAgfQogICAgICAgICAgfQogICAgICAgIH0sCiAgICAgICAgcmVhc29uID0+IHsKICAgICAgICAgIGlmICghb25yZWplY3RlZCkgewogICAgICAgICAgICByZWplY3QocmVhc29uKTsKICAgICAgICAgIH0gZWxzZSB7CiAgICAgICAgICAgIHRyeSB7CiAgICAgICAgICAgICAgcmVzb2x2ZShvbnJlamVjdGVkKHJlYXNvbikpOwogICAgICAgICAgICB9IGNhdGNoIChlKSB7CiAgICAgICAgICAgICAgcmVqZWN0KGUpOwogICAgICAgICAgICB9CiAgICAgICAgICB9CiAgICAgICAgfSwKICAgICAgXSk7CiAgICAgIHRoaXMuX2V4ZWN1dGVIYW5kbGVycygpOwogICAgfSk7CiAgfQoKICAvKiogSlNEb2MgKi8KICAgY2F0Y2goCiAgICBvbnJlamVjdGVkLAogICkgewogICAgcmV0dXJuIHRoaXMudGhlbih2YWwgPT4gdmFsLCBvbnJlamVjdGVkKTsKICB9CgogIC8qKiBKU0RvYyAqLwogICBmaW5hbGx5KG9uZmluYWxseSkgewogICAgcmV0dXJuIG5ldyBTeW5jUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7CiAgICAgIGxldCB2YWw7CiAgICAgIGxldCBpc1JlamVjdGVkOwoKICAgICAgcmV0dXJuIHRoaXMudGhlbigKICAgICAgICB2YWx1ZSA9PiB7CiAgICAgICAgICBpc1JlamVjdGVkID0gZmFsc2U7CiAgICAgICAgICB2YWwgPSB2YWx1ZTsKICAgICAgICAgIGlmIChvbmZpbmFsbHkpIHsKICAgICAgICAgICAgb25maW5hbGx5KCk7CiAgICAgICAgICB9CiAgICAgICAgfSwKICAgICAgICByZWFzb24gPT4gewogICAgICAgICAgaXNSZWplY3RlZCA9IHRydWU7CiAgICAgICAgICB2YWwgPSByZWFzb247CiAgICAgICAgICBpZiAob25maW5hbGx5KSB7CiAgICAgICAgICAgIG9uZmluYWxseSgpOwogICAgICAgICAgfQogICAgICAgIH0sCiAgICAgICkudGhlbigoKSA9PiB7CiAgICAgICAgaWYgKGlzUmVqZWN0ZWQpIHsKICAgICAgICAgIHJlamVjdCh2YWwpOwogICAgICAgICAgcmV0dXJuOwogICAgICAgIH0KCiAgICAgICAgcmVzb2x2ZSh2YWwgKTsKICAgICAgfSk7CiAgICB9KTsKICB9CgogIC8qKiBKU0RvYyAqLwogICAgX19pbml0KCkge3RoaXMuX3Jlc29sdmUgPSAodmFsdWUpID0+IHsKICAgIHRoaXMuX3NldFJlc3VsdChTdGF0ZXMuUkVTT0xWRUQsIHZhbHVlKTsKICB9O30KCiAgLyoqIEpTRG9jICovCiAgICBfX2luaXQyKCkge3RoaXMuX3JlamVjdCA9IChyZWFzb24pID0+IHsKICAgIHRoaXMuX3NldFJlc3VsdChTdGF0ZXMuUkVKRUNURUQsIHJlYXNvbik7CiAgfTt9CgogIC8qKiBKU0RvYyAqLwogICAgX19pbml0MygpIHt0aGlzLl9zZXRSZXN1bHQgPSAoc3RhdGUsIHZhbHVlKSA9PiB7CiAgICBpZiAodGhpcy5fc3RhdGUgIT09IFN0YXRlcy5QRU5ESU5HKSB7CiAgICAgIHJldHVybjsKICAgIH0KCiAgICBpZiAoaXNUaGVuYWJsZSh2YWx1ZSkpIHsKICAgICAgdm9pZCAodmFsdWUgKS50aGVuKHRoaXMuX3Jlc29sdmUsIHRoaXMuX3JlamVjdCk7CiAgICAgIHJldHVybjsKICAgIH0KCiAgICB0aGlzLl9zdGF0ZSA9IHN0YXRlOwogICAgdGhpcy5fdmFsdWUgPSB2YWx1ZTsKCiAgICB0aGlzLl9leGVjdXRlSGFuZGxlcnMoKTsKICB9O30KCiAgLyoqIEpTRG9jICovCiAgICBfX2luaXQ0KCkge3RoaXMuX2V4ZWN1dGVIYW5kbGVycyA9ICgpID0+IHsKICAgIGlmICh0aGlzLl9zdGF0ZSA9PT0gU3RhdGVzLlBFTkRJTkcpIHsKICAgICAgcmV0dXJuOwogICAgfQoKICAgIGNvbnN0IGNhY2hlZEhhbmRsZXJzID0gdGhpcy5faGFuZGxlcnMuc2xpY2UoKTsKICAgIHRoaXMuX2hhbmRsZXJzID0gW107CgogICAgY2FjaGVkSGFuZGxlcnMuZm9yRWFjaChoYW5kbGVyID0+IHsKICAgICAgaWYgKGhhbmRsZXJbMF0pIHsKICAgICAgICByZXR1cm47CiAgICAgIH0KCiAgICAgIGlmICh0aGlzLl9zdGF0ZSA9PT0gU3RhdGVzLlJFU09MVkVEKSB7CiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1mbG9hdGluZy1wcm9taXNlcwogICAgICAgIGhhbmRsZXJbMV0odGhpcy5fdmFsdWUgKTsKICAgICAgfQoKICAgICAgaWYgKHRoaXMuX3N0YXRlID09PSBTdGF0ZXMuUkVKRUNURUQpIHsKICAgICAgICBoYW5kbGVyWzJdKHRoaXMuX3ZhbHVlKTsKICAgICAgfQoKICAgICAgaGFuZGxlclswXSA9IHRydWU7CiAgICB9KTsKICB9O30KfQoKLyoqCiAqIENyZWF0ZXMgYW4gbmV3IFByb21pc2VCdWZmZXIgb2JqZWN0IHdpdGggdGhlIHNwZWNpZmllZCBsaW1pdAogKiBAcGFyYW0gbGltaXQgbWF4IG51bWJlciBvZiBwcm9taXNlcyB0aGF0IGNhbiBiZSBzdG9yZWQgaW4gdGhlIGJ1ZmZlcgogKi8KZnVuY3Rpb24gbWFrZVByb21pc2VCdWZmZXIobGltaXQpIHsKICBjb25zdCBidWZmZXIgPSBbXTsKCiAgZnVuY3Rpb24gaXNSZWFkeSgpIHsKICAgIHJldHVybiBsaW1pdCA9PT0gdW5kZWZpbmVkIHx8IGJ1ZmZlci5sZW5ndGggPCBsaW1pdDsKICB9CgogIC8qKgogICAqIFJlbW92ZSBhIHByb21pc2UgZnJvbSB0aGUgcXVldWUuCiAgICoKICAgKiBAcGFyYW0gdGFzayBDYW4gYmUgYW55IFByb21pc2VMaWtlPFQ+CiAgICogQHJldHVybnMgUmVtb3ZlZCBwcm9taXNlLgogICAqLwogIGZ1bmN0aW9uIHJlbW92ZSh0YXNrKSB7CiAgICByZXR1cm4gYnVmZmVyLnNwbGljZShidWZmZXIuaW5kZXhPZih0YXNrKSwgMSlbMF07CiAgfQoKICAvKioKICAgKiBBZGQgYSBwcm9taXNlIChyZXByZXNlbnRpbmcgYW4gaW4tZmxpZ2h0IGFjdGlvbikgdG8gdGhlIHF1ZXVlLCBhbmQgc2V0IGl0IHRvIHJlbW92ZSBpdHNlbGYgb24gZnVsZmlsbG1lbnQuCiAgICoKICAgKiBAcGFyYW0gdGFza1Byb2R1Y2VyIEEgZnVuY3Rpb24gcHJvZHVjaW5nIGFueSBQcm9taXNlTGlrZTxUPjsgSW4gcHJldmlvdXMgdmVyc2lvbnMgdGhpcyB1c2VkIHRvIGJlIGB0YXNrOgogICAqICAgICAgICBQcm9taXNlTGlrZTxUPmAsIGJ1dCB1bmRlciB0aGF0IG1vZGVsLCBQcm9taXNlcyB3ZXJlIGluc3RhbnRseSBjcmVhdGVkIG9uIHRoZSBjYWxsLXNpdGUgYW5kIHRoZWlyIGV4ZWN1dG9yCiAgICogICAgICAgIGZ1bmN0aW9ucyB0aGVyZWZvcmUgcmFuIGltbWVkaWF0ZWx5LiBUaHVzLCBldmVuIGlmIHRoZSBidWZmZXIgd2FzIGZ1bGwsIHRoZSBhY3Rpb24gc3RpbGwgaGFwcGVuZWQuIEJ5CiAgICogICAgICAgIHJlcXVpcmluZyB0aGUgcHJvbWlzZSB0byBiZSB3cmFwcGVkIGluIGEgZnVuY3Rpb24sIHdlIGNhbiBkZWZlciBwcm9taXNlIGNyZWF0aW9uIHVudGlsIGFmdGVyIHRoZSBidWZmZXIKICAgKiAgICAgICAgbGltaXQgY2hlY2suCiAgICogQHJldHVybnMgVGhlIG9yaWdpbmFsIHByb21pc2UuCiAgICovCiAgZnVuY3Rpb24gYWRkKHRhc2tQcm9kdWNlcikgewogICAgaWYgKCFpc1JlYWR5KCkpIHsKICAgICAgcmV0dXJuIHJlamVjdGVkU3luY1Byb21pc2UobmV3IFNlbnRyeUVycm9yKCdOb3QgYWRkaW5nIFByb21pc2UgYmVjYXVzZSBidWZmZXIgbGltaXQgd2FzIHJlYWNoZWQuJykpOwogICAgfQoKICAgIC8vIHN0YXJ0IHRoZSB0YXNrIGFuZCBhZGQgaXRzIHByb21pc2UgdG8gdGhlIHF1ZXVlCiAgICBjb25zdCB0YXNrID0gdGFza1Byb2R1Y2VyKCk7CiAgICBpZiAoYnVmZmVyLmluZGV4T2YodGFzaykgPT09IC0xKSB7CiAgICAgIGJ1ZmZlci5wdXNoKHRhc2spOwogICAgfQogICAgdm9pZCB0YXNrCiAgICAgIC50aGVuKCgpID0+IHJlbW92ZSh0YXNrKSkKICAgICAgLy8gVXNlIGB0aGVuKG51bGwsIHJlamVjdGlvbkhhbmRsZXIpYCByYXRoZXIgdGhhbiBgY2F0Y2gocmVqZWN0aW9uSGFuZGxlcilgIHNvIHRoYXQgd2UgY2FuIHVzZSBgUHJvbWlzZUxpa2VgCiAgICAgIC8vIHJhdGhlciB0aGFuIGBQcm9taXNlYC4gYFByb21pc2VMaWtlYCBkb2Vzbid0IGhhdmUgYSBgLmNhdGNoYCBtZXRob2QsIG1ha2luZyBpdHMgcG9seWZpbGwgc21hbGxlci4gKEVTNSBkaWRuJ3QKICAgICAgLy8gaGF2ZSBwcm9taXNlcywgc28gVFMgaGFzIHRvIHBvbHlmaWxsIHdoZW4gZG93bi1jb21waWxpbmcuKQogICAgICAudGhlbihudWxsLCAoKSA9PgogICAgICAgIHJlbW92ZSh0YXNrKS50aGVuKG51bGwsICgpID0+IHsKICAgICAgICAgIC8vIFdlIGhhdmUgdG8gYWRkIGFub3RoZXIgY2F0Y2ggaGVyZSBiZWNhdXNlIGByZW1vdmUoKWAgc3RhcnRzIGEgbmV3IHByb21pc2UgY2hhaW4uCiAgICAgICAgfSksCiAgICAgICk7CiAgICByZXR1cm4gdGFzazsKICB9CgogIC8qKgogICAqIFdhaXQgZm9yIGFsbCBwcm9taXNlcyBpbiB0aGUgcXVldWUgdG8gcmVzb2x2ZSBvciBmb3IgdGltZW91dCB0byBleHBpcmUsIHdoaWNoZXZlciBjb21lcyBmaXJzdC4KICAgKgogICAqIEBwYXJhbSB0aW1lb3V0IFRoZSB0aW1lLCBpbiBtcywgYWZ0ZXIgd2hpY2ggdG8gcmVzb2x2ZSB0byBgZmFsc2VgIGlmIHRoZSBxdWV1ZSBpcyBzdGlsbCBub24tZW1wdHkuIFBhc3NpbmcgYDBgIChvcgogICAqIG5vdCBwYXNzaW5nIGFueXRoaW5nKSB3aWxsIG1ha2UgdGhlIHByb21pc2Ugd2FpdCBhcyBsb25nIGFzIGl0IHRha2VzIGZvciB0aGUgcXVldWUgdG8gZHJhaW4gYmVmb3JlIHJlc29sdmluZyB0bwogICAqIGB0cnVlYC4KICAgKiBAcmV0dXJucyBBIHByb21pc2Ugd2hpY2ggd2lsbCByZXNvbHZlIHRvIGB0cnVlYCBpZiB0aGUgcXVldWUgaXMgYWxyZWFkeSBlbXB0eSBvciBkcmFpbnMgYmVmb3JlIHRoZSB0aW1lb3V0LCBhbmQKICAgKiBgZmFsc2VgIG90aGVyd2lzZQogICAqLwogIGZ1bmN0aW9uIGRyYWluKHRpbWVvdXQpIHsKICAgIHJldHVybiBuZXcgU3luY1Byb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4gewogICAgICBsZXQgY291bnRlciA9IGJ1ZmZlci5sZW5ndGg7CgogICAgICBpZiAoIWNvdW50ZXIpIHsKICAgICAgICByZXR1cm4gcmVzb2x2ZSh0cnVlKTsKICAgICAgfQoKICAgICAgLy8gd2FpdCBmb3IgYHRpbWVvdXRgIG1zIGFuZCB0aGVuIHJlc29sdmUgdG8gYGZhbHNlYCAoaWYgbm90IGNhbmNlbGxlZCBmaXJzdCkKICAgICAgY29uc3QgY2FwdHVyZWRTZXRUaW1lb3V0ID0gc2V0VGltZW91dCgoKSA9PiB7CiAgICAgICAgaWYgKHRpbWVvdXQgJiYgdGltZW91dCA+IDApIHsKICAgICAgICAgIHJlc29sdmUoZmFsc2UpOwogICAgICAgIH0KICAgICAgfSwgdGltZW91dCk7CgogICAgICAvLyBpZiBhbGwgcHJvbWlzZXMgcmVzb2x2ZSBpbiB0aW1lLCBjYW5jZWwgdGhlIHRpbWVyIGFuZCByZXNvbHZlIHRvIGB0cnVlYAogICAgICBidWZmZXIuZm9yRWFjaChpdGVtID0+IHsKICAgICAgICB2b2lkIHJlc29sdmVkU3luY1Byb21pc2UoaXRlbSkudGhlbigoKSA9PiB7CiAgICAgICAgICBpZiAoIS0tY291bnRlcikgewogICAgICAgICAgICBjbGVhclRpbWVvdXQoY2FwdHVyZWRTZXRUaW1lb3V0KTsKICAgICAgICAgICAgcmVzb2x2ZSh0cnVlKTsKICAgICAgICAgIH0KICAgICAgICB9LCByZWplY3QpOwogICAgICB9KTsKICAgIH0pOwogIH0KCiAgcmV0dXJuIHsKICAgICQ6IGJ1ZmZlciwKICAgIGFkZCwKICAgIGRyYWluLAogIH07Cn0KCmNvbnN0IE9ORV9TRUNPTkRfSU5fTVMgPSAxMDAwOwoKLyoqCiAqIEEgcGFydGlhbCBkZWZpbml0aW9uIG9mIHRoZSBbUGVyZm9ybWFuY2UgV2ViIEFQSV17QGxpbmsgaHR0cHM6Ly9kZXZlbG9wZXIubW96aWxsYS5vcmcvZW4tVVMvZG9jcy9XZWIvQVBJL1BlcmZvcm1hbmNlfQogKiBmb3IgYWNjZXNzaW5nIGEgaGlnaC1yZXNvbHV0aW9uIG1vbm90b25pYyBjbG9jay4KICovCgovKioKICogUmV0dXJucyBhIHRpbWVzdGFtcCBpbiBzZWNvbmRzIHNpbmNlIHRoZSBVTklYIGVwb2NoIHVzaW5nIHRoZSBEYXRlIEFQSS4KICoKICogVE9ETyh2OCk6IFJldHVybiB0eXBlIHNob3VsZCBiZSByb3VuZGVkLgogKi8KZnVuY3Rpb24gZGF0ZVRpbWVzdGFtcEluU2Vjb25kcygpIHsKICByZXR1cm4gRGF0ZS5ub3coKSAvIE9ORV9TRUNPTkRfSU5fTVM7Cn0KCi8qKgogKiBSZXR1cm5zIGEgd3JhcHBlciBhcm91bmQgdGhlIG5hdGl2ZSBQZXJmb3JtYW5jZSBBUEkgYnJvd3NlciBpbXBsZW1lbnRhdGlvbiwgb3IgdW5kZWZpbmVkIGZvciBicm93c2VycyB0aGF0IGRvIG5vdAogKiBzdXBwb3J0IHRoZSBBUEkuCiAqCiAqIFdyYXBwaW5nIHRoZSBuYXRpdmUgQVBJIHdvcmtzIGFyb3VuZCBkaWZmZXJlbmNlcyBpbiBiZWhhdmlvciBmcm9tIGRpZmZlcmVudCBicm93c2Vycy4KICovCmZ1bmN0aW9uIGNyZWF0ZVVuaXhUaW1lc3RhbXBJblNlY29uZHNGdW5jKCkgewogIGNvbnN0IHsgcGVyZm9ybWFuY2UgfSA9IEdMT0JBTF9PQkogOwogIGlmICghcGVyZm9ybWFuY2UgfHwgIXBlcmZvcm1hbmNlLm5vdykgewogICAgcmV0dXJuIGRhdGVUaW1lc3RhbXBJblNlY29uZHM7CiAgfQoKICAvLyBTb21lIGJyb3dzZXIgYW5kIGVudmlyb25tZW50cyBkb24ndCBoYXZlIGEgdGltZU9yaWdpbiwgc28gd2UgZmFsbGJhY2sgdG8KICAvLyB1c2luZyBEYXRlLm5vdygpIHRvIGNvbXB1dGUgdGhlIHN0YXJ0aW5nIHRpbWUuCiAgY29uc3QgYXBwcm94U3RhcnRpbmdUaW1lT3JpZ2luID0gRGF0ZS5ub3coKSAtIHBlcmZvcm1hbmNlLm5vdygpOwogIGNvbnN0IHRpbWVPcmlnaW4gPSBwZXJmb3JtYW5jZS50aW1lT3JpZ2luID09IHVuZGVmaW5lZCA/IGFwcHJveFN0YXJ0aW5nVGltZU9yaWdpbiA6IHBlcmZvcm1hbmNlLnRpbWVPcmlnaW47CgogIC8vIHBlcmZvcm1hbmNlLm5vdygpIGlzIGEgbW9ub3RvbmljIGNsb2NrLCB3aGljaCBtZWFucyBpdCBzdGFydHMgYXQgMCB3aGVuIHRoZSBwcm9jZXNzIGJlZ2lucy4gVG8gZ2V0IHRoZSBjdXJyZW50CiAgLy8gd2FsbCBjbG9jayB0aW1lIChhY3R1YWwgVU5JWCB0aW1lc3RhbXApLCB3ZSBuZWVkIHRvIGFkZCB0aGUgc3RhcnRpbmcgdGltZSBvcmlnaW4gYW5kIHRoZSBjdXJyZW50IHRpbWUgZWxhcHNlZC4KICAvLwogIC8vIFRPRE86IFRoaXMgZG9lcyBub3QgYWNjb3VudCBmb3IgdGhlIGNhc2Ugd2hlcmUgdGhlIG1vbm90b25pYyBjbG9jayB0aGF0IHBvd2VycyBwZXJmb3JtYW5jZS5ub3coKSBkcmlmdHMgZnJvbSB0aGUKICAvLyB3YWxsIGNsb2NrIHRpbWUsIHdoaWNoIGNhdXNlcyB0aGUgcmV0dXJuZWQgdGltZXN0YW1wIHRvIGJlIGluYWNjdXJhdGUuIFdlIHNob3VsZCBpbnZlc3RpZ2F0ZSBob3cgdG8gZGV0ZWN0IGFuZAogIC8vIGNvcnJlY3QgZm9yIHRoaXMuCiAgLy8gU2VlOiBodHRwczovL2dpdGh1Yi5jb20vZ2V0c2VudHJ5L3NlbnRyeS1qYXZhc2NyaXB0L2lzc3Vlcy8yNTkwCiAgLy8gU2VlOiBodHRwczovL2dpdGh1Yi5jb20vbWRuL2NvbnRlbnQvaXNzdWVzLzQ3MTMKICAvLyBTZWU6IGh0dHBzOi8vZGV2LnRvL25vYW1yL3doZW4tYS1taWxsaXNlY29uZC1pcy1ub3QtYS1taWxsaXNlY29uZC0zaDYKICByZXR1cm4gKCkgPT4gewogICAgcmV0dXJuICh0aW1lT3JpZ2luICsgcGVyZm9ybWFuY2Uubm93KCkpIC8gT05FX1NFQ09ORF9JTl9NUzsKICB9Owp9CgovKioKICogUmV0dXJucyBhIHRpbWVzdGFtcCBpbiBzZWNvbmRzIHNpbmNlIHRoZSBVTklYIGVwb2NoIHVzaW5nIGVpdGhlciB0aGUgUGVyZm9ybWFuY2Ugb3IgRGF0ZSBBUElzLCBkZXBlbmRpbmcgb24gdGhlCiAqIGF2YWlsYWJpbGl0eSBvZiB0aGUgUGVyZm9ybWFuY2UgQVBJLgogKgogKiBCVUc6IE5vdGUgdGhhdCBiZWNhdXNlIG9mIGhvdyBicm93c2VycyBpbXBsZW1lbnQgdGhlIFBlcmZvcm1hbmNlIEFQSSwgdGhlIGNsb2NrIG1pZ2h0IHN0b3Agd2hlbiB0aGUgY29tcHV0ZXIgaXMKICogYXNsZWVwLiBUaGlzIGNyZWF0ZXMgYSBza2V3IGJldHdlZW4gYGRhdGVUaW1lc3RhbXBJblNlY29uZHNgIGFuZCBgdGltZXN0YW1wSW5TZWNvbmRzYC4gVGhlCiAqIHNrZXcgY2FuIGdyb3cgdG8gYXJiaXRyYXJ5IGFtb3VudHMgbGlrZSBkYXlzLCB3ZWVrcyBvciBtb250aHMuCiAqIFNlZSBodHRwczovL2dpdGh1Yi5jb20vZ2V0c2VudHJ5L3NlbnRyeS1qYXZhc2NyaXB0L2lzc3Vlcy8yNTkwLgogKi8KY29uc3QgdGltZXN0YW1wSW5TZWNvbmRzID0gY3JlYXRlVW5peFRpbWVzdGFtcEluU2Vjb25kc0Z1bmMoKTsKCi8qKgogKiBUaGUgbnVtYmVyIG9mIG1pbGxpc2Vjb25kcyBzaW5jZSB0aGUgVU5JWCBlcG9jaC4gVGhpcyB2YWx1ZSBpcyBvbmx5IHVzYWJsZSBpbiBhIGJyb3dzZXIsIGFuZCBvbmx5IHdoZW4gdGhlCiAqIHBlcmZvcm1hbmNlIEFQSSBpcyBhdmFpbGFibGUuCiAqLwooKCkgPT4gewogIC8vIFVuZm9ydHVuYXRlbHkgYnJvd3NlcnMgbWF5IHJlcG9ydCBhbiBpbmFjY3VyYXRlIHRpbWUgb3JpZ2luIGRhdGEsIHRocm91Z2ggZWl0aGVyIHBlcmZvcm1hbmNlLnRpbWVPcmlnaW4gb3IKICAvLyBwZXJmb3JtYW5jZS50aW1pbmcubmF2aWdhdGlvblN0YXJ0LCB3aGljaCByZXN1bHRzIGluIHBvb3IgcmVzdWx0cyBpbiBwZXJmb3JtYW5jZSBkYXRhLiBXZSBvbmx5IHRyZWF0IHRpbWUgb3JpZ2luCiAgLy8gZGF0YSBhcyByZWxpYWJsZSBpZiB0aGV5IGFyZSB3aXRoaW4gYSByZWFzb25hYmxlIHRocmVzaG9sZCBvZiB0aGUgY3VycmVudCB0aW1lLgoKICBjb25zdCB7IHBlcmZvcm1hbmNlIH0gPSBHTE9CQUxfT0JKIDsKICBpZiAoIXBlcmZvcm1hbmNlIHx8ICFwZXJmb3JtYW5jZS5ub3cpIHsKICAgIHJldHVybiB1bmRlZmluZWQ7CiAgfQoKICBjb25zdCB0aHJlc2hvbGQgPSAzNjAwICogMTAwMDsKICBjb25zdCBwZXJmb3JtYW5jZU5vdyA9IHBlcmZvcm1hbmNlLm5vdygpOwogIGNvbnN0IGRhdGVOb3cgPSBEYXRlLm5vdygpOwoKICAvLyBpZiB0aW1lT3JpZ2luIGlzbid0IGF2YWlsYWJsZSBzZXQgZGVsdGEgdG8gdGhyZXNob2xkIHNvIGl0IGlzbid0IHVzZWQKICBjb25zdCB0aW1lT3JpZ2luRGVsdGEgPSBwZXJmb3JtYW5jZS50aW1lT3JpZ2luCiAgICA/IE1hdGguYWJzKHBlcmZvcm1hbmNlLnRpbWVPcmlnaW4gKyBwZXJmb3JtYW5jZU5vdyAtIGRhdGVOb3cpCiAgICA6IHRocmVzaG9sZDsKICBjb25zdCB0aW1lT3JpZ2luSXNSZWxpYWJsZSA9IHRpbWVPcmlnaW5EZWx0YSA8IHRocmVzaG9sZDsKCiAgLy8gV2hpbGUgcGVyZm9ybWFuY2UudGltaW5nLm5hdmlnYXRpb25TdGFydCBpcyBkZXByZWNhdGVkIGluIGZhdm9yIG9mIHBlcmZvcm1hbmNlLnRpbWVPcmlnaW4sIHBlcmZvcm1hbmNlLnRpbWVPcmlnaW4KICAvLyBpcyBub3QgYXMgd2lkZWx5IHN1cHBvcnRlZC4gTmFtZWx5LCBwZXJmb3JtYW5jZS50aW1lT3JpZ2luIGlzIHVuZGVmaW5lZCBpbiBTYWZhcmkgYXMgb2Ygd3JpdGluZy4KICAvLyBBbHNvIGFzIG9mIHdyaXRpbmcsIHBlcmZvcm1hbmNlLnRpbWluZyBpcyBub3QgYXZhaWxhYmxlIGluIFdlYiBXb3JrZXJzIGluIG1haW5zdHJlYW0gYnJvd3NlcnMsIHNvIGl0IGlzIG5vdCBhbHdheXMKICAvLyBhIHZhbGlkIGZhbGxiYWNrLiBJbiB0aGUgYWJzZW5jZSBvZiBhbiBpbml0aWFsIHRpbWUgcHJvdmlkZWQgYnkgdGhlIGJyb3dzZXIsIGZhbGxiYWNrIHRvIHRoZSBjdXJyZW50IHRpbWUgZnJvbSB0aGUKICAvLyBEYXRlIEFQSS4KICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICBjb25zdCBuYXZpZ2F0aW9uU3RhcnQgPSBwZXJmb3JtYW5jZS50aW1pbmcgJiYgcGVyZm9ybWFuY2UudGltaW5nLm5hdmlnYXRpb25TdGFydDsKICBjb25zdCBoYXNOYXZpZ2F0aW9uU3RhcnQgPSB0eXBlb2YgbmF2aWdhdGlvblN0YXJ0ID09PSAnbnVtYmVyJzsKICAvLyBpZiBuYXZpZ2F0aW9uU3RhcnQgaXNuJ3QgYXZhaWxhYmxlIHNldCBkZWx0YSB0byB0aHJlc2hvbGQgc28gaXQgaXNuJ3QgdXNlZAogIGNvbnN0IG5hdmlnYXRpb25TdGFydERlbHRhID0gaGFzTmF2aWdhdGlvblN0YXJ0ID8gTWF0aC5hYnMobmF2aWdhdGlvblN0YXJ0ICsgcGVyZm9ybWFuY2VOb3cgLSBkYXRlTm93KSA6IHRocmVzaG9sZDsKICBjb25zdCBuYXZpZ2F0aW9uU3RhcnRJc1JlbGlhYmxlID0gbmF2aWdhdGlvblN0YXJ0RGVsdGEgPCB0aHJlc2hvbGQ7CgogIGlmICh0aW1lT3JpZ2luSXNSZWxpYWJsZSB8fCBuYXZpZ2F0aW9uU3RhcnRJc1JlbGlhYmxlKSB7CiAgICAvLyBVc2UgdGhlIG1vcmUgcmVsaWFibGUgdGltZSBvcmlnaW4KICAgIGlmICh0aW1lT3JpZ2luRGVsdGEgPD0gbmF2aWdhdGlvblN0YXJ0RGVsdGEpIHsKICAgICAgcmV0dXJuIHBlcmZvcm1hbmNlLnRpbWVPcmlnaW47CiAgICB9IGVsc2UgewogICAgICByZXR1cm4gbmF2aWdhdGlvblN0YXJ0OwogICAgfQogIH0KICByZXR1cm4gZGF0ZU5vdzsKfSkoKTsKCi8qKgogKiBDcmVhdGVzIGFuIGVudmVsb3BlLgogKiBNYWtlIHN1cmUgdG8gYWx3YXlzIGV4cGxpY2l0bHkgcHJvdmlkZSB0aGUgZ2VuZXJpYyB0byB0aGlzIGZ1bmN0aW9uCiAqIHNvIHRoYXQgdGhlIGVudmVsb3BlIHR5cGVzIHJlc29sdmUgY29ycmVjdGx5LgogKi8KZnVuY3Rpb24gY3JlYXRlRW52ZWxvcGUoaGVhZGVycywgaXRlbXMgPSBbXSkgewogIHJldHVybiBbaGVhZGVycywgaXRlbXNdIDsKfQoKLyoqCiAqIENvbnZlbmllbmNlIGZ1bmN0aW9uIHRvIGxvb3AgdGhyb3VnaCB0aGUgaXRlbXMgYW5kIGl0ZW0gdHlwZXMgb2YgYW4gZW52ZWxvcGUuCiAqIChUaGlzIGZ1bmN0aW9uIHdhcyBtb3N0bHkgY3JlYXRlZCBiZWNhdXNlIHdvcmtpbmcgd2l0aCBlbnZlbG9wZSB0eXBlcyBpcyBwYWluZnVsIGF0IHRoZSBtb21lbnQpCiAqCiAqIElmIHRoZSBjYWxsYmFjayByZXR1cm5zIHRydWUsIHRoZSByZXN0IG9mIHRoZSBpdGVtcyB3aWxsIGJlIHNraXBwZWQuCiAqLwpmdW5jdGlvbiBmb3JFYWNoRW52ZWxvcGVJdGVtKAogIGVudmVsb3BlLAogIGNhbGxiYWNrLAopIHsKICBjb25zdCBlbnZlbG9wZUl0ZW1zID0gZW52ZWxvcGVbMV07CgogIGZvciAoY29uc3QgZW52ZWxvcGVJdGVtIG9mIGVudmVsb3BlSXRlbXMpIHsKICAgIGNvbnN0IGVudmVsb3BlSXRlbVR5cGUgPSBlbnZlbG9wZUl0ZW1bMF0udHlwZTsKICAgIGNvbnN0IHJlc3VsdCA9IGNhbGxiYWNrKGVudmVsb3BlSXRlbSwgZW52ZWxvcGVJdGVtVHlwZSk7CgogICAgaWYgKHJlc3VsdCkgewogICAgICByZXR1cm4gdHJ1ZTsKICAgIH0KICB9CgogIHJldHVybiBmYWxzZTsKfQoKLyoqCiAqIEVuY29kZSBhIHN0cmluZyB0byBVVEY4LgogKi8KZnVuY3Rpb24gZW5jb2RlVVRGOChpbnB1dCwgdGV4dEVuY29kZXIpIHsKICBjb25zdCB1dGY4ID0gdGV4dEVuY29kZXIgfHwgbmV3IFRleHRFbmNvZGVyKCk7CiAgcmV0dXJuIHV0ZjguZW5jb2RlKGlucHV0KTsKfQoKLyoqCiAqIFNlcmlhbGl6ZXMgYW4gZW52ZWxvcGUuCiAqLwpmdW5jdGlvbiBzZXJpYWxpemVFbnZlbG9wZShlbnZlbG9wZSwgdGV4dEVuY29kZXIpIHsKICBjb25zdCBbZW52SGVhZGVycywgaXRlbXNdID0gZW52ZWxvcGU7CgogIC8vIEluaXRpYWxseSB3ZSBjb25zdHJ1Y3Qgb3VyIGVudmVsb3BlIGFzIGEgc3RyaW5nIGFuZCBvbmx5IGNvbnZlcnQgdG8gYmluYXJ5IGNodW5rcyBpZiB3ZSBlbmNvdW50ZXIgYmluYXJ5IGRhdGEKICBsZXQgcGFydHMgPSBKU09OLnN0cmluZ2lmeShlbnZIZWFkZXJzKTsKCiAgZnVuY3Rpb24gYXBwZW5kKG5leHQpIHsKICAgIGlmICh0eXBlb2YgcGFydHMgPT09ICdzdHJpbmcnKSB7CiAgICAgIHBhcnRzID0gdHlwZW9mIG5leHQgPT09ICdzdHJpbmcnID8gcGFydHMgKyBuZXh0IDogW2VuY29kZVVURjgocGFydHMsIHRleHRFbmNvZGVyKSwgbmV4dF07CiAgICB9IGVsc2UgewogICAgICBwYXJ0cy5wdXNoKHR5cGVvZiBuZXh0ID09PSAnc3RyaW5nJyA/IGVuY29kZVVURjgobmV4dCwgdGV4dEVuY29kZXIpIDogbmV4dCk7CiAgICB9CiAgfQoKICBmb3IgKGNvbnN0IGl0ZW0gb2YgaXRlbXMpIHsKICAgIGNvbnN0IFtpdGVtSGVhZGVycywgcGF5bG9hZF0gPSBpdGVtOwoKICAgIGFwcGVuZChgXG4ke0pTT04uc3RyaW5naWZ5KGl0ZW1IZWFkZXJzKX1cbmApOwoKICAgIGlmICh0eXBlb2YgcGF5bG9hZCA9PT0gJ3N0cmluZycgfHwgcGF5bG9hZCBpbnN0YW5jZW9mIFVpbnQ4QXJyYXkpIHsKICAgICAgYXBwZW5kKHBheWxvYWQpOwogICAgfSBlbHNlIHsKICAgICAgbGV0IHN0cmluZ2lmaWVkUGF5bG9hZDsKICAgICAgdHJ5IHsKICAgICAgICBzdHJpbmdpZmllZFBheWxvYWQgPSBKU09OLnN0cmluZ2lmeShwYXlsb2FkKTsKICAgICAgfSBjYXRjaCAoZSkgewogICAgICAgIC8vIEluIGNhc2UsIGRlc3BpdGUgYWxsIG91ciBlZmZvcnRzIHRvIGtlZXAgYHBheWxvYWRgIGNpcmN1bGFyLWRlcGVuZGVuY3ktZnJlZSwgYEpTT04uc3RyaW5pZnkoKWAgc3RpbGwKICAgICAgICAvLyBmYWlscywgd2UgdHJ5IGFnYWluIGFmdGVyIG5vcm1hbGl6aW5nIGl0IGFnYWluIHdpdGggaW5maW5pdGUgbm9ybWFsaXphdGlvbiBkZXB0aC4gVGhpcyBvZiBjb3Vyc2UgaGFzIGEKICAgICAgICAvLyBwZXJmb3JtYW5jZSBpbXBhY3QgYnV0IGluIHRoaXMgY2FzZSBhIHBlcmZvcm1hbmNlIGhpdCBpcyBiZXR0ZXIgdGhhbiB0aHJvd2luZy4KICAgICAgICBzdHJpbmdpZmllZFBheWxvYWQgPSBKU09OLnN0cmluZ2lmeShub3JtYWxpemUocGF5bG9hZCkpOwogICAgICB9CiAgICAgIGFwcGVuZChzdHJpbmdpZmllZFBheWxvYWQpOwogICAgfQogIH0KCiAgcmV0dXJuIHR5cGVvZiBwYXJ0cyA9PT0gJ3N0cmluZycgPyBwYXJ0cyA6IGNvbmNhdEJ1ZmZlcnMocGFydHMpOwp9CgpmdW5jdGlvbiBjb25jYXRCdWZmZXJzKGJ1ZmZlcnMpIHsKICBjb25zdCB0b3RhbExlbmd0aCA9IGJ1ZmZlcnMucmVkdWNlKChhY2MsIGJ1ZikgPT4gYWNjICsgYnVmLmxlbmd0aCwgMCk7CgogIGNvbnN0IG1lcmdlZCA9IG5ldyBVaW50OEFycmF5KHRvdGFsTGVuZ3RoKTsKICBsZXQgb2Zmc2V0ID0gMDsKICBmb3IgKGNvbnN0IGJ1ZmZlciBvZiBidWZmZXJzKSB7CiAgICBtZXJnZWQuc2V0KGJ1ZmZlciwgb2Zmc2V0KTsKICAgIG9mZnNldCArPSBidWZmZXIubGVuZ3RoOwogIH0KCiAgcmV0dXJuIG1lcmdlZDsKfQoKY29uc3QgSVRFTV9UWVBFX1RPX0RBVEFfQ0FURUdPUllfTUFQID0gewogIHNlc3Npb246ICdzZXNzaW9uJywKICBzZXNzaW9uczogJ3Nlc3Npb24nLAogIGF0dGFjaG1lbnQ6ICdhdHRhY2htZW50JywKICB0cmFuc2FjdGlvbjogJ3RyYW5zYWN0aW9uJywKICBldmVudDogJ2Vycm9yJywKICBjbGllbnRfcmVwb3J0OiAnaW50ZXJuYWwnLAogIHVzZXJfcmVwb3J0OiAnZGVmYXVsdCcsCiAgcHJvZmlsZTogJ3Byb2ZpbGUnLAogIHJlcGxheV9ldmVudDogJ3JlcGxheScsCiAgcmVwbGF5X3JlY29yZGluZzogJ3JlcGxheScsCiAgY2hlY2tfaW46ICdtb25pdG9yJywKICBmZWVkYmFjazogJ2ZlZWRiYWNrJywKICBzcGFuOiAnc3BhbicsCiAgc3RhdHNkOiAnbWV0cmljX2J1Y2tldCcsCn07CgovKioKICogTWFwcyB0aGUgdHlwZSBvZiBhbiBlbnZlbG9wZSBpdGVtIHRvIGEgZGF0YSBjYXRlZ29yeS4KICovCmZ1bmN0aW9uIGVudmVsb3BlSXRlbVR5cGVUb0RhdGFDYXRlZ29yeSh0eXBlKSB7CiAgcmV0dXJuIElURU1fVFlQRV9UT19EQVRBX0NBVEVHT1JZX01BUFt0eXBlXTsKfQoKLyoqIEV4dHJhY3RzIHRoZSBtaW5pbWFsIFNESyBpbmZvIGZyb20gdGhlIG1ldGFkYXRhIG9yIGFuIGV2ZW50cyAqLwpmdW5jdGlvbiBnZXRTZGtNZXRhZGF0YUZvckVudmVsb3BlSGVhZGVyKG1ldGFkYXRhT3JFdmVudCkgewogIGlmICghbWV0YWRhdGFPckV2ZW50IHx8ICFtZXRhZGF0YU9yRXZlbnQuc2RrKSB7CiAgICByZXR1cm47CiAgfQogIGNvbnN0IHsgbmFtZSwgdmVyc2lvbiB9ID0gbWV0YWRhdGFPckV2ZW50LnNkazsKICByZXR1cm4geyBuYW1lLCB2ZXJzaW9uIH07Cn0KCi8qKgogKiBDcmVhdGVzIGV2ZW50IGVudmVsb3BlIGhlYWRlcnMsIGJhc2VkIG9uIGV2ZW50LCBzZGsgaW5mbyBhbmQgdHVubmVsCiAqIE5vdGU6IFRoaXMgZnVuY3Rpb24gd2FzIGV4dHJhY3RlZCBmcm9tIHRoZSBjb3JlIHBhY2thZ2UgdG8gbWFrZSBpdCBhdmFpbGFibGUgaW4gUmVwbGF5CiAqLwpmdW5jdGlvbiBjcmVhdGVFdmVudEVudmVsb3BlSGVhZGVycygKICBldmVudCwKICBzZGtJbmZvLAogIHR1bm5lbCwKICBkc24sCikgewogIGNvbnN0IGR5bmFtaWNTYW1wbGluZ0NvbnRleHQgPSBldmVudC5zZGtQcm9jZXNzaW5nTWV0YWRhdGEgJiYgZXZlbnQuc2RrUHJvY2Vzc2luZ01ldGFkYXRhLmR5bmFtaWNTYW1wbGluZ0NvbnRleHQ7CiAgcmV0dXJuIHsKICAgIGV2ZW50X2lkOiBldmVudC5ldmVudF9pZCAsCiAgICBzZW50X2F0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksCiAgICAuLi4oc2RrSW5mbyAmJiB7IHNkazogc2RrSW5mbyB9KSwKICAgIC4uLighIXR1bm5lbCAmJiBkc24gJiYgeyBkc246IGRzblRvU3RyaW5nKGRzbikgfSksCiAgICAuLi4oZHluYW1pY1NhbXBsaW5nQ29udGV4dCAmJiB7CiAgICAgIHRyYWNlOiBkcm9wVW5kZWZpbmVkS2V5cyh7IC4uLmR5bmFtaWNTYW1wbGluZ0NvbnRleHQgfSksCiAgICB9KSwKICB9Owp9CgovLyBJbnRlbnRpb25hbGx5IGtlZXBpbmcgdGhlIGtleSBicm9hZCwgYXMgd2UgZG9uJ3Qga25vdyBmb3Igc3VyZSB3aGF0IHJhdGUgbGltaXQgaGVhZGVycyBnZXQgcmV0dXJuZWQgZnJvbSBiYWNrZW5kCgpjb25zdCBERUZBVUxUX1JFVFJZX0FGVEVSID0gNjAgKiAxMDAwOyAvLyA2MCBzZWNvbmRzCgovKioKICogRXh0cmFjdHMgUmV0cnktQWZ0ZXIgdmFsdWUgZnJvbSB0aGUgcmVxdWVzdCBoZWFkZXIgb3IgcmV0dXJucyBkZWZhdWx0IHZhbHVlCiAqIEBwYXJhbSBoZWFkZXIgc3RyaW5nIHJlcHJlc2VudGF0aW9uIG9mICdSZXRyeS1BZnRlcicgaGVhZGVyCiAqIEBwYXJhbSBub3cgY3VycmVudCB1bml4IHRpbWVzdGFtcAogKgogKi8KZnVuY3Rpb24gcGFyc2VSZXRyeUFmdGVySGVhZGVyKGhlYWRlciwgbm93ID0gRGF0ZS5ub3coKSkgewogIGNvbnN0IGhlYWRlckRlbGF5ID0gcGFyc2VJbnQoYCR7aGVhZGVyfWAsIDEwKTsKICBpZiAoIWlzTmFOKGhlYWRlckRlbGF5KSkgewogICAgcmV0dXJuIGhlYWRlckRlbGF5ICogMTAwMDsKICB9CgogIGNvbnN0IGhlYWRlckRhdGUgPSBEYXRlLnBhcnNlKGAke2hlYWRlcn1gKTsKICBpZiAoIWlzTmFOKGhlYWRlckRhdGUpKSB7CiAgICByZXR1cm4gaGVhZGVyRGF0ZSAtIG5vdzsKICB9CgogIHJldHVybiBERUZBVUxUX1JFVFJZX0FGVEVSOwp9CgovKioKICogR2V0cyB0aGUgdGltZSB0aGF0IHRoZSBnaXZlbiBjYXRlZ29yeSBpcyBkaXNhYmxlZCB1bnRpbCBmb3IgcmF0ZSBsaW1pdGluZy4KICogSW4gY2FzZSBubyBjYXRlZ29yeS1zcGVjaWZpYyBsaW1pdCBpcyBzZXQgYnV0IGEgZ2VuZXJhbCByYXRlIGxpbWl0IGFjcm9zcyBhbGwgY2F0ZWdvcmllcyBpcyBhY3RpdmUsCiAqIHRoYXQgdGltZSBpcyByZXR1cm5lZC4KICoKICogQHJldHVybiB0aGUgdGltZSBpbiBtcyB0aGF0IHRoZSBjYXRlZ29yeSBpcyBkaXNhYmxlZCB1bnRpbCBvciAwIGlmIHRoZXJlJ3Mgbm8gYWN0aXZlIHJhdGUgbGltaXQuCiAqLwpmdW5jdGlvbiBkaXNhYmxlZFVudGlsKGxpbWl0cywgZGF0YUNhdGVnb3J5KSB7CiAgcmV0dXJuIGxpbWl0c1tkYXRhQ2F0ZWdvcnldIHx8IGxpbWl0cy5hbGwgfHwgMDsKfQoKLyoqCiAqIENoZWNrcyBpZiBhIGNhdGVnb3J5IGlzIHJhdGUgbGltaXRlZAogKi8KZnVuY3Rpb24gaXNSYXRlTGltaXRlZChsaW1pdHMsIGRhdGFDYXRlZ29yeSwgbm93ID0gRGF0ZS5ub3coKSkgewogIHJldHVybiBkaXNhYmxlZFVudGlsKGxpbWl0cywgZGF0YUNhdGVnb3J5KSA+IG5vdzsKfQoKLyoqCiAqIFVwZGF0ZSByYXRlbGltaXRzIGZyb20gaW5jb21pbmcgaGVhZGVycy4KICoKICogQHJldHVybiB0aGUgdXBkYXRlZCBSYXRlTGltaXRzIG9iamVjdC4KICovCmZ1bmN0aW9uIHVwZGF0ZVJhdGVMaW1pdHMoCiAgbGltaXRzLAogIHsgc3RhdHVzQ29kZSwgaGVhZGVycyB9LAogIG5vdyA9IERhdGUubm93KCksCikgewogIGNvbnN0IHVwZGF0ZWRSYXRlTGltaXRzID0gewogICAgLi4ubGltaXRzLAogIH07CgogIC8vICJUaGUgbmFtZSBpcyBjYXNlLWluc2Vuc2l0aXZlLiIKICAvLyBodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9BUEkvSGVhZGVycy9nZXQKICBjb25zdCByYXRlTGltaXRIZWFkZXIgPSBoZWFkZXJzICYmIGhlYWRlcnNbJ3gtc2VudHJ5LXJhdGUtbGltaXRzJ107CiAgY29uc3QgcmV0cnlBZnRlckhlYWRlciA9IGhlYWRlcnMgJiYgaGVhZGVyc1sncmV0cnktYWZ0ZXInXTsKCiAgaWYgKHJhdGVMaW1pdEhlYWRlcikgewogICAgLyoqCiAgICAgKiByYXRlIGxpbWl0IGhlYWRlcnMgYXJlIG9mIHRoZSBmb3JtCiAgICAgKiAgICAgPGhlYWRlcj4sPGhlYWRlcj4sLi4KICAgICAqIHdoZXJlIGVhY2ggPGhlYWRlcj4gaXMgb2YgdGhlIGZvcm0KICAgICAqICAgICA8cmV0cnlfYWZ0ZXI+OiA8Y2F0ZWdvcmllcz46IDxzY29wZT46IDxyZWFzb25fY29kZT46IDxuYW1lc3BhY2VzPgogICAgICogd2hlcmUKICAgICAqICAgICA8cmV0cnlfYWZ0ZXI+IGlzIGEgZGVsYXkgaW4gc2Vjb25kcwogICAgICogICAgIDxjYXRlZ29yaWVzPiBpcyB0aGUgZXZlbnQgdHlwZShzKSAoZXJyb3IsIHRyYW5zYWN0aW9uLCBldGMpIGJlaW5nIHJhdGUgbGltaXRlZCBhbmQgaXMgb2YgdGhlIGZvcm0KICAgICAqICAgICAgICAgPGNhdGVnb3J5Pjs8Y2F0ZWdvcnk+Oy4uLgogICAgICogICAgIDxzY29wZT4gaXMgd2hhdCdzIGJlaW5nIGxpbWl0ZWQgKG9yZywgcHJvamVjdCwgb3Iga2V5KSAtIGlnbm9yZWQgYnkgU0RLCiAgICAgKiAgICAgPHJlYXNvbl9jb2RlPiBpcyBhbiBhcmJpdHJhcnkgc3RyaW5nIGxpa2UgIm9yZ19xdW90YSIgLSBpZ25vcmVkIGJ5IFNESwogICAgICogICAgIDxuYW1lc3BhY2VzPiBTZW1pY29sb24tc2VwYXJhdGVkIGxpc3Qgb2YgbWV0cmljIG5hbWVzcGFjZSBpZGVudGlmaWVycy4gRGVmaW5lcyB3aGljaCBuYW1lc3BhY2Uocykgd2lsbCBiZSBhZmZlY3RlZC4KICAgICAqICAgICAgICAgT25seSBwcmVzZW50IGlmIHJhdGUgbGltaXQgYXBwbGllcyB0byB0aGUgbWV0cmljX2J1Y2tldCBkYXRhIGNhdGVnb3J5LgogICAgICovCiAgICBmb3IgKGNvbnN0IGxpbWl0IG9mIHJhdGVMaW1pdEhlYWRlci50cmltKCkuc3BsaXQoJywnKSkgewogICAgICBjb25zdCBbcmV0cnlBZnRlciwgY2F0ZWdvcmllcywgLCAsIG5hbWVzcGFjZXNdID0gbGltaXQuc3BsaXQoJzonLCA1KTsKICAgICAgY29uc3QgaGVhZGVyRGVsYXkgPSBwYXJzZUludChyZXRyeUFmdGVyLCAxMCk7CiAgICAgIGNvbnN0IGRlbGF5ID0gKCFpc05hTihoZWFkZXJEZWxheSkgPyBoZWFkZXJEZWxheSA6IDYwKSAqIDEwMDA7IC8vIDYwc2VjIGRlZmF1bHQKICAgICAgaWYgKCFjYXRlZ29yaWVzKSB7CiAgICAgICAgdXBkYXRlZFJhdGVMaW1pdHMuYWxsID0gbm93ICsgZGVsYXk7CiAgICAgIH0gZWxzZSB7CiAgICAgICAgZm9yIChjb25zdCBjYXRlZ29yeSBvZiBjYXRlZ29yaWVzLnNwbGl0KCc7JykpIHsKICAgICAgICAgIGlmIChjYXRlZ29yeSA9PT0gJ21ldHJpY19idWNrZXQnKSB7CiAgICAgICAgICAgIC8vIG5hbWVzcGFjZXMgd2lsbCBiZSBwcmVzZW50IHdoZW4gY2F0ZWdvcnkgPT09ICdtZXRyaWNfYnVja2V0JwogICAgICAgICAgICBpZiAoIW5hbWVzcGFjZXMgfHwgbmFtZXNwYWNlcy5zcGxpdCgnOycpLmluY2x1ZGVzKCdjdXN0b20nKSkgewogICAgICAgICAgICAgIHVwZGF0ZWRSYXRlTGltaXRzW2NhdGVnb3J5XSA9IG5vdyArIGRlbGF5OwogICAgICAgICAgICB9CiAgICAgICAgICB9IGVsc2UgewogICAgICAgICAgICB1cGRhdGVkUmF0ZUxpbWl0c1tjYXRlZ29yeV0gPSBub3cgKyBkZWxheTsKICAgICAgICAgIH0KICAgICAgICB9CiAgICAgIH0KICAgIH0KICB9IGVsc2UgaWYgKHJldHJ5QWZ0ZXJIZWFkZXIpIHsKICAgIHVwZGF0ZWRSYXRlTGltaXRzLmFsbCA9IG5vdyArIHBhcnNlUmV0cnlBZnRlckhlYWRlcihyZXRyeUFmdGVySGVhZGVyLCBub3cpOwogIH0gZWxzZSBpZiAoc3RhdHVzQ29kZSA9PT0gNDI5KSB7CiAgICB1cGRhdGVkUmF0ZUxpbWl0cy5hbGwgPSBub3cgKyA2MCAqIDEwMDA7CiAgfQoKICByZXR1cm4gdXBkYXRlZFJhdGVMaW1pdHM7Cn0KCi8qKgogKiBBIG5vZGUuanMgd2F0Y2hkb2cgdGltZXIKICogQHBhcmFtIHBvbGxJbnRlcnZhbCBUaGUgaW50ZXJ2YWwgdGhhdCB3ZSBleHBlY3QgdG8gZ2V0IHBvbGxlZCBhdAogKiBAcGFyYW0gYW5yVGhyZXNob2xkIFRoZSB0aHJlc2hvbGQgZm9yIHdoZW4gd2UgY29uc2lkZXIgQU5SCiAqIEBwYXJhbSBjYWxsYmFjayBUaGUgY2FsbGJhY2sgdG8gY2FsbCBmb3IgQU5SCiAqIEByZXR1cm5zIEFuIG9iamVjdCB3aXRoIGBwb2xsYCBhbmQgYGVuYWJsZWRgIGZ1bmN0aW9ucyB7QGxpbmsgV2F0Y2hkb2dSZXR1cm59CiAqLwpmdW5jdGlvbiB3YXRjaGRvZ1RpbWVyKAogIGNyZWF0ZVRpbWVyLAogIHBvbGxJbnRlcnZhbCwKICBhbnJUaHJlc2hvbGQsCiAgY2FsbGJhY2ssCikgewogIGNvbnN0IHRpbWVyID0gY3JlYXRlVGltZXIoKTsKICBsZXQgdHJpZ2dlcmVkID0gZmFsc2U7CiAgbGV0IGVuYWJsZWQgPSB0cnVlOwoKICBzZXRJbnRlcnZhbCgoKSA9PiB7CiAgICBjb25zdCBkaWZmTXMgPSB0aW1lci5nZXRUaW1lTXMoKTsKCiAgICBpZiAodHJpZ2dlcmVkID09PSBmYWxzZSAmJiBkaWZmTXMgPiBwb2xsSW50ZXJ2YWwgKyBhbnJUaHJlc2hvbGQpIHsKICAgICAgdHJpZ2dlcmVkID0gdHJ1ZTsKICAgICAgaWYgKGVuYWJsZWQpIHsKICAgICAgICBjYWxsYmFjaygpOwogICAgICB9CiAgICB9CgogICAgaWYgKGRpZmZNcyA8IHBvbGxJbnRlcnZhbCArIGFuclRocmVzaG9sZCkgewogICAgICB0cmlnZ2VyZWQgPSBmYWxzZTsKICAgIH0KICB9LCAyMCk7CgogIHJldHVybiB7CiAgICBwb2xsOiAoKSA9PiB7CiAgICAgIHRpbWVyLnJlc2V0KCk7CiAgICB9LAogICAgZW5hYmxlZDogKHN0YXRlKSA9PiB7CiAgICAgIGVuYWJsZWQgPSBzdGF0ZTsKICAgIH0sCiAgfTsKfQoKLy8gdHlwZXMgY29waWVkIGZyb20gaW5zcGVjdG9yLmQudHMKCi8qKgogKiBDb252ZXJ0cyBEZWJ1Z2dlci5DYWxsRnJhbWUgdG8gU2VudHJ5IFN0YWNrRnJhbWUKICovCmZ1bmN0aW9uIGNhbGxGcmFtZVRvU3RhY2tGcmFtZSgKICBmcmFtZSwKICB1cmwsCiAgZ2V0TW9kdWxlRnJvbUZpbGVuYW1lLAopIHsKICBjb25zdCBmaWxlbmFtZSA9IHVybCA/IHVybC5yZXBsYWNlKC9eZmlsZTpcL1wvLywgJycpIDogdW5kZWZpbmVkOwoKICAvLyBDYWxsRnJhbWUgcm93L2NvbCBhcmUgMCBiYXNlZCwgd2hlcmVhcyBTdGFja0ZyYW1lIGFyZSAxIGJhc2VkCiAgY29uc3QgY29sbm8gPSBmcmFtZS5sb2NhdGlvbi5jb2x1bW5OdW1iZXIgPyBmcmFtZS5sb2NhdGlvbi5jb2x1bW5OdW1iZXIgKyAxIDogdW5kZWZpbmVkOwogIGNvbnN0IGxpbmVubyA9IGZyYW1lLmxvY2F0aW9uLmxpbmVOdW1iZXIgPyBmcmFtZS5sb2NhdGlvbi5saW5lTnVtYmVyICsgMSA6IHVuZGVmaW5lZDsKCiAgcmV0dXJuIGRyb3BVbmRlZmluZWRLZXlzKHsKICAgIGZpbGVuYW1lLAogICAgbW9kdWxlOiBnZXRNb2R1bGVGcm9tRmlsZW5hbWUoZmlsZW5hbWUpLAogICAgZnVuY3Rpb246IGZyYW1lLmZ1bmN0aW9uTmFtZSB8fCAnPycsCiAgICBjb2xubywKICAgIGxpbmVubywKICAgIGluX2FwcDogZmlsZW5hbWUgPyBmaWxlbmFtZUlzSW5BcHAoZmlsZW5hbWUpIDogdW5kZWZpbmVkLAogIH0pOwp9CgovKioKICogVGhpcyBzZXJ2ZXMgYXMgYSBidWlsZCB0aW1lIGZsYWcgdGhhdCB3aWxsIGJlIHRydWUgYnkgZGVmYXVsdCwgYnV0IGZhbHNlIGluIG5vbi1kZWJ1ZyBidWlsZHMgb3IgaWYgdXNlcnMgcmVwbGFjZSBgX19TRU5UUllfREVCVUdfX2AgaW4gdGhlaXIgZ2VuZXJhdGVkIGNvZGUuCiAqCiAqIEFUVEVOVElPTjogVGhpcyBjb25zdGFudCBtdXN0IG5ldmVyIGNyb3NzIHBhY2thZ2UgYm91bmRhcmllcyAoaS5lLiBiZSBleHBvcnRlZCkgdG8gZ3VhcmFudGVlIHRoYXQgaXQgY2FuIGJlIHVzZWQgZm9yIHRyZWUgc2hha2luZy4KICovCmNvbnN0IERFQlVHX0JVSUxEID0gKHR5cGVvZiBfX1NFTlRSWV9ERUJVR19fID09PSAndW5kZWZpbmVkJyB8fCBfX1NFTlRSWV9ERUJVR19fKTsKCmNvbnN0IERFRkFVTFRfRU5WSVJPTk1FTlQgPSAncHJvZHVjdGlvbic7CgovKioKICogUmV0dXJucyB0aGUgZ2xvYmFsIGV2ZW50IHByb2Nlc3NvcnMuCiAqIEBkZXByZWNhdGVkIEdsb2JhbCBldmVudCBwcm9jZXNzb3JzIHdpbGwgYmUgcmVtb3ZlZCBpbiB2OC4KICovCmZ1bmN0aW9uIGdldEdsb2JhbEV2ZW50UHJvY2Vzc29ycygpIHsKICByZXR1cm4gZ2V0R2xvYmFsU2luZ2xldG9uKCdnbG9iYWxFdmVudFByb2Nlc3NvcnMnLCAoKSA9PiBbXSk7Cn0KCi8qKgogKiBQcm9jZXNzIGFuIGFycmF5IG9mIGV2ZW50IHByb2Nlc3NvcnMsIHJldHVybmluZyB0aGUgcHJvY2Vzc2VkIGV2ZW50IChvciBgbnVsbGAgaWYgdGhlIGV2ZW50IHdhcyBkcm9wcGVkKS4KICovCmZ1bmN0aW9uIG5vdGlmeUV2ZW50UHJvY2Vzc29ycygKICBwcm9jZXNzb3JzLAogIGV2ZW50LAogIGhpbnQsCiAgaW5kZXggPSAwLAopIHsKICByZXR1cm4gbmV3IFN5bmNQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHsKICAgIGNvbnN0IHByb2Nlc3NvciA9IHByb2Nlc3NvcnNbaW5kZXhdOwogICAgaWYgKGV2ZW50ID09PSBudWxsIHx8IHR5cGVvZiBwcm9jZXNzb3IgIT09ICdmdW5jdGlvbicpIHsKICAgICAgcmVzb2x2ZShldmVudCk7CiAgICB9IGVsc2UgewogICAgICBjb25zdCByZXN1bHQgPSBwcm9jZXNzb3IoeyAuLi5ldmVudCB9LCBoaW50KSA7CgogICAgICBERUJVR19CVUlMRCAmJiBwcm9jZXNzb3IuaWQgJiYgcmVzdWx0ID09PSBudWxsICYmIGxvZ2dlci5sb2coYEV2ZW50IHByb2Nlc3NvciAiJHtwcm9jZXNzb3IuaWR9IiBkcm9wcGVkIGV2ZW50YCk7CgogICAgICBpZiAoaXNUaGVuYWJsZShyZXN1bHQpKSB7CiAgICAgICAgdm9pZCByZXN1bHQKICAgICAgICAgIC50aGVuKGZpbmFsID0+IG5vdGlmeUV2ZW50UHJvY2Vzc29ycyhwcm9jZXNzb3JzLCBmaW5hbCwgaGludCwgaW5kZXggKyAxKS50aGVuKHJlc29sdmUpKQogICAgICAgICAgLnRoZW4obnVsbCwgcmVqZWN0KTsKICAgICAgfSBlbHNlIHsKICAgICAgICB2b2lkIG5vdGlmeUV2ZW50UHJvY2Vzc29ycyhwcm9jZXNzb3JzLCByZXN1bHQsIGhpbnQsIGluZGV4ICsgMSkKICAgICAgICAgIC50aGVuKHJlc29sdmUpCiAgICAgICAgICAudGhlbihudWxsLCByZWplY3QpOwogICAgICB9CiAgICB9CiAgfSk7Cn0KCi8qKgogKiBDcmVhdGVzIGEgbmV3IGBTZXNzaW9uYCBvYmplY3QgYnkgc2V0dGluZyBjZXJ0YWluIGRlZmF1bHQgcGFyYW1ldGVycy4gSWYgb3B0aW9uYWwgQHBhcmFtIGNvbnRleHQKICogaXMgcGFzc2VkLCB0aGUgcGFzc2VkIHByb3BlcnRpZXMgYXJlIGFwcGxpZWQgdG8gdGhlIHNlc3Npb24gb2JqZWN0LgogKgogKiBAcGFyYW0gY29udGV4dCAob3B0aW9uYWwpIGFkZGl0aW9uYWwgcHJvcGVydGllcyB0byBiZSBhcHBsaWVkIHRvIHRoZSByZXR1cm5lZCBzZXNzaW9uIG9iamVjdAogKgogKiBAcmV0dXJucyBhIG5ldyBgU2Vzc2lvbmAgb2JqZWN0CiAqLwpmdW5jdGlvbiBtYWtlU2Vzc2lvbihjb250ZXh0KSB7CiAgLy8gQm90aCB0aW1lc3RhbXAgYW5kIHN0YXJ0ZWQgYXJlIGluIHNlY29uZHMgc2luY2UgdGhlIFVOSVggZXBvY2guCiAgY29uc3Qgc3RhcnRpbmdUaW1lID0gdGltZXN0YW1wSW5TZWNvbmRzKCk7CgogIGNvbnN0IHNlc3Npb24gPSB7CiAgICBzaWQ6IHV1aWQ0KCksCiAgICBpbml0OiB0cnVlLAogICAgdGltZXN0YW1wOiBzdGFydGluZ1RpbWUsCiAgICBzdGFydGVkOiBzdGFydGluZ1RpbWUsCiAgICBkdXJhdGlvbjogMCwKICAgIHN0YXR1czogJ29rJywKICAgIGVycm9yczogMCwKICAgIGlnbm9yZUR1cmF0aW9uOiBmYWxzZSwKICAgIHRvSlNPTjogKCkgPT4gc2Vzc2lvblRvSlNPTihzZXNzaW9uKSwKICB9OwoKICBpZiAoY29udGV4dCkgewogICAgdXBkYXRlU2Vzc2lvbihzZXNzaW9uLCBjb250ZXh0KTsKICB9CgogIHJldHVybiBzZXNzaW9uOwp9CgovKioKICogVXBkYXRlcyBhIHNlc3Npb24gb2JqZWN0IHdpdGggdGhlIHByb3BlcnRpZXMgcGFzc2VkIGluIHRoZSBjb250ZXh0LgogKgogKiBOb3RlIHRoYXQgdGhpcyBmdW5jdGlvbiBtdXRhdGVzIHRoZSBwYXNzZWQgb2JqZWN0IGFuZCByZXR1cm5zIHZvaWQuCiAqIChIYWQgdG8gZG8gdGhpcyBpbnN0ZWFkIG9mIHJldHVybmluZyBhIG5ldyBhbmQgdXBkYXRlZCBzZXNzaW9uIGJlY2F1c2UgY2xvc2luZyBhbmQgc2VuZGluZyBhIHNlc3Npb24KICogbWFrZXMgYW4gdXBkYXRlIHRvIHRoZSBzZXNzaW9uIGFmdGVyIGl0IHdhcyBwYXNzZWQgdG8gdGhlIHNlbmRpbmcgbG9naWMuCiAqIEBzZWUgQmFzZUNsaWVudC5jYXB0dXJlU2Vzc2lvbiApCiAqCiAqIEBwYXJhbSBzZXNzaW9uIHRoZSBgU2Vzc2lvbmAgdG8gdXBkYXRlCiAqIEBwYXJhbSBjb250ZXh0IHRoZSBgU2Vzc2lvbkNvbnRleHRgIGhvbGRpbmcgdGhlIHByb3BlcnRpZXMgdGhhdCBzaG91bGQgYmUgdXBkYXRlZCBpbiBAcGFyYW0gc2Vzc2lvbgogKi8KLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGNvbXBsZXhpdHkKZnVuY3Rpb24gdXBkYXRlU2Vzc2lvbihzZXNzaW9uLCBjb250ZXh0ID0ge30pIHsKICBpZiAoY29udGV4dC51c2VyKSB7CiAgICBpZiAoIXNlc3Npb24uaXBBZGRyZXNzICYmIGNvbnRleHQudXNlci5pcF9hZGRyZXNzKSB7CiAgICAgIHNlc3Npb24uaXBBZGRyZXNzID0gY29udGV4dC51c2VyLmlwX2FkZHJlc3M7CiAgICB9CgogICAgaWYgKCFzZXNzaW9uLmRpZCAmJiAhY29udGV4dC5kaWQpIHsKICAgICAgc2Vzc2lvbi5kaWQgPSBjb250ZXh0LnVzZXIuaWQgfHwgY29udGV4dC51c2VyLmVtYWlsIHx8IGNvbnRleHQudXNlci51c2VybmFtZTsKICAgIH0KICB9CgogIHNlc3Npb24udGltZXN0YW1wID0gY29udGV4dC50aW1lc3RhbXAgfHwgdGltZXN0YW1wSW5TZWNvbmRzKCk7CgogIGlmIChjb250ZXh0LmFibm9ybWFsX21lY2hhbmlzbSkgewogICAgc2Vzc2lvbi5hYm5vcm1hbF9tZWNoYW5pc20gPSBjb250ZXh0LmFibm9ybWFsX21lY2hhbmlzbTsKICB9CgogIGlmIChjb250ZXh0Lmlnbm9yZUR1cmF0aW9uKSB7CiAgICBzZXNzaW9uLmlnbm9yZUR1cmF0aW9uID0gY29udGV4dC5pZ25vcmVEdXJhdGlvbjsKICB9CiAgaWYgKGNvbnRleHQuc2lkKSB7CiAgICAvLyBHb29kIGVub3VnaCB1dWlkIHZhbGlkYXRpb24uIOKAlCBLYW1pbAogICAgc2Vzc2lvbi5zaWQgPSBjb250ZXh0LnNpZC5sZW5ndGggPT09IDMyID8gY29udGV4dC5zaWQgOiB1dWlkNCgpOwogIH0KICBpZiAoY29udGV4dC5pbml0ICE9PSB1bmRlZmluZWQpIHsKICAgIHNlc3Npb24uaW5pdCA9IGNvbnRleHQuaW5pdDsKICB9CiAgaWYgKCFzZXNzaW9uLmRpZCAmJiBjb250ZXh0LmRpZCkgewogICAgc2Vzc2lvbi5kaWQgPSBgJHtjb250ZXh0LmRpZH1gOwogIH0KICBpZiAodHlwZW9mIGNvbnRleHQuc3RhcnRlZCA9PT0gJ251bWJlcicpIHsKICAgIHNlc3Npb24uc3RhcnRlZCA9IGNvbnRleHQuc3RhcnRlZDsKICB9CiAgaWYgKHNlc3Npb24uaWdub3JlRHVyYXRpb24pIHsKICAgIHNlc3Npb24uZHVyYXRpb24gPSB1bmRlZmluZWQ7CiAgfSBlbHNlIGlmICh0eXBlb2YgY29udGV4dC5kdXJhdGlvbiA9PT0gJ251bWJlcicpIHsKICAgIHNlc3Npb24uZHVyYXRpb24gPSBjb250ZXh0LmR1cmF0aW9uOwogIH0gZWxzZSB7CiAgICBjb25zdCBkdXJhdGlvbiA9IHNlc3Npb24udGltZXN0YW1wIC0gc2Vzc2lvbi5zdGFydGVkOwogICAgc2Vzc2lvbi5kdXJhdGlvbiA9IGR1cmF0aW9uID49IDAgPyBkdXJhdGlvbiA6IDA7CiAgfQogIGlmIChjb250ZXh0LnJlbGVhc2UpIHsKICAgIHNlc3Npb24ucmVsZWFzZSA9IGNvbnRleHQucmVsZWFzZTsKICB9CiAgaWYgKGNvbnRleHQuZW52aXJvbm1lbnQpIHsKICAgIHNlc3Npb24uZW52aXJvbm1lbnQgPSBjb250ZXh0LmVudmlyb25tZW50OwogIH0KICBpZiAoIXNlc3Npb24uaXBBZGRyZXNzICYmIGNvbnRleHQuaXBBZGRyZXNzKSB7CiAgICBzZXNzaW9uLmlwQWRkcmVzcyA9IGNvbnRleHQuaXBBZGRyZXNzOwogIH0KICBpZiAoIXNlc3Npb24udXNlckFnZW50ICYmIGNvbnRleHQudXNlckFnZW50KSB7CiAgICBzZXNzaW9uLnVzZXJBZ2VudCA9IGNvbnRleHQudXNlckFnZW50OwogIH0KICBpZiAodHlwZW9mIGNvbnRleHQuZXJyb3JzID09PSAnbnVtYmVyJykgewogICAgc2Vzc2lvbi5lcnJvcnMgPSBjb250ZXh0LmVycm9yczsKICB9CiAgaWYgKGNvbnRleHQuc3RhdHVzKSB7CiAgICBzZXNzaW9uLnN0YXR1cyA9IGNvbnRleHQuc3RhdHVzOwogIH0KfQoKLyoqCiAqIENsb3NlcyBhIHNlc3Npb24gYnkgc2V0dGluZyBpdHMgc3RhdHVzIGFuZCB1cGRhdGluZyB0aGUgc2Vzc2lvbiBvYmplY3Qgd2l0aCBpdC4KICogSW50ZXJuYWxseSBjYWxscyBgdXBkYXRlU2Vzc2lvbmAgdG8gdXBkYXRlIHRoZSBwYXNzZWQgc2Vzc2lvbiBvYmplY3QuCiAqCiAqIE5vdGUgdGhhdCB0aGlzIGZ1bmN0aW9uIG11dGF0ZXMgdGhlIHBhc3NlZCBzZXNzaW9uIChAc2VlIHVwZGF0ZVNlc3Npb24gZm9yIGV4cGxhbmF0aW9uKS4KICoKICogQHBhcmFtIHNlc3Npb24gdGhlIGBTZXNzaW9uYCBvYmplY3QgdG8gYmUgY2xvc2VkCiAqIEBwYXJhbSBzdGF0dXMgdGhlIGBTZXNzaW9uU3RhdHVzYCB3aXRoIHdoaWNoIHRoZSBzZXNzaW9uIHdhcyBjbG9zZWQuIElmIHlvdSBkb24ndCBwYXNzIGEgc3RhdHVzLAogKiAgICAgICAgICAgICAgIHRoaXMgZnVuY3Rpb24gd2lsbCBrZWVwIHRoZSBwcmV2aW91c2x5IHNldCBzdGF0dXMsIHVubGVzcyBpdCB3YXMgYCdvaydgIGluIHdoaWNoIGNhc2UKICogICAgICAgICAgICAgICBpdCBpcyBjaGFuZ2VkIHRvIGAnZXhpdGVkJ2AuCiAqLwpmdW5jdGlvbiBjbG9zZVNlc3Npb24oc2Vzc2lvbiwgc3RhdHVzKSB7CiAgbGV0IGNvbnRleHQgPSB7fTsKICBpZiAoc3RhdHVzKSB7CiAgICBjb250ZXh0ID0geyBzdGF0dXMgfTsKICB9IGVsc2UgaWYgKHNlc3Npb24uc3RhdHVzID09PSAnb2snKSB7CiAgICBjb250ZXh0ID0geyBzdGF0dXM6ICdleGl0ZWQnIH07CiAgfQoKICB1cGRhdGVTZXNzaW9uKHNlc3Npb24sIGNvbnRleHQpOwp9CgovKioKICogU2VyaWFsaXplcyBhIHBhc3NlZCBzZXNzaW9uIG9iamVjdCB0byBhIEpTT04gb2JqZWN0IHdpdGggYSBzbGlnaHRseSBkaWZmZXJlbnQgc3RydWN0dXJlLgogKiBUaGlzIGlzIG5lY2Vzc2FyeSBiZWNhdXNlIHRoZSBTZW50cnkgYmFja2VuZCByZXF1aXJlcyBhIHNsaWdodGx5IGRpZmZlcmVudCBzY2hlbWEgb2YgYSBzZXNzaW9uCiAqIHRoYW4gdGhlIG9uZSB0aGUgSlMgU0RLcyB1c2UgaW50ZXJuYWxseS4KICoKICogQHBhcmFtIHNlc3Npb24gdGhlIHNlc3Npb24gdG8gYmUgY29udmVydGVkCiAqCiAqIEByZXR1cm5zIGEgSlNPTiBvYmplY3Qgb2YgdGhlIHBhc3NlZCBzZXNzaW9uCiAqLwpmdW5jdGlvbiBzZXNzaW9uVG9KU09OKHNlc3Npb24pIHsKICByZXR1cm4gZHJvcFVuZGVmaW5lZEtleXMoewogICAgc2lkOiBgJHtzZXNzaW9uLnNpZH1gLAogICAgaW5pdDogc2Vzc2lvbi5pbml0LAogICAgLy8gTWFrZSBzdXJlIHRoYXQgc2VjIGlzIGNvbnZlcnRlZCB0byBtcyBmb3IgZGF0ZSBjb25zdHJ1Y3RvcgogICAgc3RhcnRlZDogbmV3IERhdGUoc2Vzc2lvbi5zdGFydGVkICogMTAwMCkudG9JU09TdHJpbmcoKSwKICAgIHRpbWVzdGFtcDogbmV3IERhdGUoc2Vzc2lvbi50aW1lc3RhbXAgKiAxMDAwKS50b0lTT1N0cmluZygpLAogICAgc3RhdHVzOiBzZXNzaW9uLnN0YXR1cywKICAgIGVycm9yczogc2Vzc2lvbi5lcnJvcnMsCiAgICBkaWQ6IHR5cGVvZiBzZXNzaW9uLmRpZCA9PT0gJ251bWJlcicgfHwgdHlwZW9mIHNlc3Npb24uZGlkID09PSAnc3RyaW5nJyA/IGAke3Nlc3Npb24uZGlkfWAgOiB1bmRlZmluZWQsCiAgICBkdXJhdGlvbjogc2Vzc2lvbi5kdXJhdGlvbiwKICAgIGFibm9ybWFsX21lY2hhbmlzbTogc2Vzc2lvbi5hYm5vcm1hbF9tZWNoYW5pc20sCiAgICBhdHRyczogewogICAgICByZWxlYXNlOiBzZXNzaW9uLnJlbGVhc2UsCiAgICAgIGVudmlyb25tZW50OiBzZXNzaW9uLmVudmlyb25tZW50LAogICAgICBpcF9hZGRyZXNzOiBzZXNzaW9uLmlwQWRkcmVzcywKICAgICAgdXNlcl9hZ2VudDogc2Vzc2lvbi51c2VyQWdlbnQsCiAgICB9LAogIH0pOwp9Cgpjb25zdCBUUkFDRV9GTEFHX1NBTVBMRUQgPSAweDE7CgovKioKICogQ29udmVydCBhIHNwYW4gdG8gYSB0cmFjZSBjb250ZXh0LCB3aGljaCBjYW4gYmUgc2VudCBhcyB0aGUgYHRyYWNlYCBjb250ZXh0IGluIGFuIGV2ZW50LgogKi8KZnVuY3Rpb24gc3BhblRvVHJhY2VDb250ZXh0KHNwYW4pIHsKICBjb25zdCB7IHNwYW5JZDogc3Bhbl9pZCwgdHJhY2VJZDogdHJhY2VfaWQgfSA9IHNwYW4uc3BhbkNvbnRleHQoKTsKICBjb25zdCB7IGRhdGEsIG9wLCBwYXJlbnRfc3Bhbl9pZCwgc3RhdHVzLCB0YWdzLCBvcmlnaW4gfSA9IHNwYW5Ub0pTT04oc3Bhbik7CgogIHJldHVybiBkcm9wVW5kZWZpbmVkS2V5cyh7CiAgICBkYXRhLAogICAgb3AsCiAgICBwYXJlbnRfc3Bhbl9pZCwKICAgIHNwYW5faWQsCiAgICBzdGF0dXMsCiAgICB0YWdzLAogICAgdHJhY2VfaWQsCiAgICBvcmlnaW4sCiAgfSk7Cn0KCi8qKgogKiBDb252ZXJ0IGEgc3BhbiB0byBhIEpTT04gcmVwcmVzZW50YXRpb24uCiAqIE5vdGUgdGhhdCBhbGwgZmllbGRzIHJldHVybmVkIGhlcmUgYXJlIG9wdGlvbmFsIGFuZCBuZWVkIHRvIGJlIGd1YXJkZWQgYWdhaW5zdC4KICoKICogTm90ZTogQmVjYXVzZSBvZiB0aGlzLCB3ZSBjdXJyZW50bHkgaGF2ZSBhIGNpcmN1bGFyIHR5cGUgZGVwZW5kZW5jeSAod2hpY2ggd2Ugb3B0ZWQgb3V0IG9mIGluIHBhY2thZ2UuanNvbikuCiAqIFRoaXMgaXMgbm90IGF2b2lkYWJsZSBhcyB3ZSBuZWVkIGBzcGFuVG9KU09OYCBpbiBgc3BhblV0aWxzLnRzYCwgd2hpY2ggaW4gdHVybiBpcyBuZWVkZWQgYnkgYHNwYW4udHNgIGZvciBiYWNrd2FyZHMgY29tcGF0aWJpbGl0eS4KICogQW5kIGBzcGFuVG9KU09OYCBuZWVkcyB0aGUgU3BhbiBjbGFzcyBmcm9tIGBzcGFuLnRzYCB0byBjaGVjayBoZXJlLgogKiBUT0RPIHY4OiBXaGVuIHdlIHJlbW92ZSB0aGUgZGVwcmVjYXRlZCBzdHVmZiBmcm9tIGBzcGFuLnRzYCwgd2UgY2FuIHJlbW92ZSB0aGUgY2lyY3VsYXIgZGVwZW5kZW5jeSBhZ2Fpbi4KICovCmZ1bmN0aW9uIHNwYW5Ub0pTT04oc3BhbikgewogIGlmIChzcGFuSXNTcGFuQ2xhc3Moc3BhbikpIHsKICAgIHJldHVybiBzcGFuLmdldFNwYW5KU09OKCk7CiAgfQoKICAvLyBGYWxsYmFjazogV2UgYWxzbyBjaGVjayBmb3IgYC50b0pTT04oKWAgaGVyZS4uLgogIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogIGlmICh0eXBlb2Ygc3Bhbi50b0pTT04gPT09ICdmdW5jdGlvbicpIHsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgcmV0dXJuIHNwYW4udG9KU09OKCk7CiAgfQoKICByZXR1cm4ge307Cn0KCi8qKgogKiBTYWRseSwgZHVlIHRvIGNpcmN1bGFyIGRlcGVuZGVuY3kgY2hlY2tzIHdlIGNhbm5vdCBhY3R1YWxseSBpbXBvcnQgdGhlIFNwYW4gY2xhc3MgaGVyZSBhbmQgY2hlY2sgZm9yIGluc3RhbmNlb2YuCiAqIDooIFNvIGluc3RlYWQgd2UgYXBwcm94aW1hdGUgdGhpcyBieSBjaGVja2luZyBpZiBpdCBoYXMgdGhlIGBnZXRTcGFuSlNPTmAgbWV0aG9kLgogKi8KZnVuY3Rpb24gc3BhbklzU3BhbkNsYXNzKHNwYW4pIHsKICByZXR1cm4gdHlwZW9mIChzcGFuICkuZ2V0U3BhbkpTT04gPT09ICdmdW5jdGlvbic7Cn0KCi8qKgogKiBSZXR1cm5zIHRydWUgaWYgYSBzcGFuIGlzIHNhbXBsZWQuCiAqIEluIG1vc3QgY2FzZXMsIHlvdSBzaG91bGQganVzdCB1c2UgYHNwYW4uaXNSZWNvcmRpbmcoKWAgaW5zdGVhZC4KICogSG93ZXZlciwgdGhpcyBoYXMgYSBzbGlnaHRseSBkaWZmZXJlbnQgc2VtYW50aWMsIGFzIGl0IGFsc28gcmV0dXJucyBmYWxzZSBpZiB0aGUgc3BhbiBpcyBmaW5pc2hlZC4KICogU28gaW4gdGhlIGNhc2Ugd2hlcmUgdGhpcyBkaXN0aW5jdGlvbiBpcyBpbXBvcnRhbnQsIHVzZSB0aGlzIG1ldGhvZC4KICovCmZ1bmN0aW9uIHNwYW5Jc1NhbXBsZWQoc3BhbikgewogIC8vIFdlIGFsaWduIG91ciB0cmFjZSBmbGFncyB3aXRoIHRoZSBvbmVzIE9wZW5UZWxlbWV0cnkgdXNlCiAgLy8gU28gd2UgYWxzbyBjaGVjayBmb3Igc2FtcGxlZCB0aGUgc2FtZSB3YXkgdGhleSBkby4KICBjb25zdCB7IHRyYWNlRmxhZ3MgfSA9IHNwYW4uc3BhbkNvbnRleHQoKTsKICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tYml0d2lzZQogIHJldHVybiBCb29sZWFuKHRyYWNlRmxhZ3MgJiBUUkFDRV9GTEFHX1NBTVBMRUQpOwp9CgovKioKICogR2V0IHRoZSBjdXJyZW50bHkgYWN0aXZlIGNsaWVudC4KICovCmZ1bmN0aW9uIGdldENsaWVudCgpIHsKICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICByZXR1cm4gZ2V0Q3VycmVudEh1YigpLmdldENsaWVudCgpOwp9CgovKioKICogR2V0IHRoZSBjdXJyZW50bHkgYWN0aXZlIHNjb3BlLgogKi8KZnVuY3Rpb24gZ2V0Q3VycmVudFNjb3BlKCkgewogIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogIHJldHVybiBnZXRDdXJyZW50SHViKCkuZ2V0U2NvcGUoKTsKfQoKLyoqCiAqIFJldHVybnMgdGhlIHJvb3Qgc3BhbiBvZiBhIGdpdmVuIHNwYW4uCiAqCiAqIEFzIGxvbmcgYXMgd2UgdXNlIGBUcmFuc2FjdGlvbmBzIGludGVybmFsbHksIHRoZSByZXR1cm5lZCByb290IHNwYW4KICogd2lsbCBiZSBhIGBUcmFuc2FjdGlvbmAgYnV0IGJlIGF3YXJlIHRoYXQgdGhpcyBtaWdodCBjaGFuZ2UgaW4gdGhlIGZ1dHVyZS4KICoKICogSWYgdGhlIGdpdmVuIHNwYW4gaGFzIG5vIHJvb3Qgc3BhbiBvciB0cmFuc2FjdGlvbiwgYHVuZGVmaW5lZGAgaXMgcmV0dXJuZWQuCiAqLwpmdW5jdGlvbiBnZXRSb290U3BhbihzcGFuKSB7CiAgLy8gVE9ETyAodjgpOiBSZW1vdmUgdGhpcyBjaGVjayBhbmQganVzdCByZXR1cm4gc3BhbgogIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogIHJldHVybiBzcGFuLnRyYW5zYWN0aW9uOwp9CgovKioKICogQ3JlYXRlcyBhIGR5bmFtaWMgc2FtcGxpbmcgY29udGV4dCBmcm9tIGEgY2xpZW50LgogKgogKiBEaXNwYXRjaGVzIHRoZSBgY3JlYXRlRHNjYCBsaWZlY3ljbGUgaG9vayBhcyBhIHNpZGUgZWZmZWN0LgogKi8KZnVuY3Rpb24gZ2V0RHluYW1pY1NhbXBsaW5nQ29udGV4dEZyb21DbGllbnQoCiAgdHJhY2VfaWQsCiAgY2xpZW50LAogIHNjb3BlLAopIHsKICBjb25zdCBvcHRpb25zID0gY2xpZW50LmdldE9wdGlvbnMoKTsKCiAgY29uc3QgeyBwdWJsaWNLZXk6IHB1YmxpY19rZXkgfSA9IGNsaWVudC5nZXREc24oKSB8fCB7fTsKICAvLyBUT0RPKHY4KTogUmVtb3ZlIHNlZ21lbnQgZnJvbSBVc2VyCiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgY29uc3QgeyBzZWdtZW50OiB1c2VyX3NlZ21lbnQgfSA9IChzY29wZSAmJiBzY29wZS5nZXRVc2VyKCkpIHx8IHt9OwoKICBjb25zdCBkc2MgPSBkcm9wVW5kZWZpbmVkS2V5cyh7CiAgICBlbnZpcm9ubWVudDogb3B0aW9ucy5lbnZpcm9ubWVudCB8fCBERUZBVUxUX0VOVklST05NRU5ULAogICAgcmVsZWFzZTogb3B0aW9ucy5yZWxlYXNlLAogICAgdXNlcl9zZWdtZW50LAogICAgcHVibGljX2tleSwKICAgIHRyYWNlX2lkLAogIH0pIDsKCiAgY2xpZW50LmVtaXQgJiYgY2xpZW50LmVtaXQoJ2NyZWF0ZURzYycsIGRzYyk7CgogIHJldHVybiBkc2M7Cn0KCi8qKgogKiBBIFNwYW4gd2l0aCBhIGZyb3plbiBkeW5hbWljIHNhbXBsaW5nIGNvbnRleHQuCiAqLwoKLyoqCiAqIENyZWF0ZXMgYSBkeW5hbWljIHNhbXBsaW5nIGNvbnRleHQgZnJvbSBhIHNwYW4gKGFuZCBjbGllbnQgYW5kIHNjb3BlKQogKgogKiBAcGFyYW0gc3BhbiB0aGUgc3BhbiBmcm9tIHdoaWNoIGEgZmV3IHZhbHVlcyBsaWtlIHRoZSByb290IHNwYW4gbmFtZSBhbmQgc2FtcGxlIHJhdGUgYXJlIGV4dHJhY3RlZC4KICoKICogQHJldHVybnMgYSBkeW5hbWljIHNhbXBsaW5nIGNvbnRleHQKICovCmZ1bmN0aW9uIGdldER5bmFtaWNTYW1wbGluZ0NvbnRleHRGcm9tU3BhbihzcGFuKSB7CiAgY29uc3QgY2xpZW50ID0gZ2V0Q2xpZW50KCk7CiAgaWYgKCFjbGllbnQpIHsKICAgIHJldHVybiB7fTsKICB9CgogIC8vIHBhc3NpbmcgZW1pdD1mYWxzZSBoZXJlIHRvIG9ubHkgZW1pdCBsYXRlciBvbmNlIHRoZSBEU0MgaXMgYWN0dWFsbHkgcG9wdWxhdGVkCiAgY29uc3QgZHNjID0gZ2V0RHluYW1pY1NhbXBsaW5nQ29udGV4dEZyb21DbGllbnQoc3BhblRvSlNPTihzcGFuKS50cmFjZV9pZCB8fCAnJywgY2xpZW50LCBnZXRDdXJyZW50U2NvcGUoKSk7CgogIC8vIFRPRE8gKHY4KTogUmVtb3ZlIHY3RnJvemVuRHNjIGFzIGEgVHJhbnNhY3Rpb24gd2lsbCBubyBsb25nZXIgaGF2ZSBfZnJvemVuRHluYW1pY1NhbXBsaW5nQ29udGV4dAogIGNvbnN0IHR4biA9IGdldFJvb3RTcGFuKHNwYW4pIDsKICBpZiAoIXR4bikgewogICAgcmV0dXJuIGRzYzsKICB9CgogIC8vIFRPRE8gKHY4KTogUmVtb3ZlIHY3RnJvemVuRHNjIGFzIGEgVHJhbnNhY3Rpb24gd2lsbCBubyBsb25nZXIgaGF2ZSBfZnJvemVuRHluYW1pY1NhbXBsaW5nQ29udGV4dAogIC8vIEZvciBub3cgd2UgbmVlZCB0byBhdm9pZCBicmVha2luZyB1c2VycyB3aG8gZGlyZWN0bHkgY3JlYXRlZCBhIHR4biB3aXRoIGEgRFNDLCB3aGVyZSB0aGlzIGZpZWxkIGlzIHN0aWxsIHNldC4KICAvLyBAc2VlIFRyYW5zYWN0aW9uIGNsYXNzIGNvbnN0cnVjdG9yCiAgY29uc3QgdjdGcm96ZW5Ec2MgPSB0eG4gJiYgdHhuLl9mcm96ZW5EeW5hbWljU2FtcGxpbmdDb250ZXh0OwogIGlmICh2N0Zyb3plbkRzYykgewogICAgcmV0dXJuIHY3RnJvemVuRHNjOwogIH0KCiAgLy8gVE9ETyAodjgpOiBSZXBsYWNlIHR4bi5tZXRhZGF0YSB3aXRoIHR4bi5hdHRyaWJ1dGVzW10KICAvLyBXZSBjYW4ndCBkbyB0aGlzIHlldCBiZWNhdXNlIGF0dHJpYnV0ZXMgYXJlbid0IGFsd2F5cyBzZXQgeWV0LgogIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogIGNvbnN0IHsgc2FtcGxlUmF0ZTogbWF5YmVTYW1wbGVSYXRlLCBzb3VyY2UgfSA9IHR4bi5tZXRhZGF0YTsKICBpZiAobWF5YmVTYW1wbGVSYXRlICE9IG51bGwpIHsKICAgIGRzYy5zYW1wbGVfcmF0ZSA9IGAke21heWJlU2FtcGxlUmF0ZX1gOwogIH0KCiAgLy8gV2UgZG9uJ3Qgd2FudCB0byBoYXZlIGEgdHJhbnNhY3Rpb24gbmFtZSBpbiB0aGUgRFNDIGlmIHRoZSBzb3VyY2UgaXMgInVybCIgYmVjYXVzZSBVUkxzIG1pZ2h0IGNvbnRhaW4gUElJCiAgY29uc3QganNvblNwYW4gPSBzcGFuVG9KU09OKHR4bik7CgogIC8vIGFmdGVyIEpTT04gY29udmVyc2lvbiwgdHhuLm5hbWUgYmVjb21lcyBqc29uU3Bhbi5kZXNjcmlwdGlvbgogIGlmIChzb3VyY2UgJiYgc291cmNlICE9PSAndXJsJykgewogICAgZHNjLnRyYW5zYWN0aW9uID0ganNvblNwYW4uZGVzY3JpcHRpb247CiAgfQoKICBkc2Muc2FtcGxlZCA9IFN0cmluZyhzcGFuSXNTYW1wbGVkKHR4bikpOwoKICBjbGllbnQuZW1pdCAmJiBjbGllbnQuZW1pdCgnY3JlYXRlRHNjJywgZHNjKTsKCiAgcmV0dXJuIGRzYzsKfQoKLyoqCiAqIEFwcGxpZXMgZGF0YSBmcm9tIHRoZSBzY29wZSB0byB0aGUgZXZlbnQgYW5kIHJ1bnMgYWxsIGV2ZW50IHByb2Nlc3NvcnMgb24gaXQuCiAqLwpmdW5jdGlvbiBhcHBseVNjb3BlRGF0YVRvRXZlbnQoZXZlbnQsIGRhdGEpIHsKICBjb25zdCB7IGZpbmdlcnByaW50LCBzcGFuLCBicmVhZGNydW1icywgc2RrUHJvY2Vzc2luZ01ldGFkYXRhIH0gPSBkYXRhOwoKICAvLyBBcHBseSBnZW5lcmFsIGRhdGEKICBhcHBseURhdGFUb0V2ZW50KGV2ZW50LCBkYXRhKTsKCiAgLy8gV2Ugd2FudCB0byBzZXQgdGhlIHRyYWNlIGNvbnRleHQgZm9yIG5vcm1hbCBldmVudHMgb25seSBpZiB0aGVyZSBpc24ndCBhbHJlYWR5CiAgLy8gYSB0cmFjZSBjb250ZXh0IG9uIHRoZSBldmVudC4gVGhlcmUgaXMgYSBwcm9kdWN0IGZlYXR1cmUgaW4gcGxhY2Ugd2hlcmUgd2UgbGluawogIC8vIGVycm9ycyB3aXRoIHRyYW5zYWN0aW9uIGFuZCBpdCByZWxpZXMgb24gdGhhdC4KICBpZiAoc3BhbikgewogICAgYXBwbHlTcGFuVG9FdmVudChldmVudCwgc3Bhbik7CiAgfQoKICBhcHBseUZpbmdlcnByaW50VG9FdmVudChldmVudCwgZmluZ2VycHJpbnQpOwogIGFwcGx5QnJlYWRjcnVtYnNUb0V2ZW50KGV2ZW50LCBicmVhZGNydW1icyk7CiAgYXBwbHlTZGtNZXRhZGF0YVRvRXZlbnQoZXZlbnQsIHNka1Byb2Nlc3NpbmdNZXRhZGF0YSk7Cn0KCmZ1bmN0aW9uIGFwcGx5RGF0YVRvRXZlbnQoZXZlbnQsIGRhdGEpIHsKICBjb25zdCB7CiAgICBleHRyYSwKICAgIHRhZ3MsCiAgICB1c2VyLAogICAgY29udGV4dHMsCiAgICBsZXZlbCwKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdHJhbnNhY3Rpb25OYW1lLAogIH0gPSBkYXRhOwoKICBjb25zdCBjbGVhbmVkRXh0cmEgPSBkcm9wVW5kZWZpbmVkS2V5cyhleHRyYSk7CiAgaWYgKGNsZWFuZWRFeHRyYSAmJiBPYmplY3Qua2V5cyhjbGVhbmVkRXh0cmEpLmxlbmd0aCkgewogICAgZXZlbnQuZXh0cmEgPSB7IC4uLmNsZWFuZWRFeHRyYSwgLi4uZXZlbnQuZXh0cmEgfTsKICB9CgogIGNvbnN0IGNsZWFuZWRUYWdzID0gZHJvcFVuZGVmaW5lZEtleXModGFncyk7CiAgaWYgKGNsZWFuZWRUYWdzICYmIE9iamVjdC5rZXlzKGNsZWFuZWRUYWdzKS5sZW5ndGgpIHsKICAgIGV2ZW50LnRhZ3MgPSB7IC4uLmNsZWFuZWRUYWdzLCAuLi5ldmVudC50YWdzIH07CiAgfQoKICBjb25zdCBjbGVhbmVkVXNlciA9IGRyb3BVbmRlZmluZWRLZXlzKHVzZXIpOwogIGlmIChjbGVhbmVkVXNlciAmJiBPYmplY3Qua2V5cyhjbGVhbmVkVXNlcikubGVuZ3RoKSB7CiAgICBldmVudC51c2VyID0geyAuLi5jbGVhbmVkVXNlciwgLi4uZXZlbnQudXNlciB9OwogIH0KCiAgY29uc3QgY2xlYW5lZENvbnRleHRzID0gZHJvcFVuZGVmaW5lZEtleXMoY29udGV4dHMpOwogIGlmIChjbGVhbmVkQ29udGV4dHMgJiYgT2JqZWN0LmtleXMoY2xlYW5lZENvbnRleHRzKS5sZW5ndGgpIHsKICAgIGV2ZW50LmNvbnRleHRzID0geyAuLi5jbGVhbmVkQ29udGV4dHMsIC4uLmV2ZW50LmNvbnRleHRzIH07CiAgfQoKICBpZiAobGV2ZWwpIHsKICAgIGV2ZW50LmxldmVsID0gbGV2ZWw7CiAgfQoKICBpZiAodHJhbnNhY3Rpb25OYW1lKSB7CiAgICBldmVudC50cmFuc2FjdGlvbiA9IHRyYW5zYWN0aW9uTmFtZTsKICB9Cn0KCmZ1bmN0aW9uIGFwcGx5QnJlYWRjcnVtYnNUb0V2ZW50KGV2ZW50LCBicmVhZGNydW1icykgewogIGNvbnN0IG1lcmdlZEJyZWFkY3J1bWJzID0gWy4uLihldmVudC5icmVhZGNydW1icyB8fCBbXSksIC4uLmJyZWFkY3J1bWJzXTsKICBldmVudC5icmVhZGNydW1icyA9IG1lcmdlZEJyZWFkY3J1bWJzLmxlbmd0aCA/IG1lcmdlZEJyZWFkY3J1bWJzIDogdW5kZWZpbmVkOwp9CgpmdW5jdGlvbiBhcHBseVNka01ldGFkYXRhVG9FdmVudChldmVudCwgc2RrUHJvY2Vzc2luZ01ldGFkYXRhKSB7CiAgZXZlbnQuc2RrUHJvY2Vzc2luZ01ldGFkYXRhID0gewogICAgLi4uZXZlbnQuc2RrUHJvY2Vzc2luZ01ldGFkYXRhLAogICAgLi4uc2RrUHJvY2Vzc2luZ01ldGFkYXRhLAogIH07Cn0KCmZ1bmN0aW9uIGFwcGx5U3BhblRvRXZlbnQoZXZlbnQsIHNwYW4pIHsKICBldmVudC5jb250ZXh0cyA9IHsgdHJhY2U6IHNwYW5Ub1RyYWNlQ29udGV4dChzcGFuKSwgLi4uZXZlbnQuY29udGV4dHMgfTsKICBjb25zdCByb290U3BhbiA9IGdldFJvb3RTcGFuKHNwYW4pOwogIGlmIChyb290U3BhbikgewogICAgZXZlbnQuc2RrUHJvY2Vzc2luZ01ldGFkYXRhID0gewogICAgICBkeW5hbWljU2FtcGxpbmdDb250ZXh0OiBnZXREeW5hbWljU2FtcGxpbmdDb250ZXh0RnJvbVNwYW4oc3BhbiksCiAgICAgIC4uLmV2ZW50LnNka1Byb2Nlc3NpbmdNZXRhZGF0YSwKICAgIH07CiAgICBjb25zdCB0cmFuc2FjdGlvbk5hbWUgPSBzcGFuVG9KU09OKHJvb3RTcGFuKS5kZXNjcmlwdGlvbjsKICAgIGlmICh0cmFuc2FjdGlvbk5hbWUpIHsKICAgICAgZXZlbnQudGFncyA9IHsgdHJhbnNhY3Rpb246IHRyYW5zYWN0aW9uTmFtZSwgLi4uZXZlbnQudGFncyB9OwogICAgfQogIH0KfQoKLyoqCiAqIEFwcGxpZXMgZmluZ2VycHJpbnQgZnJvbSB0aGUgc2NvcGUgdG8gdGhlIGV2ZW50IGlmIHRoZXJlJ3Mgb25lLAogKiB1c2VzIG1lc3NhZ2UgaWYgdGhlcmUncyBvbmUgaW5zdGVhZCBvciBnZXQgcmlkIG9mIGVtcHR5IGZpbmdlcnByaW50CiAqLwpmdW5jdGlvbiBhcHBseUZpbmdlcnByaW50VG9FdmVudChldmVudCwgZmluZ2VycHJpbnQpIHsKICAvLyBNYWtlIHN1cmUgaXQncyBhbiBhcnJheSBmaXJzdCBhbmQgd2UgYWN0dWFsbHkgaGF2ZSBzb21ldGhpbmcgaW4gcGxhY2UKICBldmVudC5maW5nZXJwcmludCA9IGV2ZW50LmZpbmdlcnByaW50ID8gYXJyYXlpZnkoZXZlbnQuZmluZ2VycHJpbnQpIDogW107CgogIC8vIElmIHdlIGhhdmUgc29tZXRoaW5nIG9uIHRoZSBzY29wZSwgdGhlbiBtZXJnZSBpdCB3aXRoIGV2ZW50CiAgaWYgKGZpbmdlcnByaW50KSB7CiAgICBldmVudC5maW5nZXJwcmludCA9IGV2ZW50LmZpbmdlcnByaW50LmNvbmNhdChmaW5nZXJwcmludCk7CiAgfQoKICAvLyBJZiB3ZSBoYXZlIG5vIGRhdGEgYXQgYWxsLCByZW1vdmUgZW1wdHkgYXJyYXkgZGVmYXVsdAogIGlmIChldmVudC5maW5nZXJwcmludCAmJiAhZXZlbnQuZmluZ2VycHJpbnQubGVuZ3RoKSB7CiAgICBkZWxldGUgZXZlbnQuZmluZ2VycHJpbnQ7CiAgfQp9CgovKioKICogRGVmYXVsdCB2YWx1ZSBmb3IgbWF4aW11bSBudW1iZXIgb2YgYnJlYWRjcnVtYnMgYWRkZWQgdG8gYW4gZXZlbnQuCiAqLwpjb25zdCBERUZBVUxUX01BWF9CUkVBRENSVU1CUyA9IDEwMDsKCi8qKgogKiBIb2xkcyBhZGRpdGlvbmFsIGV2ZW50IGluZm9ybWF0aW9uLiB7QGxpbmsgU2NvcGUuYXBwbHlUb0V2ZW50fSB3aWxsIGJlCiAqIGNhbGxlZCBieSB0aGUgY2xpZW50IGJlZm9yZSBhbiBldmVudCB3aWxsIGJlIHNlbnQuCiAqLwpjbGFzcyBTY29wZSAgewogIC8qKiBGbGFnIGlmIG5vdGlmeWluZyBpcyBoYXBwZW5pbmcuICovCgogIC8qKiBDYWxsYmFjayBmb3IgY2xpZW50IHRvIHJlY2VpdmUgc2NvcGUgY2hhbmdlcy4gKi8KCiAgLyoqIENhbGxiYWNrIGxpc3QgdGhhdCB3aWxsIGJlIGNhbGxlZCBhZnRlciB7QGxpbmsgYXBwbHlUb0V2ZW50fS4gKi8KCiAgLyoqIEFycmF5IG9mIGJyZWFkY3J1bWJzLiAqLwoKICAvKiogVXNlciAqLwoKICAvKiogVGFncyAqLwoKICAvKiogRXh0cmEgKi8KCiAgLyoqIENvbnRleHRzICovCgogIC8qKiBBdHRhY2htZW50cyAqLwoKICAvKiogUHJvcGFnYXRpb24gQ29udGV4dCBmb3IgZGlzdHJpYnV0ZWQgdHJhY2luZyAqLwoKICAvKioKICAgKiBBIHBsYWNlIHRvIHN0YXNoIGRhdGEgd2hpY2ggaXMgbmVlZGVkIGF0IHNvbWUgcG9pbnQgaW4gdGhlIFNESydzIGV2ZW50IHByb2Nlc3NpbmcgcGlwZWxpbmUgYnV0IHdoaWNoIHNob3VsZG4ndCBnZXQKICAgKiBzZW50IHRvIFNlbnRyeQogICAqLwoKICAvKiogRmluZ2VycHJpbnQgKi8KCiAgLyoqIFNldmVyaXR5ICovCiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCgogIC8qKgogICAqIFRyYW5zYWN0aW9uIE5hbWUKICAgKi8KCiAgLyoqIFNwYW4gKi8KCiAgLyoqIFNlc3Npb24gKi8KCiAgLyoqIFJlcXVlc3QgTW9kZSBTZXNzaW9uIFN0YXR1cyAqLwoKICAvKiogVGhlIGNsaWVudCBvbiB0aGlzIHNjb3BlICovCgogIC8vIE5PVEU6IEFueSBmaWVsZCB3aGljaCBnZXRzIGFkZGVkIGhlcmUgc2hvdWxkIGdldCBhZGRlZCBub3Qgb25seSB0byB0aGUgY29uc3RydWN0b3IgYnV0IGFsc28gdG8gdGhlIGBjbG9uZWAgbWV0aG9kLgoKICAgY29uc3RydWN0b3IoKSB7CiAgICB0aGlzLl9ub3RpZnlpbmdMaXN0ZW5lcnMgPSBmYWxzZTsKICAgIHRoaXMuX3Njb3BlTGlzdGVuZXJzID0gW107CiAgICB0aGlzLl9ldmVudFByb2Nlc3NvcnMgPSBbXTsKICAgIHRoaXMuX2JyZWFkY3J1bWJzID0gW107CiAgICB0aGlzLl9hdHRhY2htZW50cyA9IFtdOwogICAgdGhpcy5fdXNlciA9IHt9OwogICAgdGhpcy5fdGFncyA9IHt9OwogICAgdGhpcy5fZXh0cmEgPSB7fTsKICAgIHRoaXMuX2NvbnRleHRzID0ge307CiAgICB0aGlzLl9zZGtQcm9jZXNzaW5nTWV0YWRhdGEgPSB7fTsKICAgIHRoaXMuX3Byb3BhZ2F0aW9uQ29udGV4dCA9IGdlbmVyYXRlUHJvcGFnYXRpb25Db250ZXh0KCk7CiAgfQoKICAvKioKICAgKiBJbmhlcml0IHZhbHVlcyBmcm9tIHRoZSBwYXJlbnQgc2NvcGUuCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBzY29wZS5jbG9uZSgpYCBhbmQgYG5ldyBTY29wZSgpYCBpbnN0ZWFkLgogICAqLwogICBzdGF0aWMgY2xvbmUoc2NvcGUpIHsKICAgIHJldHVybiBzY29wZSA/IHNjb3BlLmNsb25lKCkgOiBuZXcgU2NvcGUoKTsKICB9CgogIC8qKgogICAqIENsb25lIHRoaXMgc2NvcGUgaW5zdGFuY2UuCiAgICovCiAgIGNsb25lKCkgewogICAgY29uc3QgbmV3U2NvcGUgPSBuZXcgU2NvcGUoKTsKICAgIG5ld1Njb3BlLl9icmVhZGNydW1icyA9IFsuLi50aGlzLl9icmVhZGNydW1ic107CiAgICBuZXdTY29wZS5fdGFncyA9IHsgLi4udGhpcy5fdGFncyB9OwogICAgbmV3U2NvcGUuX2V4dHJhID0geyAuLi50aGlzLl9leHRyYSB9OwogICAgbmV3U2NvcGUuX2NvbnRleHRzID0geyAuLi50aGlzLl9jb250ZXh0cyB9OwogICAgbmV3U2NvcGUuX3VzZXIgPSB0aGlzLl91c2VyOwogICAgbmV3U2NvcGUuX2xldmVsID0gdGhpcy5fbGV2ZWw7CiAgICBuZXdTY29wZS5fc3BhbiA9IHRoaXMuX3NwYW47CiAgICBuZXdTY29wZS5fc2Vzc2lvbiA9IHRoaXMuX3Nlc3Npb247CiAgICBuZXdTY29wZS5fdHJhbnNhY3Rpb25OYW1lID0gdGhpcy5fdHJhbnNhY3Rpb25OYW1lOwogICAgbmV3U2NvcGUuX2ZpbmdlcnByaW50ID0gdGhpcy5fZmluZ2VycHJpbnQ7CiAgICBuZXdTY29wZS5fZXZlbnRQcm9jZXNzb3JzID0gWy4uLnRoaXMuX2V2ZW50UHJvY2Vzc29yc107CiAgICBuZXdTY29wZS5fcmVxdWVzdFNlc3Npb24gPSB0aGlzLl9yZXF1ZXN0U2Vzc2lvbjsKICAgIG5ld1Njb3BlLl9hdHRhY2htZW50cyA9IFsuLi50aGlzLl9hdHRhY2htZW50c107CiAgICBuZXdTY29wZS5fc2RrUHJvY2Vzc2luZ01ldGFkYXRhID0geyAuLi50aGlzLl9zZGtQcm9jZXNzaW5nTWV0YWRhdGEgfTsKICAgIG5ld1Njb3BlLl9wcm9wYWdhdGlvbkNvbnRleHQgPSB7IC4uLnRoaXMuX3Byb3BhZ2F0aW9uQ29udGV4dCB9OwogICAgbmV3U2NvcGUuX2NsaWVudCA9IHRoaXMuX2NsaWVudDsKCiAgICByZXR1cm4gbmV3U2NvcGU7CiAgfQoKICAvKiogVXBkYXRlIHRoZSBjbGllbnQgb24gdGhlIHNjb3BlLiAqLwogICBzZXRDbGllbnQoY2xpZW50KSB7CiAgICB0aGlzLl9jbGllbnQgPSBjbGllbnQ7CiAgfQoKICAvKioKICAgKiBHZXQgdGhlIGNsaWVudCBhc3NpZ25lZCB0byB0aGlzIHNjb3BlLgogICAqCiAgICogSXQgaXMgZ2VuZXJhbGx5IHJlY29tbWVuZGVkIHRvIHVzZSB0aGUgZ2xvYmFsIGZ1bmN0aW9uIGBTZW50cnkuZ2V0Q2xpZW50KClgIGluc3RlYWQsIHVubGVzcyB5b3Uga25vdyB3aGF0IHlvdSBhcmUgZG9pbmcuCiAgICovCiAgIGdldENsaWVudCgpIHsKICAgIHJldHVybiB0aGlzLl9jbGllbnQ7CiAgfQoKICAvKioKICAgKiBBZGQgaW50ZXJuYWwgb24gY2hhbmdlIGxpc3RlbmVyLiBVc2VkIGZvciBzdWIgU0RLcyB0aGF0IG5lZWQgdG8gc3RvcmUgdGhlIHNjb3BlLgogICAqIEBoaWRkZW4KICAgKi8KICAgYWRkU2NvcGVMaXN0ZW5lcihjYWxsYmFjaykgewogICAgdGhpcy5fc2NvcGVMaXN0ZW5lcnMucHVzaChjYWxsYmFjayk7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqLwogICBhZGRFdmVudFByb2Nlc3NvcihjYWxsYmFjaykgewogICAgdGhpcy5fZXZlbnRQcm9jZXNzb3JzLnB1c2goY2FsbGJhY2spOwogICAgcmV0dXJuIHRoaXM7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqLwogICBzZXRVc2VyKHVzZXIpIHsKICAgIC8vIElmIG51bGwgaXMgcGFzc2VkIHdlIHdhbnQgdG8gdW5zZXQgZXZlcnl0aGluZywgYnV0IHN0aWxsIGRlZmluZSBrZXlzLAogICAgLy8gc28gdGhhdCBsYXRlciBkb3duIGluIHRoZSBwaXBlbGluZSBhbnkgZXhpc3RpbmcgdmFsdWVzIGFyZSBjbGVhcmVkLgogICAgdGhpcy5fdXNlciA9IHVzZXIgfHwgewogICAgICBlbWFpbDogdW5kZWZpbmVkLAogICAgICBpZDogdW5kZWZpbmVkLAogICAgICBpcF9hZGRyZXNzOiB1bmRlZmluZWQsCiAgICAgIHNlZ21lbnQ6IHVuZGVmaW5lZCwKICAgICAgdXNlcm5hbWU6IHVuZGVmaW5lZCwKICAgIH07CgogICAgaWYgKHRoaXMuX3Nlc3Npb24pIHsKICAgICAgdXBkYXRlU2Vzc2lvbih0aGlzLl9zZXNzaW9uLCB7IHVzZXIgfSk7CiAgICB9CgogICAgdGhpcy5fbm90aWZ5U2NvcGVMaXN0ZW5lcnMoKTsKICAgIHJldHVybiB0aGlzOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKi8KICAgZ2V0VXNlcigpIHsKICAgIHJldHVybiB0aGlzLl91c2VyOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKi8KICAgZ2V0UmVxdWVzdFNlc3Npb24oKSB7CiAgICByZXR1cm4gdGhpcy5fcmVxdWVzdFNlc3Npb247CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqLwogICBzZXRSZXF1ZXN0U2Vzc2lvbihyZXF1ZXN0U2Vzc2lvbikgewogICAgdGhpcy5fcmVxdWVzdFNlc3Npb24gPSByZXF1ZXN0U2Vzc2lvbjsKICAgIHJldHVybiB0aGlzOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKi8KICAgc2V0VGFncyh0YWdzKSB7CiAgICB0aGlzLl90YWdzID0gewogICAgICAuLi50aGlzLl90YWdzLAogICAgICAuLi50YWdzLAogICAgfTsKICAgIHRoaXMuX25vdGlmeVNjb3BlTGlzdGVuZXJzKCk7CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICovCiAgIHNldFRhZyhrZXksIHZhbHVlKSB7CiAgICB0aGlzLl90YWdzID0geyAuLi50aGlzLl90YWdzLCBba2V5XTogdmFsdWUgfTsKICAgIHRoaXMuX25vdGlmeVNjb3BlTGlzdGVuZXJzKCk7CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICovCiAgIHNldEV4dHJhcyhleHRyYXMpIHsKICAgIHRoaXMuX2V4dHJhID0gewogICAgICAuLi50aGlzLl9leHRyYSwKICAgICAgLi4uZXh0cmFzLAogICAgfTsKICAgIHRoaXMuX25vdGlmeVNjb3BlTGlzdGVuZXJzKCk7CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICovCiAgIHNldEV4dHJhKGtleSwgZXh0cmEpIHsKICAgIHRoaXMuX2V4dHJhID0geyAuLi50aGlzLl9leHRyYSwgW2tleV06IGV4dHJhIH07CiAgICB0aGlzLl9ub3RpZnlTY29wZUxpc3RlbmVycygpOwogICAgcmV0dXJuIHRoaXM7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqLwogICBzZXRGaW5nZXJwcmludChmaW5nZXJwcmludCkgewogICAgdGhpcy5fZmluZ2VycHJpbnQgPSBmaW5nZXJwcmludDsKICAgIHRoaXMuX25vdGlmeVNjb3BlTGlzdGVuZXJzKCk7CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICovCiAgIHNldExldmVsKAogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICBsZXZlbCwKICApIHsKICAgIHRoaXMuX2xldmVsID0gbGV2ZWw7CiAgICB0aGlzLl9ub3RpZnlTY29wZUxpc3RlbmVycygpOwogICAgcmV0dXJuIHRoaXM7CiAgfQoKICAvKioKICAgKiBTZXRzIHRoZSB0cmFuc2FjdGlvbiBuYW1lIG9uIHRoZSBzY29wZSBmb3IgZnV0dXJlIGV2ZW50cy4KICAgKi8KICAgc2V0VHJhbnNhY3Rpb25OYW1lKG5hbWUpIHsKICAgIHRoaXMuX3RyYW5zYWN0aW9uTmFtZSA9IG5hbWU7CiAgICB0aGlzLl9ub3RpZnlTY29wZUxpc3RlbmVycygpOwogICAgcmV0dXJuIHRoaXM7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqLwogICBzZXRDb250ZXh0KGtleSwgY29udGV4dCkgewogICAgaWYgKGNvbnRleHQgPT09IG51bGwpIHsKICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1keW5hbWljLWRlbGV0ZQogICAgICBkZWxldGUgdGhpcy5fY29udGV4dHNba2V5XTsKICAgIH0gZWxzZSB7CiAgICAgIHRoaXMuX2NvbnRleHRzW2tleV0gPSBjb250ZXh0OwogICAgfQoKICAgIHRoaXMuX25vdGlmeVNjb3BlTGlzdGVuZXJzKCk7CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIFNldHMgdGhlIFNwYW4gb24gdGhlIHNjb3BlLgogICAqIEBwYXJhbSBzcGFuIFNwYW4KICAgKiBAZGVwcmVjYXRlZCBJbnN0ZWFkIG9mIHNldHRpbmcgYSBzcGFuIG9uIGEgc2NvcGUsIHVzZSBgc3RhcnRTcGFuKClgL2BzdGFydFNwYW5NYW51YWwoKWAgaW5zdGVhZC4KICAgKi8KICAgc2V0U3BhbihzcGFuKSB7CiAgICB0aGlzLl9zcGFuID0gc3BhbjsKICAgIHRoaXMuX25vdGlmeVNjb3BlTGlzdGVuZXJzKCk7CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIFJldHVybnMgdGhlIGBTcGFuYCBpZiB0aGVyZSBpcyBvbmUuCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBnZXRBY3RpdmVTcGFuKClgIGluc3RlYWQuCiAgICovCiAgIGdldFNwYW4oKSB7CiAgICByZXR1cm4gdGhpcy5fc3BhbjsKICB9CgogIC8qKgogICAqIFJldHVybnMgdGhlIGBUcmFuc2FjdGlvbmAgYXR0YWNoZWQgdG8gdGhlIHNjb3BlIChpZiB0aGVyZSBpcyBvbmUpLgogICAqIEBkZXByZWNhdGVkIFlvdSBzaG91bGQgbm90IHJlbHkgb24gdGhlIHRyYW5zYWN0aW9uLCBidXQganVzdCB1c2UgYHN0YXJ0U3BhbigpYCBBUElzIGluc3RlYWQuCiAgICovCiAgIGdldFRyYW5zYWN0aW9uKCkgewogICAgLy8gT2Z0ZW4sIHRoaXMgc3BhbiAoaWYgaXQgZXhpc3RzIGF0IGFsbCkgd2lsbCBiZSBhIHRyYW5zYWN0aW9uLCBidXQgaXQncyBub3QgZ3VhcmFudGVlZCB0byBiZS4gUmVnYXJkbGVzcywgaXQgd2lsbAogICAgLy8gaGF2ZSBhIHBvaW50ZXIgdG8gdGhlIGN1cnJlbnRseS1hY3RpdmUgdHJhbnNhY3Rpb24uCiAgICBjb25zdCBzcGFuID0gdGhpcy5fc3BhbjsKICAgIC8vIENhbm5vdCByZXBsYWNlIHdpdGggZ2V0Um9vdFNwYW4gYmVjYXVzZSBnZXRSb290U3BhbiByZXR1cm5zIGEgc3Bhbiwgbm90IGEgdHJhbnNhY3Rpb24KICAgIC8vIEFsc28sIHRoaXMgbWV0aG9kIHdpbGwgYmUgcmVtb3ZlZCBhbnl3YXkuCiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIHJldHVybiBzcGFuICYmIHNwYW4udHJhbnNhY3Rpb247CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqLwogICBzZXRTZXNzaW9uKHNlc3Npb24pIHsKICAgIGlmICghc2Vzc2lvbikgewogICAgICBkZWxldGUgdGhpcy5fc2Vzc2lvbjsKICAgIH0gZWxzZSB7CiAgICAgIHRoaXMuX3Nlc3Npb24gPSBzZXNzaW9uOwogICAgfQogICAgdGhpcy5fbm90aWZ5U2NvcGVMaXN0ZW5lcnMoKTsKICAgIHJldHVybiB0aGlzOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKi8KICAgZ2V0U2Vzc2lvbigpIHsKICAgIHJldHVybiB0aGlzLl9zZXNzaW9uOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKi8KICAgdXBkYXRlKGNhcHR1cmVDb250ZXh0KSB7CiAgICBpZiAoIWNhcHR1cmVDb250ZXh0KSB7CiAgICAgIHJldHVybiB0aGlzOwogICAgfQoKICAgIGNvbnN0IHNjb3BlVG9NZXJnZSA9IHR5cGVvZiBjYXB0dXJlQ29udGV4dCA9PT0gJ2Z1bmN0aW9uJyA/IGNhcHR1cmVDb250ZXh0KHRoaXMpIDogY2FwdHVyZUNvbnRleHQ7CgogICAgaWYgKHNjb3BlVG9NZXJnZSBpbnN0YW5jZW9mIFNjb3BlKSB7CiAgICAgIGNvbnN0IHNjb3BlRGF0YSA9IHNjb3BlVG9NZXJnZS5nZXRTY29wZURhdGEoKTsKCiAgICAgIHRoaXMuX3RhZ3MgPSB7IC4uLnRoaXMuX3RhZ3MsIC4uLnNjb3BlRGF0YS50YWdzIH07CiAgICAgIHRoaXMuX2V4dHJhID0geyAuLi50aGlzLl9leHRyYSwgLi4uc2NvcGVEYXRhLmV4dHJhIH07CiAgICAgIHRoaXMuX2NvbnRleHRzID0geyAuLi50aGlzLl9jb250ZXh0cywgLi4uc2NvcGVEYXRhLmNvbnRleHRzIH07CiAgICAgIGlmIChzY29wZURhdGEudXNlciAmJiBPYmplY3Qua2V5cyhzY29wZURhdGEudXNlcikubGVuZ3RoKSB7CiAgICAgICAgdGhpcy5fdXNlciA9IHNjb3BlRGF0YS51c2VyOwogICAgICB9CiAgICAgIGlmIChzY29wZURhdGEubGV2ZWwpIHsKICAgICAgICB0aGlzLl9sZXZlbCA9IHNjb3BlRGF0YS5sZXZlbDsKICAgICAgfQogICAgICBpZiAoc2NvcGVEYXRhLmZpbmdlcnByaW50Lmxlbmd0aCkgewogICAgICAgIHRoaXMuX2ZpbmdlcnByaW50ID0gc2NvcGVEYXRhLmZpbmdlcnByaW50OwogICAgICB9CiAgICAgIGlmIChzY29wZVRvTWVyZ2UuZ2V0UmVxdWVzdFNlc3Npb24oKSkgewogICAgICAgIHRoaXMuX3JlcXVlc3RTZXNzaW9uID0gc2NvcGVUb01lcmdlLmdldFJlcXVlc3RTZXNzaW9uKCk7CiAgICAgIH0KICAgICAgaWYgKHNjb3BlRGF0YS5wcm9wYWdhdGlvbkNvbnRleHQpIHsKICAgICAgICB0aGlzLl9wcm9wYWdhdGlvbkNvbnRleHQgPSBzY29wZURhdGEucHJvcGFnYXRpb25Db250ZXh0OwogICAgICB9CiAgICB9IGVsc2UgaWYgKGlzUGxhaW5PYmplY3Qoc2NvcGVUb01lcmdlKSkgewogICAgICBjb25zdCBzY29wZUNvbnRleHQgPSBjYXB0dXJlQ29udGV4dCA7CiAgICAgIHRoaXMuX3RhZ3MgPSB7IC4uLnRoaXMuX3RhZ3MsIC4uLnNjb3BlQ29udGV4dC50YWdzIH07CiAgICAgIHRoaXMuX2V4dHJhID0geyAuLi50aGlzLl9leHRyYSwgLi4uc2NvcGVDb250ZXh0LmV4dHJhIH07CiAgICAgIHRoaXMuX2NvbnRleHRzID0geyAuLi50aGlzLl9jb250ZXh0cywgLi4uc2NvcGVDb250ZXh0LmNvbnRleHRzIH07CiAgICAgIGlmIChzY29wZUNvbnRleHQudXNlcikgewogICAgICAgIHRoaXMuX3VzZXIgPSBzY29wZUNvbnRleHQudXNlcjsKICAgICAgfQogICAgICBpZiAoc2NvcGVDb250ZXh0LmxldmVsKSB7CiAgICAgICAgdGhpcy5fbGV2ZWwgPSBzY29wZUNvbnRleHQubGV2ZWw7CiAgICAgIH0KICAgICAgaWYgKHNjb3BlQ29udGV4dC5maW5nZXJwcmludCkgewogICAgICAgIHRoaXMuX2ZpbmdlcnByaW50ID0gc2NvcGVDb250ZXh0LmZpbmdlcnByaW50OwogICAgICB9CiAgICAgIGlmIChzY29wZUNvbnRleHQucmVxdWVzdFNlc3Npb24pIHsKICAgICAgICB0aGlzLl9yZXF1ZXN0U2Vzc2lvbiA9IHNjb3BlQ29udGV4dC5yZXF1ZXN0U2Vzc2lvbjsKICAgICAgfQogICAgICBpZiAoc2NvcGVDb250ZXh0LnByb3BhZ2F0aW9uQ29udGV4dCkgewogICAgICAgIHRoaXMuX3Byb3BhZ2F0aW9uQ29udGV4dCA9IHNjb3BlQ29udGV4dC5wcm9wYWdhdGlvbkNvbnRleHQ7CiAgICAgIH0KICAgIH0KCiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICovCiAgIGNsZWFyKCkgewogICAgdGhpcy5fYnJlYWRjcnVtYnMgPSBbXTsKICAgIHRoaXMuX3RhZ3MgPSB7fTsKICAgIHRoaXMuX2V4dHJhID0ge307CiAgICB0aGlzLl91c2VyID0ge307CiAgICB0aGlzLl9jb250ZXh0cyA9IHt9OwogICAgdGhpcy5fbGV2ZWwgPSB1bmRlZmluZWQ7CiAgICB0aGlzLl90cmFuc2FjdGlvbk5hbWUgPSB1bmRlZmluZWQ7CiAgICB0aGlzLl9maW5nZXJwcmludCA9IHVuZGVmaW5lZDsKICAgIHRoaXMuX3JlcXVlc3RTZXNzaW9uID0gdW5kZWZpbmVkOwogICAgdGhpcy5fc3BhbiA9IHVuZGVmaW5lZDsKICAgIHRoaXMuX3Nlc3Npb24gPSB1bmRlZmluZWQ7CiAgICB0aGlzLl9ub3RpZnlTY29wZUxpc3RlbmVycygpOwogICAgdGhpcy5fYXR0YWNobWVudHMgPSBbXTsKICAgIHRoaXMuX3Byb3BhZ2F0aW9uQ29udGV4dCA9IGdlbmVyYXRlUHJvcGFnYXRpb25Db250ZXh0KCk7CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICovCiAgIGFkZEJyZWFkY3J1bWIoYnJlYWRjcnVtYiwgbWF4QnJlYWRjcnVtYnMpIHsKICAgIGNvbnN0IG1heENydW1icyA9IHR5cGVvZiBtYXhCcmVhZGNydW1icyA9PT0gJ251bWJlcicgPyBtYXhCcmVhZGNydW1icyA6IERFRkFVTFRfTUFYX0JSRUFEQ1JVTUJTOwoKICAgIC8vIE5vIGRhdGEgaGFzIGJlZW4gY2hhbmdlZCwgc28gZG9uJ3Qgbm90aWZ5IHNjb3BlIGxpc3RlbmVycwogICAgaWYgKG1heENydW1icyA8PSAwKSB7CiAgICAgIHJldHVybiB0aGlzOwogICAgfQoKICAgIGNvbnN0IG1lcmdlZEJyZWFkY3J1bWIgPSB7CiAgICAgIHRpbWVzdGFtcDogZGF0ZVRpbWVzdGFtcEluU2Vjb25kcygpLAogICAgICAuLi5icmVhZGNydW1iLAogICAgfTsKCiAgICBjb25zdCBicmVhZGNydW1icyA9IHRoaXMuX2JyZWFkY3J1bWJzOwogICAgYnJlYWRjcnVtYnMucHVzaChtZXJnZWRCcmVhZGNydW1iKTsKICAgIHRoaXMuX2JyZWFkY3J1bWJzID0gYnJlYWRjcnVtYnMubGVuZ3RoID4gbWF4Q3J1bWJzID8gYnJlYWRjcnVtYnMuc2xpY2UoLW1heENydW1icykgOiBicmVhZGNydW1iczsKCiAgICB0aGlzLl9ub3RpZnlTY29wZUxpc3RlbmVycygpOwoKICAgIHJldHVybiB0aGlzOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKi8KICAgZ2V0TGFzdEJyZWFkY3J1bWIoKSB7CiAgICByZXR1cm4gdGhpcy5fYnJlYWRjcnVtYnNbdGhpcy5fYnJlYWRjcnVtYnMubGVuZ3RoIC0gMV07CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqLwogICBjbGVhckJyZWFkY3J1bWJzKCkgewogICAgdGhpcy5fYnJlYWRjcnVtYnMgPSBbXTsKICAgIHRoaXMuX25vdGlmeVNjb3BlTGlzdGVuZXJzKCk7CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICovCiAgIGFkZEF0dGFjaG1lbnQoYXR0YWNobWVudCkgewogICAgdGhpcy5fYXR0YWNobWVudHMucHVzaChhdHRhY2htZW50KTsKICAgIHJldHVybiB0aGlzOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKiBAZGVwcmVjYXRlZCBVc2UgYGdldFNjb3BlRGF0YSgpYCBpbnN0ZWFkLgogICAqLwogICBnZXRBdHRhY2htZW50cygpIHsKICAgIGNvbnN0IGRhdGEgPSB0aGlzLmdldFNjb3BlRGF0YSgpOwoKICAgIHJldHVybiBkYXRhLmF0dGFjaG1lbnRzOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKi8KICAgY2xlYXJBdHRhY2htZW50cygpIHsKICAgIHRoaXMuX2F0dGFjaG1lbnRzID0gW107CiAgICByZXR1cm4gdGhpczsKICB9CgogIC8qKiBAaW5oZXJpdERvYyAqLwogICBnZXRTY29wZURhdGEoKSB7CiAgICBjb25zdCB7CiAgICAgIF9icmVhZGNydW1icywKICAgICAgX2F0dGFjaG1lbnRzLAogICAgICBfY29udGV4dHMsCiAgICAgIF90YWdzLAogICAgICBfZXh0cmEsCiAgICAgIF91c2VyLAogICAgICBfbGV2ZWwsCiAgICAgIF9maW5nZXJwcmludCwKICAgICAgX2V2ZW50UHJvY2Vzc29ycywKICAgICAgX3Byb3BhZ2F0aW9uQ29udGV4dCwKICAgICAgX3Nka1Byb2Nlc3NpbmdNZXRhZGF0YSwKICAgICAgX3RyYW5zYWN0aW9uTmFtZSwKICAgICAgX3NwYW4sCiAgICB9ID0gdGhpczsKCiAgICByZXR1cm4gewogICAgICBicmVhZGNydW1iczogX2JyZWFkY3J1bWJzLAogICAgICBhdHRhY2htZW50czogX2F0dGFjaG1lbnRzLAogICAgICBjb250ZXh0czogX2NvbnRleHRzLAogICAgICB0YWdzOiBfdGFncywKICAgICAgZXh0cmE6IF9leHRyYSwKICAgICAgdXNlcjogX3VzZXIsCiAgICAgIGxldmVsOiBfbGV2ZWwsCiAgICAgIGZpbmdlcnByaW50OiBfZmluZ2VycHJpbnQgfHwgW10sCiAgICAgIGV2ZW50UHJvY2Vzc29yczogX2V2ZW50UHJvY2Vzc29ycywKICAgICAgcHJvcGFnYXRpb25Db250ZXh0OiBfcHJvcGFnYXRpb25Db250ZXh0LAogICAgICBzZGtQcm9jZXNzaW5nTWV0YWRhdGE6IF9zZGtQcm9jZXNzaW5nTWV0YWRhdGEsCiAgICAgIHRyYW5zYWN0aW9uTmFtZTogX3RyYW5zYWN0aW9uTmFtZSwKICAgICAgc3BhbjogX3NwYW4sCiAgICB9OwogIH0KCiAgLyoqCiAgICogQXBwbGllcyBkYXRhIGZyb20gdGhlIHNjb3BlIHRvIHRoZSBldmVudCBhbmQgcnVucyBhbGwgZXZlbnQgcHJvY2Vzc29ycyBvbiBpdC4KICAgKgogICAqIEBwYXJhbSBldmVudCBFdmVudAogICAqIEBwYXJhbSBoaW50IE9iamVjdCBjb250YWluaW5nIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gYWJvdXQgdGhlIG9yaWdpbmFsIGV4Y2VwdGlvbiwgZm9yIHVzZSBieSB0aGUgZXZlbnQgcHJvY2Vzc29ycy4KICAgKiBAaGlkZGVuCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBhcHBseVNjb3BlRGF0YVRvRXZlbnQoKWAgZGlyZWN0bHkKICAgKi8KICAgYXBwbHlUb0V2ZW50KAogICAgZXZlbnQsCiAgICBoaW50ID0ge30sCiAgICBhZGRpdGlvbmFsRXZlbnRQcm9jZXNzb3JzID0gW10sCiAgKSB7CiAgICBhcHBseVNjb3BlRGF0YVRvRXZlbnQoZXZlbnQsIHRoaXMuZ2V0U2NvcGVEYXRhKCkpOwoKICAgIC8vIFRPRE8gKHY4KTogVXBkYXRlIHRoaXMgb3JkZXIgdG8gYmU6IEdsb2JhbCA+IENsaWVudCA+IFNjb3BlCiAgICBjb25zdCBldmVudFByb2Nlc3NvcnMgPSBbCiAgICAgIC4uLmFkZGl0aW9uYWxFdmVudFByb2Nlc3NvcnMsCiAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgICAuLi5nZXRHbG9iYWxFdmVudFByb2Nlc3NvcnMoKSwKICAgICAgLi4udGhpcy5fZXZlbnRQcm9jZXNzb3JzLAogICAgXTsKCiAgICByZXR1cm4gbm90aWZ5RXZlbnRQcm9jZXNzb3JzKGV2ZW50UHJvY2Vzc29ycywgZXZlbnQsIGhpbnQpOwogIH0KCiAgLyoqCiAgICogQWRkIGRhdGEgd2hpY2ggd2lsbCBiZSBhY2Nlc3NpYmxlIGR1cmluZyBldmVudCBwcm9jZXNzaW5nIGJ1dCB3b24ndCBnZXQgc2VudCB0byBTZW50cnkKICAgKi8KICAgc2V0U0RLUHJvY2Vzc2luZ01ldGFkYXRhKG5ld0RhdGEpIHsKICAgIHRoaXMuX3Nka1Byb2Nlc3NpbmdNZXRhZGF0YSA9IHsgLi4udGhpcy5fc2RrUHJvY2Vzc2luZ01ldGFkYXRhLCAuLi5uZXdEYXRhIH07CgogICAgcmV0dXJuIHRoaXM7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqLwogICBzZXRQcm9wYWdhdGlvbkNvbnRleHQoY29udGV4dCkgewogICAgdGhpcy5fcHJvcGFnYXRpb25Db250ZXh0ID0gY29udGV4dDsKICAgIHJldHVybiB0aGlzOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKi8KICAgZ2V0UHJvcGFnYXRpb25Db250ZXh0KCkgewogICAgcmV0dXJuIHRoaXMuX3Byb3BhZ2F0aW9uQ29udGV4dDsKICB9CgogIC8qKgogICAqIENhcHR1cmUgYW4gZXhjZXB0aW9uIGZvciB0aGlzIHNjb3BlLgogICAqCiAgICogQHBhcmFtIGV4Y2VwdGlvbiBUaGUgZXhjZXB0aW9uIHRvIGNhcHR1cmUuCiAgICogQHBhcmFtIGhpbnQgT3B0aW5hbCBhZGRpdGlvbmFsIGRhdGEgdG8gYXR0YWNoIHRvIHRoZSBTZW50cnkgZXZlbnQuCiAgICogQHJldHVybnMgdGhlIGlkIG9mIHRoZSBjYXB0dXJlZCBTZW50cnkgZXZlbnQuCiAgICovCiAgIGNhcHR1cmVFeGNlcHRpb24oZXhjZXB0aW9uLCBoaW50KSB7CiAgICBjb25zdCBldmVudElkID0gaGludCAmJiBoaW50LmV2ZW50X2lkID8gaGludC5ldmVudF9pZCA6IHV1aWQ0KCk7CgogICAgaWYgKCF0aGlzLl9jbGllbnQpIHsKICAgICAgbG9nZ2VyLndhcm4oJ05vIGNsaWVudCBjb25maWd1cmVkIG9uIHNjb3BlIC0gd2lsbCBub3QgY2FwdHVyZSBleGNlcHRpb24hJyk7CiAgICAgIHJldHVybiBldmVudElkOwogICAgfQoKICAgIGNvbnN0IHN5bnRoZXRpY0V4Y2VwdGlvbiA9IG5ldyBFcnJvcignU2VudHJ5IHN5bnRoZXRpY0V4Y2VwdGlvbicpOwoKICAgIHRoaXMuX2NsaWVudC5jYXB0dXJlRXhjZXB0aW9uKAogICAgICBleGNlcHRpb24sCiAgICAgIHsKICAgICAgICBvcmlnaW5hbEV4Y2VwdGlvbjogZXhjZXB0aW9uLAogICAgICAgIHN5bnRoZXRpY0V4Y2VwdGlvbiwKICAgICAgICAuLi5oaW50LAogICAgICAgIGV2ZW50X2lkOiBldmVudElkLAogICAgICB9LAogICAgICB0aGlzLAogICAgKTsKCiAgICByZXR1cm4gZXZlbnRJZDsKICB9CgogIC8qKgogICAqIENhcHR1cmUgYSBtZXNzYWdlIGZvciB0aGlzIHNjb3BlLgogICAqCiAgICogQHBhcmFtIG1lc3NhZ2UgVGhlIG1lc3NhZ2UgdG8gY2FwdHVyZS4KICAgKiBAcGFyYW0gbGV2ZWwgQW4gb3B0aW9uYWwgc2V2ZXJpdHkgbGV2ZWwgdG8gcmVwb3J0IHRoZSBtZXNzYWdlIHdpdGguCiAgICogQHBhcmFtIGhpbnQgT3B0aW9uYWwgYWRkaXRpb25hbCBkYXRhIHRvIGF0dGFjaCB0byB0aGUgU2VudHJ5IGV2ZW50LgogICAqIEByZXR1cm5zIHRoZSBpZCBvZiB0aGUgY2FwdHVyZWQgbWVzc2FnZS4KICAgKi8KICAgY2FwdHVyZU1lc3NhZ2UobWVzc2FnZSwgbGV2ZWwsIGhpbnQpIHsKICAgIGNvbnN0IGV2ZW50SWQgPSBoaW50ICYmIGhpbnQuZXZlbnRfaWQgPyBoaW50LmV2ZW50X2lkIDogdXVpZDQoKTsKCiAgICBpZiAoIXRoaXMuX2NsaWVudCkgewogICAgICBsb2dnZXIud2FybignTm8gY2xpZW50IGNvbmZpZ3VyZWQgb24gc2NvcGUgLSB3aWxsIG5vdCBjYXB0dXJlIG1lc3NhZ2UhJyk7CiAgICAgIHJldHVybiBldmVudElkOwogICAgfQoKICAgIGNvbnN0IHN5bnRoZXRpY0V4Y2VwdGlvbiA9IG5ldyBFcnJvcihtZXNzYWdlKTsKCiAgICB0aGlzLl9jbGllbnQuY2FwdHVyZU1lc3NhZ2UoCiAgICAgIG1lc3NhZ2UsCiAgICAgIGxldmVsLAogICAgICB7CiAgICAgICAgb3JpZ2luYWxFeGNlcHRpb246IG1lc3NhZ2UsCiAgICAgICAgc3ludGhldGljRXhjZXB0aW9uLAogICAgICAgIC4uLmhpbnQsCiAgICAgICAgZXZlbnRfaWQ6IGV2ZW50SWQsCiAgICAgIH0sCiAgICAgIHRoaXMsCiAgICApOwoKICAgIHJldHVybiBldmVudElkOwogIH0KCiAgLyoqCiAgICogQ2FwdHVyZXMgYSBtYW51YWxseSBjcmVhdGVkIGV2ZW50IGZvciB0aGlzIHNjb3BlIGFuZCBzZW5kcyBpdCB0byBTZW50cnkuCiAgICoKICAgKiBAcGFyYW0gZXhjZXB0aW9uIFRoZSBldmVudCB0byBjYXB0dXJlLgogICAqIEBwYXJhbSBoaW50IE9wdGlvbmFsIGFkZGl0aW9uYWwgZGF0YSB0byBhdHRhY2ggdG8gdGhlIFNlbnRyeSBldmVudC4KICAgKiBAcmV0dXJucyB0aGUgaWQgb2YgdGhlIGNhcHR1cmVkIGV2ZW50LgogICAqLwogICBjYXB0dXJlRXZlbnQoZXZlbnQsIGhpbnQpIHsKICAgIGNvbnN0IGV2ZW50SWQgPSBoaW50ICYmIGhpbnQuZXZlbnRfaWQgPyBoaW50LmV2ZW50X2lkIDogdXVpZDQoKTsKCiAgICBpZiAoIXRoaXMuX2NsaWVudCkgewogICAgICBsb2dnZXIud2FybignTm8gY2xpZW50IGNvbmZpZ3VyZWQgb24gc2NvcGUgLSB3aWxsIG5vdCBjYXB0dXJlIGV2ZW50IScpOwogICAgICByZXR1cm4gZXZlbnRJZDsKICAgIH0KCiAgICB0aGlzLl9jbGllbnQuY2FwdHVyZUV2ZW50KGV2ZW50LCB7IC4uLmhpbnQsIGV2ZW50X2lkOiBldmVudElkIH0sIHRoaXMpOwoKICAgIHJldHVybiBldmVudElkOwogIH0KCiAgLyoqCiAgICogVGhpcyB3aWxsIGJlIGNhbGxlZCBvbiBldmVyeSBzZXQgY2FsbC4KICAgKi8KICAgX25vdGlmeVNjb3BlTGlzdGVuZXJzKCkgewogICAgLy8gV2UgbmVlZCB0aGlzIGNoZWNrIGZvciB0aGlzLl9ub3RpZnlpbmdMaXN0ZW5lcnMgdG8gYmUgYWJsZSB0byB3b3JrIG9uIHNjb3BlIGR1cmluZyB1cGRhdGVzCiAgICAvLyBJZiB0aGlzIGNoZWNrIGlzIG5vdCBoZXJlIHdlJ2xsIHByb2R1Y2UgZW5kbGVzcyByZWN1cnNpb24gd2hlbiBzb21ldGhpbmcgaXMgZG9uZSB3aXRoIHRoZSBzY29wZQogICAgLy8gZHVyaW5nIHRoZSBjYWxsYmFjay4KICAgIGlmICghdGhpcy5fbm90aWZ5aW5nTGlzdGVuZXJzKSB7CiAgICAgIHRoaXMuX25vdGlmeWluZ0xpc3RlbmVycyA9IHRydWU7CiAgICAgIHRoaXMuX3Njb3BlTGlzdGVuZXJzLmZvckVhY2goY2FsbGJhY2sgPT4gewogICAgICAgIGNhbGxiYWNrKHRoaXMpOwogICAgICB9KTsKICAgICAgdGhpcy5fbm90aWZ5aW5nTGlzdGVuZXJzID0gZmFsc2U7CiAgICB9CiAgfQp9CgpmdW5jdGlvbiBnZW5lcmF0ZVByb3BhZ2F0aW9uQ29udGV4dCgpIHsKICByZXR1cm4gewogICAgdHJhY2VJZDogdXVpZDQoKSwKICAgIHNwYW5JZDogdXVpZDQoKS5zdWJzdHJpbmcoMTYpLAogIH07Cn0KCmNvbnN0IFNES19WRVJTSU9OID0gJzcuMTIwLjMnOwoKLyoqCiAqIEFQSSBjb21wYXRpYmlsaXR5IHZlcnNpb24gb2YgdGhpcyBodWIuCiAqCiAqIFdBUk5JTkc6IFRoaXMgbnVtYmVyIHNob3VsZCBvbmx5IGJlIGluY3JlYXNlZCB3aGVuIHRoZSBnbG9iYWwgaW50ZXJmYWNlCiAqIGNoYW5nZXMgYW5kIG5ldyBtZXRob2RzIGFyZSBpbnRyb2R1Y2VkLgogKgogKiBAaGlkZGVuCiAqLwpjb25zdCBBUElfVkVSU0lPTiA9IHBhcnNlRmxvYXQoU0RLX1ZFUlNJT04pOwoKLyoqCiAqIERlZmF1bHQgbWF4aW11bSBudW1iZXIgb2YgYnJlYWRjcnVtYnMgYWRkZWQgdG8gYW4gZXZlbnQuIENhbiBiZSBvdmVyd3JpdHRlbgogKiB3aXRoIHtAbGluayBPcHRpb25zLm1heEJyZWFkY3J1bWJzfS4KICovCmNvbnN0IERFRkFVTFRfQlJFQURDUlVNQlMgPSAxMDA7CgovKioKICogQGRlcHJlY2F0ZWQgVGhlIGBIdWJgIGNsYXNzIHdpbGwgYmUgcmVtb3ZlZCBpbiB2ZXJzaW9uIDggb2YgdGhlIFNESyBpbiBmYXZvdXIgb2YgYFNjb3BlYCBhbmQgYENsaWVudGAgb2JqZWN0cy4KICoKICogSWYgeW91IHByZXZpb3VzbHkgdXNlZCB0aGUgYEh1YmAgY2xhc3MgZGlyZWN0bHksIHJlcGxhY2UgaXQgd2l0aCBgU2NvcGVgIGFuZCBgQ2xpZW50YCBvYmplY3RzLiBNb3JlIGluZm9ybWF0aW9uOgogKiAtIFtNdWx0aXBsZSBTZW50cnkgSW5zdGFuY2VzXShodHRwczovL2RvY3Muc2VudHJ5LmlvL3BsYXRmb3Jtcy9qYXZhc2NyaXB0L2Jlc3QtcHJhY3RpY2VzL211bHRpcGxlLXNlbnRyeS1pbnN0YW5jZXMvKQogKiAtIFtCcm93c2VyIEV4dGVuc2lvbnNdKGh0dHBzOi8vZG9jcy5zZW50cnkuaW8vcGxhdGZvcm1zL2phdmFzY3JpcHQvYmVzdC1wcmFjdGljZXMvYnJvd3Nlci1leHRlbnNpb25zLykKICoKICogU29tZSBvZiBvdXIgQVBJcyBhcmUgdHlwZWQgd2l0aCB0aGUgSHViIGNsYXNzIGluc3RlYWQgb2YgdGhlIGludGVyZmFjZSAoZS5nLiBgZ2V0Q3VycmVudEh1YmApLiBNb3N0IG9mIHRoZW0gYXJlIGRlcHJlY2F0ZWQKICogdGhlbXNlbHZlcyBhbmQgd2lsbCBhbHNvIGJlIHJlbW92ZWQgaW4gdmVyc2lvbiA4LiBNb3JlIGluZm9ybWF0aW9uOgogKiAtIFtNaWdyYXRpb24gR3VpZGVdKGh0dHBzOi8vZ2l0aHViLmNvbS9nZXRzZW50cnkvc2VudHJ5LWphdmFzY3JpcHQvYmxvYi9kZXZlbG9wL01JR1JBVElPTi5tZCNkZXByZWNhdGUtaHViKQogKi8KLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCmNsYXNzIEh1YiAgewogIC8qKiBJcyBhIHtAbGluayBMYXllcn1bXSBjb250YWluaW5nIHRoZSBjbGllbnQgYW5kIHNjb3BlICovCgogIC8qKiBDb250YWlucyB0aGUgbGFzdCBldmVudCBpZCBvZiBhIGNhcHR1cmVkIGV2ZW50LiAgKi8KCiAgLyoqCiAgICogQ3JlYXRlcyBhIG5ldyBpbnN0YW5jZSBvZiB0aGUgaHViLCB3aWxsIHB1c2ggb25lIHtAbGluayBMYXllcn0gaW50byB0aGUKICAgKiBpbnRlcm5hbCBzdGFjayBvbiBjcmVhdGlvbi4KICAgKgogICAqIEBwYXJhbSBjbGllbnQgYm91bmQgdG8gdGhlIGh1Yi4KICAgKiBAcGFyYW0gc2NvcGUgYm91bmQgdG8gdGhlIGh1Yi4KICAgKiBAcGFyYW0gdmVyc2lvbiBudW1iZXIsIGhpZ2hlciBudW1iZXIgbWVhbnMgaGlnaGVyIHByaW9yaXR5LgogICAqCiAgICogQGRlcHJlY2F0ZWQgSW5zdGFudGlhdGlvbiBvZiBIdWIgb2JqZWN0cyBpcyBkZXByZWNhdGVkIGFuZCB0aGUgY29uc3RydWN0b3Igd2lsbCBiZSByZW1vdmVkIGluIHZlcnNpb24gOCBvZiB0aGUgU0RLLgogICAqCiAgICogSWYgeW91IGFyZSBjdXJyZW50bHkgdXNpbmcgdGhlIEh1YiBmb3IgbXVsdGktY2xpZW50IHVzZSBsaWtlIHNvOgogICAqCiAgICogYGBgCiAgICogLy8gT0xECiAgICogY29uc3QgaHViID0gbmV3IEh1YigpOwogICAqIGh1Yi5iaW5kQ2xpZW50KGNsaWVudCk7CiAgICogbWFrZU1haW4oaHViKQogICAqIGBgYAogICAqCiAgICogaW5zdGVhZCBpbml0aWFsaXplIHRoZSBjbGllbnQgYXMgZm9sbG93czoKICAgKgogICAqIGBgYAogICAqIC8vIE5FVwogICAqIFNlbnRyeS53aXRoSXNvbGF0aW9uU2NvcGUoKCkgPT4gewogICAqICAgIFNlbnRyeS5zZXRDdXJyZW50Q2xpZW50KGNsaWVudCk7CiAgICogICAgY2xpZW50LmluaXQoKTsKICAgKiB9KTsKICAgKiBgYGAKICAgKgogICAqIElmIHlvdSBhcmUgdXNpbmcgdGhlIEh1YiB0byBjYXB0dXJlIGV2ZW50cyBsaWtlIHNvOgogICAqCiAgICogYGBgCiAgICogLy8gT0xECiAgICogY29uc3QgY2xpZW50ID0gbmV3IENsaWVudCgpOwogICAqIGNvbnN0IGh1YiA9IG5ldyBIdWIoY2xpZW50KTsKICAgKiBodWIuY2FwdHVyZUV4Y2VwdGlvbigpCiAgICogYGBgCiAgICoKICAgKiBpbnN0ZWFkIGNhcHR1cmUgaXNvbGF0ZWQgZXZlbnRzIGFzIGZvbGxvd3M6CiAgICoKICAgKiBgYGAKICAgKiAvLyBORVcKICAgKiBjb25zdCBjbGllbnQgPSBuZXcgQ2xpZW50KCk7CiAgICogY29uc3Qgc2NvcGUgPSBuZXcgU2NvcGUoKTsKICAgKiBzY29wZS5zZXRDbGllbnQoY2xpZW50KTsKICAgKiBzY29wZS5jYXB0dXJlRXhjZXB0aW9uKCk7CiAgICogYGBgCiAgICovCiAgIGNvbnN0cnVjdG9yKAogICAgY2xpZW50LAogICAgc2NvcGUsCiAgICBpc29sYXRpb25TY29wZSwKICAgICAgX3ZlcnNpb24gPSBBUElfVkVSU0lPTiwKICApIHt0aGlzLl92ZXJzaW9uID0gX3ZlcnNpb247CiAgICBsZXQgYXNzaWduZWRTY29wZTsKICAgIGlmICghc2NvcGUpIHsKICAgICAgYXNzaWduZWRTY29wZSA9IG5ldyBTY29wZSgpOwogICAgICBhc3NpZ25lZFNjb3BlLnNldENsaWVudChjbGllbnQpOwogICAgfSBlbHNlIHsKICAgICAgYXNzaWduZWRTY29wZSA9IHNjb3BlOwogICAgfQoKICAgIGxldCBhc3NpZ25lZElzb2xhdGlvblNjb3BlOwogICAgaWYgKCFpc29sYXRpb25TY29wZSkgewogICAgICBhc3NpZ25lZElzb2xhdGlvblNjb3BlID0gbmV3IFNjb3BlKCk7CiAgICAgIGFzc2lnbmVkSXNvbGF0aW9uU2NvcGUuc2V0Q2xpZW50KGNsaWVudCk7CiAgICB9IGVsc2UgewogICAgICBhc3NpZ25lZElzb2xhdGlvblNjb3BlID0gaXNvbGF0aW9uU2NvcGU7CiAgICB9CgogICAgdGhpcy5fc3RhY2sgPSBbeyBzY29wZTogYXNzaWduZWRTY29wZSB9XTsKCiAgICBpZiAoY2xpZW50KSB7CiAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgICB0aGlzLmJpbmRDbGllbnQoY2xpZW50KTsKICAgIH0KCiAgICB0aGlzLl9pc29sYXRpb25TY29wZSA9IGFzc2lnbmVkSXNvbGF0aW9uU2NvcGU7CiAgfQoKICAvKioKICAgKiBDaGVja3MgaWYgdGhpcyBodWIncyB2ZXJzaW9uIGlzIG9sZGVyIHRoYW4gdGhlIGdpdmVuIHZlcnNpb24uCiAgICoKICAgKiBAcGFyYW0gdmVyc2lvbiBBIHZlcnNpb24gbnVtYmVyIHRvIGNvbXBhcmUgdG8uCiAgICogQHJldHVybiBUcnVlIGlmIHRoZSBnaXZlbiB2ZXJzaW9uIGlzIG5ld2VyOyBvdGhlcndpc2UgZmFsc2UuCiAgICoKICAgKiBAZGVwcmVjYXRlZCBUaGlzIHdpbGwgYmUgcmVtb3ZlZCBpbiB2OC4KICAgKi8KICAgaXNPbGRlclRoYW4odmVyc2lvbikgewogICAgcmV0dXJuIHRoaXMuX3ZlcnNpb24gPCB2ZXJzaW9uOwogIH0KCiAgLyoqCiAgICogVGhpcyBiaW5kcyB0aGUgZ2l2ZW4gY2xpZW50IHRvIHRoZSBjdXJyZW50IHNjb3BlLgogICAqIEBwYXJhbSBjbGllbnQgQW4gU0RLIGNsaWVudCAoY2xpZW50KSBpbnN0YW5jZS4KICAgKgogICAqIEBkZXByZWNhdGVkIFVzZSBgaW5pdEFuZEJpbmQoKWAgZGlyZWN0bHksIG9yIGBzZXRDdXJyZW50Q2xpZW50KClgIGFuZC9vciBgY2xpZW50LmluaXQoKWAgaW5zdGVhZC4KICAgKi8KICAgYmluZENsaWVudChjbGllbnQpIHsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgY29uc3QgdG9wID0gdGhpcy5nZXRTdGFja1RvcCgpOwogICAgdG9wLmNsaWVudCA9IGNsaWVudDsKICAgIHRvcC5zY29wZS5zZXRDbGllbnQoY2xpZW50KTsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgaWYgKGNsaWVudCAmJiBjbGllbnQuc2V0dXBJbnRlZ3JhdGlvbnMpIHsKICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICAgIGNsaWVudC5zZXR1cEludGVncmF0aW9ucygpOwogICAgfQogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKgogICAqIEBkZXByZWNhdGVkIFVzZSBgd2l0aFNjb3BlYCBpbnN0ZWFkLgogICAqLwogICBwdXNoU2NvcGUoKSB7CiAgICAvLyBXZSB3YW50IHRvIGNsb25lIHRoZSBjb250ZW50IG9mIHByZXYgc2NvcGUKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgY29uc3Qgc2NvcGUgPSB0aGlzLmdldFNjb3BlKCkuY2xvbmUoKTsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdGhpcy5nZXRTdGFjaygpLnB1c2goewogICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgICAgY2xpZW50OiB0aGlzLmdldENsaWVudCgpLAogICAgICBzY29wZSwKICAgIH0pOwogICAgcmV0dXJuIHNjb3BlOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKgogICAqIEBkZXByZWNhdGVkIFVzZSBgd2l0aFNjb3BlYCBpbnN0ZWFkLgogICAqLwogICBwb3BTY29wZSgpIHsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgaWYgKHRoaXMuZ2V0U3RhY2soKS5sZW5ndGggPD0gMSkgcmV0dXJuIGZhbHNlOwogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICByZXR1cm4gISF0aGlzLmdldFN0YWNrKCkucG9wKCk7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBTZW50cnkud2l0aFNjb3BlKClgIGluc3RlYWQuCiAgICovCiAgIHdpdGhTY29wZShjYWxsYmFjaykgewogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICBjb25zdCBzY29wZSA9IHRoaXMucHVzaFNjb3BlKCk7CgogICAgbGV0IG1heWJlUHJvbWlzZVJlc3VsdDsKICAgIHRyeSB7CiAgICAgIG1heWJlUHJvbWlzZVJlc3VsdCA9IGNhbGxiYWNrKHNjb3BlKTsKICAgIH0gY2F0Y2ggKGUpIHsKICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICAgIHRoaXMucG9wU2NvcGUoKTsKICAgICAgdGhyb3cgZTsKICAgIH0KCiAgICBpZiAoaXNUaGVuYWJsZShtYXliZVByb21pc2VSZXN1bHQpKSB7CiAgICAgIC8vIEB0cy1leHBlY3QtZXJyb3IgLSBpc1RoZW5hYmxlIHJldHVybnMgdGhlIHdyb25nIHR5cGUKICAgICAgcmV0dXJuIG1heWJlUHJvbWlzZVJlc3VsdC50aGVuKAogICAgICAgIHJlcyA9PiB7CiAgICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgICAgICAgIHRoaXMucG9wU2NvcGUoKTsKICAgICAgICAgIHJldHVybiByZXM7CiAgICAgICAgfSwKICAgICAgICBlID0+IHsKICAgICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgICAgICAgdGhpcy5wb3BTY29wZSgpOwogICAgICAgICAgdGhyb3cgZTsKICAgICAgICB9LAogICAgICApOwogICAgfQoKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdGhpcy5wb3BTY29wZSgpOwogICAgcmV0dXJuIG1heWJlUHJvbWlzZVJlc3VsdDsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICoKICAgKiBAZGVwcmVjYXRlZCBVc2UgYFNlbnRyeS5nZXRDbGllbnQoKWAgaW5zdGVhZC4KICAgKi8KICAgZ2V0Q2xpZW50KCkgewogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICByZXR1cm4gdGhpcy5nZXRTdGFja1RvcCgpLmNsaWVudCA7CiAgfQoKICAvKioKICAgKiBSZXR1cm5zIHRoZSBzY29wZSBvZiB0aGUgdG9wIHN0YWNrLgogICAqCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBTZW50cnkuZ2V0Q3VycmVudFNjb3BlKClgIGluc3RlYWQuCiAgICovCiAgIGdldFNjb3BlKCkgewogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICByZXR1cm4gdGhpcy5nZXRTdGFja1RvcCgpLnNjb3BlOwogIH0KCiAgLyoqCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBTZW50cnkuZ2V0SXNvbGF0aW9uU2NvcGUoKWAgaW5zdGVhZC4KICAgKi8KICAgZ2V0SXNvbGF0aW9uU2NvcGUoKSB7CiAgICByZXR1cm4gdGhpcy5faXNvbGF0aW9uU2NvcGU7CiAgfQoKICAvKioKICAgKiBSZXR1cm5zIHRoZSBzY29wZSBzdGFjayBmb3IgZG9tYWlucyBvciB0aGUgcHJvY2Vzcy4KICAgKiBAZGVwcmVjYXRlZCBUaGlzIHdpbGwgYmUgcmVtb3ZlZCBpbiB2OC4KICAgKi8KICAgZ2V0U3RhY2soKSB7CiAgICByZXR1cm4gdGhpcy5fc3RhY2s7CiAgfQoKICAvKioKICAgKiBSZXR1cm5zIHRoZSB0b3Btb3N0IHNjb3BlIGxheWVyIGluIHRoZSBvcmRlciBkb21haW4gPiBsb2NhbCA+IHByb2Nlc3MuCiAgICogQGRlcHJlY2F0ZWQgVGhpcyB3aWxsIGJlIHJlbW92ZWQgaW4gdjguCiAgICovCiAgIGdldFN0YWNrVG9wKCkgewogICAgcmV0dXJuIHRoaXMuX3N0YWNrW3RoaXMuX3N0YWNrLmxlbmd0aCAtIDFdOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKgogICAqIEBkZXByZWNhdGVkIFVzZSBgU2VudHJ5LmNhcHR1cmVFeGNlcHRpb24oKWAgaW5zdGVhZC4KICAgKi8KICAgY2FwdHVyZUV4Y2VwdGlvbihleGNlcHRpb24sIGhpbnQpIHsKICAgIGNvbnN0IGV2ZW50SWQgPSAodGhpcy5fbGFzdEV2ZW50SWQgPSBoaW50ICYmIGhpbnQuZXZlbnRfaWQgPyBoaW50LmV2ZW50X2lkIDogdXVpZDQoKSk7CiAgICBjb25zdCBzeW50aGV0aWNFeGNlcHRpb24gPSBuZXcgRXJyb3IoJ1NlbnRyeSBzeW50aGV0aWNFeGNlcHRpb24nKTsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdGhpcy5nZXRTY29wZSgpLmNhcHR1cmVFeGNlcHRpb24oZXhjZXB0aW9uLCB7CiAgICAgIG9yaWdpbmFsRXhjZXB0aW9uOiBleGNlcHRpb24sCiAgICAgIHN5bnRoZXRpY0V4Y2VwdGlvbiwKICAgICAgLi4uaGludCwKICAgICAgZXZlbnRfaWQ6IGV2ZW50SWQsCiAgICB9KTsKCiAgICByZXR1cm4gZXZlbnRJZDsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICoKICAgKiBAZGVwcmVjYXRlZCBVc2UgIGBTZW50cnkuY2FwdHVyZU1lc3NhZ2UoKWAgaW5zdGVhZC4KICAgKi8KICAgY2FwdHVyZU1lc3NhZ2UoCiAgICBtZXNzYWdlLAogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICBsZXZlbCwKICAgIGhpbnQsCiAgKSB7CiAgICBjb25zdCBldmVudElkID0gKHRoaXMuX2xhc3RFdmVudElkID0gaGludCAmJiBoaW50LmV2ZW50X2lkID8gaGludC5ldmVudF9pZCA6IHV1aWQ0KCkpOwogICAgY29uc3Qgc3ludGhldGljRXhjZXB0aW9uID0gbmV3IEVycm9yKG1lc3NhZ2UpOwogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICB0aGlzLmdldFNjb3BlKCkuY2FwdHVyZU1lc3NhZ2UobWVzc2FnZSwgbGV2ZWwsIHsKICAgICAgb3JpZ2luYWxFeGNlcHRpb246IG1lc3NhZ2UsCiAgICAgIHN5bnRoZXRpY0V4Y2VwdGlvbiwKICAgICAgLi4uaGludCwKICAgICAgZXZlbnRfaWQ6IGV2ZW50SWQsCiAgICB9KTsKCiAgICByZXR1cm4gZXZlbnRJZDsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICoKICAgKiBAZGVwcmVjYXRlZCBVc2UgYFNlbnRyeS5jYXB0dXJlRXZlbnQoKWAgaW5zdGVhZC4KICAgKi8KICAgY2FwdHVyZUV2ZW50KGV2ZW50LCBoaW50KSB7CiAgICBjb25zdCBldmVudElkID0gaGludCAmJiBoaW50LmV2ZW50X2lkID8gaGludC5ldmVudF9pZCA6IHV1aWQ0KCk7CiAgICBpZiAoIWV2ZW50LnR5cGUpIHsKICAgICAgdGhpcy5fbGFzdEV2ZW50SWQgPSBldmVudElkOwogICAgfQogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICB0aGlzLmdldFNjb3BlKCkuY2FwdHVyZUV2ZW50KGV2ZW50LCB7IC4uLmhpbnQsIGV2ZW50X2lkOiBldmVudElkIH0pOwogICAgcmV0dXJuIGV2ZW50SWQ7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqCiAgICogQGRlcHJlY2F0ZWQgVGhpcyB3aWxsIGJlIHJlbW92ZWQgaW4gdjguCiAgICovCiAgIGxhc3RFdmVudElkKCkgewogICAgcmV0dXJuIHRoaXMuX2xhc3RFdmVudElkOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKgogICAqIEBkZXByZWNhdGVkIFVzZSBgU2VudHJ5LmFkZEJyZWFkY3J1bWIoKWAgaW5zdGVhZC4KICAgKi8KICAgYWRkQnJlYWRjcnVtYihicmVhZGNydW1iLCBoaW50KSB7CiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIGNvbnN0IHsgc2NvcGUsIGNsaWVudCB9ID0gdGhpcy5nZXRTdGFja1RvcCgpOwoKICAgIGlmICghY2xpZW50KSByZXR1cm47CgogICAgY29uc3QgeyBiZWZvcmVCcmVhZGNydW1iID0gbnVsbCwgbWF4QnJlYWRjcnVtYnMgPSBERUZBVUxUX0JSRUFEQ1JVTUJTIH0gPQogICAgICAoY2xpZW50LmdldE9wdGlvbnMgJiYgY2xpZW50LmdldE9wdGlvbnMoKSkgfHwge307CgogICAgaWYgKG1heEJyZWFkY3J1bWJzIDw9IDApIHJldHVybjsKCiAgICBjb25zdCB0aW1lc3RhbXAgPSBkYXRlVGltZXN0YW1wSW5TZWNvbmRzKCk7CiAgICBjb25zdCBtZXJnZWRCcmVhZGNydW1iID0geyB0aW1lc3RhbXAsIC4uLmJyZWFkY3J1bWIgfTsKICAgIGNvbnN0IGZpbmFsQnJlYWRjcnVtYiA9IGJlZm9yZUJyZWFkY3J1bWIKICAgICAgPyAoY29uc29sZVNhbmRib3goKCkgPT4gYmVmb3JlQnJlYWRjcnVtYihtZXJnZWRCcmVhZGNydW1iLCBoaW50KSkgKQogICAgICA6IG1lcmdlZEJyZWFkY3J1bWI7CgogICAgaWYgKGZpbmFsQnJlYWRjcnVtYiA9PT0gbnVsbCkgcmV0dXJuOwoKICAgIGlmIChjbGllbnQuZW1pdCkgewogICAgICBjbGllbnQuZW1pdCgnYmVmb3JlQWRkQnJlYWRjcnVtYicsIGZpbmFsQnJlYWRjcnVtYiwgaGludCk7CiAgICB9CgogICAgLy8gVE9ETyh2OCk6IEkga25vdyB0aGlzIGNvbW1lbnQgZG9lc24ndCBtYWtlIG11Y2ggc2Vuc2UgYmVjYXVzZSB0aGUgaHViIHdpbGwgYmUgZGVwcmVjYXRlZCBidXQgSSBzdGlsbCB3YW50ZWQgdG8KICAgIC8vIHdyaXRlIGl0IGRvd24uIEluIHRoZW9yeSwgd2Ugd291bGQgaGF2ZSB0byBhZGQgdGhlIGJyZWFkY3J1bWJzIHRvIHRoZSBpc29sYXRpb24gc2NvcGUgaGVyZSwgaG93ZXZlciwgdGhhdCB3b3VsZAogICAgLy8gZHVwbGljYXRlIGFsbCBvZiB0aGUgYnJlYWRjcnVtYnMuIFRoZXJlIHdhcyB0aGUgcG9zc2liaWxpdHkgb2YgYWRkaW5nIGJyZWFkY3J1bWJzIHRvIGJvdGgsIHRoZSBpc29sYXRpb24gc2NvcGUKICAgIC8vIGFuZCB0aGUgbm9ybWFsIHNjb3BlLCBhbmQgZGVkdXBsaWNhdGluZyBpdCBkb3duIHRoZSBsaW5lIGluIHRoZSBldmVudCBwcm9jZXNzaW5nIHBpcGVsaW5lLiBIb3dldmVyLCB0aGF0IHdvdWxkCiAgICAvLyBoYXZlIGJlZW4gdmVyeSBmcmFnaWxlLCBiZWNhdXNlIHRoZSBicmVhZGNydW1iIG9iamVjdHMgd291bGQgaGF2ZSBuZWVkZWQgdG8ga2VlcCB0aGVpciBpZGVudGl0eSBhbGwgdGhyb3VnaG91dAogICAgLy8gdGhlIGV2ZW50IHByb2Nlc3NpbmcgcGlwZWxpbmUuCiAgICAvLyBJbiB0aGUgbmV3IGltcGxlbWVudGF0aW9uLCB0aGUgdG9wIGxldmVsIGBTZW50cnkuYWRkQnJlYWRjcnVtYigpYCBzaG91bGQgT05MWSB3cml0ZSB0byB0aGUgaXNvbGF0aW9uIHNjb3BlLgoKICAgIHNjb3BlLmFkZEJyZWFkY3J1bWIoZmluYWxCcmVhZGNydW1iLCBtYXhCcmVhZGNydW1icyk7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqIEBkZXByZWNhdGVkIFVzZSBgU2VudHJ5LnNldFVzZXIoKWAgaW5zdGVhZC4KICAgKi8KICAgc2V0VXNlcih1c2VyKSB7CiAgICAvLyBUT0RPKHY4KTogVGhlIHRvcCBsZXZlbCBgU2VudHJ5LnNldFVzZXIoKWAgZnVuY3Rpb24gc2hvdWxkIHdyaXRlIE9OTFkgdG8gdGhlIGlzb2xhdGlvbiBzY29wZS4KICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdGhpcy5nZXRTY29wZSgpLnNldFVzZXIodXNlcik7CiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIHRoaXMuZ2V0SXNvbGF0aW9uU2NvcGUoKS5zZXRVc2VyKHVzZXIpOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKiBAZGVwcmVjYXRlZCBVc2UgYFNlbnRyeS5zZXRUYWdzKClgIGluc3RlYWQuCiAgICovCiAgIHNldFRhZ3ModGFncykgewogICAgLy8gVE9ETyh2OCk6IFRoZSB0b3AgbGV2ZWwgYFNlbnRyeS5zZXRUYWdzKClgIGZ1bmN0aW9uIHNob3VsZCB3cml0ZSBPTkxZIHRvIHRoZSBpc29sYXRpb24gc2NvcGUuCiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIHRoaXMuZ2V0U2NvcGUoKS5zZXRUYWdzKHRhZ3MpOwogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICB0aGlzLmdldElzb2xhdGlvblNjb3BlKCkuc2V0VGFncyh0YWdzKTsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBTZW50cnkuc2V0RXh0cmFzKClgIGluc3RlYWQuCiAgICovCiAgIHNldEV4dHJhcyhleHRyYXMpIHsKICAgIC8vIFRPRE8odjgpOiBUaGUgdG9wIGxldmVsIGBTZW50cnkuc2V0RXh0cmFzKClgIGZ1bmN0aW9uIHNob3VsZCB3cml0ZSBPTkxZIHRvIHRoZSBpc29sYXRpb24gc2NvcGUuCiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIHRoaXMuZ2V0U2NvcGUoKS5zZXRFeHRyYXMoZXh0cmFzKTsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdGhpcy5nZXRJc29sYXRpb25TY29wZSgpLnNldEV4dHJhcyhleHRyYXMpOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKiBAZGVwcmVjYXRlZCBVc2UgYFNlbnRyeS5zZXRUYWcoKWAgaW5zdGVhZC4KICAgKi8KICAgc2V0VGFnKGtleSwgdmFsdWUpIHsKICAgIC8vIFRPRE8odjgpOiBUaGUgdG9wIGxldmVsIGBTZW50cnkuc2V0VGFnKClgIGZ1bmN0aW9uIHNob3VsZCB3cml0ZSBPTkxZIHRvIHRoZSBpc29sYXRpb24gc2NvcGUuCiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIHRoaXMuZ2V0U2NvcGUoKS5zZXRUYWcoa2V5LCB2YWx1ZSk7CiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIHRoaXMuZ2V0SXNvbGF0aW9uU2NvcGUoKS5zZXRUYWcoa2V5LCB2YWx1ZSk7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqIEBkZXByZWNhdGVkIFVzZSBgU2VudHJ5LnNldEV4dHJhKClgIGluc3RlYWQuCiAgICovCiAgIHNldEV4dHJhKGtleSwgZXh0cmEpIHsKICAgIC8vIFRPRE8odjgpOiBUaGUgdG9wIGxldmVsIGBTZW50cnkuc2V0RXh0cmEoKWAgZnVuY3Rpb24gc2hvdWxkIHdyaXRlIE9OTFkgdG8gdGhlIGlzb2xhdGlvbiBzY29wZS4KICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdGhpcy5nZXRTY29wZSgpLnNldEV4dHJhKGtleSwgZXh0cmEpOwogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICB0aGlzLmdldElzb2xhdGlvblNjb3BlKCkuc2V0RXh0cmEoa2V5LCBleHRyYSk7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqIEBkZXByZWNhdGVkIFVzZSBgU2VudHJ5LnNldENvbnRleHQoKWAgaW5zdGVhZC4KICAgKi8KICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueQogICBzZXRDb250ZXh0KG5hbWUsIGNvbnRleHQpIHsKICAgIC8vIFRPRE8odjgpOiBUaGUgdG9wIGxldmVsIGBTZW50cnkuc2V0Q29udGV4dCgpYCBmdW5jdGlvbiBzaG91bGQgd3JpdGUgT05MWSB0byB0aGUgaXNvbGF0aW9uIHNjb3BlLgogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICB0aGlzLmdldFNjb3BlKCkuc2V0Q29udGV4dChuYW1lLCBjb250ZXh0KTsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdGhpcy5nZXRJc29sYXRpb25TY29wZSgpLnNldENvbnRleHQobmFtZSwgY29udGV4dCk7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBnZXRTY29wZSgpYCBkaXJlY3RseS4KICAgKi8KICAgY29uZmlndXJlU2NvcGUoY2FsbGJhY2spIHsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgY29uc3QgeyBzY29wZSwgY2xpZW50IH0gPSB0aGlzLmdldFN0YWNrVG9wKCk7CiAgICBpZiAoY2xpZW50KSB7CiAgICAgIGNhbGxiYWNrKHNjb3BlKTsKICAgIH0KICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICovCiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgIHJ1bihjYWxsYmFjaykgewogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICBjb25zdCBvbGRIdWIgPSBtYWtlTWFpbih0aGlzKTsKICAgIHRyeSB7CiAgICAgIGNhbGxiYWNrKHRoaXMpOwogICAgfSBmaW5hbGx5IHsKICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICAgIG1ha2VNYWluKG9sZEh1Yik7CiAgICB9CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqIEBkZXByZWNhdGVkIFVzZSBgU2VudHJ5LmdldENsaWVudCgpLmdldEludGVncmF0aW9uQnlOYW1lKClgIGluc3RlYWQuCiAgICovCiAgIGdldEludGVncmF0aW9uKGludGVncmF0aW9uKSB7CiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIGNvbnN0IGNsaWVudCA9IHRoaXMuZ2V0Q2xpZW50KCk7CiAgICBpZiAoIWNsaWVudCkgcmV0dXJuIG51bGw7CiAgICB0cnkgewogICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgICAgcmV0dXJuIGNsaWVudC5nZXRJbnRlZ3JhdGlvbihpbnRlZ3JhdGlvbik7CiAgICB9IGNhdGNoIChfb08pIHsKICAgICAgREVCVUdfQlVJTEQgJiYgbG9nZ2VyLndhcm4oYENhbm5vdCByZXRyaWV2ZSBpbnRlZ3JhdGlvbiAke2ludGVncmF0aW9uLmlkfSBmcm9tIHRoZSBjdXJyZW50IEh1YmApOwogICAgICByZXR1cm4gbnVsbDsKICAgIH0KICB9CgogIC8qKgogICAqIFN0YXJ0cyBhIG5ldyBgVHJhbnNhY3Rpb25gIGFuZCByZXR1cm5zIGl0LiBUaGlzIGlzIHRoZSBlbnRyeSBwb2ludCB0byBtYW51YWwgdHJhY2luZyBpbnN0cnVtZW50YXRpb24uCiAgICoKICAgKiBBIHRyZWUgc3RydWN0dXJlIGNhbiBiZSBidWlsdCBieSBhZGRpbmcgY2hpbGQgc3BhbnMgdG8gdGhlIHRyYW5zYWN0aW9uLCBhbmQgY2hpbGQgc3BhbnMgdG8gb3RoZXIgc3BhbnMuIFRvIHN0YXJ0IGEKICAgKiBuZXcgY2hpbGQgc3BhbiB3aXRoaW4gdGhlIHRyYW5zYWN0aW9uIG9yIGFueSBzcGFuLCBjYWxsIHRoZSByZXNwZWN0aXZlIGAuc3RhcnRDaGlsZCgpYCBtZXRob2QuCiAgICoKICAgKiBFdmVyeSBjaGlsZCBzcGFuIG11c3QgYmUgZmluaXNoZWQgYmVmb3JlIHRoZSB0cmFuc2FjdGlvbiBpcyBmaW5pc2hlZCwgb3RoZXJ3aXNlIHRoZSB1bmZpbmlzaGVkIHNwYW5zIGFyZSBkaXNjYXJkZWQuCiAgICoKICAgKiBUaGUgdHJhbnNhY3Rpb24gbXVzdCBiZSBmaW5pc2hlZCB3aXRoIGEgY2FsbCB0byBpdHMgYC5lbmQoKWAgbWV0aG9kLCBhdCB3aGljaCBwb2ludCB0aGUgdHJhbnNhY3Rpb24gd2l0aCBhbGwgaXRzCiAgICogZmluaXNoZWQgY2hpbGQgc3BhbnMgd2lsbCBiZSBzZW50IHRvIFNlbnRyeS4KICAgKgogICAqIEBwYXJhbSBjb250ZXh0IFByb3BlcnRpZXMgb2YgdGhlIG5ldyBgVHJhbnNhY3Rpb25gLgogICAqIEBwYXJhbSBjdXN0b21TYW1wbGluZ0NvbnRleHQgSW5mb3JtYXRpb24gZ2l2ZW4gdG8gdGhlIHRyYW5zYWN0aW9uIHNhbXBsaW5nIGZ1bmN0aW9uIChhbG9uZyB3aXRoIGNvbnRleHQtZGVwZW5kZW50CiAgICogZGVmYXVsdCB2YWx1ZXMpLiBTZWUge0BsaW5rIE9wdGlvbnMudHJhY2VzU2FtcGxlcn0uCiAgICoKICAgKiBAcmV0dXJucyBUaGUgdHJhbnNhY3Rpb24gd2hpY2ggd2FzIGp1c3Qgc3RhcnRlZAogICAqCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBzdGFydFNwYW4oKWAsIGBzdGFydFNwYW5NYW51YWwoKWAgb3IgYHN0YXJ0SW5hY3RpdmVTcGFuKClgIGluc3RlYWQuCiAgICovCiAgIHN0YXJ0VHJhbnNhY3Rpb24oY29udGV4dCwgY3VzdG9tU2FtcGxpbmdDb250ZXh0KSB7CiAgICBjb25zdCByZXN1bHQgPSB0aGlzLl9jYWxsRXh0ZW5zaW9uTWV0aG9kKCdzdGFydFRyYW5zYWN0aW9uJywgY29udGV4dCwgY3VzdG9tU2FtcGxpbmdDb250ZXh0KTsKCiAgICBpZiAoREVCVUdfQlVJTEQgJiYgIXJlc3VsdCkgewogICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgICAgY29uc3QgY2xpZW50ID0gdGhpcy5nZXRDbGllbnQoKTsKICAgICAgaWYgKCFjbGllbnQpIHsKICAgICAgICBsb2dnZXIud2FybigKICAgICAgICAgICJUcmFjaW5nIGV4dGVuc2lvbiAnc3RhcnRUcmFuc2FjdGlvbicgaXMgbWlzc2luZy4gWW91IHNob3VsZCAnaW5pdCcgdGhlIFNESyBiZWZvcmUgY2FsbGluZyAnc3RhcnRUcmFuc2FjdGlvbiciLAogICAgICAgICk7CiAgICAgIH0gZWxzZSB7CiAgICAgICAgbG9nZ2VyLndhcm4oYFRyYWNpbmcgZXh0ZW5zaW9uICdzdGFydFRyYW5zYWN0aW9uJyBoYXMgbm90IGJlZW4gYWRkZWQuIENhbGwgJ2FkZFRyYWNpbmdFeHRlbnNpb25zJyBiZWZvcmUgY2FsbGluZyAnaW5pdCc6ClNlbnRyeS5hZGRUcmFjaW5nRXh0ZW5zaW9ucygpOwpTZW50cnkuaW5pdCh7Li4ufSk7CmApOwogICAgICB9CiAgICB9CgogICAgcmV0dXJuIHJlc3VsdDsKICB9CgogIC8qKgogICAqIEBpbmhlcml0RG9jCiAgICogQGRlcHJlY2F0ZWQgVXNlIGBzcGFuVG9UcmFjZUhlYWRlcigpYCBpbnN0ZWFkLgogICAqLwogICB0cmFjZUhlYWRlcnMoKSB7CiAgICByZXR1cm4gdGhpcy5fY2FsbEV4dGVuc2lvbk1ldGhvZCgndHJhY2VIZWFkZXJzJyk7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqCiAgICogQGRlcHJlY2F0ZWQgVXNlIHRvcCBsZXZlbCBgY2FwdHVyZVNlc3Npb25gIGluc3RlYWQuCiAgICovCiAgIGNhcHR1cmVTZXNzaW9uKGVuZFNlc3Npb24gPSBmYWxzZSkgewogICAgLy8gYm90aCBzZW5kIHRoZSB1cGRhdGUgYW5kIHB1bGwgdGhlIHNlc3Npb24gZnJvbSB0aGUgc2NvcGUKICAgIGlmIChlbmRTZXNzaW9uKSB7CiAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgICByZXR1cm4gdGhpcy5lbmRTZXNzaW9uKCk7CiAgICB9CgogICAgLy8gb25seSBzZW5kIHRoZSB1cGRhdGUKICAgIHRoaXMuX3NlbmRTZXNzaW9uVXBkYXRlKCk7CiAgfQoKICAvKioKICAgKiBAaW5oZXJpdERvYwogICAqIEBkZXByZWNhdGVkIFVzZSB0b3AgbGV2ZWwgYGVuZFNlc3Npb25gIGluc3RlYWQuCiAgICovCiAgIGVuZFNlc3Npb24oKSB7CiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIGNvbnN0IGxheWVyID0gdGhpcy5nZXRTdGFja1RvcCgpOwogICAgY29uc3Qgc2NvcGUgPSBsYXllci5zY29wZTsKICAgIGNvbnN0IHNlc3Npb24gPSBzY29wZS5nZXRTZXNzaW9uKCk7CiAgICBpZiAoc2Vzc2lvbikgewogICAgICBjbG9zZVNlc3Npb24oc2Vzc2lvbik7CiAgICB9CiAgICB0aGlzLl9zZW5kU2Vzc2lvblVwZGF0ZSgpOwoKICAgIC8vIHRoZSBzZXNzaW9uIGlzIG92ZXI7IHRha2UgaXQgb2ZmIG9mIHRoZSBzY29wZQogICAgc2NvcGUuc2V0U2Vzc2lvbigpOwogIH0KCiAgLyoqCiAgICogQGluaGVyaXREb2MKICAgKiBAZGVwcmVjYXRlZCBVc2UgdG9wIGxldmVsIGBzdGFydFNlc3Npb25gIGluc3RlYWQuCiAgICovCiAgIHN0YXJ0U2Vzc2lvbihjb250ZXh0KSB7CiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVwcmVjYXRpb24vZGVwcmVjYXRpb24KICAgIGNvbnN0IHsgc2NvcGUsIGNsaWVudCB9ID0gdGhpcy5nZXRTdGFja1RvcCgpOwogICAgY29uc3QgeyByZWxlYXNlLCBlbnZpcm9ubWVudCA9IERFRkFVTFRfRU5WSVJPTk1FTlQgfSA9IChjbGllbnQgJiYgY2xpZW50LmdldE9wdGlvbnMoKSkgfHwge307CgogICAgLy8gV2lsbCBmZXRjaCB1c2VyQWdlbnQgaWYgY2FsbGVkIGZyb20gYnJvd3NlciBzZGsKICAgIGNvbnN0IHsgdXNlckFnZW50IH0gPSBHTE9CQUxfT0JKLm5hdmlnYXRvciB8fCB7fTsKCiAgICBjb25zdCBzZXNzaW9uID0gbWFrZVNlc3Npb24oewogICAgICByZWxlYXNlLAogICAgICBlbnZpcm9ubWVudCwKICAgICAgdXNlcjogc2NvcGUuZ2V0VXNlcigpLAogICAgICAuLi4odXNlckFnZW50ICYmIHsgdXNlckFnZW50IH0pLAogICAgICAuLi5jb250ZXh0LAogICAgfSk7CgogICAgLy8gRW5kIGV4aXN0aW5nIHNlc3Npb24gaWYgdGhlcmUncyBvbmUKICAgIGNvbnN0IGN1cnJlbnRTZXNzaW9uID0gc2NvcGUuZ2V0U2Vzc2lvbiAmJiBzY29wZS5nZXRTZXNzaW9uKCk7CiAgICBpZiAoY3VycmVudFNlc3Npb24gJiYgY3VycmVudFNlc3Npb24uc3RhdHVzID09PSAnb2snKSB7CiAgICAgIHVwZGF0ZVNlc3Npb24oY3VycmVudFNlc3Npb24sIHsgc3RhdHVzOiAnZXhpdGVkJyB9KTsKICAgIH0KICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgdGhpcy5lbmRTZXNzaW9uKCk7CgogICAgLy8gQWZ0ZXJ3YXJkcyB3ZSBzZXQgdGhlIG5ldyBzZXNzaW9uIG9uIHRoZSBzY29wZQogICAgc2NvcGUuc2V0U2Vzc2lvbihzZXNzaW9uKTsKCiAgICByZXR1cm4gc2Vzc2lvbjsKICB9CgogIC8qKgogICAqIFJldHVybnMgaWYgZGVmYXVsdCBQSUkgc2hvdWxkIGJlIHNlbnQgdG8gU2VudHJ5IGFuZCBwcm9wYWdhdGVkIGluIG91cmdvaW5nIHJlcXVlc3RzCiAgICogd2hlbiBUcmFjaW5nIGlzIHVzZWQuCiAgICoKICAgKiBAZGVwcmVjYXRlZCBVc2UgdG9wLWxldmVsIGBnZXRDbGllbnQoKS5nZXRPcHRpb25zKCkuc2VuZERlZmF1bHRQaWlgIGluc3RlYWQuIFRoaXMgZnVuY3Rpb24KICAgKiBvbmx5IHVubmVjZXNzYXJpbHkgaW5jcmVhc2VkIEFQSSBzdXJmYWNlIGJ1dCBvbmx5IHdyYXBwZWQgYWNjZXNzaW5nIHRoZSBvcHRpb24uCiAgICovCiAgIHNob3VsZFNlbmREZWZhdWx0UGlpKCkgewogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICBjb25zdCBjbGllbnQgPSB0aGlzLmdldENsaWVudCgpOwogICAgY29uc3Qgb3B0aW9ucyA9IGNsaWVudCAmJiBjbGllbnQuZ2V0T3B0aW9ucygpOwogICAgcmV0dXJuIEJvb2xlYW4ob3B0aW9ucyAmJiBvcHRpb25zLnNlbmREZWZhdWx0UGlpKTsKICB9CgogIC8qKgogICAqIFNlbmRzIHRoZSBjdXJyZW50IFNlc3Npb24gb24gdGhlIHNjb3BlCiAgICovCiAgIF9zZW5kU2Vzc2lvblVwZGF0ZSgpIHsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgY29uc3QgeyBzY29wZSwgY2xpZW50IH0gPSB0aGlzLmdldFN0YWNrVG9wKCk7CgogICAgY29uc3Qgc2Vzc2lvbiA9IHNjb3BlLmdldFNlc3Npb24oKTsKICAgIGlmIChzZXNzaW9uICYmIGNsaWVudCAmJiBjbGllbnQuY2FwdHVyZVNlc3Npb24pIHsKICAgICAgY2xpZW50LmNhcHR1cmVTZXNzaW9uKHNlc3Npb24pOwogICAgfQogIH0KCiAgLyoqCiAgICogQ2FsbHMgZ2xvYmFsIGV4dGVuc2lvbiBtZXRob2QgYW5kIGJpbmRpbmcgY3VycmVudCBpbnN0YW5jZSB0byB0aGUgZnVuY3Rpb24gY2FsbAogICAqLwogIC8vIEB0cy1leHBlY3QtZXJyb3IgRnVuY3Rpb24gbGFja3MgZW5kaW5nIHJldHVybiBzdGF0ZW1lbnQgYW5kIHJldHVybiB0eXBlIGRvZXMgbm90IGluY2x1ZGUgJ3VuZGVmaW5lZCcuIHRzKDIzNjYpCiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnkKICAgX2NhbGxFeHRlbnNpb25NZXRob2QobWV0aG9kLCAuLi5hcmdzKSB7CiAgICBjb25zdCBjYXJyaWVyID0gZ2V0TWFpbkNhcnJpZXIoKTsKICAgIGNvbnN0IHNlbnRyeSA9IGNhcnJpZXIuX19TRU5UUllfXzsKICAgIGlmIChzZW50cnkgJiYgc2VudHJ5LmV4dGVuc2lvbnMgJiYgdHlwZW9mIHNlbnRyeS5leHRlbnNpb25zW21ldGhvZF0gPT09ICdmdW5jdGlvbicpIHsKICAgICAgcmV0dXJuIHNlbnRyeS5leHRlbnNpb25zW21ldGhvZF0uYXBwbHkodGhpcywgYXJncyk7CiAgICB9CiAgICBERUJVR19CVUlMRCAmJiBsb2dnZXIud2FybihgRXh0ZW5zaW9uIG1ldGhvZCAke21ldGhvZH0gY291bGRuJ3QgYmUgZm91bmQsIGRvaW5nIG5vdGhpbmcuYCk7CiAgfQp9CgovKioKICogUmV0dXJucyB0aGUgZ2xvYmFsIHNoaW0gcmVnaXN0cnkuCiAqCiAqIEZJWE1FOiBUaGlzIGZ1bmN0aW9uIGlzIHByb2JsZW1hdGljLCBiZWNhdXNlIGRlc3BpdGUgYWx3YXlzIHJldHVybmluZyBhIHZhbGlkIENhcnJpZXIsCiAqIGl0IGhhcyBhbiBvcHRpb25hbCBgX19TRU5UUllfX2AgcHJvcGVydHksIHdoaWNoIHRoZW4gaW4gdHVybiByZXF1aXJlcyB1cyB0byBhbHdheXMgcGVyZm9ybSBhbiB1bm5lY2Vzc2FyeSBjaGVjawogKiBhdCB0aGUgY2FsbC1zaXRlLiBXZSBhbHdheXMgYWNjZXNzIHRoZSBjYXJyaWVyIHRocm91Z2ggdGhpcyBmdW5jdGlvbiwgc28gd2UgY2FuIGd1YXJhbnRlZSB0aGF0IGBfX1NFTlRSWV9fYCBpcyB0aGVyZS4KICoqLwpmdW5jdGlvbiBnZXRNYWluQ2FycmllcigpIHsKICBHTE9CQUxfT0JKLl9fU0VOVFJZX18gPSBHTE9CQUxfT0JKLl9fU0VOVFJZX18gfHwgewogICAgZXh0ZW5zaW9uczoge30sCiAgICBodWI6IHVuZGVmaW5lZCwKICB9OwogIHJldHVybiBHTE9CQUxfT0JKOwp9CgovKioKICogUmVwbGFjZXMgdGhlIGN1cnJlbnQgbWFpbiBodWIgd2l0aCB0aGUgcGFzc2VkIG9uZSBvbiB0aGUgZ2xvYmFsIG9iamVjdAogKgogKiBAcmV0dXJucyBUaGUgb2xkIHJlcGxhY2VkIGh1YgogKgogKiBAZGVwcmVjYXRlZCBVc2UgYHNldEN1cnJlbnRDbGllbnQoKWAgaW5zdGVhZC4KICovCi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgpmdW5jdGlvbiBtYWtlTWFpbihodWIpIHsKICBjb25zdCByZWdpc3RyeSA9IGdldE1haW5DYXJyaWVyKCk7CiAgY29uc3Qgb2xkSHViID0gZ2V0SHViRnJvbUNhcnJpZXIocmVnaXN0cnkpOwogIHNldEh1Yk9uQ2FycmllcihyZWdpc3RyeSwgaHViKTsKICByZXR1cm4gb2xkSHViOwp9CgovKioKICogUmV0dXJucyB0aGUgZGVmYXVsdCBodWIgaW5zdGFuY2UuCiAqCiAqIElmIGEgaHViIGlzIGFscmVhZHkgcmVnaXN0ZXJlZCBpbiB0aGUgZ2xvYmFsIGNhcnJpZXIgYnV0IHRoaXMgbW9kdWxlCiAqIGNvbnRhaW5zIGEgbW9yZSByZWNlbnQgdmVyc2lvbiwgaXQgcmVwbGFjZXMgdGhlIHJlZ2lzdGVyZWQgdmVyc2lvbi4KICogT3RoZXJ3aXNlLCB0aGUgY3VycmVudGx5IHJlZ2lzdGVyZWQgaHViIHdpbGwgYmUgcmV0dXJuZWQuCiAqCiAqIEBkZXByZWNhdGVkIFVzZSB0aGUgcmVzcGVjdGl2ZSByZXBsYWNlbWVudCBtZXRob2QgZGlyZWN0bHkgaW5zdGVhZC4KICovCi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgpmdW5jdGlvbiBnZXRDdXJyZW50SHViKCkgewogIC8vIEdldCBtYWluIGNhcnJpZXIgKGdsb2JhbCBmb3IgZXZlcnkgZW52aXJvbm1lbnQpCiAgY29uc3QgcmVnaXN0cnkgPSBnZXRNYWluQ2FycmllcigpOwoKICBpZiAocmVnaXN0cnkuX19TRU5UUllfXyAmJiByZWdpc3RyeS5fX1NFTlRSWV9fLmFjcykgewogICAgY29uc3QgaHViID0gcmVnaXN0cnkuX19TRU5UUllfXy5hY3MuZ2V0Q3VycmVudEh1YigpOwoKICAgIGlmIChodWIpIHsKICAgICAgcmV0dXJuIGh1YjsKICAgIH0KICB9CgogIC8vIFJldHVybiBodWIgdGhhdCBsaXZlcyBvbiBhIGdsb2JhbCBvYmplY3QKICByZXR1cm4gZ2V0R2xvYmFsSHViKHJlZ2lzdHJ5KTsKfQoKLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCmZ1bmN0aW9uIGdldEdsb2JhbEh1YihyZWdpc3RyeSA9IGdldE1haW5DYXJyaWVyKCkpIHsKICAvLyBJZiB0aGVyZSdzIG5vIGh1Yiwgb3IgaXRzIGFuIG9sZCBBUEksIGFzc2lnbiBhIG5ldyBvbmUKCiAgaWYgKAogICAgIWhhc0h1Yk9uQ2FycmllcihyZWdpc3RyeSkgfHwKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgogICAgZ2V0SHViRnJvbUNhcnJpZXIocmVnaXN0cnkpLmlzT2xkZXJUaGFuKEFQSV9WRVJTSU9OKQogICkgewogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgICBzZXRIdWJPbkNhcnJpZXIocmVnaXN0cnksIG5ldyBIdWIoKSk7CiAgfQoKICAvLyBSZXR1cm4gaHViIHRoYXQgbGl2ZXMgb24gYSBnbG9iYWwgb2JqZWN0CiAgcmV0dXJuIGdldEh1YkZyb21DYXJyaWVyKHJlZ2lzdHJ5KTsKfQoKLyoqCiAqIFRoaXMgd2lsbCB0ZWxsIHdoZXRoZXIgYSBjYXJyaWVyIGhhcyBhIGh1YiBvbiBpdCBvciBub3QKICogQHBhcmFtIGNhcnJpZXIgb2JqZWN0CiAqLwpmdW5jdGlvbiBoYXNIdWJPbkNhcnJpZXIoY2FycmllcikgewogIHJldHVybiAhIShjYXJyaWVyICYmIGNhcnJpZXIuX19TRU5UUllfXyAmJiBjYXJyaWVyLl9fU0VOVFJZX18uaHViKTsKfQoKLyoqCiAqIFRoaXMgd2lsbCBjcmVhdGUgYSBuZXcge0BsaW5rIEh1Yn0gYW5kIGFkZCB0byB0aGUgcGFzc2VkIG9iamVjdCBvbgogKiBfX1NFTlRSWV9fLmh1Yi4KICogQHBhcmFtIGNhcnJpZXIgb2JqZWN0CiAqIEBoaWRkZW4KICovCi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgpmdW5jdGlvbiBnZXRIdWJGcm9tQ2FycmllcihjYXJyaWVyKSB7CiAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIGRlcHJlY2F0aW9uL2RlcHJlY2F0aW9uCiAgcmV0dXJuIGdldEdsb2JhbFNpbmdsZXRvbignaHViJywgKCkgPT4gbmV3IEh1YigpLCBjYXJyaWVyKTsKfQoKLyoqCiAqIFRoaXMgd2lsbCBzZXQgcGFzc2VkIHtAbGluayBIdWJ9IG9uIHRoZSBwYXNzZWQgb2JqZWN0J3MgX19TRU5UUllfXy5odWIgYXR0cmlidXRlCiAqIEBwYXJhbSBjYXJyaWVyIG9iamVjdAogKiBAcGFyYW0gaHViIEh1YgogKiBAcmV0dXJucyBBIGJvb2xlYW4gaW5kaWNhdGluZyBzdWNjZXNzIG9yIGZhaWx1cmUKICovCi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBkZXByZWNhdGlvbi9kZXByZWNhdGlvbgpmdW5jdGlvbiBzZXRIdWJPbkNhcnJpZXIoY2FycmllciwgaHViKSB7CiAgaWYgKCFjYXJyaWVyKSByZXR1cm4gZmFsc2U7CiAgY29uc3QgX19TRU5UUllfXyA9IChjYXJyaWVyLl9fU0VOVFJZX18gPSBjYXJyaWVyLl9fU0VOVFJZX18gfHwge30pOwogIF9fU0VOVFJZX18uaHViID0gaHViOwogIHJldHVybiB0cnVlOwp9CgovKioKICogQXBwbHkgU2RrSW5mbyAobmFtZSwgdmVyc2lvbiwgcGFja2FnZXMsIGludGVncmF0aW9ucykgdG8gdGhlIGNvcnJlc3BvbmRpbmcgZXZlbnQga2V5LgogKiBNZXJnZSB3aXRoIGV4aXN0aW5nIGRhdGEgaWYgYW55LgogKiovCmZ1bmN0aW9uIGVuaGFuY2VFdmVudFdpdGhTZGtJbmZvKGV2ZW50LCBzZGtJbmZvKSB7CiAgaWYgKCFzZGtJbmZvKSB7CiAgICByZXR1cm4gZXZlbnQ7CiAgfQogIGV2ZW50LnNkayA9IGV2ZW50LnNkayB8fCB7fTsKICBldmVudC5zZGsubmFtZSA9IGV2ZW50LnNkay5uYW1lIHx8IHNka0luZm8ubmFtZTsKICBldmVudC5zZGsudmVyc2lvbiA9IGV2ZW50LnNkay52ZXJzaW9uIHx8IHNka0luZm8udmVyc2lvbjsKICBldmVudC5zZGsuaW50ZWdyYXRpb25zID0gWy4uLihldmVudC5zZGsuaW50ZWdyYXRpb25zIHx8IFtdKSwgLi4uKHNka0luZm8uaW50ZWdyYXRpb25zIHx8IFtdKV07CiAgZXZlbnQuc2RrLnBhY2thZ2VzID0gWy4uLihldmVudC5zZGsucGFja2FnZXMgfHwgW10pLCAuLi4oc2RrSW5mby5wYWNrYWdlcyB8fCBbXSldOwogIHJldHVybiBldmVudDsKfQoKLyoqIENyZWF0ZXMgYW4gZW52ZWxvcGUgZnJvbSBhIFNlc3Npb24gKi8KZnVuY3Rpb24gY3JlYXRlU2Vzc2lvbkVudmVsb3BlKAogIHNlc3Npb24sCiAgZHNuLAogIG1ldGFkYXRhLAogIHR1bm5lbCwKKSB7CiAgY29uc3Qgc2RrSW5mbyA9IGdldFNka01ldGFkYXRhRm9yRW52ZWxvcGVIZWFkZXIobWV0YWRhdGEpOwogIGNvbnN0IGVudmVsb3BlSGVhZGVycyA9IHsKICAgIHNlbnRfYXQ6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSwKICAgIC4uLihzZGtJbmZvICYmIHsgc2RrOiBzZGtJbmZvIH0pLAogICAgLi4uKCEhdHVubmVsICYmIGRzbiAmJiB7IGRzbjogZHNuVG9TdHJpbmcoZHNuKSB9KSwKICB9OwoKICBjb25zdCBlbnZlbG9wZUl0ZW0gPQogICAgJ2FnZ3JlZ2F0ZXMnIGluIHNlc3Npb24gPyBbeyB0eXBlOiAnc2Vzc2lvbnMnIH0sIHNlc3Npb25dIDogW3sgdHlwZTogJ3Nlc3Npb24nIH0sIHNlc3Npb24udG9KU09OKCldOwoKICByZXR1cm4gY3JlYXRlRW52ZWxvcGUoZW52ZWxvcGVIZWFkZXJzLCBbZW52ZWxvcGVJdGVtXSk7Cn0KCi8qKgogKiBDcmVhdGUgYW4gRW52ZWxvcGUgZnJvbSBhbiBldmVudC4KICovCmZ1bmN0aW9uIGNyZWF0ZUV2ZW50RW52ZWxvcGUoCiAgZXZlbnQsCiAgZHNuLAogIG1ldGFkYXRhLAogIHR1bm5lbCwKKSB7CiAgY29uc3Qgc2RrSW5mbyA9IGdldFNka01ldGFkYXRhRm9yRW52ZWxvcGVIZWFkZXIobWV0YWRhdGEpOwoKICAvKgogICAgTm90ZTogRHVlIHRvIFRTLCBldmVudC50eXBlIG1heSBiZSBgcmVwbGF5X2V2ZW50YCwgdGhlb3JldGljYWxseS4KICAgIEluIHByYWN0aWNlLCB3ZSBuZXZlciBjYWxsIGBjcmVhdGVFdmVudEVudmVsb3BlYCB3aXRoIGByZXBsYXlfZXZlbnRgIHR5cGUsCiAgICBhbmQgd2UnZCBoYXZlIHRvIGFkanV0IGEgbG9vb3Qgb2YgdHlwZXMgdG8gbWFrZSB0aGlzIHdvcmsgcHJvcGVybHkuCiAgICBXZSB3YW50IHRvIGF2b2lkIGNhc3RpbmcgdGhpcyBhcm91bmQsIGFzIHRoYXQgY291bGQgbGVhZCB0byBidWdzIChlLmcuIHdoZW4gd2UgYWRkIGFub3RoZXIgdHlwZSkKICAgIFNvIHRoZSBzYWZlIGNob2ljZSBpcyB0byByZWFsbHkgZ3VhcmQgYWdhaW5zdCB0aGUgcmVwbGF5X2V2ZW50IHR5cGUgaGVyZS4KICAqLwogIGNvbnN0IGV2ZW50VHlwZSA9IGV2ZW50LnR5cGUgJiYgZXZlbnQudHlwZSAhPT0gJ3JlcGxheV9ldmVudCcgPyBldmVudC50eXBlIDogJ2V2ZW50JzsKCiAgZW5oYW5jZUV2ZW50V2l0aFNka0luZm8oZXZlbnQsIG1ldGFkYXRhICYmIG1ldGFkYXRhLnNkayk7CgogIGNvbnN0IGVudmVsb3BlSGVhZGVycyA9IGNyZWF0ZUV2ZW50RW52ZWxvcGVIZWFkZXJzKGV2ZW50LCBzZGtJbmZvLCB0dW5uZWwsIGRzbik7CgogIC8vIFByZXZlbnQgdGhpcyBkYXRhICh3aGljaCwgaWYgaXQgZXhpc3RzLCB3YXMgdXNlZCBpbiBlYXJsaWVyIHN0ZXBzIGluIHRoZSBwcm9jZXNzaW5nIHBpcGVsaW5lKSBmcm9tIGJlaW5nIHNlbnQgdG8KICAvLyBzZW50cnkuIChOb3RlOiBPdXIgdXNlIG9mIHRoaXMgcHJvcGVydHkgY29tZXMgYW5kIGdvZXMgd2l0aCB3aGF0ZXZlciB3ZSBtaWdodCBiZSBkZWJ1Z2dpbmcsIHdoYXRldmVyIGhhY2tzIHdlIG1heQogIC8vIGhhdmUgdGVtcG9yYXJpbHkgYWRkZWQsIGV0Yy4gRXZlbiBpZiB3ZSBkb24ndCBoYXBwZW4gdG8gYmUgdXNpbmcgaXQgYXQgc29tZSBwb2ludCBpbiB0aGUgZnV0dXJlLCBsZXQncyBub3QgZ2V0IHJpZAogIC8vIG9mIHRoaXMgYGRlbGV0ZWAsIGxlc3Qgd2UgbWlzcyBwdXR0aW5nIGl0IGJhY2sgaW4gdGhlIG5leHQgdGltZSB0aGUgcHJvcGVydHkgaXMgaW4gdXNlLikKICBkZWxldGUgZXZlbnQuc2RrUHJvY2Vzc2luZ01ldGFkYXRhOwoKICBjb25zdCBldmVudEl0ZW0gPSBbeyB0eXBlOiBldmVudFR5cGUgfSwgZXZlbnRdOwogIHJldHVybiBjcmVhdGVFbnZlbG9wZShlbnZlbG9wZUhlYWRlcnMsIFtldmVudEl0ZW1dKTsKfQoKY29uc3QgU0VOVFJZX0FQSV9WRVJTSU9OID0gJzcnOwoKLyoqIFJldHVybnMgdGhlIHByZWZpeCB0byBjb25zdHJ1Y3QgU2VudHJ5IGluZ2VzdGlvbiBBUEkgZW5kcG9pbnRzLiAqLwpmdW5jdGlvbiBnZXRCYXNlQXBpRW5kcG9pbnQoZHNuKSB7CiAgY29uc3QgcHJvdG9jb2wgPSBkc24ucHJvdG9jb2wgPyBgJHtkc24ucHJvdG9jb2x9OmAgOiAnJzsKICBjb25zdCBwb3J0ID0gZHNuLnBvcnQgPyBgOiR7ZHNuLnBvcnR9YCA6ICcnOwogIHJldHVybiBgJHtwcm90b2NvbH0vLyR7ZHNuLmhvc3R9JHtwb3J0fSR7ZHNuLnBhdGggPyBgLyR7ZHNuLnBhdGh9YCA6ICcnfS9hcGkvYDsKfQoKLyoqIFJldHVybnMgdGhlIGluZ2VzdCBBUEkgZW5kcG9pbnQgZm9yIHRhcmdldC4gKi8KZnVuY3Rpb24gX2dldEluZ2VzdEVuZHBvaW50KGRzbikgewogIHJldHVybiBgJHtnZXRCYXNlQXBpRW5kcG9pbnQoZHNuKX0ke2Rzbi5wcm9qZWN0SWR9L2VudmVsb3BlL2A7Cn0KCi8qKiBSZXR1cm5zIGEgVVJMLWVuY29kZWQgc3RyaW5nIHdpdGggYXV0aCBjb25maWcgc3VpdGFibGUgZm9yIGEgcXVlcnkgc3RyaW5nLiAqLwpmdW5jdGlvbiBfZW5jb2RlZEF1dGgoZHNuLCBzZGtJbmZvKSB7CiAgcmV0dXJuIHVybEVuY29kZSh7CiAgICAvLyBXZSBzZW5kIG9ubHkgdGhlIG1pbmltdW0gc2V0IG9mIHJlcXVpcmVkIGluZm9ybWF0aW9uLiBTZWUKICAgIC8vIGh0dHBzOi8vZ2l0aHViLmNvbS9nZXRzZW50cnkvc2VudHJ5LWphdmFzY3JpcHQvaXNzdWVzLzI1NzIuCiAgICBzZW50cnlfa2V5OiBkc24ucHVibGljS2V5LAogICAgc2VudHJ5X3ZlcnNpb246IFNFTlRSWV9BUElfVkVSU0lPTiwKICAgIC4uLihzZGtJbmZvICYmIHsgc2VudHJ5X2NsaWVudDogYCR7c2RrSW5mby5uYW1lfS8ke3Nka0luZm8udmVyc2lvbn1gIH0pLAogIH0pOwp9CgovKioKICogUmV0dXJucyB0aGUgZW52ZWxvcGUgZW5kcG9pbnQgVVJMIHdpdGggYXV0aCBpbiB0aGUgcXVlcnkgc3RyaW5nLgogKgogKiBTZW5kaW5nIGF1dGggYXMgcGFydCBvZiB0aGUgcXVlcnkgc3RyaW5nIGFuZCBub3QgYXMgY3VzdG9tIEhUVFAgaGVhZGVycyBhdm9pZHMgQ09SUyBwcmVmbGlnaHQgcmVxdWVzdHMuCiAqLwpmdW5jdGlvbiBnZXRFbnZlbG9wZUVuZHBvaW50V2l0aFVybEVuY29kZWRBdXRoKAogIGRzbiwKICAvLyBUT0RPICh2OCk6IFJlbW92ZSBgdHVubmVsT3JPcHRpb25zYCBpbiBmYXZvciBvZiBgb3B0aW9uc2AsIGFuZCB1c2UgdGhlIHN1YnN0aXR1dGUgY29kZSBiZWxvdwogIC8vIG9wdGlvbnM6IENsaWVudE9wdGlvbnMgPSB7fSBhcyBDbGllbnRPcHRpb25zLAogIHR1bm5lbE9yT3B0aW9ucyA9IHt9ICwKKSB7CiAgLy8gVE9ETyAodjgpOiBVc2UgdGhpcyBjb2RlIGluc3RlYWQKICAvLyBjb25zdCB7IHR1bm5lbCwgX21ldGFkYXRhID0ge30gfSA9IG9wdGlvbnM7CiAgLy8gcmV0dXJuIHR1bm5lbCA/IHR1bm5lbCA6IGAke19nZXRJbmdlc3RFbmRwb2ludChkc24pfT8ke19lbmNvZGVkQXV0aChkc24sIF9tZXRhZGF0YS5zZGspfWA7CgogIGNvbnN0IHR1bm5lbCA9IHR5cGVvZiB0dW5uZWxPck9wdGlvbnMgPT09ICdzdHJpbmcnID8gdHVubmVsT3JPcHRpb25zIDogdHVubmVsT3JPcHRpb25zLnR1bm5lbDsKICBjb25zdCBzZGtJbmZvID0KICAgIHR5cGVvZiB0dW5uZWxPck9wdGlvbnMgPT09ICdzdHJpbmcnIHx8ICF0dW5uZWxPck9wdGlvbnMuX21ldGFkYXRhID8gdW5kZWZpbmVkIDogdHVubmVsT3JPcHRpb25zLl9tZXRhZGF0YS5zZGs7CgogIHJldHVybiB0dW5uZWwgPyB0dW5uZWwgOiBgJHtfZ2V0SW5nZXN0RW5kcG9pbnQoZHNuKX0/JHtfZW5jb2RlZEF1dGgoZHNuLCBzZGtJbmZvKX1gOwp9Cgpjb25zdCBERUZBVUxUX1RSQU5TUE9SVF9CVUZGRVJfU0laRSA9IDMwOwoKLyoqCiAqIENyZWF0ZXMgYW4gaW5zdGFuY2Ugb2YgYSBTZW50cnkgYFRyYW5zcG9ydGAKICoKICogQHBhcmFtIG9wdGlvbnMKICogQHBhcmFtIG1ha2VSZXF1ZXN0CiAqLwpmdW5jdGlvbiBjcmVhdGVUcmFuc3BvcnQoCiAgb3B0aW9ucywKICBtYWtlUmVxdWVzdCwKICBidWZmZXIgPSBtYWtlUHJvbWlzZUJ1ZmZlcigKICAgIG9wdGlvbnMuYnVmZmVyU2l6ZSB8fCBERUZBVUxUX1RSQU5TUE9SVF9CVUZGRVJfU0laRSwKICApLAopIHsKICBsZXQgcmF0ZUxpbWl0cyA9IHt9OwogIGNvbnN0IGZsdXNoID0gKHRpbWVvdXQpID0+IGJ1ZmZlci5kcmFpbih0aW1lb3V0KTsKCiAgZnVuY3Rpb24gc2VuZChlbnZlbG9wZSkgewogICAgY29uc3QgZmlsdGVyZWRFbnZlbG9wZUl0ZW1zID0gW107CgogICAgLy8gRHJvcCByYXRlIGxpbWl0ZWQgaXRlbXMgZnJvbSBlbnZlbG9wZQogICAgZm9yRWFjaEVudmVsb3BlSXRlbShlbnZlbG9wZSwgKGl0ZW0sIHR5cGUpID0+IHsKICAgICAgY29uc3QgZGF0YUNhdGVnb3J5ID0gZW52ZWxvcGVJdGVtVHlwZVRvRGF0YUNhdGVnb3J5KHR5cGUpOwogICAgICBpZiAoaXNSYXRlTGltaXRlZChyYXRlTGltaXRzLCBkYXRhQ2F0ZWdvcnkpKSB7CiAgICAgICAgY29uc3QgZXZlbnQgPSBnZXRFdmVudEZvckVudmVsb3BlSXRlbShpdGVtLCB0eXBlKTsKICAgICAgICBvcHRpb25zLnJlY29yZERyb3BwZWRFdmVudCgncmF0ZWxpbWl0X2JhY2tvZmYnLCBkYXRhQ2F0ZWdvcnksIGV2ZW50KTsKICAgICAgfSBlbHNlIHsKICAgICAgICBmaWx0ZXJlZEVudmVsb3BlSXRlbXMucHVzaChpdGVtKTsKICAgICAgfQogICAgfSk7CgogICAgLy8gU2tpcCBzZW5kaW5nIGlmIGVudmVsb3BlIGlzIGVtcHR5IGFmdGVyIGZpbHRlcmluZyBvdXQgcmF0ZSBsaW1pdGVkIGV2ZW50cwogICAgaWYgKGZpbHRlcmVkRW52ZWxvcGVJdGVtcy5sZW5ndGggPT09IDApIHsKICAgICAgcmV0dXJuIHJlc29sdmVkU3luY1Byb21pc2UoKTsKICAgIH0KCiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueQogICAgY29uc3QgZmlsdGVyZWRFbnZlbG9wZSA9IGNyZWF0ZUVudmVsb3BlKGVudmVsb3BlWzBdLCBmaWx0ZXJlZEVudmVsb3BlSXRlbXMgKTsKCiAgICAvLyBDcmVhdGVzIGNsaWVudCByZXBvcnQgZm9yIGVhY2ggaXRlbSBpbiBhbiBlbnZlbG9wZQogICAgY29uc3QgcmVjb3JkRW52ZWxvcGVMb3NzID0gKHJlYXNvbikgPT4gewogICAgICBmb3JFYWNoRW52ZWxvcGVJdGVtKGZpbHRlcmVkRW52ZWxvcGUsIChpdGVtLCB0eXBlKSA9PiB7CiAgICAgICAgY29uc3QgZXZlbnQgPSBnZXRFdmVudEZvckVudmVsb3BlSXRlbShpdGVtLCB0eXBlKTsKICAgICAgICBvcHRpb25zLnJlY29yZERyb3BwZWRFdmVudChyZWFzb24sIGVudmVsb3BlSXRlbVR5cGVUb0RhdGFDYXRlZ29yeSh0eXBlKSwgZXZlbnQpOwogICAgICB9KTsKICAgIH07CgogICAgY29uc3QgcmVxdWVzdFRhc2sgPSAoKSA9PgogICAgICBtYWtlUmVxdWVzdCh7IGJvZHk6IHNlcmlhbGl6ZUVudmVsb3BlKGZpbHRlcmVkRW52ZWxvcGUsIG9wdGlvbnMudGV4dEVuY29kZXIpIH0pLnRoZW4oCiAgICAgICAgcmVzcG9uc2UgPT4gewogICAgICAgICAgLy8gV2UgZG9uJ3Qgd2FudCB0byB0aHJvdyBvbiBOT0sgcmVzcG9uc2VzLCBidXQgd2Ugd2FudCB0byBhdCBsZWFzdCBsb2cgdGhlbQogICAgICAgICAgaWYgKHJlc3BvbnNlLnN0YXR1c0NvZGUgIT09IHVuZGVmaW5lZCAmJiAocmVzcG9uc2Uuc3RhdHVzQ29kZSA8IDIwMCB8fCByZXNwb25zZS5zdGF0dXNDb2RlID49IDMwMCkpIHsKICAgICAgICAgICAgREVCVUdfQlVJTEQgJiYgbG9nZ2VyLndhcm4oYFNlbnRyeSByZXNwb25kZWQgd2l0aCBzdGF0dXMgY29kZSAke3Jlc3BvbnNlLnN0YXR1c0NvZGV9IHRvIHNlbnQgZXZlbnQuYCk7CiAgICAgICAgICB9CgogICAgICAgICAgcmF0ZUxpbWl0cyA9IHVwZGF0ZVJhdGVMaW1pdHMocmF0ZUxpbWl0cywgcmVzcG9uc2UpOwogICAgICAgICAgcmV0dXJuIHJlc3BvbnNlOwogICAgICAgIH0sCiAgICAgICAgZXJyb3IgPT4gewogICAgICAgICAgcmVjb3JkRW52ZWxvcGVMb3NzKCduZXR3b3JrX2Vycm9yJyk7CiAgICAgICAgICB0aHJvdyBlcnJvcjsKICAgICAgICB9LAogICAgICApOwoKICAgIHJldHVybiBidWZmZXIuYWRkKHJlcXVlc3RUYXNrKS50aGVuKAogICAgICByZXN1bHQgPT4gcmVzdWx0LAogICAgICBlcnJvciA9PiB7CiAgICAgICAgaWYgKGVycm9yIGluc3RhbmNlb2YgU2VudHJ5RXJyb3IpIHsKICAgICAgICAgIERFQlVHX0JVSUxEICYmIGxvZ2dlci5lcnJvcignU2tpcHBlZCBzZW5kaW5nIGV2ZW50IGJlY2F1c2UgYnVmZmVyIGlzIGZ1bGwuJyk7CiAgICAgICAgICByZWNvcmRFbnZlbG9wZUxvc3MoJ3F1ZXVlX292ZXJmbG93Jyk7CiAgICAgICAgICByZXR1cm4gcmVzb2x2ZWRTeW5jUHJvbWlzZSgpOwogICAgICAgIH0gZWxzZSB7CiAgICAgICAgICB0aHJvdyBlcnJvcjsKICAgICAgICB9CiAgICAgIH0sCiAgICApOwogIH0KCiAgLy8gV2UgdXNlIHRoaXMgdG8gaWRlbnRpZmlmeSBpZiB0aGUgdHJhbnNwb3J0IGlzIHRoZSBiYXNlIHRyYW5zcG9ydAogIC8vIFRPRE8gKHY4KTogUmVtb3ZlIHRoaXMgYWdhaW4gYXMgd2UnbGwgbm8gbG9uZ2VyIG5lZWQgaXQKICBzZW5kLl9fc2VudHJ5X19iYXNlVHJhbnNwb3J0X18gPSB0cnVlOwoKICByZXR1cm4gewogICAgc2VuZCwKICAgIGZsdXNoLAogIH07Cn0KCmZ1bmN0aW9uIGdldEV2ZW50Rm9yRW52ZWxvcGVJdGVtKGl0ZW0sIHR5cGUpIHsKICBpZiAodHlwZSAhPT0gJ2V2ZW50JyAmJiB0eXBlICE9PSAndHJhbnNhY3Rpb24nKSB7CiAgICByZXR1cm4gdW5kZWZpbmVkOwogIH0KCiAgcmV0dXJuIEFycmF5LmlzQXJyYXkoaXRlbSkgPyAoaXRlbSApWzFdIDogdW5kZWZpbmVkOwp9CgovKiogbm9ybWFsaXplcyBXaW5kb3dzIHBhdGhzICovCmZ1bmN0aW9uIG5vcm1hbGl6ZVdpbmRvd3NQYXRoKHBhdGgpIHsKICByZXR1cm4gcGF0aAogICAgLnJlcGxhY2UoL15bQS1aXTovLCAnJykgLy8gcmVtb3ZlIFdpbmRvd3Mtc3R5bGUgcHJlZml4CiAgICAucmVwbGFjZSgvXFwvZywgJy8nKTsgLy8gcmVwbGFjZSBhbGwgYFxgIGluc3RhbmNlcyB3aXRoIGAvYAp9CgovKiogQ3JlYXRlcyBhIGZ1bmN0aW9uIHRoYXQgZ2V0cyB0aGUgbW9kdWxlIG5hbWUgZnJvbSBhIGZpbGVuYW1lICovCmZ1bmN0aW9uIGNyZWF0ZUdldE1vZHVsZUZyb21GaWxlbmFtZSgKICBiYXNlUGF0aCA9IHByb2Nlc3MuYXJndlsxXSA/IGRpcm5hbWUocHJvY2Vzcy5hcmd2WzFdKSA6IHByb2Nlc3MuY3dkKCksCiAgaXNXaW5kb3dzID0gc2VwID09PSAnXFwnLAopIHsKICBjb25zdCBub3JtYWxpemVkQmFzZSA9IGlzV2luZG93cyA/IG5vcm1hbGl6ZVdpbmRvd3NQYXRoKGJhc2VQYXRoKSA6IGJhc2VQYXRoOwoKICByZXR1cm4gKGZpbGVuYW1lKSA9PiB7CiAgICBpZiAoIWZpbGVuYW1lKSB7CiAgICAgIHJldHVybjsKICAgIH0KCiAgICBjb25zdCBub3JtYWxpemVkRmlsZW5hbWUgPSBpc1dpbmRvd3MgPyBub3JtYWxpemVXaW5kb3dzUGF0aChmaWxlbmFtZSkgOiBmaWxlbmFtZTsKCiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcHJlZmVyLWNvbnN0CiAgICBsZXQgeyBkaXIsIGJhc2U6IGZpbGUsIGV4dCB9ID0gcG9zaXgucGFyc2Uobm9ybWFsaXplZEZpbGVuYW1lKTsKCiAgICBpZiAoZXh0ID09PSAnLmpzJyB8fCBleHQgPT09ICcubWpzJyB8fCBleHQgPT09ICcuY2pzJykgewogICAgICBmaWxlID0gZmlsZS5zbGljZSgwLCBleHQubGVuZ3RoICogLTEpOwogICAgfQoKICAgIGlmICghZGlyKSB7CiAgICAgIC8vIE5vIGRpcm5hbWUgd2hhdHNvZXZlcgogICAgICBkaXIgPSAnLic7CiAgICB9CgogICAgY29uc3QgbiA9IGRpci5sYXN0SW5kZXhPZignL25vZGVfbW9kdWxlcycpOwogICAgaWYgKG4gPiAtMSkgewogICAgICByZXR1cm4gYCR7ZGlyLnNsaWNlKG4gKyAxNCkucmVwbGFjZSgvXC8vZywgJy4nKX06JHtmaWxlfWA7CiAgICB9CgogICAgLy8gTGV0J3Mgc2VlIGlmIGl0J3MgYSBwYXJ0IG9mIHRoZSBtYWluIG1vZHVsZQogICAgLy8gVG8gYmUgYSBwYXJ0IG9mIG1haW4gbW9kdWxlLCBpdCBoYXMgdG8gc2hhcmUgdGhlIHNhbWUgYmFzZQogICAgaWYgKGRpci5zdGFydHNXaXRoKG5vcm1hbGl6ZWRCYXNlKSkgewogICAgICBsZXQgbW9kdWxlTmFtZSA9IGRpci5zbGljZShub3JtYWxpemVkQmFzZS5sZW5ndGggKyAxKS5yZXBsYWNlKC9cLy9nLCAnLicpOwoKICAgICAgaWYgKG1vZHVsZU5hbWUpIHsKICAgICAgICBtb2R1bGVOYW1lICs9ICc6JzsKICAgICAgfQogICAgICBtb2R1bGVOYW1lICs9IGZpbGU7CgogICAgICByZXR1cm4gbW9kdWxlTmFtZTsKICAgIH0KCiAgICByZXR1cm4gZmlsZTsKICB9Owp9CgpmdW5jdGlvbiBfbnVsbGlzaENvYWxlc2NlJDIobGhzLCByaHNGbikgeyBpZiAobGhzICE9IG51bGwpIHsgcmV0dXJuIGxoczsgfSBlbHNlIHsgcmV0dXJuIHJoc0ZuKCk7IH0gfS8qKgogKiBUaGlzIGNvZGUgd2FzIG9yaWdpbmFsbHkgZm9ya2VkIGZyb20gaHR0cHM6Ly9naXRodWIuY29tL1Rvb1RhbGxOYXRlL3Byb3h5LWFnZW50cy90cmVlL2IxMzMyOTVmZDE2ZjY0NzU1NzhiNmIxNWJkOWI0ZTMzZWNiMGQwYjcKICogV2l0aCB0aGUgZm9sbG93aW5nIGxpY2VuY2U6CiAqCiAqIChUaGUgTUlUIExpY2Vuc2UpCiAqCiAqIENvcHlyaWdodCAoYykgMjAxMyBOYXRoYW4gUmFqbGljaCA8bmF0aGFuQHRvb3RhbGxuYXRlLm5ldD4qCiAqCiAqIFBlcm1pc3Npb24gaXMgaGVyZWJ5IGdyYW50ZWQsIGZyZWUgb2YgY2hhcmdlLCB0byBhbnkgcGVyc29uIG9idGFpbmluZwogKiBhIGNvcHkgb2YgdGhpcyBzb2Z0d2FyZSBhbmQgYXNzb2NpYXRlZCBkb2N1bWVudGF0aW9uIGZpbGVzICh0aGUKICogJ1NvZnR3YXJlJyksIHRvIGRlYWwgaW4gdGhlIFNvZnR3YXJlIHdpdGhvdXQgcmVzdHJpY3Rpb24sIGluY2x1ZGluZwogKiB3aXRob3V0IGxpbWl0YXRpb24gdGhlIHJpZ2h0cyB0byB1c2UsIGNvcHksIG1vZGlmeSwgbWVyZ2UsIHB1Ymxpc2gsCiAqIGRpc3RyaWJ1dGUsIHN1YmxpY2Vuc2UsIGFuZC9vciBzZWxsIGNvcGllcyBvZiB0aGUgU29mdHdhcmUsIGFuZCB0bwogKiBwZXJtaXQgcGVyc29ucyB0byB3aG9tIHRoZSBTb2Z0d2FyZSBpcyBmdXJuaXNoZWQgdG8gZG8gc28sIHN1YmplY3QgdG8KICogdGhlIGZvbGxvd2luZyBjb25kaXRpb25zOioKICoKICogVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmUKICogaW5jbHVkZWQgaW4gYWxsIGNvcGllcyBvciBzdWJzdGFudGlhbCBwb3J0aW9ucyBvZiB0aGUgU29mdHdhcmUuKgogKgogKiBUSEUgU09GVFdBUkUgSVMgUFJPVklERUQgJ0FTIElTJywgV0lUSE9VVCBXQVJSQU5UWSBPRiBBTlkgS0lORCwKICogRVhQUkVTUyBPUiBJTVBMSUVELCBJTkNMVURJTkcgQlVUIE5PVCBMSU1JVEVEIFRPIFRIRSBXQVJSQU5USUVTIE9GCiAqIE1FUkNIQU5UQUJJTElUWSwgRklUTkVTUyBGT1IgQSBQQVJUSUNVTEFSIFBVUlBPU0UgQU5EIE5PTklORlJJTkdFTUVOVC4KICogSU4gTk8gRVZFTlQgU0hBTEwgVEhFIEFVVEhPUlMgT1IgQ09QWVJJR0hUIEhPTERFUlMgQkUgTElBQkxFIEZPUiBBTlkKICogQ0xBSU0sIERBTUFHRVMgT1IgT1RIRVIgTElBQklMSVRZLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCwKICogVE9SVCBPUiBPVEhFUldJU0UsIEFSSVNJTkcgRlJPTSwgT1VUIE9GIE9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUKICogU09GVFdBUkUgT1IgVEhFIFVTRSBPUiBPVEhFUiBERUFMSU5HUyBJTiBUSEUgU09GVFdBUkUuCiAqLwoKY29uc3QgSU5URVJOQUwgPSBTeW1ib2woJ0FnZW50QmFzZUludGVybmFsU3RhdGUnKTsKCmNsYXNzIEFnZW50IGV4dGVuZHMgaHR0cC5BZ2VudCB7CgogIC8vIFNldCBieSBgaHR0cC5BZ2VudGAgLSBtaXNzaW5nIGZyb20gYEB0eXBlcy9ub2RlYAoKICBjb25zdHJ1Y3RvcihvcHRzKSB7CiAgICBzdXBlcihvcHRzKTsKICAgIHRoaXNbSU5URVJOQUxdID0ge307CiAgfQoKICAvKioKICAgKiBEZXRlcm1pbmUgd2hldGhlciB0aGlzIGlzIGFuIGBodHRwYCBvciBgaHR0cHNgIHJlcXVlc3QuCiAgICovCiAgaXNTZWN1cmVFbmRwb2ludChvcHRpb25zKSB7CiAgICBpZiAob3B0aW9ucykgewogICAgICAvLyBGaXJzdCBjaGVjayB0aGUgYHNlY3VyZUVuZHBvaW50YCBwcm9wZXJ0eSBleHBsaWNpdGx5LCBzaW5jZSB0aGlzCiAgICAgIC8vIG1lYW5zIHRoYXQgYSBwYXJlbnQgYEFnZW50YCBpcyAicGFzc2luZyB0aHJvdWdoIiB0byB0aGlzIGluc3RhbmNlLgogICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueSwgQHR5cGVzY3JpcHQtZXNsaW50L25vLXVuc2FmZS1tZW1iZXItYWNjZXNzCiAgICAgIGlmICh0eXBlb2YgKG9wdGlvbnMgKS5zZWN1cmVFbmRwb2ludCA9PT0gJ2Jvb2xlYW4nKSB7CiAgICAgICAgcmV0dXJuIG9wdGlvbnMuc2VjdXJlRW5kcG9pbnQ7CiAgICAgIH0KCiAgICAgIC8vIElmIG5vIGV4cGxpY2l0IGBzZWN1cmVgIGVuZHBvaW50LCBjaGVjayBpZiBgcHJvdG9jb2xgIHByb3BlcnR5IGlzCiAgICAgIC8vIHNldC4gVGhpcyB3aWxsIHVzdWFsbHkgYmUgdGhlIGNhc2Ugc2luY2UgdXNpbmcgYSBmdWxsIHN0cmluZyBVUkwKICAgICAgLy8gb3IgYFVSTGAgaW5zdGFuY2Ugc2hvdWxkIGJlIHRoZSBtb3N0IGNvbW1vbiB1c2FnZS4KICAgICAgaWYgKHR5cGVvZiBvcHRpb25zLnByb3RvY29sID09PSAnc3RyaW5nJykgewogICAgICAgIHJldHVybiBvcHRpb25zLnByb3RvY29sID09PSAnaHR0cHM6JzsKICAgICAgfQogICAgfQoKICAgIC8vIEZpbmFsbHksIGlmIG5vIGBwcm90b2NvbGAgcHJvcGVydHkgd2FzIHNldCwgdGhlbiBmYWxsIGJhY2sgdG8KICAgIC8vIGNoZWNraW5nIHRoZSBzdGFjayB0cmFjZSBvZiB0aGUgY3VycmVudCBjYWxsIHN0YWNrLCBhbmQgdHJ5IHRvCiAgICAvLyBkZXRlY3QgdGhlICJodHRwcyIgbW9kdWxlLgogICAgY29uc3QgeyBzdGFjayB9ID0gbmV3IEVycm9yKCk7CiAgICBpZiAodHlwZW9mIHN0YWNrICE9PSAnc3RyaW5nJykgcmV0dXJuIGZhbHNlOwogICAgcmV0dXJuIHN0YWNrLnNwbGl0KCdcbicpLnNvbWUobCA9PiBsLmluZGV4T2YoJyhodHRwcy5qczonKSAhPT0gLTEgfHwgbC5pbmRleE9mKCdub2RlOmh0dHBzOicpICE9PSAtMSk7CiAgfQoKICBjcmVhdGVTb2NrZXQocmVxLCBvcHRpb25zLCBjYikgewogICAgY29uc3QgY29ubmVjdE9wdHMgPSB7CiAgICAgIC4uLm9wdGlvbnMsCiAgICAgIHNlY3VyZUVuZHBvaW50OiB0aGlzLmlzU2VjdXJlRW5kcG9pbnQob3B0aW9ucyksCiAgICB9OwogICAgUHJvbWlzZS5yZXNvbHZlKCkKICAgICAgLnRoZW4oKCkgPT4gdGhpcy5jb25uZWN0KHJlcSwgY29ubmVjdE9wdHMpKQogICAgICAudGhlbihzb2NrZXQgPT4gewogICAgICAgIGlmIChzb2NrZXQgaW5zdGFuY2VvZiBodHRwLkFnZW50KSB7CiAgICAgICAgICAvLyBAdHMtZXhwZWN0LWVycm9yIGBhZGRSZXF1ZXN0KClgIGlzbid0IGRlZmluZWQgaW4gYEB0eXBlcy9ub2RlYAogICAgICAgICAgcmV0dXJuIHNvY2tldC5hZGRSZXF1ZXN0KHJlcSwgY29ubmVjdE9wdHMpOwogICAgICAgIH0KICAgICAgICB0aGlzW0lOVEVSTkFMXS5jdXJyZW50U29ja2V0ID0gc29ja2V0OwogICAgICAgIC8vIEB0cy1leHBlY3QtZXJyb3IgYGNyZWF0ZVNvY2tldCgpYCBpc24ndCBkZWZpbmVkIGluIGBAdHlwZXMvbm9kZWAKICAgICAgICBzdXBlci5jcmVhdGVTb2NrZXQocmVxLCBvcHRpb25zLCBjYik7CiAgICAgIH0sIGNiKTsKICB9CgogIGNyZWF0ZUNvbm5lY3Rpb24oKSB7CiAgICBjb25zdCBzb2NrZXQgPSB0aGlzW0lOVEVSTkFMXS5jdXJyZW50U29ja2V0OwogICAgdGhpc1tJTlRFUk5BTF0uY3VycmVudFNvY2tldCA9IHVuZGVmaW5lZDsKICAgIGlmICghc29ja2V0KSB7CiAgICAgIHRocm93IG5ldyBFcnJvcignTm8gc29ja2V0IHdhcyByZXR1cm5lZCBpbiB0aGUgYGNvbm5lY3QoKWAgZnVuY3Rpb24nKTsKICAgIH0KICAgIHJldHVybiBzb2NrZXQ7CiAgfQoKICBnZXQgZGVmYXVsdFBvcnQoKSB7CiAgICByZXR1cm4gX251bGxpc2hDb2FsZXNjZSQyKHRoaXNbSU5URVJOQUxdLmRlZmF1bHRQb3J0LCAoKSA9PiAoICh0aGlzLnByb3RvY29sID09PSAnaHR0cHM6JyA/IDQ0MyA6IDgwKSkpOwogIH0KCiAgc2V0IGRlZmF1bHRQb3J0KHYpIHsKICAgIGlmICh0aGlzW0lOVEVSTkFMXSkgewogICAgICB0aGlzW0lOVEVSTkFMXS5kZWZhdWx0UG9ydCA9IHY7CiAgICB9CiAgfQoKICBnZXQgcHJvdG9jb2woKSB7CiAgICByZXR1cm4gX251bGxpc2hDb2FsZXNjZSQyKHRoaXNbSU5URVJOQUxdLnByb3RvY29sLCAoKSA9PiAoICh0aGlzLmlzU2VjdXJlRW5kcG9pbnQoKSA/ICdodHRwczonIDogJ2h0dHA6JykpKTsKICB9CgogIHNldCBwcm90b2NvbCh2KSB7CiAgICBpZiAodGhpc1tJTlRFUk5BTF0pIHsKICAgICAgdGhpc1tJTlRFUk5BTF0ucHJvdG9jb2wgPSB2OwogICAgfQogIH0KfQoKZnVuY3Rpb24gZGVidWckMSguLi5hcmdzKSB7CiAgbG9nZ2VyLmxvZygnW2h0dHBzLXByb3h5LWFnZW50OnBhcnNlLXByb3h5LXJlc3BvbnNlXScsIC4uLmFyZ3MpOwp9CgpmdW5jdGlvbiBwYXJzZVByb3h5UmVzcG9uc2Uoc29ja2V0KSB7CiAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHsKICAgIC8vIHdlIG5lZWQgdG8gYnVmZmVyIGFueSBIVFRQIHRyYWZmaWMgdGhhdCBoYXBwZW5zIHdpdGggdGhlIHByb3h5IGJlZm9yZSB3ZSBnZXQKICAgIC8vIHRoZSBDT05ORUNUIHJlc3BvbnNlLCBzbyB0aGF0IGlmIHRoZSByZXNwb25zZSBpcyBhbnl0aGluZyBvdGhlciB0aGFuIGFuICIyMDAiCiAgICAvLyByZXNwb25zZSBjb2RlLCB0aGVuIHdlIGNhbiByZS1wbGF5IHRoZSAiZGF0YSIgZXZlbnRzIG9uIHRoZSBzb2NrZXQgb25jZSB0aGUKICAgIC8vIEhUVFAgcGFyc2VyIGlzIGhvb2tlZCB1cC4uLgogICAgbGV0IGJ1ZmZlcnNMZW5ndGggPSAwOwogICAgY29uc3QgYnVmZmVycyA9IFtdOwoKICAgIGZ1bmN0aW9uIHJlYWQoKSB7CiAgICAgIGNvbnN0IGIgPSBzb2NrZXQucmVhZCgpOwogICAgICBpZiAoYikgb25kYXRhKGIpOwogICAgICBlbHNlIHNvY2tldC5vbmNlKCdyZWFkYWJsZScsIHJlYWQpOwogICAgfQoKICAgIGZ1bmN0aW9uIGNsZWFudXAoKSB7CiAgICAgIHNvY2tldC5yZW1vdmVMaXN0ZW5lcignZW5kJywgb25lbmQpOwogICAgICBzb2NrZXQucmVtb3ZlTGlzdGVuZXIoJ2Vycm9yJywgb25lcnJvcik7CiAgICAgIHNvY2tldC5yZW1vdmVMaXN0ZW5lcigncmVhZGFibGUnLCByZWFkKTsKICAgIH0KCiAgICBmdW5jdGlvbiBvbmVuZCgpIHsKICAgICAgY2xlYW51cCgpOwogICAgICBkZWJ1ZyQxKCdvbmVuZCcpOwogICAgICByZWplY3QobmV3IEVycm9yKCdQcm94eSBjb25uZWN0aW9uIGVuZGVkIGJlZm9yZSByZWNlaXZpbmcgQ09OTkVDVCByZXNwb25zZScpKTsKICAgIH0KCiAgICBmdW5jdGlvbiBvbmVycm9yKGVycikgewogICAgICBjbGVhbnVwKCk7CiAgICAgIGRlYnVnJDEoJ29uZXJyb3IgJW8nLCBlcnIpOwogICAgICByZWplY3QoZXJyKTsKICAgIH0KCiAgICBmdW5jdGlvbiBvbmRhdGEoYikgewogICAgICBidWZmZXJzLnB1c2goYik7CiAgICAgIGJ1ZmZlcnNMZW5ndGggKz0gYi5sZW5ndGg7CgogICAgICBjb25zdCBidWZmZXJlZCA9IEJ1ZmZlci5jb25jYXQoYnVmZmVycywgYnVmZmVyc0xlbmd0aCk7CiAgICAgIGNvbnN0IGVuZE9mSGVhZGVycyA9IGJ1ZmZlcmVkLmluZGV4T2YoJ1xyXG5cclxuJyk7CgogICAgICBpZiAoZW5kT2ZIZWFkZXJzID09PSAtMSkgewogICAgICAgIC8vIGtlZXAgYnVmZmVyaW5nCiAgICAgICAgZGVidWckMSgnaGF2ZSBub3QgcmVjZWl2ZWQgZW5kIG9mIEhUVFAgaGVhZGVycyB5ZXQuLi4nKTsKICAgICAgICByZWFkKCk7CiAgICAgICAgcmV0dXJuOwogICAgICB9CgogICAgICBjb25zdCBoZWFkZXJQYXJ0cyA9IGJ1ZmZlcmVkLnNsaWNlKDAsIGVuZE9mSGVhZGVycykudG9TdHJpbmcoJ2FzY2lpJykuc3BsaXQoJ1xyXG4nKTsKICAgICAgY29uc3QgZmlyc3RMaW5lID0gaGVhZGVyUGFydHMuc2hpZnQoKTsKICAgICAgaWYgKCFmaXJzdExpbmUpIHsKICAgICAgICBzb2NrZXQuZGVzdHJveSgpOwogICAgICAgIHJldHVybiByZWplY3QobmV3IEVycm9yKCdObyBoZWFkZXIgcmVjZWl2ZWQgZnJvbSBwcm94eSBDT05ORUNUIHJlc3BvbnNlJykpOwogICAgICB9CiAgICAgIGNvbnN0IGZpcnN0TGluZVBhcnRzID0gZmlyc3RMaW5lLnNwbGl0KCcgJyk7CiAgICAgIGNvbnN0IHN0YXR1c0NvZGUgPSArZmlyc3RMaW5lUGFydHNbMV07CiAgICAgIGNvbnN0IHN0YXR1c1RleHQgPSBmaXJzdExpbmVQYXJ0cy5zbGljZSgyKS5qb2luKCcgJyk7CiAgICAgIGNvbnN0IGhlYWRlcnMgPSB7fTsKICAgICAgZm9yIChjb25zdCBoZWFkZXIgb2YgaGVhZGVyUGFydHMpIHsKICAgICAgICBpZiAoIWhlYWRlcikgY29udGludWU7CiAgICAgICAgY29uc3QgZmlyc3RDb2xvbiA9IGhlYWRlci5pbmRleE9mKCc6Jyk7CiAgICAgICAgaWYgKGZpcnN0Q29sb24gPT09IC0xKSB7CiAgICAgICAgICBzb2NrZXQuZGVzdHJveSgpOwogICAgICAgICAgcmV0dXJuIHJlamVjdChuZXcgRXJyb3IoYEludmFsaWQgaGVhZGVyIGZyb20gcHJveHkgQ09OTkVDVCByZXNwb25zZTogIiR7aGVhZGVyfSJgKSk7CiAgICAgICAgfQogICAgICAgIGNvbnN0IGtleSA9IGhlYWRlci5zbGljZSgwLCBmaXJzdENvbG9uKS50b0xvd2VyQ2FzZSgpOwogICAgICAgIGNvbnN0IHZhbHVlID0gaGVhZGVyLnNsaWNlKGZpcnN0Q29sb24gKyAxKS50cmltU3RhcnQoKTsKICAgICAgICBjb25zdCBjdXJyZW50ID0gaGVhZGVyc1trZXldOwogICAgICAgIGlmICh0eXBlb2YgY3VycmVudCA9PT0gJ3N0cmluZycpIHsKICAgICAgICAgIGhlYWRlcnNba2V5XSA9IFtjdXJyZW50LCB2YWx1ZV07CiAgICAgICAgfSBlbHNlIGlmIChBcnJheS5pc0FycmF5KGN1cnJlbnQpKSB7CiAgICAgICAgICBjdXJyZW50LnB1c2godmFsdWUpOwogICAgICAgIH0gZWxzZSB7CiAgICAgICAgICBoZWFkZXJzW2tleV0gPSB2YWx1ZTsKICAgICAgICB9CiAgICAgIH0KICAgICAgZGVidWckMSgnZ290IHByb3h5IHNlcnZlciByZXNwb25zZTogJW8gJW8nLCBmaXJzdExpbmUsIGhlYWRlcnMpOwogICAgICBjbGVhbnVwKCk7CiAgICAgIHJlc29sdmUoewogICAgICAgIGNvbm5lY3Q6IHsKICAgICAgICAgIHN0YXR1c0NvZGUsCiAgICAgICAgICBzdGF0dXNUZXh0LAogICAgICAgICAgaGVhZGVycywKICAgICAgICB9LAogICAgICAgIGJ1ZmZlcmVkLAogICAgICB9KTsKICAgIH0KCiAgICBzb2NrZXQub24oJ2Vycm9yJywgb25lcnJvcik7CiAgICBzb2NrZXQub24oJ2VuZCcsIG9uZW5kKTsKCiAgICByZWFkKCk7CiAgfSk7Cn0KCmZ1bmN0aW9uIF9udWxsaXNoQ29hbGVzY2UkMShsaHMsIHJoc0ZuKSB7IGlmIChsaHMgIT0gbnVsbCkgeyByZXR1cm4gbGhzOyB9IGVsc2UgeyByZXR1cm4gcmhzRm4oKTsgfSB9IGZ1bmN0aW9uIF9vcHRpb25hbENoYWluJDEob3BzKSB7IGxldCBsYXN0QWNjZXNzTEhTID0gdW5kZWZpbmVkOyBsZXQgdmFsdWUgPSBvcHNbMF07IGxldCBpID0gMTsgd2hpbGUgKGkgPCBvcHMubGVuZ3RoKSB7IGNvbnN0IG9wID0gb3BzW2ldOyBjb25zdCBmbiA9IG9wc1tpICsgMV07IGkgKz0gMjsgaWYgKChvcCA9PT0gJ29wdGlvbmFsQWNjZXNzJyB8fCBvcCA9PT0gJ29wdGlvbmFsQ2FsbCcpICYmIHZhbHVlID09IG51bGwpIHsgcmV0dXJuIHVuZGVmaW5lZDsgfSBpZiAob3AgPT09ICdhY2Nlc3MnIHx8IG9wID09PSAnb3B0aW9uYWxBY2Nlc3MnKSB7IGxhc3RBY2Nlc3NMSFMgPSB2YWx1ZTsgdmFsdWUgPSBmbih2YWx1ZSk7IH0gZWxzZSBpZiAob3AgPT09ICdjYWxsJyB8fCBvcCA9PT0gJ29wdGlvbmFsQ2FsbCcpIHsgdmFsdWUgPSBmbigoLi4uYXJncykgPT4gdmFsdWUuY2FsbChsYXN0QWNjZXNzTEhTLCAuLi5hcmdzKSk7IGxhc3RBY2Nlc3NMSFMgPSB1bmRlZmluZWQ7IH0gfSByZXR1cm4gdmFsdWU7IH0KCmZ1bmN0aW9uIGRlYnVnKC4uLmFyZ3MpIHsKICBsb2dnZXIubG9nKCdbaHR0cHMtcHJveHktYWdlbnRdJywgLi4uYXJncyk7Cn0KCi8qKgogKiBUaGUgYEh0dHBzUHJveHlBZ2VudGAgaW1wbGVtZW50cyBhbiBIVFRQIEFnZW50IHN1YmNsYXNzIHRoYXQgY29ubmVjdHMgdG8KICogdGhlIHNwZWNpZmllZCAiSFRUUChzKSBwcm94eSBzZXJ2ZXIiIGluIG9yZGVyIHRvIHByb3h5IEhUVFBTIHJlcXVlc3RzLgogKgogKiBPdXRnb2luZyBIVFRQIHJlcXVlc3RzIGFyZSBmaXJzdCB0dW5uZWxlZCB0aHJvdWdoIHRoZSBwcm94eSBzZXJ2ZXIgdXNpbmcgdGhlCiAqIGBDT05ORUNUYCBIVFRQIHJlcXVlc3QgbWV0aG9kIHRvIGVzdGFibGlzaCBhIGNvbm5lY3Rpb24gdG8gdGhlIHByb3h5IHNlcnZlciwKICogYW5kIHRoZW4gdGhlIHByb3h5IHNlcnZlciBjb25uZWN0cyB0byB0aGUgZGVzdGluYXRpb24gdGFyZ2V0IGFuZCBpc3N1ZXMgdGhlCiAqIEhUVFAgcmVxdWVzdCBmcm9tIHRoZSBwcm94eSBzZXJ2ZXIuCiAqCiAqIGBodHRwczpgIHJlcXVlc3RzIGhhdmUgdGhlaXIgc29ja2V0IGNvbm5lY3Rpb24gdXBncmFkZWQgdG8gVExTIG9uY2UKICogdGhlIGNvbm5lY3Rpb24gdG8gdGhlIHByb3h5IHNlcnZlciBoYXMgYmVlbiBlc3RhYmxpc2hlZC4KICovCmNsYXNzIEh0dHBzUHJveHlBZ2VudCBleHRlbmRzIEFnZW50IHsKICBzdGF0aWMgX19pbml0U3RhdGljKCkge3RoaXMucHJvdG9jb2xzID0gWydodHRwJywgJ2h0dHBzJ107IH0KCiAgY29uc3RydWN0b3IocHJveHksIG9wdHMpIHsKICAgIHN1cGVyKG9wdHMpOwogICAgdGhpcy5vcHRpb25zID0ge307CiAgICB0aGlzLnByb3h5ID0gdHlwZW9mIHByb3h5ID09PSAnc3RyaW5nJyA/IG5ldyBVUkwocHJveHkpIDogcHJveHk7CiAgICB0aGlzLnByb3h5SGVhZGVycyA9IF9udWxsaXNoQ29hbGVzY2UkMShfb3B0aW9uYWxDaGFpbiQxKFtvcHRzLCAnb3B0aW9uYWxBY2Nlc3MnLCBfMiA9PiBfMi5oZWFkZXJzXSksICgpID0+ICgge30pKTsKICAgIGRlYnVnKCdDcmVhdGluZyBuZXcgSHR0cHNQcm94eUFnZW50IGluc3RhbmNlOiAlbycsIHRoaXMucHJveHkuaHJlZik7CgogICAgLy8gVHJpbSBvZmYgdGhlIGJyYWNrZXRzIGZyb20gSVB2NiBhZGRyZXNzZXMKICAgIGNvbnN0IGhvc3QgPSAodGhpcy5wcm94eS5ob3N0bmFtZSB8fCB0aGlzLnByb3h5Lmhvc3QpLnJlcGxhY2UoL15cW3xcXSQvZywgJycpOwogICAgY29uc3QgcG9ydCA9IHRoaXMucHJveHkucG9ydCA/IHBhcnNlSW50KHRoaXMucHJveHkucG9ydCwgMTApIDogdGhpcy5wcm94eS5wcm90b2NvbCA9PT0gJ2h0dHBzOicgPyA0NDMgOiA4MDsKICAgIHRoaXMuY29ubmVjdE9wdHMgPSB7CiAgICAgIC8vIEF0dGVtcHQgdG8gbmVnb3RpYXRlIGh0dHAvMS4xIGZvciBwcm94eSBzZXJ2ZXJzIHRoYXQgc3VwcG9ydCBodHRwLzIKICAgICAgQUxQTlByb3RvY29sczogWydodHRwLzEuMSddLAogICAgICAuLi4ob3B0cyA/IG9taXQob3B0cywgJ2hlYWRlcnMnKSA6IG51bGwpLAogICAgICBob3N0LAogICAgICBwb3J0LAogICAgfTsKICB9CgogIC8qKgogICAqIENhbGxlZCB3aGVuIHRoZSBub2RlLWNvcmUgSFRUUCBjbGllbnQgbGlicmFyeSBpcyBjcmVhdGluZyBhCiAgICogbmV3IEhUVFAgcmVxdWVzdC4KICAgKi8KICBhc3luYyBjb25uZWN0KHJlcSwgb3B0cykgewogICAgY29uc3QgeyBwcm94eSB9ID0gdGhpczsKCiAgICBpZiAoIW9wdHMuaG9zdCkgewogICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdObyAiaG9zdCIgcHJvdmlkZWQnKTsKICAgIH0KCiAgICAvLyBDcmVhdGUgYSBzb2NrZXQgY29ubmVjdGlvbiB0byB0aGUgcHJveHkgc2VydmVyLgogICAgbGV0IHNvY2tldDsKICAgIGlmIChwcm94eS5wcm90b2NvbCA9PT0gJ2h0dHBzOicpIHsKICAgICAgZGVidWcoJ0NyZWF0aW5nIGB0bHMuU29ja2V0YDogJW8nLCB0aGlzLmNvbm5lY3RPcHRzKTsKICAgICAgY29uc3Qgc2VydmVybmFtZSA9IHRoaXMuY29ubmVjdE9wdHMuc2VydmVybmFtZSB8fCB0aGlzLmNvbm5lY3RPcHRzLmhvc3Q7CiAgICAgIHNvY2tldCA9IHRscy5jb25uZWN0KHsKICAgICAgICAuLi50aGlzLmNvbm5lY3RPcHRzLAogICAgICAgIHNlcnZlcm5hbWU6IHNlcnZlcm5hbWUgJiYgbmV0LmlzSVAoc2VydmVybmFtZSkgPyB1bmRlZmluZWQgOiBzZXJ2ZXJuYW1lLAogICAgICB9KTsKICAgIH0gZWxzZSB7CiAgICAgIGRlYnVnKCdDcmVhdGluZyBgbmV0LlNvY2tldGA6ICVvJywgdGhpcy5jb25uZWN0T3B0cyk7CiAgICAgIHNvY2tldCA9IG5ldC5jb25uZWN0KHRoaXMuY29ubmVjdE9wdHMpOwogICAgfQoKICAgIGNvbnN0IGhlYWRlcnMgPQogICAgICB0eXBlb2YgdGhpcy5wcm94eUhlYWRlcnMgPT09ICdmdW5jdGlvbicgPyB0aGlzLnByb3h5SGVhZGVycygpIDogeyAuLi50aGlzLnByb3h5SGVhZGVycyB9OwogICAgY29uc3QgaG9zdCA9IG5ldC5pc0lQdjYob3B0cy5ob3N0KSA/IGBbJHtvcHRzLmhvc3R9XWAgOiBvcHRzLmhvc3Q7CiAgICBsZXQgcGF5bG9hZCA9IGBDT05ORUNUICR7aG9zdH06JHtvcHRzLnBvcnR9IEhUVFAvMS4xXHJcbmA7CgogICAgLy8gSW5qZWN0IHRoZSBgUHJveHktQXV0aG9yaXphdGlvbmAgaGVhZGVyIGlmIG5lY2Vzc2FyeS4KICAgIGlmIChwcm94eS51c2VybmFtZSB8fCBwcm94eS5wYXNzd29yZCkgewogICAgICBjb25zdCBhdXRoID0gYCR7ZGVjb2RlVVJJQ29tcG9uZW50KHByb3h5LnVzZXJuYW1lKX06JHtkZWNvZGVVUklDb21wb25lbnQocHJveHkucGFzc3dvcmQpfWA7CiAgICAgIGhlYWRlcnNbJ1Byb3h5LUF1dGhvcml6YXRpb24nXSA9IGBCYXNpYyAke0J1ZmZlci5mcm9tKGF1dGgpLnRvU3RyaW5nKCdiYXNlNjQnKX1gOwogICAgfQoKICAgIGhlYWRlcnMuSG9zdCA9IGAke2hvc3R9OiR7b3B0cy5wb3J0fWA7CgogICAgaWYgKCFoZWFkZXJzWydQcm94eS1Db25uZWN0aW9uJ10pIHsKICAgICAgaGVhZGVyc1snUHJveHktQ29ubmVjdGlvbiddID0gdGhpcy5rZWVwQWxpdmUgPyAnS2VlcC1BbGl2ZScgOiAnY2xvc2UnOwogICAgfQogICAgZm9yIChjb25zdCBuYW1lIG9mIE9iamVjdC5rZXlzKGhlYWRlcnMpKSB7CiAgICAgIHBheWxvYWQgKz0gYCR7bmFtZX06ICR7aGVhZGVyc1tuYW1lXX1cclxuYDsKICAgIH0KCiAgICBjb25zdCBwcm94eVJlc3BvbnNlUHJvbWlzZSA9IHBhcnNlUHJveHlSZXNwb25zZShzb2NrZXQpOwoKICAgIHNvY2tldC53cml0ZShgJHtwYXlsb2FkfVxyXG5gKTsKCiAgICBjb25zdCB7IGNvbm5lY3QsIGJ1ZmZlcmVkIH0gPSBhd2FpdCBwcm94eVJlc3BvbnNlUHJvbWlzZTsKICAgIHJlcS5lbWl0KCdwcm94eUNvbm5lY3QnLCBjb25uZWN0KTsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvYmFuLXRzLWNvbW1lbnQKICAgIC8vIEB0cy1pZ25vcmUgTm90IEV2ZW50RW1pdHRlciBpbiBOb2RlIHR5cGVzCiAgICB0aGlzLmVtaXQoJ3Byb3h5Q29ubmVjdCcsIGNvbm5lY3QsIHJlcSk7CgogICAgaWYgKGNvbm5lY3Quc3RhdHVzQ29kZSA9PT0gMjAwKSB7CiAgICAgIHJlcS5vbmNlKCdzb2NrZXQnLCByZXN1bWUpOwoKICAgICAgaWYgKG9wdHMuc2VjdXJlRW5kcG9pbnQpIHsKICAgICAgICAvLyBUaGUgcHJveHkgaXMgY29ubmVjdGluZyB0byBhIFRMUyBzZXJ2ZXIsIHNvIHVwZ3JhZGUKICAgICAgICAvLyB0aGlzIHNvY2tldCBjb25uZWN0aW9uIHRvIGEgVExTIGNvbm5lY3Rpb24uCiAgICAgICAgZGVidWcoJ1VwZ3JhZGluZyBzb2NrZXQgY29ubmVjdGlvbiB0byBUTFMnKTsKICAgICAgICBjb25zdCBzZXJ2ZXJuYW1lID0gb3B0cy5zZXJ2ZXJuYW1lIHx8IG9wdHMuaG9zdDsKICAgICAgICByZXR1cm4gdGxzLmNvbm5lY3QoewogICAgICAgICAgLi4ub21pdChvcHRzLCAnaG9zdCcsICdwYXRoJywgJ3BvcnQnKSwKICAgICAgICAgIHNvY2tldCwKICAgICAgICAgIHNlcnZlcm5hbWU6IG5ldC5pc0lQKHNlcnZlcm5hbWUpID8gdW5kZWZpbmVkIDogc2VydmVybmFtZSwKICAgICAgICB9KTsKICAgICAgfQoKICAgICAgcmV0dXJuIHNvY2tldDsKICAgIH0KCiAgICAvLyBTb21lIG90aGVyIHN0YXR1cyBjb2RlIHRoYXQncyBub3QgMjAwLi4uIG5lZWQgdG8gcmUtcGxheSB0aGUgSFRUUAogICAgLy8gaGVhZGVyICJkYXRhIiBldmVudHMgb250byB0aGUgc29ja2V0IG9uY2UgdGhlIEhUVFAgbWFjaGluZXJ5IGlzCiAgICAvLyBhdHRhY2hlZCBzbyB0aGF0IHRoZSBub2RlIGNvcmUgYGh0dHBgIGNhbiBwYXJzZSBhbmQgaGFuZGxlIHRoZQogICAgLy8gZXJyb3Igc3RhdHVzIGNvZGUuCgogICAgLy8gQ2xvc2UgdGhlIG9yaWdpbmFsIHNvY2tldCwgYW5kIGEgbmV3ICJmYWtlIiBzb2NrZXQgaXMgcmV0dXJuZWQKICAgIC8vIGluc3RlYWQsIHNvIHRoYXQgdGhlIHByb3h5IGRvZXNuJ3QgZ2V0IHRoZSBIVFRQIHJlcXVlc3QKICAgIC8vIHdyaXR0ZW4gdG8gaXQgKHdoaWNoIG1heSBjb250YWluIGBBdXRob3JpemF0aW9uYCBoZWFkZXJzIG9yIG90aGVyCiAgICAvLyBzZW5zaXRpdmUgZGF0YSkuCiAgICAvLwogICAgLy8gU2VlOiBodHRwczovL2hhY2tlcm9uZS5jb20vcmVwb3J0cy81NDE1MDIKICAgIHNvY2tldC5kZXN0cm95KCk7CgogICAgY29uc3QgZmFrZVNvY2tldCA9IG5ldyBuZXQuU29ja2V0KHsgd3JpdGFibGU6IGZhbHNlIH0pOwogICAgZmFrZVNvY2tldC5yZWFkYWJsZSA9IHRydWU7CgogICAgLy8gTmVlZCB0byB3YWl0IGZvciB0aGUgInNvY2tldCIgZXZlbnQgdG8gcmUtcGxheSB0aGUgImRhdGEiIGV2ZW50cy4KICAgIHJlcS5vbmNlKCdzb2NrZXQnLCAocykgPT4gewogICAgICBkZWJ1ZygnUmVwbGF5aW5nIHByb3h5IGJ1ZmZlciBmb3IgZmFpbGVkIHJlcXVlc3QnKTsKICAgICAgLy8gUmVwbGF5IHRoZSAiYnVmZmVyZWQiIEJ1ZmZlciBvbnRvIHRoZSBmYWtlIGBzb2NrZXRgLCBzaW5jZSBhdAogICAgICAvLyB0aGlzIHBvaW50IHRoZSBIVFRQIG1vZHVsZSBtYWNoaW5lcnkgaGFzIGJlZW4gaG9va2VkIHVwIGZvcgogICAgICAvLyB0aGUgdXNlci4KICAgICAgcy5wdXNoKGJ1ZmZlcmVkKTsKICAgICAgcy5wdXNoKG51bGwpOwogICAgfSk7CgogICAgcmV0dXJuIGZha2VTb2NrZXQ7CiAgfQp9IEh0dHBzUHJveHlBZ2VudC5fX2luaXRTdGF0aWMoKTsKCmZ1bmN0aW9uIHJlc3VtZShzb2NrZXQpIHsKICBzb2NrZXQucmVzdW1lKCk7Cn0KCmZ1bmN0aW9uIG9taXQoCiAgb2JqLAogIC4uLmtleXMKKQoKIHsKICBjb25zdCByZXQgPSB7fQoKOwogIGxldCBrZXk7CiAgZm9yIChrZXkgaW4gb2JqKSB7CiAgICBpZiAoIWtleXMuaW5jbHVkZXMoa2V5KSkgewogICAgICByZXRba2V5XSA9IG9ialtrZXldOwogICAgfQogIH0KICByZXR1cm4gcmV0Owp9CgpmdW5jdGlvbiBfbnVsbGlzaENvYWxlc2NlKGxocywgcmhzRm4pIHsgaWYgKGxocyAhPSBudWxsKSB7IHJldHVybiBsaHM7IH0gZWxzZSB7IHJldHVybiByaHNGbigpOyB9IH0KLy8gRXN0aW1hdGVkIG1heGltdW0gc2l6ZSBmb3IgcmVhc29uYWJsZSBzdGFuZGFsb25lIGV2ZW50CmNvbnN0IEdaSVBfVEhSRVNIT0xEID0gMTAyNCAqIDMyOwoKLyoqCiAqIEdldHMgYSBzdHJlYW0gZnJvbSBhIFVpbnQ4QXJyYXkgb3Igc3RyaW5nCiAqIFJlYWRhYmxlLmZyb20gaXMgaWRlYWwgYnV0IHdhcyBhZGRlZCBpbiBub2RlLmpzIHYxMi4zLjAgYW5kIHYxMC4xNy4wCiAqLwpmdW5jdGlvbiBzdHJlYW1Gcm9tQm9keShib2R5KSB7CiAgcmV0dXJuIG5ldyBSZWFkYWJsZSh7CiAgICByZWFkKCkgewogICAgICB0aGlzLnB1c2goYm9keSk7CiAgICAgIHRoaXMucHVzaChudWxsKTsKICAgIH0sCiAgfSk7Cn0KCi8qKgogKiBDcmVhdGVzIGEgVHJhbnNwb3J0IHRoYXQgdXNlcyBuYXRpdmUgdGhlIG5hdGl2ZSAnaHR0cCcgYW5kICdodHRwcycgbW9kdWxlcyB0byBzZW5kIGV2ZW50cyB0byBTZW50cnkuCiAqLwpmdW5jdGlvbiBtYWtlTm9kZVRyYW5zcG9ydChvcHRpb25zKSB7CiAgbGV0IHVybFNlZ21lbnRzOwoKICB0cnkgewogICAgdXJsU2VnbWVudHMgPSBuZXcgVVJMKG9wdGlvbnMudXJsKTsKICB9IGNhdGNoIChlKSB7CiAgICBjb25zb2xlU2FuZGJveCgoKSA9PiB7CiAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1jb25zb2xlCiAgICAgIGNvbnNvbGUud2FybigKICAgICAgICAnW0BzZW50cnkvbm9kZV06IEludmFsaWQgZHNuIG9yIHR1bm5lbCBvcHRpb24sIHdpbGwgbm90IHNlbmQgYW55IGV2ZW50cy4gVGhlIHR1bm5lbCBvcHRpb24gbXVzdCBiZSBhIGZ1bGwgVVJMIHdoZW4gdXNlZC4nLAogICAgICApOwogICAgfSk7CiAgICByZXR1cm4gY3JlYXRlVHJhbnNwb3J0KG9wdGlvbnMsICgpID0+IFByb21pc2UucmVzb2x2ZSh7fSkpOwogIH0KCiAgY29uc3QgaXNIdHRwcyA9IHVybFNlZ21lbnRzLnByb3RvY29sID09PSAnaHR0cHM6JzsKCiAgLy8gUHJveHkgcHJpb3JpdGl6YXRpb246IGh0dHAgPT4gYG9wdGlvbnMucHJveHlgIHwgYHByb2Nlc3MuZW52Lmh0dHBfcHJveHlgCiAgLy8gUHJveHkgcHJpb3JpdGl6YXRpb246IGh0dHBzID0+IGBvcHRpb25zLnByb3h5YCB8IGBwcm9jZXNzLmVudi5odHRwc19wcm94eWAgfCBgcHJvY2Vzcy5lbnYuaHR0cF9wcm94eWAKICBjb25zdCBwcm94eSA9IGFwcGx5Tm9Qcm94eU9wdGlvbigKICAgIHVybFNlZ21lbnRzLAogICAgb3B0aW9ucy5wcm94eSB8fCAoaXNIdHRwcyA/IHByb2Nlc3MuZW52Lmh0dHBzX3Byb3h5IDogdW5kZWZpbmVkKSB8fCBwcm9jZXNzLmVudi5odHRwX3Byb3h5LAogICk7CgogIGNvbnN0IG5hdGl2ZUh0dHBNb2R1bGUgPSBpc0h0dHBzID8gaHR0cHMgOiBodHRwOwogIGNvbnN0IGtlZXBBbGl2ZSA9IG9wdGlvbnMua2VlcEFsaXZlID09PSB1bmRlZmluZWQgPyBmYWxzZSA6IG9wdGlvbnMua2VlcEFsaXZlOwoKICAvLyBUT0RPKHY3KTogRXZhbHVhdGUgaWYgd2UgY2FuIHNldCBrZWVwQWxpdmUgdG8gdHJ1ZS4gVGhpcyB3b3VsZCBpbnZvbHZlIHRlc3RpbmcgZm9yIG1lbW9yeSBsZWFrcyBpbiBvbGRlciBub2RlCiAgLy8gdmVyc2lvbnMoPj0gOCkgYXMgdGhleSBoYWQgbWVtb3J5IGxlYWtzIHdoZW4gdXNpbmcgaXQ6ICMyNTU1CiAgY29uc3QgYWdlbnQgPSBwcm94eQogICAgPyAobmV3IEh0dHBzUHJveHlBZ2VudChwcm94eSkgKQogICAgOiBuZXcgbmF0aXZlSHR0cE1vZHVsZS5BZ2VudCh7IGtlZXBBbGl2ZSwgbWF4U29ja2V0czogMzAsIHRpbWVvdXQ6IDIwMDAgfSk7CgogIGNvbnN0IHJlcXVlc3RFeGVjdXRvciA9IGNyZWF0ZVJlcXVlc3RFeGVjdXRvcihvcHRpb25zLCBfbnVsbGlzaENvYWxlc2NlKG9wdGlvbnMuaHR0cE1vZHVsZSwgKCkgPT4gKCBuYXRpdmVIdHRwTW9kdWxlKSksIGFnZW50KTsKICByZXR1cm4gY3JlYXRlVHJhbnNwb3J0KG9wdGlvbnMsIHJlcXVlc3RFeGVjdXRvcik7Cn0KCi8qKgogKiBIb25vcnMgdGhlIGBub19wcm94eWAgZW52IHZhcmlhYmxlIHdpdGggdGhlIGhpZ2hlc3QgcHJpb3JpdHkgdG8gYWxsb3cgZm9yIGhvc3RzIGV4Y2x1c2lvbi4KICoKICogQHBhcmFtIHRyYW5zcG9ydFVybCBUaGUgVVJMIHRoZSB0cmFuc3BvcnQgaW50ZW5kcyB0byBzZW5kIGV2ZW50cyB0by4KICogQHBhcmFtIHByb3h5IFRoZSBjbGllbnQgY29uZmlndXJlZCBwcm94eS4KICogQHJldHVybnMgQSBwcm94eSB0aGUgdHJhbnNwb3J0IHNob3VsZCB1c2UuCiAqLwpmdW5jdGlvbiBhcHBseU5vUHJveHlPcHRpb24odHJhbnNwb3J0VXJsU2VnbWVudHMsIHByb3h5KSB7CiAgY29uc3QgeyBub19wcm94eSB9ID0gcHJvY2Vzcy5lbnY7CgogIGNvbnN0IHVybElzRXhlbXB0RnJvbVByb3h5ID0KICAgIG5vX3Byb3h5ICYmCiAgICBub19wcm94eQogICAgICAuc3BsaXQoJywnKQogICAgICAuc29tZSgKICAgICAgICBleGVtcHRpb24gPT4gdHJhbnNwb3J0VXJsU2VnbWVudHMuaG9zdC5lbmRzV2l0aChleGVtcHRpb24pIHx8IHRyYW5zcG9ydFVybFNlZ21lbnRzLmhvc3RuYW1lLmVuZHNXaXRoKGV4ZW1wdGlvbiksCiAgICAgICk7CgogIGlmICh1cmxJc0V4ZW1wdEZyb21Qcm94eSkgewogICAgcmV0dXJuIHVuZGVmaW5lZDsKICB9IGVsc2UgewogICAgcmV0dXJuIHByb3h5OwogIH0KfQoKLyoqCiAqIENyZWF0ZXMgYSBSZXF1ZXN0RXhlY3V0b3IgdG8gYmUgdXNlZCB3aXRoIGBjcmVhdGVUcmFuc3BvcnRgLgogKi8KZnVuY3Rpb24gY3JlYXRlUmVxdWVzdEV4ZWN1dG9yKAogIG9wdGlvbnMsCiAgaHR0cE1vZHVsZSwKICBhZ2VudCwKKSB7CiAgY29uc3QgeyBob3N0bmFtZSwgcGF0aG5hbWUsIHBvcnQsIHByb3RvY29sLCBzZWFyY2ggfSA9IG5ldyBVUkwob3B0aW9ucy51cmwpOwogIHJldHVybiBmdW5jdGlvbiBtYWtlUmVxdWVzdChyZXF1ZXN0KSB7CiAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4gewogICAgICBsZXQgYm9keSA9IHN0cmVhbUZyb21Cb2R5KHJlcXVlc3QuYm9keSk7CgogICAgICBjb25zdCBoZWFkZXJzID0geyAuLi5vcHRpb25zLmhlYWRlcnMgfTsKCiAgICAgIGlmIChyZXF1ZXN0LmJvZHkubGVuZ3RoID4gR1pJUF9USFJFU0hPTEQpIHsKICAgICAgICBoZWFkZXJzWydjb250ZW50LWVuY29kaW5nJ10gPSAnZ3ppcCc7CiAgICAgICAgYm9keSA9IGJvZHkucGlwZShjcmVhdGVHemlwKCkpOwogICAgICB9CgogICAgICBjb25zdCByZXEgPSBodHRwTW9kdWxlLnJlcXVlc3QoCiAgICAgICAgewogICAgICAgICAgbWV0aG9kOiAnUE9TVCcsCiAgICAgICAgICBhZ2VudCwKICAgICAgICAgIGhlYWRlcnMsCiAgICAgICAgICBob3N0bmFtZSwKICAgICAgICAgIHBhdGg6IGAke3BhdGhuYW1lfSR7c2VhcmNofWAsCiAgICAgICAgICBwb3J0LAogICAgICAgICAgcHJvdG9jb2wsCiAgICAgICAgICBjYTogb3B0aW9ucy5jYUNlcnRzLAogICAgICAgIH0sCiAgICAgICAgcmVzID0+IHsKICAgICAgICAgIHJlcy5vbignZGF0YScsICgpID0+IHsKICAgICAgICAgICAgLy8gRHJhaW4gc29ja2V0CiAgICAgICAgICB9KTsKCiAgICAgICAgICByZXMub24oJ2VuZCcsICgpID0+IHsKICAgICAgICAgICAgLy8gRHJhaW4gc29ja2V0CiAgICAgICAgICB9KTsKCiAgICAgICAgICByZXMuc2V0RW5jb2RpbmcoJ3V0ZjgnKTsKCiAgICAgICAgICAvLyAiS2V5LXZhbHVlIHBhaXJzIG9mIGhlYWRlciBuYW1lcyBhbmQgdmFsdWVzLiBIZWFkZXIgbmFtZXMgYXJlIGxvd2VyLWNhc2VkLiIKICAgICAgICAgIC8vIGh0dHBzOi8vbm9kZWpzLm9yZy9hcGkvaHR0cC5odG1sI2h0dHBfbWVzc2FnZV9oZWFkZXJzCiAgICAgICAgICBjb25zdCByZXRyeUFmdGVySGVhZGVyID0gX251bGxpc2hDb2FsZXNjZShyZXMuaGVhZGVyc1sncmV0cnktYWZ0ZXInXSwgKCkgPT4gKCBudWxsKSk7CiAgICAgICAgICBjb25zdCByYXRlTGltaXRzSGVhZGVyID0gX251bGxpc2hDb2FsZXNjZShyZXMuaGVhZGVyc1sneC1zZW50cnktcmF0ZS1saW1pdHMnXSwgKCkgPT4gKCBudWxsKSk7CgogICAgICAgICAgcmVzb2x2ZSh7CiAgICAgICAgICAgIHN0YXR1c0NvZGU6IHJlcy5zdGF0dXNDb2RlLAogICAgICAgICAgICBoZWFkZXJzOiB7CiAgICAgICAgICAgICAgJ3JldHJ5LWFmdGVyJzogcmV0cnlBZnRlckhlYWRlciwKICAgICAgICAgICAgICAneC1zZW50cnktcmF0ZS1saW1pdHMnOiBBcnJheS5pc0FycmF5KHJhdGVMaW1pdHNIZWFkZXIpID8gcmF0ZUxpbWl0c0hlYWRlclswXSA6IHJhdGVMaW1pdHNIZWFkZXIsCiAgICAgICAgICAgIH0sCiAgICAgICAgICB9KTsKICAgICAgICB9LAogICAgICApOwoKICAgICAgcmVxLm9uKCdlcnJvcicsIHJlamVjdCk7CiAgICAgIGJvZHkucGlwZShyZXEpOwogICAgfSk7CiAgfTsKfQoKZnVuY3Rpb24gX29wdGlvbmFsQ2hhaW4ob3BzKSB7IGxldCBsYXN0QWNjZXNzTEhTID0gdW5kZWZpbmVkOyBsZXQgdmFsdWUgPSBvcHNbMF07IGxldCBpID0gMTsgd2hpbGUgKGkgPCBvcHMubGVuZ3RoKSB7IGNvbnN0IG9wID0gb3BzW2ldOyBjb25zdCBmbiA9IG9wc1tpICsgMV07IGkgKz0gMjsgaWYgKChvcCA9PT0gJ29wdGlvbmFsQWNjZXNzJyB8fCBvcCA9PT0gJ29wdGlvbmFsQ2FsbCcpICYmIHZhbHVlID09IG51bGwpIHsgcmV0dXJuIHVuZGVmaW5lZDsgfSBpZiAob3AgPT09ICdhY2Nlc3MnIHx8IG9wID09PSAnb3B0aW9uYWxBY2Nlc3MnKSB7IGxhc3RBY2Nlc3NMSFMgPSB2YWx1ZTsgdmFsdWUgPSBmbih2YWx1ZSk7IH0gZWxzZSBpZiAob3AgPT09ICdjYWxsJyB8fCBvcCA9PT0gJ29wdGlvbmFsQ2FsbCcpIHsgdmFsdWUgPSBmbigoLi4uYXJncykgPT4gdmFsdWUuY2FsbChsYXN0QWNjZXNzTEhTLCAuLi5hcmdzKSk7IGxhc3RBY2Nlc3NMSFMgPSB1bmRlZmluZWQ7IH0gfSByZXR1cm4gdmFsdWU7IH0KY29uc3Qgb3B0aW9ucyA9IHdvcmtlckRhdGE7CmxldCBzZXNzaW9uOwpsZXQgaGFzU2VudEFuckV2ZW50ID0gZmFsc2U7CgpmdW5jdGlvbiBsb2cobXNnKSB7CiAgaWYgKG9wdGlvbnMuZGVidWcpIHsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1jb25zb2xlCiAgICBjb25zb2xlLmxvZyhgW0FOUiBXb3JrZXJdICR7bXNnfWApOwogIH0KfQoKY29uc3QgdXJsID0gZ2V0RW52ZWxvcGVFbmRwb2ludFdpdGhVcmxFbmNvZGVkQXV0aChvcHRpb25zLmRzbik7CmNvbnN0IHRyYW5zcG9ydCA9IG1ha2VOb2RlVHJhbnNwb3J0KHsKICB1cmwsCiAgcmVjb3JkRHJvcHBlZEV2ZW50OiAoKSA9PiB7CiAgICAvLwogIH0sCn0pOwoKYXN5bmMgZnVuY3Rpb24gc2VuZEFibm9ybWFsU2Vzc2lvbigpIHsKICAvLyBvZiB3ZSBoYXZlIGFuIGV4aXN0aW5nIHNlc3Npb24gcGFzc2VkIGZyb20gdGhlIG1haW4gdGhyZWFkLCBzZW5kIGl0IGFzIGFibm9ybWFsCiAgaWYgKHNlc3Npb24pIHsKICAgIGxvZygnU2VuZGluZyBhYm5vcm1hbCBzZXNzaW9uJyk7CiAgICB1cGRhdGVTZXNzaW9uKHNlc3Npb24sIHsgc3RhdHVzOiAnYWJub3JtYWwnLCBhYm5vcm1hbF9tZWNoYW5pc206ICdhbnJfZm9yZWdyb3VuZCcgfSk7CgogICAgY29uc3QgZW52ZWxvcGUgPSBjcmVhdGVTZXNzaW9uRW52ZWxvcGUoc2Vzc2lvbiwgb3B0aW9ucy5kc24sIG9wdGlvbnMuc2RrTWV0YWRhdGEpOwogICAgLy8gTG9nIHRoZSBlbnZlbG9wZSBzbyB0byBhaWQgaW4gdGVzdGluZwogICAgbG9nKEpTT04uc3RyaW5naWZ5KGVudmVsb3BlKSk7CgogICAgYXdhaXQgdHJhbnNwb3J0LnNlbmQoZW52ZWxvcGUpOwoKICAgIHRyeSB7CiAgICAgIC8vIE5vdGlmeSB0aGUgbWFpbiBwcm9jZXNzIHRoYXQgdGhlIHNlc3Npb24gaGFzIGVuZGVkIHNvIHRoZSBzZXNzaW9uIGNhbiBiZSBjbGVhcmVkIGZyb20gdGhlIHNjb3BlCiAgICAgIF9vcHRpb25hbENoYWluKFtwYXJlbnRQb3J0LCAnb3B0aW9uYWxBY2Nlc3MnLCBfMiA9PiBfMi5wb3N0TWVzc2FnZSwgJ2NhbGwnLCBfMyA9PiBfMygnc2Vzc2lvbi1lbmRlZCcpXSk7CiAgICB9IGNhdGNoIChfKSB7CiAgICAgIC8vIGlnbm9yZQogICAgfQogIH0KfQoKbG9nKCdTdGFydGVkJyk7CgpmdW5jdGlvbiBwcmVwYXJlU3RhY2tGcmFtZXMoc3RhY2tGcmFtZXMpIHsKICBpZiAoIXN0YWNrRnJhbWVzKSB7CiAgICByZXR1cm4gdW5kZWZpbmVkOwogIH0KCiAgLy8gU3RyaXAgU2VudHJ5IGZyYW1lcyBhbmQgcmV2ZXJzZSB0aGUgc3RhY2sgZnJhbWVzIHNvIHRoZXkgYXJlIGluIHRoZSBjb3JyZWN0IG9yZGVyCiAgY29uc3Qgc3RyaXBwZWRGcmFtZXMgPSBzdHJpcFNlbnRyeUZyYW1lc0FuZFJldmVyc2Uoc3RhY2tGcmFtZXMpOwoKICAvLyBJZiB3ZSBoYXZlIGFuIGFwcCByb290IHBhdGgsIHJld3JpdGUgdGhlIGZpbGVuYW1lcyB0byBiZSByZWxhdGl2ZSB0byB0aGUgYXBwIHJvb3QKICBpZiAob3B0aW9ucy5hcHBSb290UGF0aCkgewogICAgZm9yIChjb25zdCBmcmFtZSBvZiBzdHJpcHBlZEZyYW1lcykgewogICAgICBpZiAoIWZyYW1lLmZpbGVuYW1lKSB7CiAgICAgICAgY29udGludWU7CiAgICAgIH0KCiAgICAgIGZyYW1lLmZpbGVuYW1lID0gbm9ybWFsaXplVXJsVG9CYXNlKGZyYW1lLmZpbGVuYW1lLCBvcHRpb25zLmFwcFJvb3RQYXRoKTsKICAgIH0KICB9CgogIHJldHVybiBzdHJpcHBlZEZyYW1lczsKfQoKZnVuY3Rpb24gYXBwbHlTY29wZVRvRXZlbnQoZXZlbnQsIHNjb3BlKSB7CiAgYXBwbHlTY29wZURhdGFUb0V2ZW50KGV2ZW50LCBzY29wZSk7CgogIGlmICghX29wdGlvbmFsQ2hhaW4oW2V2ZW50LCAnYWNjZXNzJywgXzQgPT4gXzQuY29udGV4dHMsICdvcHRpb25hbEFjY2VzcycsIF81ID0+IF81LnRyYWNlXSkpIHsKICAgIGNvbnN0IHsgdHJhY2VJZCwgc3BhbklkLCBwYXJlbnRTcGFuSWQgfSA9IHNjb3BlLnByb3BhZ2F0aW9uQ29udGV4dDsKICAgIGV2ZW50LmNvbnRleHRzID0gewogICAgICB0cmFjZTogewogICAgICAgIHRyYWNlX2lkOiB0cmFjZUlkLAogICAgICAgIHNwYW5faWQ6IHNwYW5JZCwKICAgICAgICBwYXJlbnRfc3Bhbl9pZDogcGFyZW50U3BhbklkLAogICAgICB9LAogICAgICAuLi5ldmVudC5jb250ZXh0cywKICAgIH07CiAgfQp9Cgphc3luYyBmdW5jdGlvbiBzZW5kQW5yRXZlbnQoZnJhbWVzLCBzY29wZSkgewogIGlmIChoYXNTZW50QW5yRXZlbnQpIHsKICAgIHJldHVybjsKICB9CgogIGhhc1NlbnRBbnJFdmVudCA9IHRydWU7CgogIGF3YWl0IHNlbmRBYm5vcm1hbFNlc3Npb24oKTsKCiAgbG9nKCdTZW5kaW5nIGV2ZW50Jyk7CgogIGNvbnN0IGV2ZW50ID0gewogICAgZXZlbnRfaWQ6IHV1aWQ0KCksCiAgICBjb250ZXh0czogb3B0aW9ucy5jb250ZXh0cywKICAgIHJlbGVhc2U6IG9wdGlvbnMucmVsZWFzZSwKICAgIGVudmlyb25tZW50OiBvcHRpb25zLmVudmlyb25tZW50LAogICAgZGlzdDogb3B0aW9ucy5kaXN0LAogICAgcGxhdGZvcm06ICdub2RlJywKICAgIGxldmVsOiAnZXJyb3InLAogICAgZXhjZXB0aW9uOiB7CiAgICAgIHZhbHVlczogWwogICAgICAgIHsKICAgICAgICAgIHR5cGU6ICdBcHBsaWNhdGlvbk5vdFJlc3BvbmRpbmcnLAogICAgICAgICAgdmFsdWU6IGBBcHBsaWNhdGlvbiBOb3QgUmVzcG9uZGluZyBmb3IgYXQgbGVhc3QgJHtvcHRpb25zLmFuclRocmVzaG9sZH0gbXNgLAogICAgICAgICAgc3RhY2t0cmFjZTogeyBmcmFtZXM6IHByZXBhcmVTdGFja0ZyYW1lcyhmcmFtZXMpIH0sCiAgICAgICAgICAvLyBUaGlzIGVuc3VyZXMgdGhlIFVJIGRvZXNuJ3Qgc2F5ICdDcmFzaGVkIGluJyBmb3IgdGhlIHN0YWNrIHRyYWNlCiAgICAgICAgICBtZWNoYW5pc206IHsgdHlwZTogJ0FOUicgfSwKICAgICAgICB9LAogICAgICBdLAogICAgfSwKICAgIHRhZ3M6IG9wdGlvbnMuc3RhdGljVGFncywKICB9OwoKICBpZiAoc2NvcGUpIHsKICAgIGFwcGx5U2NvcGVUb0V2ZW50KGV2ZW50LCBzY29wZSk7CiAgfQoKICBjb25zdCBlbnZlbG9wZSA9IGNyZWF0ZUV2ZW50RW52ZWxvcGUoZXZlbnQsIG9wdGlvbnMuZHNuLCBvcHRpb25zLnNka01ldGFkYXRhKTsKICAvLyBMb2cgdGhlIGVudmVsb3BlIHRvIGFpZCBpbiB0ZXN0aW5nCiAgbG9nKEpTT04uc3RyaW5naWZ5KGVudmVsb3BlKSk7CgogIGF3YWl0IHRyYW5zcG9ydC5zZW5kKGVudmVsb3BlKTsKICBhd2FpdCB0cmFuc3BvcnQuZmx1c2goMjAwMCk7CgogIC8vIERlbGF5IGZvciA1IHNlY29uZHMgc28gdGhhdCBzdGRpbyBjYW4gZmx1c2ggaW4gdGhlIG1haW4gZXZlbnQgbG9vcCBldmVyIHJlc3RhcnRzLgogIC8vIFRoaXMgaXMgbWFpbmx5IGZvciB0aGUgYmVuZWZpdCBvZiBsb2dnaW5nL2RlYnVnZ2luZyBpc3N1ZXMuCiAgc2V0VGltZW91dCgoKSA9PiB7CiAgICBwcm9jZXNzLmV4aXQoMCk7CiAgfSwgNTAwMCk7Cn0KCmxldCBkZWJ1Z2dlclBhdXNlOwoKaWYgKG9wdGlvbnMuY2FwdHVyZVN0YWNrVHJhY2UpIHsKICBsb2coJ0Nvbm5lY3RpbmcgdG8gZGVidWdnZXInKTsKCiAgY29uc3Qgc2Vzc2lvbiA9IG5ldyBTZXNzaW9uKCkgOwogIHNlc3Npb24uY29ubmVjdFRvTWFpblRocmVhZCgpOwoKICBsb2coJ0Nvbm5lY3RlZCB0byBkZWJ1Z2dlcicpOwoKICAvLyBDb2xsZWN0IHNjcmlwdElkIC0+IHVybCBtYXAgc28gd2UgY2FuIGxvb2sgdXAgdGhlIGZpbGVuYW1lcyBsYXRlcgogIGNvbnN0IHNjcmlwdHMgPSBuZXcgTWFwKCk7CgogIHNlc3Npb24ub24oJ0RlYnVnZ2VyLnNjcmlwdFBhcnNlZCcsIGV2ZW50ID0+IHsKICAgIHNjcmlwdHMuc2V0KGV2ZW50LnBhcmFtcy5zY3JpcHRJZCwgZXZlbnQucGFyYW1zLnVybCk7CiAgfSk7CgogIHNlc3Npb24ub24oJ0RlYnVnZ2VyLnBhdXNlZCcsIGV2ZW50ID0+IHsKICAgIGlmIChldmVudC5wYXJhbXMucmVhc29uICE9PSAnb3RoZXInKSB7CiAgICAgIHJldHVybjsKICAgIH0KCiAgICB0cnkgewogICAgICBsb2coJ0RlYnVnZ2VyIHBhdXNlZCcpOwoKICAgICAgLy8gY29weSB0aGUgZnJhbWVzCiAgICAgIGNvbnN0IGNhbGxGcmFtZXMgPSBbLi4uZXZlbnQucGFyYW1zLmNhbGxGcmFtZXNdOwoKICAgICAgY29uc3QgZ2V0TW9kdWxlTmFtZSA9IG9wdGlvbnMuYXBwUm9vdFBhdGggPyBjcmVhdGVHZXRNb2R1bGVGcm9tRmlsZW5hbWUob3B0aW9ucy5hcHBSb290UGF0aCkgOiAoKSA9PiB1bmRlZmluZWQ7CiAgICAgIGNvbnN0IHN0YWNrRnJhbWVzID0gY2FsbEZyYW1lcy5tYXAoZnJhbWUgPT4KICAgICAgICBjYWxsRnJhbWVUb1N0YWNrRnJhbWUoZnJhbWUsIHNjcmlwdHMuZ2V0KGZyYW1lLmxvY2F0aW9uLnNjcmlwdElkKSwgZ2V0TW9kdWxlTmFtZSksCiAgICAgICk7CgogICAgICAvLyBFdmFsdWF0ZSBhIHNjcmlwdCBpbiB0aGUgY3VycmVudGx5IHBhdXNlZCBjb250ZXh0CiAgICAgIHNlc3Npb24ucG9zdCgKICAgICAgICAnUnVudGltZS5ldmFsdWF0ZScsCiAgICAgICAgewogICAgICAgICAgLy8gR3JhYiB0aGUgdHJhY2UgY29udGV4dCBmcm9tIHRoZSBjdXJyZW50IHNjb3BlCiAgICAgICAgICBleHByZXNzaW9uOiAnZ2xvYmFsLl9fU0VOVFJZX0dFVF9TQ09QRVNfXygpOycsCiAgICAgICAgICAvLyBEb24ndCByZS10cmlnZ2VyIHRoZSBkZWJ1Z2dlciBpZiB0aGlzIGNhdXNlcyBhbiBlcnJvcgogICAgICAgICAgc2lsZW50OiB0cnVlLAogICAgICAgICAgLy8gU2VyaWFsaXplIHRoZSByZXN1bHQgdG8ganNvbiBvdGhlcndpc2Ugb25seSBwcmltaXRpdmVzIGFyZSBzdXBwb3J0ZWQKICAgICAgICAgIHJldHVybkJ5VmFsdWU6IHRydWUsCiAgICAgICAgfSwKICAgICAgICAoZXJyLCBwYXJhbSkgPT4gewogICAgICAgICAgaWYgKGVycikgewogICAgICAgICAgICBsb2coYEVycm9yIGV4ZWN1dGluZyBzY3JpcHQ6ICcke2Vyci5tZXNzYWdlfSdgKTsKICAgICAgICAgIH0KCiAgICAgICAgICBjb25zdCBzY29wZXMgPSBwYXJhbSAmJiBwYXJhbS5yZXN1bHQgPyAocGFyYW0ucmVzdWx0LnZhbHVlICkgOiB1bmRlZmluZWQ7CgogICAgICAgICAgc2Vzc2lvbi5wb3N0KCdEZWJ1Z2dlci5yZXN1bWUnKTsKICAgICAgICAgIHNlc3Npb24ucG9zdCgnRGVidWdnZXIuZGlzYWJsZScpOwoKICAgICAgICAgIHNlbmRBbnJFdmVudChzdGFja0ZyYW1lcywgc2NvcGVzKS50aGVuKG51bGwsICgpID0+IHsKICAgICAgICAgICAgbG9nKCdTZW5kaW5nIEFOUiBldmVudCBmYWlsZWQuJyk7CiAgICAgICAgICB9KTsKICAgICAgICB9LAogICAgICApOwogICAgfSBjYXRjaCAoZSkgewogICAgICBzZXNzaW9uLnBvc3QoJ0RlYnVnZ2VyLnJlc3VtZScpOwogICAgICBzZXNzaW9uLnBvc3QoJ0RlYnVnZ2VyLmRpc2FibGUnKTsKICAgICAgdGhyb3cgZTsKICAgIH0KICB9KTsKCiAgZGVidWdnZXJQYXVzZSA9ICgpID0+IHsKICAgIHRyeSB7CiAgICAgIHNlc3Npb24ucG9zdCgnRGVidWdnZXIuZW5hYmxlJywgKCkgPT4gewogICAgICAgIHNlc3Npb24ucG9zdCgnRGVidWdnZXIucGF1c2UnKTsKICAgICAgfSk7CiAgICB9IGNhdGNoIChfKSB7CiAgICAgIC8vCiAgICB9CiAgfTsKfQoKZnVuY3Rpb24gY3JlYXRlSHJUaW1lcigpIHsKICAvLyBUT0RPICh2OCk6IFdlIGNhbiB1c2UgcHJvY2Vzcy5ocnRpbWUuYmlnaW50KCkgYWZ0ZXIgd2UgZHJvcCBub2RlIHY4CiAgbGV0IGxhc3RQb2xsID0gcHJvY2Vzcy5ocnRpbWUoKTsKCiAgcmV0dXJuIHsKICAgIGdldFRpbWVNczogKCkgPT4gewogICAgICBjb25zdCBbc2Vjb25kcywgbmFub1NlY29uZHNdID0gcHJvY2Vzcy5ocnRpbWUobGFzdFBvbGwpOwogICAgICByZXR1cm4gTWF0aC5mbG9vcihzZWNvbmRzICogMWUzICsgbmFub1NlY29uZHMgLyAxZTYpOwogICAgfSwKICAgIHJlc2V0OiAoKSA9PiB7CiAgICAgIGxhc3RQb2xsID0gcHJvY2Vzcy5ocnRpbWUoKTsKICAgIH0sCiAgfTsKfQoKZnVuY3Rpb24gd2F0Y2hkb2dUaW1lb3V0KCkgewogIGxvZygnV2F0Y2hkb2cgdGltZW91dCcpOwoKICBpZiAoZGVidWdnZXJQYXVzZSkgewogICAgbG9nKCdQYXVzaW5nIGRlYnVnZ2VyIHRvIGNhcHR1cmUgc3RhY2sgdHJhY2UnKTsKICAgIGRlYnVnZ2VyUGF1c2UoKTsKICB9IGVsc2UgewogICAgbG9nKCdDYXB0dXJpbmcgZXZlbnQgd2l0aG91dCBhIHN0YWNrIHRyYWNlJyk7CiAgICBzZW5kQW5yRXZlbnQoKS50aGVuKG51bGwsICgpID0+IHsKICAgICAgbG9nKCdTZW5kaW5nIEFOUiBldmVudCBmYWlsZWQgb24gd2F0Y2hkb2cgdGltZW91dC4nKTsKICAgIH0pOwogIH0KfQoKY29uc3QgeyBwb2xsIH0gPSB3YXRjaGRvZ1RpbWVyKGNyZWF0ZUhyVGltZXIsIG9wdGlvbnMucG9sbEludGVydmFsLCBvcHRpb25zLmFuclRocmVzaG9sZCwgd2F0Y2hkb2dUaW1lb3V0KTsKCl9vcHRpb25hbENoYWluKFtwYXJlbnRQb3J0LCAnb3B0aW9uYWxBY2Nlc3MnLCBfNiA9PiBfNi5vbiwgJ2NhbGwnLCBfNyA9PiBfNygnbWVzc2FnZScsIChtc2cpID0+IHsKICBpZiAobXNnLnNlc3Npb24pIHsKICAgIHNlc3Npb24gPSBtYWtlU2Vzc2lvbihtc2cuc2Vzc2lvbik7CiAgfQoKICBwb2xsKCk7Cn0pXSk7"
});
var dX1 = E((Uc0, wc0) => {
    var {
        _optionalChain: Mw9,
        _optionalChainDelete: Hc0
    } = EA();
    Object.defineProperty(Uc0, "__esModule", {
        value: !0
    });
    var Rw9 = W1("url"),
        qO = jQ(),
        mX1 = EA(),
        cl1 = gf(),
        Ow9 = Cc0(),
        Tw9 = 50,
        Pw9 = 5000;

    function ll1(A, ...B) {
        mX1.logger.log(`[ANR] ${A}`, ...B)
    }

    function Sw9() {
        return mX1.GLOBAL_OBJ
    }

    function jw9() {
        let A = qO.getGlobalScope().getScopeData();
        return qO.mergeScopeData(A, qO.getIsolationScope().getScopeData()), qO.mergeScopeData(A, qO.getCurrentScope().getScopeData()), A.attachments = [], A.eventProcessors = [], A
    }

    function yw9() {
        return mX1.dynamicRequire(wc0, "worker_threads")
    }
    async function kw9(A) {
        let B = {
                message: "ANR"
            },
            Q = {};
        for (let Z of A.getEventProcessors()) {
            if (B === null) break;
            B = await Z(B, Q)
        }
        return Mw9([B, "optionalAccess", (Z) => Z.contexts]) || {}
    }
    var zc0 = "Anr",
        _w9 = (A = {}) => {
            if (cl1.NODE_VERSION.major < 16 || cl1.NODE_VERSION.major === 16 && cl1.NODE_VERSION.minor < 17) throw new Error("ANR detection requires Node 16.17.0 or later");
            let B, Q, Z = Sw9();
            return Z.__SENTRY_GET_SCOPES__ = jw9, {
                name: zc0,
                setupOnce() {},
                startWorker: () => {
                    if (B) return;
                    if (Q) B = vw9(Q, A)
                },
                stopWorker: () => {
                    if (B) B.then((D) => {
                        D(), B = void 0
                    })
                },
                setup(D) {
                    Q = D, setImmediate(() => this.startWorker())
                }
            }
        },
        Ec0 = qO.defineIntegration(_w9),
        xw9 = qO.convertIntegrationFnToClass(zc0, Ec0);
    async function vw9(A, B) {
        let Q = A.getDsn();
        if (!Q) return () => {};
        let Z = await kw9(A);
        Hc0([Z, "access", (J) => J.app, "optionalAccess", (J) => delete J.app_memory]), Hc0([Z, "access", (J) => J.device, "optionalAccess", (J) => delete J.free_memory]);
        let D = A.getOptions(),
            G = A.getSdkMetadata() || {};
        if (G.sdk) G.sdk.integrations = D.integrations.map((J) => J.name);
        let F = {
            debug: mX1.logger.isEnabled(),
            dsn: Q,
            environment: D.environment || "production",
            release: D.release,
            dist: D.dist,
            sdkMetadata: G,
            appRootPath: B.appRootPath,
            pollInterval: B.pollInterval || Tw9,
            anrThreshold: B.anrThreshold || Pw9,
            captureStackTrace: !!B.captureStackTrace,
            staticTags: B.staticTags || {},
            contexts: Z
        };
        if (F.captureStackTrace) {
            let J = W1("inspector");
            if (!J.url()) J.open(0)
        }
        let {
            Worker: I
        } = yw9(), Y = new I(new Rw9.URL(`data:application/javascript;base64,${Ow9.base64WorkerScript}`), {
            workerData: F
        });
        process.on("exit", () => {
            Y.terminate()
        });
        let W = setInterval(() => {
            try {
                let J = qO.getCurrentScope().getSession(),
                    X = J ? {
                        ...J,
                        toJSON: void 0
                    } : void 0;
                Y.postMessage({
                    session: X
                })
            } catch (J) {}
        }, F.pollInterval);
        return W.unref(), Y.on("message", (J) => {
            if (J === "session-ended") ll1("ANR event sent from ANR worker. Clearing session in this thread."), qO.getCurrentScope().setSession(void 0)
        }), Y.once("error", (J) => {
            clearInterval(W), ll1("ANR worker error", J)
        }), Y.once("exit", (J) => {
            clearInterval(W), ll1("ANR worker exit", J)
        }), Y.unref(), () => {
            Y.terminate(), clearInterval(W)
        }
    }
    Uc0.Anr = xw9;
    Uc0.anrIntegration = Ec0
});
var qc0 = E(($c0) => {
    Object.defineProperty($c0, "__esModule", {
        value: !0
    });
    var hw9 = jQ(),
        gw9 = dX1();

    function uw9(A) {
        let B = hw9.getClient();
        return new gw9.Anr(A).setup(B), Promise.resolve()
    }
    $c0.enableAnrDetection = uw9
});
var pl1 = E((Mc0) => {
    var {
        _optionalChain: Nc0
    } = EA();
    Object.defineProperty(Mc0, "__esModule", {
        value: !0
    });
    var rl = jQ(),
        Lc0 = EA();

    function dw9(A = {}) {
        return function({
            path: B,
            type: Q,
            next: Z,
            rawInput: D
        }) {
            let G = Nc0([rl.getClient, "call", (W) => W(), "optionalAccess", (W) => W.getOptions, "call", (W) => W()]),
                F = rl.getCurrentScope().getTransaction();
            if (F) {
                F.updateName(`trpc/${B}`), F.setAttribute(rl.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, "route"), F.op = "rpc.server";
                let W = {
                    procedure_type: Q
                };
                if (A.attachRpcInput !== void 0 ? A.attachRpcInput : Nc0([G, "optionalAccess", (J) => J.sendDefaultPii])) W.input = Lc0.normalize(D);
                F.setContext("trpc", W)
            }

            function I(W) {
                if (!W.ok) rl.captureException(W.error, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                })
            }
            let Y;
            try {
                Y = Z()
            } catch (W) {
                throw rl.captureException(W, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                }), W
            }
            if (Lc0.isThenable(Y)) Promise.resolve(Y).then((W) => {
                I(W)
            }, (W) => {
                rl.captureException(W, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                })
            });
            else I(Y);
            return Y
        }
    }
    Mc0.trpcMiddleware = dw9
});
var Tc0 = E((Oc0) => {
    Object.defineProperty(Oc0, "__esModule", {
        value: !0
    });
    var Rc0 = EA();

    function lw9(A, B) {
        return Rc0.extractRequestData(A, {
            include: B
        })
    }

    function pw9(A, B, Q = {}) {
        return Rc0.addRequestDataToEvent(A, B, {
            include: Q
        })
    }
    Oc0.extractRequestData = lw9;
    Oc0.parseRequest = pw9
});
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
var gc0 = E((hc0) => {
    Object.defineProperty(hc0, "__esModule", {
        value: !0
    });
    var E$9 = LX1(),
        U$9 = TX1(),
        w$9 = xX1(),
        $$9 = bX1(),
        q$9 = yX1(),
        N$9 = OX1(),
        L$9 = MX1(),
        M$9 = jQ(),
        R$9 = jX1(),
        O$9 = gX1(),
        T$9 = fX1(),
        P$9 = dX1(),
        S$9 = il1();
    hc0.Console = E$9.Console;
    hc0.Http = U$9.Http;
    hc0.OnUncaughtException = w$9.OnUncaughtException;
    hc0.OnUnhandledRejection = $$9.OnUnhandledRejection;
    hc0.Modules = q$9.Modules;
    hc0.ContextLines = N$9.ContextLines;
    hc0.Context = L$9.Context;
    hc0.RequestData = M$9.RequestData;
    hc0.LocalVariables = R$9.LocalVariables;
    hc0.Undici = O$9.Undici;
    hc0.Spotlight = T$9.Spotlight;
    hc0.Anr = P$9.Anr;
    hc0.Hapi = S$9.Hapi
});
var mc0 = E((uc0) => {
    Object.defineProperty(uc0, "__esModule", {
        value: !0
    });
    var pf = Ml1();
    uc0.Apollo = pf.Apollo;
    uc0.Express = pf.Express;
    uc0.GraphQL = pf.GraphQL;
    uc0.Mongo = pf.Mongo;
    uc0.Mysql = pf.Mysql;
    uc0.Postgres = pf.Postgres;
    uc0.Prisma = pf.Prisma
});
var pc0 = E((lc0) => {
    Object.defineProperty(lc0, "__esModule", {
        value: !0
    });
    var nf = jQ(),
        af = EA(),
        dc0 = "CaptureConsole",
        r$9 = (A = {}) => {
            let B = A.levels || af.CONSOLE_LEVELS;
            return {
                name: dc0,
                setupOnce() {},
                setup(Q) {
                    if (!("console" in af.GLOBAL_OBJ)) return;
                    af.addConsoleInstrumentationHandler(({
                        args: Z,
                        level: D
                    }) => {
                        if (nf.getClient() !== Q || !B.includes(D)) return;
                        t$9(Z, D)
                    })
                }
            }
        },
        cc0 = nf.defineIntegration(r$9),
        o$9 = nf.convertIntegrationFnToClass(dc0, cc0);

    function t$9(A, B) {
        let Q = {
            level: af.severityLevelFromString(B),
            extra: {
                arguments: A
            }
        };
        nf.withScope((Z) => {
            if (Z.addEventProcessor((F) => {
                    return F.logger = "console", af.addExceptionMechanism(F, {
                        handled: !1,
                        type: "console"
                    }), F
                }), B === "assert" && A[0] === !1) {
                let F = `Assertion failed: ${af.safeJoin(A.slice(1)," ")||"console.assert"}`;
                Z.setExtra("arguments", A.slice(1)), nf.captureMessage(F, Q);
                return
            }
            let D = A.find((F) => F instanceof Error);
            if (B === "error" && D) {
                nf.captureException(D, Q);
                return
            }
            let G = af.safeJoin(A, " ");
            nf.captureMessage(G, Q)
        })
    }
    lc0.CaptureConsole = o$9;
    lc0.captureConsoleIntegration = cc0
});
var rc0 = E((sc0) => {
    Object.defineProperty(sc0, "__esModule", {
        value: !0
    });
    var ic0 = jQ(),
        Bq9 = EA(),
        nc0 = "Debug",
        Qq9 = (A = {}) => {
            let B = {
                debugger: !1,
                stringify: !1,
                ...A
            };
            return {
                name: nc0,
                setupOnce() {},
                setup(Q) {
                    if (!Q.on) return;
                    Q.on("beforeSendEvent", (Z, D) => {
                        if (B.debugger) debugger;
                        Bq9.consoleSandbox(() => {
                            if (B.stringify) {
                                if (console.log(JSON.stringify(Z, null, 2)), D && Object.keys(D).length) console.log(JSON.stringify(D, null, 2))
                            } else if (console.log(Z), D && Object.keys(D).length) console.log(D)
                        })
                    })
                }
            }
        },
        ac0 = ic0.defineIntegration(Qq9),
        Zq9 = ic0.convertIntegrationFnToClass(nc0, ac0);
    sc0.Debug = Zq9;
    sc0.debugIntegration = ac0
});
var KB1 = E((oc0) => {
    Object.defineProperty(oc0, "__esModule", {
        value: !0
    });
    var Fq9 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
    oc0.DEBUG_BUILD = Fq9
});
var Il0 = E((Fl0) => {
    Object.defineProperty(Fl0, "__esModule", {
        value: !0
    });
    var Al0 = jQ(),
        Yq9 = EA(),
        Wq9 = KB1(),
        Bl0 = "Dedupe",
        Jq9 = () => {
            let A;
            return {
                name: Bl0,
                setupOnce() {},
                processEvent(B) {
                    if (B.type) return B;
                    try {
                        if (Zl0(B, A)) return Wq9.DEBUG_BUILD && Yq9.logger.warn("Event dropped due to being a duplicate of previously captured event."), null
                    } catch (Q) {}
                    return A = B
                }
            }
        },
        Ql0 = Al0.defineIntegration(Jq9),
        Xq9 = Al0.convertIntegrationFnToClass(Bl0, Ql0);

    function Zl0(A, B) {
        if (!B) return !1;
        if (Vq9(A, B)) return !0;
        if (Kq9(A, B)) return !0;
        return !1
    }

    function Vq9(A, B) {
        let Q = A.message,
            Z = B.message;
        if (!Q && !Z) return !1;
        if (Q && !Z || !Q && Z) return !1;
        if (Q !== Z) return !1;
        if (!Gl0(A, B)) return !1;
        if (!Dl0(A, B)) return !1;
        return !0
    }

    function Kq9(A, B) {
        let Q = tc0(B),
            Z = tc0(A);
        if (!Q || !Z) return !1;
        if (Q.type !== Z.type || Q.value !== Z.value) return !1;
        if (!Gl0(A, B)) return !1;
        if (!Dl0(A, B)) return !1;
        return !0
    }

    function Dl0(A, B) {
        let Q = ec0(A),
            Z = ec0(B);
        if (!Q && !Z) return !0;
        if (Q && !Z || !Q && Z) return !1;
        if (Q = Q, Z = Z, Z.length !== Q.length) return !1;
        for (let D = 0; D < Z.length; D++) {
            let G = Z[D],
                F = Q[D];
            if (G.filename !== F.filename || G.lineno !== F.lineno || G.colno !== F.colno || G.function !== F.function) return !1
        }
        return !0
    }

    function Gl0(A, B) {
        let Q = A.fingerprint,
            Z = B.fingerprint;
        if (!Q && !Z) return !0;
        if (Q && !Z || !Q && Z) return !1;
        Q = Q, Z = Z;
        try {
            return Q.join("") === Z.join("")
        } catch (D) {
            return !1
        }
    }

    function tc0(A) {
        return A.exception && A.exception.values && A.exception.values[0]
    }

    function ec0(A) {
        let B = A.exception;
        if (B) try {
            return B.values[0].stacktrace.frames
        } catch (Q) {
            return
        }
        return
    }
    Fl0.Dedupe = Xq9;
    Fl0._shouldDropEvent = Zl0;
    Fl0.dedupeIntegration = Ql0
});
var Vl0 = E((Xl0) => {
    Object.defineProperty(Xl0, "__esModule", {
        value: !0
    });
    var Yl0 = jQ(),
        By = EA(),
        Eq9 = KB1(),
        Wl0 = "ExtraErrorData",
        Uq9 = (A = {}) => {
            let B = A.depth || 3,
                Q = A.captureErrorCause || !1;
            return {
                name: Wl0,
                setupOnce() {},
                processEvent(Z, D) {
                    return $q9(Z, D, B, Q)
                }
            }
        },
        Jl0 = Yl0.defineIntegration(Uq9),
        wq9 = Yl0.convertIntegrationFnToClass(Wl0, Jl0);

    function $q9(A, B = {}, Q, Z) {
        if (!B.originalException || !By.isError(B.originalException)) return A;
        let D = B.originalException.name || B.originalException.constructor.name,
            G = qq9(B.originalException, Z);
        if (G) {
            let F = {
                    ...A.contexts
                },
                I = By.normalize(G, Q);
            if (By.isPlainObject(I)) By.addNonEnumerableProperty(I, "__sentry_skip_normalization__", !0), F[D] = I;
            return {
                ...A,
                contexts: F
            }
        }
        return A
    }

    function qq9(A, B) {
        try {
            let Q = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
                Z = {};
            for (let D of Object.keys(A)) {
                if (Q.indexOf(D) !== -1) continue;
                let G = A[D];
                Z[D] = By.isError(G) ? G.toString() : G
            }
            if (B && A.cause !== void 0) Z.cause = By.isError(A.cause) ? A.cause.toString() : A.cause;
            if (typeof A.toJSON === "function") {
                let D = A.toJSON();
                for (let G of Object.keys(D)) {
                    let F = D[G];
                    Z[G] = By.isError(F) ? F.toString() : F
                }
            }
            return Z
        } catch (Q) {
            Eq9.DEBUG_BUILD && By.logger.error("Unable to extract extra data from the Error object:", Q)
        }
        return null
    }
    Xl0.ExtraErrorData = wq9;
    Xl0.extraErrorDataIntegration = Jl0
});
var Cl0 = E((Kl0, nl1) => {
    /*!
        localForage -- Offline Storage, Improved
        Version 1.10.0
        https://localforage.github.io/localForage
        (c) 2013-2017 Mozilla, Apache License 2.0
    */
    (function(A) {
        if (typeof Kl0 === "object" && typeof nl1 !== "undefined") nl1.exports = A();
        else if (typeof define === "function" && define.amd) define([], A);
        else {
            var B;
            if (typeof window !== "undefined") B = window;
            else if (typeof global !== "undefined") B = global;
            else if (typeof self !== "undefined") B = self;
            else B = this;
            B.localforage = A()
        }
    })(function() {
        var A, B, Q;
        return function Z(D, G, F) {
            function I(J, X) {
                if (!G[J]) {
                    if (!D[J]) {
                        var V = W1;
                        if (!X && V) return V(J, !0);
                        if (Y) return Y(J, !0);
                        var K = new Error("Cannot find module '" + J + "'");
                        throw K.code = "MODULE_NOT_FOUND", K
                    }
                    var C = G[J] = {
                        exports: {}
                    };
                    D[J][0].call(C.exports, function(H) {
                        var z = D[J][1][H];
                        return I(z ? z : H)
                    }, C, C.exports, Z, D, G, F)
                }
                return G[J].exports
            }
            var Y = W1;
            for (var W = 0; W < F.length; W++) I(F[W]);
            return I
        }({
            1: [function(Z, D, G) {
                (function(F) {
                    var I = F.MutationObserver || F.WebKitMutationObserver,
                        Y;
                    if (I) {
                        var W = 0,
                            J = new I(H),
                            X = F.document.createTextNode("");
                        J.observe(X, {
                            characterData: !0
                        }), Y = function() {
                            X.data = W = ++W % 2
                        }
                    } else if (!F.setImmediate && typeof F.MessageChannel !== "undefined") {
                        var V = new F.MessageChannel;
                        V.port1.onmessage = H, Y = function() {
                            V.port2.postMessage(0)
                        }
                    } else if ("document" in F && "onreadystatechange" in F.document.createElement("script")) Y = function() {
                        var $ = F.document.createElement("script");
                        $.onreadystatechange = function() {
                            H(), $.onreadystatechange = null, $.parentNode.removeChild($), $ = null
                        }, F.document.documentElement.appendChild($)
                    };
                    else Y = function() {
                        setTimeout(H, 0)
                    };
                    var K, C = [];

                    function H() {
                        K = !0;
                        var $, L, N = C.length;
                        while (N) {
                            L = C, C = [], $ = -1;
                            while (++$ < N) L[$]();
                            N = C.length
                        }
                        K = !1
                    }
                    D.exports = z;

                    function z($) {
                        if (C.push($) === 1 && !K) Y()
                    }
                }).call(this, typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
            }, {}],
            2: [function(Z, D, G) {
                var F = Z(1);

                function I() {}
                var Y = {},
                    W = ["REJECTED"],
                    J = ["FULFILLED"],
                    X = ["PENDING"];
                D.exports = V;

                function V(P) {
                    if (typeof P !== "function") throw new TypeError("resolver must be a function");
                    if (this.state = X, this.queue = [], this.outcome = void 0, P !== I) z(this, P)
                }
                V.prototype.catch = function(P) {
                    return this.then(null, P)
                }, V.prototype.then = function(P, j) {
                    if (typeof P !== "function" && this.state === J || typeof j !== "function" && this.state === W) return this;
                    var b = new this.constructor(I);
                    if (this.state !== X) {
                        var y = this.state === J ? P : j;
                        C(b, y, this.outcome)
                    } else this.queue.push(new K(b, P, j));
                    return b
                };

                function K(P, j, b) {
                    if (this.promise = P, typeof j === "function") this.onFulfilled = j, this.callFulfilled = this.otherCallFulfilled;
                    if (typeof b === "function") this.onRejected = b, this.callRejected = this.otherCallRejected
                }
                K.prototype.callFulfilled = function(P) {
                    Y.resolve(this.promise, P)
                }, K.prototype.otherCallFulfilled = function(P) {
                    C(this.promise, this.onFulfilled, P)
                }, K.prototype.callRejected = function(P) {
                    Y.reject(this.promise, P)
                }, K.prototype.otherCallRejected = function(P) {
                    C(this.promise, this.onRejected, P)
                };

                function C(P, j, b) {
                    F(function() {
                        var y;
                        try {
                            y = j(b)
                        } catch (c) {
                            return Y.reject(P, c)
                        }
                        if (y === P) Y.reject(P, new TypeError("Cannot resolve promise with itself"));
                        else Y.resolve(P, y)
                    })
                }
                Y.resolve = function(P, j) {
                    var b = $(H, j);
                    if (b.status === "error") return Y.reject(P, b.value);
                    var y = b.value;
                    if (y) z(P, y);
                    else {
                        P.state = J, P.outcome = j;
                        var c = -1,
                            h = P.queue.length;
                        while (++c < h) P.queue[c].callFulfilled(j)
                    }
                    return P
                }, Y.reject = function(P, j) {
                    P.state = W, P.outcome = j;
                    var b = -1,
                        y = P.queue.length;
                    while (++b < y) P.queue[b].callRejected(j);
                    return P
                };

                function H(P) {
                    var j = P && P.then;
                    if (P && (typeof P === "object" || typeof P === "function") && typeof j === "function") return function b() {
                        j.apply(P, arguments)
                    }
                }

                function z(P, j) {
                    var b = !1;

                    function y(n) {
                        if (b) return;
                        b = !0, Y.reject(P, n)
                    }

                    function c(n) {
                        if (b) return;
                        b = !0, Y.resolve(P, n)
                    }

                    function h() {
                        j(c, y)
                    }
                    var a = $(h);
                    if (a.status === "error") y(a.value)
                }

                function $(P, j) {
                    var b = {};
                    try {
                        b.value = P(j), b.status = "success"
                    } catch (y) {
                        b.status = "error", b.value = y
                    }
                    return b
                }
                V.resolve = L;

                function L(P) {
                    if (P instanceof this) return P;
                    return Y.resolve(new this(I), P)
                }
                V.reject = N;

                function N(P) {
                    var j = new this(I);
                    return Y.reject(j, P)
                }
                V.all = R;

                function R(P) {
                    var j = this;
                    if (Object.prototype.toString.call(P) !== "[object Array]") return this.reject(new TypeError("must be an array"));
                    var b = P.length,
                        y = !1;
                    if (!b) return this.resolve([]);
                    var c = new Array(b),
                        h = 0,
                        a = -1,
                        n = new this(I);
                    while (++a < b) k(P[a], a);
                    return n;

                    function k(e, z1) {
                        j.resolve(e).then(K1, function(y1) {
                            if (!y) y = !0, Y.reject(n, y1)
                        });

                        function K1(y1) {
                            if (c[z1] = y1, ++h === b && !y) y = !0, Y.resolve(n, c)
                        }
                    }
                }
                V.race = O;

                function O(P) {
                    var j = this;
                    if (Object.prototype.toString.call(P) !== "[object Array]") return this.reject(new TypeError("must be an array"));
                    var b = P.length,
                        y = !1;
                    if (!b) return this.resolve([]);
                    var c = -1,
                        h = new this(I);
                    while (++c < b) a(P[c]);
                    return h;

                    function a(n) {
                        j.resolve(n).then(function(k) {
                            if (!y) y = !0, Y.resolve(h, k)
                        }, function(k) {
                            if (!y) y = !0, Y.reject(h, k)
                        })
                    }
                }
            }, {
                "1": 1
            }],
            3: [function(Z, D, G) {
                (function(F) {
                    if (typeof F.Promise !== "function") F.Promise = Z(2)
                }).call(this, typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
            }, {
                "2": 2
            }],
            4: [function(Z, D, G) {
                var F = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(w1) {
                    return typeof w1
                } : function(w1) {
                    return w1 && typeof Symbol === "function" && w1.constructor === Symbol && w1 !== Symbol.prototype ? "symbol" : typeof w1
                };

                function I(w1, t1) {
                    if (!(w1 instanceof t1)) throw new TypeError("Cannot call a class as a function")
                }

                function Y() {
                    try {
                        if (typeof indexedDB !== "undefined") return indexedDB;
                        if (typeof webkitIndexedDB !== "undefined") return webkitIndexedDB;
                        if (typeof mozIndexedDB !== "undefined") return mozIndexedDB;
                        if (typeof OIndexedDB !== "undefined") return OIndexedDB;
                        if (typeof msIndexedDB !== "undefined") return msIndexedDB
                    } catch (w1) {
                        return
                    }
                }
                var W = Y();

                function J() {
                    try {
                        if (!W || !W.open) return !1;
                        var w1 = typeof openDatabase !== "undefined" && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform),
                            t1 = typeof fetch === "function" && fetch.toString().indexOf("[native code") !== -1;
                        return (!w1 || t1) && typeof indexedDB !== "undefined" && typeof IDBKeyRange !== "undefined"
                    } catch (m1) {
                        return !1
                    }
                }

                function X(w1, t1) {
                    w1 = w1 || [], t1 = t1 || {};
                    try {
                        return new Blob(w1, t1)
                    } catch ($0) {
                        if ($0.name !== "TypeError") throw $0;
                        var m1 = typeof BlobBuilder !== "undefined" ? BlobBuilder : typeof MSBlobBuilder !== "undefined" ? MSBlobBuilder : typeof MozBlobBuilder !== "undefined" ? MozBlobBuilder : WebKitBlobBuilder,
                            E0 = new m1;
                        for (var R0 = 0; R0 < w1.length; R0 += 1) E0.append(w1[R0]);
                        return E0.getBlob(t1.type)
                    }
                }
                if (typeof Promise === "undefined") Z(3);
                var V = Promise;

                function K(w1, t1) {
                    if (t1) w1.then(function(m1) {
                        t1(null, m1)
                    }, function(m1) {
                        t1(m1)
                    })
                }

                function C(w1, t1, m1) {
                    if (typeof t1 === "function") w1.then(t1);
                    if (typeof m1 === "function") w1.catch(m1)
                }

                function H(w1) {
                    if (typeof w1 !== "string") console.warn(w1 + " used as a key, but it is not a string."), w1 = String(w1);
                    return w1
                }

                function z() {
                    if (arguments.length && typeof arguments[arguments.length - 1] === "function") return arguments[arguments.length - 1]
                }
                var $ = "local-forage-detect-blob-support",
                    L = void 0,
                    N = {},
                    R = Object.prototype.toString,
                    O = "readonly",
                    P = "readwrite";

                function j(w1) {
                    var t1 = w1.length,
                        m1 = new ArrayBuffer(t1),
                        E0 = new Uint8Array(m1);
                    for (var R0 = 0; R0 < t1; R0++) E0[R0] = w1.charCodeAt(R0);
                    return m1
                }

                function b(w1) {
                    return new V(function(t1) {
                        var m1 = w1.transaction($, P),
                            E0 = X([""]);
                        m1.objectStore($).put(E0, "key"), m1.onabort = function(R0) {
                            R0.preventDefault(), R0.stopPropagation(), t1(!1)
                        }, m1.oncomplete = function() {
                            var R0 = navigator.userAgent.match(/Chrome\/(\d+)/),
                                $0 = navigator.userAgent.match(/Edge\//);
                            t1($0 || !R0 || parseInt(R0[1], 10) >= 43)
                        }
                    }).catch(function() {
                        return !1
                    })
                }

                function y(w1) {
                    if (typeof L === "boolean") return V.resolve(L);
                    return b(w1).then(function(t1) {
                        return L = t1, L
                    })
                }

                function c(w1) {
                    var t1 = N[w1.name],
                        m1 = {};
                    if (m1.promise = new V(function(E0, R0) {
                            m1.resolve = E0, m1.reject = R0
                        }), t1.deferredOperations.push(m1), !t1.dbReady) t1.dbReady = m1.promise;
                    else t1.dbReady = t1.dbReady.then(function() {
                        return m1.promise
                    })
                }

                function h(w1) {
                    var t1 = N[w1.name],
                        m1 = t1.deferredOperations.pop();
                    if (m1) return m1.resolve(), m1.promise
                }

                function a(w1, t1) {
                    var m1 = N[w1.name],
                        E0 = m1.deferredOperations.pop();
                    if (E0) return E0.reject(t1), E0.promise
                }

                function n(w1, t1) {
                    return new V(function(m1, E0) {
                        if (N[w1.name] = N[w1.name] || Z1(), w1.db)
                            if (t1) c(w1), w1.db.close();
                            else return m1(w1.db);
                        var R0 = [w1.name];
                        if (t1) R0.push(w1.version);
                        var $0 = W.open.apply(W, R0);
                        if (t1) $0.onupgradeneeded = function(AA) {
                            var zA = $0.result;
                            try {
                                if (zA.createObjectStore(w1.storeName), AA.oldVersion <= 1) zA.createObjectStore($)
                            } catch (XA) {
                                if (XA.name === "ConstraintError") console.warn('The database "' + w1.name + '" has been upgraded from version ' + AA.oldVersion + " to version " + AA.newVersion + ', but the storage "' + w1.storeName + '" already exists.');
                                else throw XA
                            }
                        };
                        $0.onerror = function(AA) {
                            AA.preventDefault(), E0($0.error)
                        }, $0.onsuccess = function() {
                            var AA = $0.result;
                            AA.onversionchange = function(zA) {
                                zA.target.close()
                            }, m1(AA), h(w1)
                        }
                    })
                }

                function k(w1) {
                    return n(w1, !1)
                }

                function e(w1) {
                    return n(w1, !0)
                }

                function z1(w1, t1) {
                    if (!w1.db) return !0;
                    var m1 = !w1.db.objectStoreNames.contains(w1.storeName),
                        E0 = w1.version < w1.db.version,
                        R0 = w1.version > w1.db.version;
                    if (E0) {
                        if (w1.version !== t1) console.warn('The database "' + w1.name + `" can't be downgraded from version ` + w1.db.version + " to version " + w1.version + ".");
                        w1.version = w1.db.version
                    }
                    if (R0 || m1) {
                        if (m1) {
                            var $0 = w1.db.version + 1;
                            if ($0 > w1.version) w1.version = $0
                        }
                        return !0
                    }
                    return !1
                }

                function K1(w1) {
                    return new V(function(t1, m1) {
                        var E0 = new FileReader;
                        E0.onerror = m1, E0.onloadend = function(R0) {
                            var $0 = btoa(R0.target.result || "");
                            t1({
                                __local_forage_encoded_blob: !0,
                                data: $0,
                                type: w1.type
                            })
                        }, E0.readAsBinaryString(w1)
                    })
                }

                function y1(w1) {
                    var t1 = j(atob(w1.data));
                    return X([t1], {
                        type: w1.type
                    })
                }

                function J0(w1) {
                    return w1 && w1.__local_forage_encoded_blob
                }

                function F0(w1) {
                    var t1 = this,
                        m1 = t1._initReady().then(function() {
                            var E0 = N[t1._dbInfo.name];
                            if (E0 && E0.dbReady) return E0.dbReady
                        });
                    return C(m1, w1, w1), m1
                }

                function d1(w1) {
                    c(w1);
                    var t1 = N[w1.name],
                        m1 = t1.forages;
                    for (var E0 = 0; E0 < m1.length; E0++) {
                        var R0 = m1[E0];
                        if (R0._dbInfo.db) R0._dbInfo.db.close(), R0._dbInfo.db = null
                    }
                    return w1.db = null, k(w1).then(function($0) {
                        if (w1.db = $0, z1(w1)) return e(w1);
                        return $0
                    }).then(function($0) {
                        w1.db = t1.db = $0;
                        for (var AA = 0; AA < m1.length; AA++) m1[AA]._dbInfo.db = $0
                    }).catch(function($0) {
                        throw a(w1, $0), $0
                    })
                }

                function H1(w1, t1, m1, E0) {
                    if (E0 === void 0) E0 = 1;
                    try {
                        var R0 = w1.db.transaction(w1.storeName, t1);
                        m1(null, R0)
                    } catch ($0) {
                        if (E0 > 0 && (!w1.db || $0.name === "InvalidStateError" || $0.name === "NotFoundError")) return V.resolve().then(function() {
                            if (!w1.db || $0.name === "NotFoundError" && !w1.db.objectStoreNames.contains(w1.storeName) && w1.version <= w1.db.version) {
                                if (w1.db) w1.version = w1.db.version + 1;
                                return e(w1)
                            }
                        }).then(function() {
                            return d1(w1).then(function() {
                                H1(w1, t1, m1, E0 - 1)
                            })
                        }).catch(m1);
                        m1($0)
                    }
                }

                function Z1() {
                    return {
                        forages: [],
                        db: null,
                        dbReady: null,
                        deferredOperations: []
                    }
                }

                function q1(w1) {
                    var t1 = this,
                        m1 = {
                            db: null
                        };
                    if (w1)
                        for (var E0 in w1) m1[E0] = w1[E0];
                    var R0 = N[m1.name];
                    if (!R0) R0 = Z1(), N[m1.name] = R0;
                    if (R0.forages.push(t1), !t1._initReady) t1._initReady = t1.ready, t1.ready = F0;
                    var $0 = [];

                    function AA() {
                        return V.resolve()
                    }
                    for (var zA = 0; zA < R0.forages.length; zA++) {
                        var XA = R0.forages[zA];
                        if (XA !== t1) $0.push(XA._initReady().catch(AA))
                    }
                    var TA = R0.forages.slice(0);
                    return V.all($0).then(function() {
                        return m1.db = R0.db, k(m1)
                    }).then(function(mA) {
                        if (m1.db = mA, z1(m1, t1._defaultConfig.version)) return e(m1);
                        return mA
                    }).then(function(mA) {
                        m1.db = R0.db = mA, t1._dbInfo = m1;
                        for (var W2 = 0; W2 < TA.length; W2++) {
                            var q9 = TA[W2];
                            if (q9 !== t1) q9._dbInfo.db = m1.db, q9._dbInfo.version = m1.version
                        }
                    })
                }

                function O1(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = new V(function(R0, $0) {
                        m1.ready().then(function() {
                            H1(m1._dbInfo, O, function(AA, zA) {
                                if (AA) return $0(AA);
                                try {
                                    var XA = zA.objectStore(m1._dbInfo.storeName),
                                        TA = XA.get(w1);
                                    TA.onsuccess = function() {
                                        var mA = TA.result;
                                        if (mA === void 0) mA = null;
                                        if (J0(mA)) mA = y1(mA);
                                        R0(mA)
                                    }, TA.onerror = function() {
                                        $0(TA.error)
                                    }
                                } catch (mA) {
                                    $0(mA)
                                }
                            })
                        }).catch($0)
                    });
                    return K(E0, t1), E0
                }

                function Q0(w1, t1) {
                    var m1 = this,
                        E0 = new V(function(R0, $0) {
                            m1.ready().then(function() {
                                H1(m1._dbInfo, O, function(AA, zA) {
                                    if (AA) return $0(AA);
                                    try {
                                        var XA = zA.objectStore(m1._dbInfo.storeName),
                                            TA = XA.openCursor(),
                                            mA = 1;
                                        TA.onsuccess = function() {
                                            var W2 = TA.result;
                                            if (W2) {
                                                var q9 = W2.value;
                                                if (J0(q9)) q9 = y1(q9);
                                                var RA = w1(q9, W2.key, mA++);
                                                if (RA !== void 0) R0(RA);
                                                else W2.continue()
                                            } else R0()
                                        }, TA.onerror = function() {
                                            $0(TA.error)
                                        }
                                    } catch (W2) {
                                        $0(W2)
                                    }
                                })
                            }).catch($0)
                        });
                    return K(E0, t1), E0
                }

                function I0(w1, t1, m1) {
                    var E0 = this;
                    w1 = H(w1);
                    var R0 = new V(function($0, AA) {
                        var zA;
                        E0.ready().then(function() {
                            if (zA = E0._dbInfo, R.call(t1) === "[object Blob]") return y(zA.db).then(function(XA) {
                                if (XA) return t1;
                                return K1(t1)
                            });
                            return t1
                        }).then(function(XA) {
                            H1(E0._dbInfo, P, function(TA, mA) {
                                if (TA) return AA(TA);
                                try {
                                    var W2 = mA.objectStore(E0._dbInfo.storeName);
                                    if (XA === null) XA = void 0;
                                    var q9 = W2.put(XA, w1);
                                    mA.oncomplete = function() {
                                        if (XA === void 0) XA = null;
                                        $0(XA)
                                    }, mA.onabort = mA.onerror = function() {
                                        var RA = q9.error ? q9.error : q9.transaction.error;
                                        AA(RA)
                                    }
                                } catch (RA) {
                                    AA(RA)
                                }
                            })
                        }).catch(AA)
                    });
                    return K(R0, m1), R0
                }

                function B0(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = new V(function(R0, $0) {
                        m1.ready().then(function() {
                            H1(m1._dbInfo, P, function(AA, zA) {
                                if (AA) return $0(AA);
                                try {
                                    var XA = zA.objectStore(m1._dbInfo.storeName),
                                        TA = XA.delete(w1);
                                    zA.oncomplete = function() {
                                        R0()
                                    }, zA.onerror = function() {
                                        $0(TA.error)
                                    }, zA.onabort = function() {
                                        var mA = TA.error ? TA.error : TA.transaction.error;
                                        $0(mA)
                                    }
                                } catch (mA) {
                                    $0(mA)
                                }
                            })
                        }).catch($0)
                    });
                    return K(E0, t1), E0
                }

                function t(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                H1(t1._dbInfo, P, function($0, AA) {
                                    if ($0) return R0($0);
                                    try {
                                        var zA = AA.objectStore(t1._dbInfo.storeName),
                                            XA = zA.clear();
                                        AA.oncomplete = function() {
                                            E0()
                                        }, AA.onabort = AA.onerror = function() {
                                            var TA = XA.error ? XA.error : XA.transaction.error;
                                            R0(TA)
                                        }
                                    } catch (TA) {
                                        R0(TA)
                                    }
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function B1(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                H1(t1._dbInfo, O, function($0, AA) {
                                    if ($0) return R0($0);
                                    try {
                                        var zA = AA.objectStore(t1._dbInfo.storeName),
                                            XA = zA.count();
                                        XA.onsuccess = function() {
                                            E0(XA.result)
                                        }, XA.onerror = function() {
                                            R0(XA.error)
                                        }
                                    } catch (TA) {
                                        R0(TA)
                                    }
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function I1(w1, t1) {
                    var m1 = this,
                        E0 = new V(function(R0, $0) {
                            if (w1 < 0) {
                                R0(null);
                                return
                            }
                            m1.ready().then(function() {
                                H1(m1._dbInfo, O, function(AA, zA) {
                                    if (AA) return $0(AA);
                                    try {
                                        var XA = zA.objectStore(m1._dbInfo.storeName),
                                            TA = !1,
                                            mA = XA.openKeyCursor();
                                        mA.onsuccess = function() {
                                            var W2 = mA.result;
                                            if (!W2) {
                                                R0(null);
                                                return
                                            }
                                            if (w1 === 0) R0(W2.key);
                                            else if (!TA) TA = !0, W2.advance(w1);
                                            else R0(W2.key)
                                        }, mA.onerror = function() {
                                            $0(mA.error)
                                        }
                                    } catch (W2) {
                                        $0(W2)
                                    }
                                })
                            }).catch($0)
                        });
                    return K(E0, t1), E0
                }

                function E1(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                H1(t1._dbInfo, O, function($0, AA) {
                                    if ($0) return R0($0);
                                    try {
                                        var zA = AA.objectStore(t1._dbInfo.storeName),
                                            XA = zA.openKeyCursor(),
                                            TA = [];
                                        XA.onsuccess = function() {
                                            var mA = XA.result;
                                            if (!mA) {
                                                E0(TA);
                                                return
                                            }
                                            TA.push(mA.key), mA.continue()
                                        }, XA.onerror = function() {
                                            R0(XA.error)
                                        }
                                    } catch (mA) {
                                        R0(mA)
                                    }
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function T1(w1, t1) {
                    t1 = z.apply(this, arguments);
                    var m1 = this.config();
                    if (w1 = typeof w1 !== "function" && w1 || {}, !w1.name) w1.name = w1.name || m1.name, w1.storeName = w1.storeName || m1.storeName;
                    var E0 = this,
                        R0;
                    if (!w1.name) R0 = V.reject("Invalid arguments");
                    else {
                        var $0 = w1.name === m1.name && E0._dbInfo.db,
                            AA = $0 ? V.resolve(E0._dbInfo.db) : k(w1).then(function(zA) {
                                var XA = N[w1.name],
                                    TA = XA.forages;
                                XA.db = zA;
                                for (var mA = 0; mA < TA.length; mA++) TA[mA]._dbInfo.db = zA;
                                return zA
                            });
                        if (!w1.storeName) R0 = AA.then(function(zA) {
                            c(w1);
                            var XA = N[w1.name],
                                TA = XA.forages;
                            zA.close();
                            for (var mA = 0; mA < TA.length; mA++) {
                                var W2 = TA[mA];
                                W2._dbInfo.db = null
                            }
                            var q9 = new V(function(RA, o2) {
                                var lB = W.deleteDatabase(w1.name);
                                lB.onerror = function() {
                                    var d2 = lB.result;
                                    if (d2) d2.close();
                                    o2(lB.error)
                                }, lB.onblocked = function() {
                                    console.warn('dropInstance blocked for database "' + w1.name + '" until all open connections are closed')
                                }, lB.onsuccess = function() {
                                    var d2 = lB.result;
                                    if (d2) d2.close();
                                    RA(d2)
                                }
                            });
                            return q9.then(function(RA) {
                                XA.db = RA;
                                for (var o2 = 0; o2 < TA.length; o2++) {
                                    var lB = TA[o2];
                                    h(lB._dbInfo)
                                }
                            }).catch(function(RA) {
                                throw (a(w1, RA) || V.resolve()).catch(function() {}), RA
                            })
                        });
                        else R0 = AA.then(function(zA) {
                            if (!zA.objectStoreNames.contains(w1.storeName)) return;
                            var XA = zA.version + 1;
                            c(w1);
                            var TA = N[w1.name],
                                mA = TA.forages;
                            zA.close();
                            for (var W2 = 0; W2 < mA.length; W2++) {
                                var q9 = mA[W2];
                                q9._dbInfo.db = null, q9._dbInfo.version = XA
                            }
                            var RA = new V(function(o2, lB) {
                                var d2 = W.open(w1.name, XA);
                                d2.onerror = function(uQ) {
                                    var pQ = d2.result;
                                    pQ.close(), lB(uQ)
                                }, d2.onupgradeneeded = function() {
                                    var uQ = d2.result;
                                    uQ.deleteObjectStore(w1.storeName)
                                }, d2.onsuccess = function() {
                                    var uQ = d2.result;
                                    uQ.close(), o2(uQ)
                                }
                            });
                            return RA.then(function(o2) {
                                TA.db = o2;
                                for (var lB = 0; lB < mA.length; lB++) {
                                    var d2 = mA[lB];
                                    d2._dbInfo.db = o2, h(d2._dbInfo)
                                }
                            }).catch(function(o2) {
                                throw (a(w1, o2) || V.resolve()).catch(function() {}), o2
                            })
                        })
                    }
                    return K(R0, t1), R0
                }
                var Q1 = {
                    _driver: "asyncStorage",
                    _initStorage: q1,
                    _support: J(),
                    iterate: Q0,
                    getItem: O1,
                    setItem: I0,
                    removeItem: B0,
                    clear: t,
                    length: B1,
                    key: I1,
                    keys: E1,
                    dropInstance: T1
                };

                function v1() {
                    return typeof openDatabase === "function"
                }
                var c1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
                    n1 = "~~local_forage_type~",
                    X0 = /^~~local_forage_type~([^~]+)~/,
                    K0 = "__lfsc__:",
                    M0 = K0.length,
                    UA = "arbf",
                    y0 = "blob",
                    LA = "si08",
                    S2 = "ui08",
                    $2 = "uic8",
                    QB = "si16",
                    M2 = "si32",
                    rB = "ur16",
                    oQ = "ui32",
                    uA = "fl32",
                    I2 = "fl64",
                    V2 = M0 + UA.length,
                    rA = Object.prototype.toString;

                function hA(w1) {
                    var t1 = w1.length * 0.75,
                        m1 = w1.length,
                        E0, R0 = 0,
                        $0, AA, zA, XA;
                    if (w1[w1.length - 1] === "=") {
                        if (t1--, w1[w1.length - 2] === "=") t1--
                    }
                    var TA = new ArrayBuffer(t1),
                        mA = new Uint8Array(TA);
                    for (E0 = 0; E0 < m1; E0 += 4) $0 = c1.indexOf(w1[E0]), AA = c1.indexOf(w1[E0 + 1]), zA = c1.indexOf(w1[E0 + 2]), XA = c1.indexOf(w1[E0 + 3]), mA[R0++] = $0 << 2 | AA >> 4, mA[R0++] = (AA & 15) << 4 | zA >> 2, mA[R0++] = (zA & 3) << 6 | XA & 63;
                    return TA
                }

                function ZB(w1) {
                    var t1 = new Uint8Array(w1),
                        m1 = "",
                        E0;
                    for (E0 = 0; E0 < t1.length; E0 += 3) m1 += c1[t1[E0] >> 2], m1 += c1[(t1[E0] & 3) << 4 | t1[E0 + 1] >> 4], m1 += c1[(t1[E0 + 1] & 15) << 2 | t1[E0 + 2] >> 6], m1 += c1[t1[E0 + 2] & 63];
                    if (t1.length % 3 === 2) m1 = m1.substring(0, m1.length - 1) + "=";
                    else if (t1.length % 3 === 1) m1 = m1.substring(0, m1.length - 2) + "==";
                    return m1
                }

                function A9(w1, t1) {
                    var m1 = "";
                    if (w1) m1 = rA.call(w1);
                    if (w1 && (m1 === "[object ArrayBuffer]" || w1.buffer && rA.call(w1.buffer) === "[object ArrayBuffer]")) {
                        var E0, R0 = K0;
                        if (w1 instanceof ArrayBuffer) E0 = w1, R0 += UA;
                        else if (E0 = w1.buffer, m1 === "[object Int8Array]") R0 += LA;
                        else if (m1 === "[object Uint8Array]") R0 += S2;
                        else if (m1 === "[object Uint8ClampedArray]") R0 += $2;
                        else if (m1 === "[object Int16Array]") R0 += QB;
                        else if (m1 === "[object Uint16Array]") R0 += rB;
                        else if (m1 === "[object Int32Array]") R0 += M2;
                        else if (m1 === "[object Uint32Array]") R0 += oQ;
                        else if (m1 === "[object Float32Array]") R0 += uA;
                        else if (m1 === "[object Float64Array]") R0 += I2;
                        else t1(new Error("Failed to get type for BinaryArray"));
                        t1(R0 + ZB(E0))
                    } else if (m1 === "[object Blob]") {
                        var $0 = new FileReader;
                        $0.onload = function() {
                            var AA = n1 + w1.type + "~" + ZB(this.result);
                            t1(K0 + y0 + AA)
                        }, $0.readAsArrayBuffer(w1)
                    } else try {
                        t1(JSON.stringify(w1))
                    } catch (AA) {
                        console.error("Couldn't convert value into a JSON string: ", w1), t1(null, AA)
                    }
                }

                function F6(w1) {
                    if (w1.substring(0, M0) !== K0) return JSON.parse(w1);
                    var t1 = w1.substring(V2),
                        m1 = w1.substring(M0, V2),
                        E0;
                    if (m1 === y0 && X0.test(t1)) {
                        var R0 = t1.match(X0);
                        E0 = R0[1], t1 = t1.substring(R0[0].length)
                    }
                    var $0 = hA(t1);
                    switch (m1) {
                        case UA:
                            return $0;
                        case y0:
                            return X([$0], {
                                type: E0
                            });
                        case LA:
                            return new Int8Array($0);
                        case S2:
                            return new Uint8Array($0);
                        case $2:
                            return new Uint8ClampedArray($0);
                        case QB:
                            return new Int16Array($0);
                        case rB:
                            return new Uint16Array($0);
                        case M2:
                            return new Int32Array($0);
                        case oQ:
                            return new Uint32Array($0);
                        case uA:
                            return new Float32Array($0);
                        case I2:
                            return new Float64Array($0);
                        default:
                            throw new Error("Unkown type: " + m1)
                    }
                }
                var L3 = {
                    serialize: A9,
                    deserialize: F6,
                    stringToBuffer: hA,
                    bufferToString: ZB
                };

                function p4(w1, t1, m1, E0) {
                    w1.executeSql("CREATE TABLE IF NOT EXISTS " + t1.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], m1, E0)
                }

                function EB(w1) {
                    var t1 = this,
                        m1 = {
                            db: null
                        };
                    if (w1)
                        for (var E0 in w1) m1[E0] = typeof w1[E0] !== "string" ? w1[E0].toString() : w1[E0];
                    var R0 = new V(function($0, AA) {
                        try {
                            m1.db = openDatabase(m1.name, String(m1.version), m1.description, m1.size)
                        } catch (zA) {
                            return AA(zA)
                        }
                        m1.db.transaction(function(zA) {
                            p4(zA, m1, function() {
                                t1._dbInfo = m1, $0()
                            }, function(XA, TA) {
                                AA(TA)
                            })
                        }, AA)
                    });
                    return m1.serializer = L3, R0
                }

                function m6(w1, t1, m1, E0, R0, $0) {
                    w1.executeSql(m1, E0, R0, function(AA, zA) {
                        if (zA.code === zA.SYNTAX_ERR) AA.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [t1.storeName], function(XA, TA) {
                            if (!TA.rows.length) p4(XA, t1, function() {
                                XA.executeSql(m1, E0, R0, $0)
                            }, $0);
                            else $0(XA, zA)
                        }, $0);
                        else $0(AA, zA)
                    }, $0)
                }

                function E7(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = new V(function(R0, $0) {
                        m1.ready().then(function() {
                            var AA = m1._dbInfo;
                            AA.db.transaction(function(zA) {
                                m6(zA, AA, "SELECT * FROM " + AA.storeName + " WHERE key = ? LIMIT 1", [w1], function(XA, TA) {
                                    var mA = TA.rows.length ? TA.rows.item(0).value : null;
                                    if (mA) mA = AA.serializer.deserialize(mA);
                                    R0(mA)
                                }, function(XA, TA) {
                                    $0(TA)
                                })
                            })
                        }).catch($0)
                    });
                    return K(E0, t1), E0
                }

                function I6(w1, t1) {
                    var m1 = this,
                        E0 = new V(function(R0, $0) {
                            m1.ready().then(function() {
                                var AA = m1._dbInfo;
                                AA.db.transaction(function(zA) {
                                    m6(zA, AA, "SELECT * FROM " + AA.storeName, [], function(XA, TA) {
                                        var mA = TA.rows,
                                            W2 = mA.length;
                                        for (var q9 = 0; q9 < W2; q9++) {
                                            var RA = mA.item(q9),
                                                o2 = RA.value;
                                            if (o2) o2 = AA.serializer.deserialize(o2);
                                            if (o2 = w1(o2, RA.key, q9 + 1), o2 !== void 0) {
                                                R0(o2);
                                                return
                                            }
                                        }
                                        R0()
                                    }, function(XA, TA) {
                                        $0(TA)
                                    })
                                })
                            }).catch($0)
                        });
                    return K(E0, t1), E0
                }

                function H8(w1, t1, m1, E0) {
                    var R0 = this;
                    w1 = H(w1);
                    var $0 = new V(function(AA, zA) {
                        R0.ready().then(function() {
                            if (t1 === void 0) t1 = null;
                            var XA = t1,
                                TA = R0._dbInfo;
                            TA.serializer.serialize(t1, function(mA, W2) {
                                if (W2) zA(W2);
                                else TA.db.transaction(function(q9) {
                                    m6(q9, TA, "INSERT OR REPLACE INTO " + TA.storeName + " (key, value) VALUES (?, ?)", [w1, mA], function() {
                                        AA(XA)
                                    }, function(RA, o2) {
                                        zA(o2)
                                    })
                                }, function(q9) {
                                    if (q9.code === q9.QUOTA_ERR) {
                                        if (E0 > 0) {
                                            AA(H8.apply(R0, [w1, XA, m1, E0 - 1]));
                                            return
                                        }
                                        zA(q9)
                                    }
                                })
                            })
                        }).catch(zA)
                    });
                    return K($0, m1), $0
                }

                function S5(w1, t1, m1) {
                    return H8.apply(this, [w1, t1, m1, 1])
                }

                function U7(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = new V(function(R0, $0) {
                        m1.ready().then(function() {
                            var AA = m1._dbInfo;
                            AA.db.transaction(function(zA) {
                                m6(zA, AA, "DELETE FROM " + AA.storeName + " WHERE key = ?", [w1], function() {
                                    R0()
                                }, function(XA, TA) {
                                    $0(TA)
                                })
                            })
                        }).catch($0)
                    });
                    return K(E0, t1), E0
                }

                function w7(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                var $0 = t1._dbInfo;
                                $0.db.transaction(function(AA) {
                                    m6(AA, $0, "DELETE FROM " + $0.storeName, [], function() {
                                        E0()
                                    }, function(zA, XA) {
                                        R0(XA)
                                    })
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function $7(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                var $0 = t1._dbInfo;
                                $0.db.transaction(function(AA) {
                                    m6(AA, $0, "SELECT COUNT(key) as c FROM " + $0.storeName, [], function(zA, XA) {
                                        var TA = XA.rows.item(0).c;
                                        E0(TA)
                                    }, function(zA, XA) {
                                        R0(XA)
                                    })
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function k4(w1, t1) {
                    var m1 = this,
                        E0 = new V(function(R0, $0) {
                            m1.ready().then(function() {
                                var AA = m1._dbInfo;
                                AA.db.transaction(function(zA) {
                                    m6(zA, AA, "SELECT key FROM " + AA.storeName + " WHERE id = ? LIMIT 1", [w1 + 1], function(XA, TA) {
                                        var mA = TA.rows.length ? TA.rows.item(0).key : null;
                                        R0(mA)
                                    }, function(XA, TA) {
                                        $0(TA)
                                    })
                                })
                            }).catch($0)
                        });
                    return K(E0, t1), E0
                }

                function q7(w1) {
                    var t1 = this,
                        m1 = new V(function(E0, R0) {
                            t1.ready().then(function() {
                                var $0 = t1._dbInfo;
                                $0.db.transaction(function(AA) {
                                    m6(AA, $0, "SELECT key FROM " + $0.storeName, [], function(zA, XA) {
                                        var TA = [];
                                        for (var mA = 0; mA < XA.rows.length; mA++) TA.push(XA.rows.item(mA).key);
                                        E0(TA)
                                    }, function(zA, XA) {
                                        R0(XA)
                                    })
                                })
                            }).catch(R0)
                        });
                    return K(m1, w1), m1
                }

                function QD(w1) {
                    return new V(function(t1, m1) {
                        w1.transaction(function(E0) {
                            E0.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function(R0, $0) {
                                var AA = [];
                                for (var zA = 0; zA < $0.rows.length; zA++) AA.push($0.rows.item(zA).name);
                                t1({
                                    db: w1,
                                    storeNames: AA
                                })
                            }, function(R0, $0) {
                                m1($0)
                            })
                        }, function(E0) {
                            m1(E0)
                        })
                    })
                }

                function U2(w1, t1) {
                    t1 = z.apply(this, arguments);
                    var m1 = this.config();
                    if (w1 = typeof w1 !== "function" && w1 || {}, !w1.name) w1.name = w1.name || m1.name, w1.storeName = w1.storeName || m1.storeName;
                    var E0 = this,
                        R0;
                    if (!w1.name) R0 = V.reject("Invalid arguments");
                    else R0 = new V(function($0) {
                        var AA;
                        if (w1.name === m1.name) AA = E0._dbInfo.db;
                        else AA = openDatabase(w1.name, "", "", 0);
                        if (!w1.storeName) $0(QD(AA));
                        else $0({
                            db: AA,
                            storeNames: [w1.storeName]
                        })
                    }).then(function($0) {
                        return new V(function(AA, zA) {
                            $0.db.transaction(function(XA) {
                                function TA(RA) {
                                    return new V(function(o2, lB) {
                                        XA.executeSql("DROP TABLE IF EXISTS " + RA, [], function() {
                                            o2()
                                        }, function(d2, uQ) {
                                            lB(uQ)
                                        })
                                    })
                                }
                                var mA = [];
                                for (var W2 = 0, q9 = $0.storeNames.length; W2 < q9; W2++) mA.push(TA($0.storeNames[W2]));
                                V.all(mA).then(function() {
                                    AA()
                                }).catch(function(RA) {
                                    zA(RA)
                                })
                            }, function(XA) {
                                zA(XA)
                            })
                        })
                    });
                    return K(R0, t1), R0
                }
                var i1 = {
                    _driver: "webSQLStorage",
                    _initStorage: EB,
                    _support: v1(),
                    iterate: I6,
                    getItem: E7,
                    setItem: S5,
                    removeItem: U7,
                    clear: w7,
                    length: $7,
                    key: k4,
                    keys: q7,
                    dropInstance: U2
                };

                function N1() {
                    try {
                        return typeof localStorage !== "undefined" && "setItem" in localStorage && !!localStorage.setItem
                    } catch (w1) {
                        return !1
                    }
                }

                function Z0(w1, t1) {
                    var m1 = w1.name + "/";
                    if (w1.storeName !== t1.storeName) m1 += w1.storeName + "/";
                    return m1
                }

                function g0() {
                    var w1 = "_localforage_support_test";
                    try {
                        return localStorage.setItem(w1, !0), localStorage.removeItem(w1), !1
                    } catch (t1) {
                        return !0
                    }
                }

                function i0() {
                    return !g0() || localStorage.length > 0
                }

                function nA(w1) {
                    var t1 = this,
                        m1 = {};
                    if (w1)
                        for (var E0 in w1) m1[E0] = w1[E0];
                    if (m1.keyPrefix = Z0(w1, t1._defaultConfig), !i0()) return V.reject();
                    return t1._dbInfo = m1, m1.serializer = L3, V.resolve()
                }

                function MB(w1) {
                    var t1 = this,
                        m1 = t1.ready().then(function() {
                            var E0 = t1._dbInfo.keyPrefix;
                            for (var R0 = localStorage.length - 1; R0 >= 0; R0--) {
                                var $0 = localStorage.key(R0);
                                if ($0.indexOf(E0) === 0) localStorage.removeItem($0)
                            }
                        });
                    return K(m1, w1), m1
                }

                function h9(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = m1.ready().then(function() {
                        var R0 = m1._dbInfo,
                            $0 = localStorage.getItem(R0.keyPrefix + w1);
                        if ($0) $0 = R0.serializer.deserialize($0);
                        return $0
                    });
                    return K(E0, t1), E0
                }

                function AQ(w1, t1) {
                    var m1 = this,
                        E0 = m1.ready().then(function() {
                            var R0 = m1._dbInfo,
                                $0 = R0.keyPrefix,
                                AA = $0.length,
                                zA = localStorage.length,
                                XA = 1;
                            for (var TA = 0; TA < zA; TA++) {
                                var mA = localStorage.key(TA);
                                if (mA.indexOf($0) !== 0) continue;
                                var W2 = localStorage.getItem(mA);
                                if (W2) W2 = R0.serializer.deserialize(W2);
                                if (W2 = w1(W2, mA.substring(AA), XA++), W2 !== void 0) return W2
                            }
                        });
                    return K(E0, t1), E0
                }

                function M4(w1, t1) {
                    var m1 = this,
                        E0 = m1.ready().then(function() {
                            var R0 = m1._dbInfo,
                                $0;
                            try {
                                $0 = localStorage.key(w1)
                            } catch (AA) {
                                $0 = null
                            }
                            if ($0) $0 = $0.substring(R0.keyPrefix.length);
                            return $0
                        });
                    return K(E0, t1), E0
                }

                function k9(w1) {
                    var t1 = this,
                        m1 = t1.ready().then(function() {
                            var E0 = t1._dbInfo,
                                R0 = localStorage.length,
                                $0 = [];
                            for (var AA = 0; AA < R0; AA++) {
                                var zA = localStorage.key(AA);
                                if (zA.indexOf(E0.keyPrefix) === 0) $0.push(zA.substring(E0.keyPrefix.length))
                            }
                            return $0
                        });
                    return K(m1, w1), m1
                }

                function xQ(w1) {
                    var t1 = this,
                        m1 = t1.keys().then(function(E0) {
                            return E0.length
                        });
                    return K(m1, w1), m1
                }

                function i4(w1, t1) {
                    var m1 = this;
                    w1 = H(w1);
                    var E0 = m1.ready().then(function() {
                        var R0 = m1._dbInfo;
                        localStorage.removeItem(R0.keyPrefix + w1)
                    });
                    return K(E0, t1), E0
                }

                function tQ(w1, t1, m1) {
                    var E0 = this;
                    w1 = H(w1);
                    var R0 = E0.ready().then(function() {
                        if (t1 === void 0) t1 = null;
                        var $0 = t1;
                        return new V(function(AA, zA) {
                            var XA = E0._dbInfo;
                            XA.serializer.serialize(t1, function(TA, mA) {
                                if (mA) zA(mA);
                                else try {
                                    localStorage.setItem(XA.keyPrefix + w1, TA), AA($0)
                                } catch (W2) {
                                    if (W2.name === "QuotaExceededError" || W2.name === "NS_ERROR_DOM_QUOTA_REACHED") zA(W2);
                                    zA(W2)
                                }
                            })
                        })
                    });
                    return K(R0, m1), R0
                }

                function r2(w1, t1) {
                    if (t1 = z.apply(this, arguments), w1 = typeof w1 !== "function" && w1 || {}, !w1.name) {
                        var m1 = this.config();
                        w1.name = w1.name || m1.name, w1.storeName = w1.storeName || m1.storeName
                    }
                    var E0 = this,
                        R0;
                    if (!w1.name) R0 = V.reject("Invalid arguments");
                    else R0 = new V(function($0) {
                        if (!w1.storeName) $0(w1.name + "/");
                        else $0(Z0(w1, E0._defaultConfig))
                    }).then(function($0) {
                        for (var AA = localStorage.length - 1; AA >= 0; AA--) {
                            var zA = localStorage.key(AA);
                            if (zA.indexOf($0) === 0) localStorage.removeItem(zA)
                        }
                    });
                    return K(R0, t1), R0
                }
                var BQ = {
                        _driver: "localStorageWrapper",
                        _initStorage: nA,
                        _support: N1(),
                        iterate: AQ,
                        getItem: h9,
                        setItem: tQ,
                        removeItem: i4,
                        clear: MB,
                        length: xQ,
                        key: M4,
                        keys: k9,
                        dropInstance: r2
                    },
                    _1 = function w1(t1, m1) {
                        return t1 === m1 || typeof t1 === "number" && typeof m1 === "number" && isNaN(t1) && isNaN(m1)
                    },
                    g1 = function w1(t1, m1) {
                        var E0 = t1.length,
                            R0 = 0;
                        while (R0 < E0) {
                            if (_1(t1[R0], m1)) return !0;
                            R0++
                        }
                        return !1
                    },
                    N0 = Array.isArray || function(w1) {
                        return Object.prototype.toString.call(w1) === "[object Array]"
                    },
                    v0 = {},
                    w0 = {},
                    b0 = {
                        INDEXEDDB: Q1,
                        WEBSQL: i1,
                        LOCALSTORAGE: BQ
                    },
                    CA = [b0.INDEXEDDB._driver, b0.WEBSQL._driver, b0.LOCALSTORAGE._driver],
                    QA = ["dropInstance"],
                    YA = ["clear", "getItem", "iterate", "key", "keys", "length", "removeItem", "setItem"].concat(QA),
                    e0 = {
                        description: "",
                        driver: CA.slice(),
                        name: "localforage",
                        size: 4980736,
                        storeName: "keyvaluepairs",
                        version: 1
                    };

                function JA(w1, t1) {
                    w1[t1] = function() {
                        var m1 = arguments;
                        return w1.ready().then(function() {
                            return w1[t1].apply(w1, m1)
                        })
                    }
                }

                function dB() {
                    for (var w1 = 1; w1 < arguments.length; w1++) {
                        var t1 = arguments[w1];
                        if (t1) {
                            for (var m1 in t1)
                                if (t1.hasOwnProperty(m1))
                                    if (N0(t1[m1])) arguments[0][m1] = t1[m1].slice();
                                    else arguments[0][m1] = t1[m1]
                        }
                    }
                    return arguments[0]
                }
                var h2 = function() {
                        function w1(t1) {
                            I(this, w1);
                            for (var m1 in b0)
                                if (b0.hasOwnProperty(m1)) {
                                    var E0 = b0[m1],
                                        R0 = E0._driver;
                                    if (this[m1] = R0, !v0[R0]) this.defineDriver(E0)
                                } this._defaultConfig = dB({}, e0), this._config = dB({}, this._defaultConfig, t1), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch(function() {})
                        }
                        return w1.prototype.config = function t1(m1) {
                            if ((typeof m1 === "undefined" ? "undefined" : F(m1)) === "object") {
                                if (this._ready) return new Error("Can't call config() after localforage has been used.");
                                for (var E0 in m1) {
                                    if (E0 === "storeName") m1[E0] = m1[E0].replace(/\W/g, "_");
                                    if (E0 === "version" && typeof m1[E0] !== "number") return new Error("Database version must be a number.");
                                    this._config[E0] = m1[E0]
                                }
                                if ("driver" in m1 && m1.driver) return this.setDriver(this._config.driver);
                                return !0
                            } else if (typeof m1 === "string") return this._config[m1];
                            else return this._config
                        }, w1.prototype.defineDriver = function t1(m1, E0, R0) {
                            var $0 = new V(function(AA, zA) {
                                try {
                                    var XA = m1._driver,
                                        TA = new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
                                    if (!m1._driver) {
                                        zA(TA);
                                        return
                                    }
                                    var mA = YA.concat("_initStorage");
                                    for (var W2 = 0, q9 = mA.length; W2 < q9; W2++) {
                                        var RA = mA[W2],
                                            o2 = !g1(QA, RA);
                                        if ((o2 || m1[RA]) && typeof m1[RA] !== "function") {
                                            zA(TA);
                                            return
                                        }
                                    }
                                    var lB = function uQ() {
                                        var pQ = function bZ(fZ) {
                                            return function() {
                                                var QQ = new Error("Method " + fZ + " is not implemented by the current driver"),
                                                    F5 = V.reject(QQ);
                                                return K(F5, arguments[arguments.length - 1]), F5
                                            }
                                        };
                                        for (var R4 = 0, B3 = QA.length; R4 < B3; R4++) {
                                            var G5 = QA[R4];
                                            if (!m1[G5]) m1[G5] = pQ(G5)
                                        }
                                    };
                                    lB();
                                    var d2 = function uQ(pQ) {
                                        if (v0[XA]) console.info("Redefining LocalForage driver: " + XA);
                                        v0[XA] = m1, w0[XA] = pQ, AA()
                                    };
                                    if ("_support" in m1)
                                        if (m1._support && typeof m1._support === "function") m1._support().then(d2, zA);
                                        else d2(!!m1._support);
                                    else d2(!0)
                                } catch (uQ) {
                                    zA(uQ)
                                }
                            });
                            return C($0, E0, R0), $0
                        }, w1.prototype.driver = function t1() {
                            return this._driver || null
                        }, w1.prototype.getDriver = function t1(m1, E0, R0) {
                            var $0 = v0[m1] ? V.resolve(v0[m1]) : V.reject(new Error("Driver not found."));
                            return C($0, E0, R0), $0
                        }, w1.prototype.getSerializer = function t1(m1) {
                            var E0 = V.resolve(L3);
                            return C(E0, m1), E0
                        }, w1.prototype.ready = function t1(m1) {
                            var E0 = this,
                                R0 = E0._driverSet.then(function() {
                                    if (E0._ready === null) E0._ready = E0._initDriver();
                                    return E0._ready
                                });
                            return C(R0, m1, m1), R0
                        }, w1.prototype.setDriver = function t1(m1, E0, R0) {
                            var $0 = this;
                            if (!N0(m1)) m1 = [m1];
                            var AA = this._getSupportedDrivers(m1);

                            function zA() {
                                $0._config.driver = $0.driver()
                            }

                            function XA(W2) {
                                return $0._extend(W2), zA(), $0._ready = $0._initStorage($0._config), $0._ready
                            }

                            function TA(W2) {
                                return function() {
                                    var q9 = 0;

                                    function RA() {
                                        while (q9 < W2.length) {
                                            var o2 = W2[q9];
                                            return q9++, $0._dbInfo = null, $0._ready = null, $0.getDriver(o2).then(XA).catch(RA)
                                        }
                                        zA();
                                        var lB = new Error("No available storage method found.");
                                        return $0._driverSet = V.reject(lB), $0._driverSet
                                    }
                                    return RA()
                                }
                            }
                            var mA = this._driverSet !== null ? this._driverSet.catch(function() {
                                return V.resolve()
                            }) : V.resolve();
                            return this._driverSet = mA.then(function() {
                                var W2 = AA[0];
                                return $0._dbInfo = null, $0._ready = null, $0.getDriver(W2).then(function(q9) {
                                    $0._driver = q9._driver, zA(), $0._wrapLibraryMethodsWithReady(), $0._initDriver = TA(AA)
                                })
                            }).catch(function() {
                                zA();
                                var W2 = new Error("No available storage method found.");
                                return $0._driverSet = V.reject(W2), $0._driverSet
                            }), C(this._driverSet, E0, R0), this._driverSet
                        }, w1.prototype.supports = function t1(m1) {
                            return !!w0[m1]
                        }, w1.prototype._extend = function t1(m1) {
                            dB(this, m1)
                        }, w1.prototype._getSupportedDrivers = function t1(m1) {
                            var E0 = [];
                            for (var R0 = 0, $0 = m1.length; R0 < $0; R0++) {
                                var AA = m1[R0];
                                if (this.supports(AA)) E0.push(AA)
                            }
                            return E0
                        }, w1.prototype._wrapLibraryMethodsWithReady = function t1() {
                            for (var m1 = 0, E0 = YA.length; m1 < E0; m1++) JA(this, YA[m1])
                        }, w1.prototype.createInstance = function t1(m1) {
                            return new w1(m1)
                        }, w1
                    }(),
                    cB = new h2;
                D.exports = cB
            }, {
                "3": 3
            }]
        }, {}, [4])(4)
    })
});
var zl0 = E((Hl0) => {
    Object.defineProperty(Hl0, "__esModule", {
        value: !0
    });
    var WN = EA(),
        Mq9 = Cl0(),
        sf = KB1(),
        Qy = WN.GLOBAL_OBJ;
    class CB1 {
        static __initStatic() {
            this.id = "Offline"
        }
        constructor(A = {}) {
            this.name = CB1.id, this.maxStoredEvents = A.maxStoredEvents || 30, this.offlineEventStore = Mq9.createInstance({
                name: "sentry/offlineEventStore"
            })
        }
        setupOnce(A, B) {
            if (this.hub = B(), "addEventListener" in Qy) Qy.addEventListener("online", () => {
                this._sendEvents().catch(() => {
                    sf.DEBUG_BUILD && WN.logger.warn("could not send cached events")
                })
            });
            let Q = (Z) => {
                if (this.hub && this.hub.getIntegration(CB1)) {
                    if ("navigator" in Qy && "onLine" in Qy.navigator && !Qy.navigator.onLine) return sf.DEBUG_BUILD && WN.logger.log("Event dropped due to being a offline - caching instead"), this._cacheEvent(Z).then((D) => this._enforceMaxEvents()).catch((D) => {
                        sf.DEBUG_BUILD && WN.logger.warn("could not cache event while offline")
                    }), null
                }
                return Z
            };
            if (Q.id = this.name, A(Q), "navigator" in Qy && "onLine" in Qy.navigator && Qy.navigator.onLine) this._sendEvents().catch(() => {
                sf.DEBUG_BUILD && WN.logger.warn("could not send cached events")
            })
        }
        async _cacheEvent(A) {
            return this.offlineEventStore.setItem(WN.uuid4(), WN.normalize(A))
        }
        async _enforceMaxEvents() {
            let A = [];
            return this.offlineEventStore.iterate((B, Q, Z) => {
                A.push({
                    cacheKey: Q,
                    event: B
                })
            }).then(() => this._purgeEvents(A.sort((B, Q) => (Q.event.timestamp || 0) - (B.event.timestamp || 0)).slice(this.maxStoredEvents < A.length ? this.maxStoredEvents : A.length).map((B) => B.cacheKey))).catch((B) => {
                sf.DEBUG_BUILD && WN.logger.warn("could not enforce max events")
            })
        }
        async _purgeEvent(A) {
            return this.offlineEventStore.removeItem(A)
        }
        async _purgeEvents(A) {
            return Promise.all(A.map((B) => this._purgeEvent(B))).then()
        }
        async _sendEvents() {
            return this.offlineEventStore.iterate((A, B, Q) => {
                if (this.hub) this.hub.captureEvent(A), this._purgeEvent(B).catch((Z) => {
                    sf.DEBUG_BUILD && WN.logger.warn("could not purge event from cache")
                });
                else sf.DEBUG_BUILD && WN.logger.warn("no hub found - could not send cached event")
            })
        }
    }
    CB1.__initStatic();
    Hl0.Offline = CB1
});
var Nl0 = E((ql0) => {
    Object.defineProperty(ql0, "__esModule", {
        value: !0
    });
    var HB1 = jQ(),
        Ul0 = EA(),
        Oq9 = Ul0.GLOBAL_OBJ,
        wl0 = "ReportingObserver",
        El0 = new WeakMap,
        Tq9 = (A = {}) => {
            let B = A.types || ["crash", "deprecation", "intervention"];

            function Q(Z) {
                if (!El0.has(HB1.getClient())) return;
                for (let D of Z) HB1.withScope((G) => {
                    G.setExtra("url", D.url);
                    let F = `ReportingObserver [${D.type}]`,
                        I = "No details available";
                    if (D.body) {
                        let Y = {};
                        for (let W in D.body) Y[W] = D.body[W];
                        if (G.setExtra("body", Y), D.type === "crash") {
                            let W = D.body;
                            I = [W.crashId || "", W.reason || ""].join(" ").trim() || I
                        } else I = D.body.message || I
                    }
                    HB1.captureMessage(`${F}: ${I}`)
                })
            }
            return {
                name: wl0,
                setupOnce() {
                    if (!Ul0.supportsReportingObserver()) return;
                    new Oq9.ReportingObserver(Q, {
                        buffered: !0,
                        types: B
                    }).observe()
                },
                setup(Z) {
                    El0.set(Z, !0)
                }
            }
        },
        $l0 = HB1.defineIntegration(Tq9),
        Pq9 = HB1.convertIntegrationFnToClass(wl0, $l0);
    ql0.ReportingObserver = Pq9;
    ql0.reportingObserverIntegration = $l0
});
var Pl0 = E((Tl0) => {
    Object.defineProperty(Tl0, "__esModule", {
        value: !0
    });
    var Ml0 = jQ(),
        Ll0 = EA(),
        Rl0 = "RewriteFrames",
        yq9 = (A = {}) => {
            let B = A.root,
                Q = A.prefix || "app:///",
                Z = A.iteratee || ((F) => {
                    if (!F.filename) return F;
                    let I = /^[a-zA-Z]:\\/.test(F.filename) || F.filename.includes("\\") && !F.filename.includes("/"),
                        Y = /^\//.test(F.filename);
                    if (I || Y) {
                        let W = I ? F.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : F.filename,
                            J = B ? Ll0.relative(B, W) : Ll0.basename(W);
                        F.filename = `${Q}${J}`
                    }
                    return F
                });

            function D(F) {
                try {
                    return {
                        ...F,
                        exception: {
                            ...F.exception,
                            values: F.exception.values.map((I) => ({
                                ...I,
                                ...I.stacktrace && {
                                    stacktrace: G(I.stacktrace)
                                }
                            }))
                        }
                    }
                } catch (I) {
                    return F
                }
            }

            function G(F) {
                return {
                    ...F,
                    frames: F && F.frames && F.frames.map((I) => Z(I))
                }
            }
            return {
                name: Rl0,
                setupOnce() {},
                processEvent(F) {
                    let I = F;
                    if (F.exception && Array.isArray(F.exception.values)) I = D(I);
                    return I
                }
            }
        },
        Ol0 = Ml0.defineIntegration(yq9),
        kq9 = Ml0.convertIntegrationFnToClass(Rl0, Ol0);
    Tl0.RewriteFrames = kq9;
    Tl0.rewriteFramesIntegration = Ol0
});
var _l0 = E((kl0) => {
    Object.defineProperty(kl0, "__esModule", {
        value: !0
    });
    var Sl0 = jQ(),
        jl0 = "SessionTiming",
        vq9 = () => {
            let A = Date.now();
            return {
                name: jl0,
                setupOnce() {},
                processEvent(B) {
                    let Q = Date.now();
                    return {
                        ...B,
                        extra: {
                            ...B.extra,
                            ["session:start"]: A,
                            ["session:duration"]: Q - A,
                            ["session:end"]: Q
                        }
                    }
                }
            }
        },
        yl0 = Sl0.defineIntegration(vq9),
        bq9 = Sl0.convertIntegrationFnToClass(jl0, yl0);
    kl0.SessionTiming = bq9;
    kl0.sessionTimingIntegration = yl0
});
var bl0 = E((vl0) => {
    Object.defineProperty(vl0, "__esModule", {
        value: !0
    });
    var gq9 = jQ(),
        xl0 = "Transaction",
        uq9 = () => {
            return {
                name: xl0,
                setupOnce() {},
                processEvent(A) {
                    let B = dq9(A);
                    for (let Q = B.length - 1; Q >= 0; Q--) {
                        let Z = B[Q];
                        if (Z.in_app === !0) {
                            A.transaction = cq9(Z);
                            break
                        }
                    }
                    return A
                }
            }
        },
        mq9 = gq9.convertIntegrationFnToClass(xl0, uq9);

    function dq9(A) {
        let B = A.exception && A.exception.values && A.exception.values[0];
        return B && B.stacktrace && B.stacktrace.frames || []
    }

    function cq9(A) {
        return A.module || A.function ? `${A.module||"?"}/${A.function||"?"}` : "<unknown>"
    }
    vl0.Transaction = mq9
});
var ll0 = E((cl0) => {
    Object.defineProperty(cl0, "__esModule", {
        value: !0
    });
    var NO = jQ(),
        JN = EA(),
        pX1 = KB1(),
        fl0 = "HttpClient",
        pq9 = (A = {}) => {
            let B = {
                failedRequestStatusCodes: [
                    [500, 599]
                ],
                failedRequestTargets: [/.*/],
                ...A
            };
            return {
                name: fl0,
                setupOnce() {},
                setup(Q) {
                    AN9(Q, B), BN9(Q, B)
                }
            }
        },
        hl0 = NO.defineIntegration(pq9),
        iq9 = NO.convertIntegrationFnToClass(fl0, hl0);

    function nq9(A, B, Q, Z) {
        if (ul0(A, Q.status, Q.url)) {
            let D = QN9(B, Z),
                G, F, I, Y;
            if (dl0())[{
                headers: G,
                cookies: I
            }, {
                headers: F,
                cookies: Y
            }] = [{
                cookieHeader: "Cookie",
                obj: D
            }, {
                cookieHeader: "Set-Cookie",
                obj: Q
            }].map(({
                cookieHeader: J,
                obj: X
            }) => {
                let V = rq9(X.headers),
                    K;
                try {
                    let C = V[J] || V[J.toLowerCase()] || void 0;
                    if (C) K = gl0(C)
                } catch (C) {
                    pX1.DEBUG_BUILD && JN.logger.log(`Could not extract cookies from header ${J}`)
                }
                return {
                    headers: V,
                    cookies: K
                }
            });
            let W = ml0({
                url: D.url,
                method: D.method,
                status: Q.status,
                requestHeaders: G,
                responseHeaders: F,
                requestCookies: I,
                responseCookies: Y
            });
            NO.captureEvent(W)
        }
    }

    function aq9(A, B, Q, Z) {
        if (ul0(A, B.status, B.responseURL)) {
            let D, G, F;
            if (dl0()) {
                try {
                    let Y = B.getResponseHeader("Set-Cookie") || B.getResponseHeader("set-cookie") || void 0;
                    if (Y) G = gl0(Y)
                } catch (Y) {
                    pX1.DEBUG_BUILD && JN.logger.log("Could not extract cookies from response headers")
                }
                try {
                    F = oq9(B)
                } catch (Y) {
                    pX1.DEBUG_BUILD && JN.logger.log("Could not extract headers from response")
                }
                D = Z
            }
            let I = ml0({
                url: B.responseURL,
                method: Q,
                status: B.status,
                requestHeaders: D,
                responseHeaders: F,
                responseCookies: G
            });
            NO.captureEvent(I)
        }
    }

    function sq9(A) {
        if (A) {
            let B = A["Content-Length"] || A["content-length"];
            if (B) return parseInt(B, 10)
        }
        return
    }

    function gl0(A) {
        return A.split("; ").reduce((B, Q) => {
            let [Z, D] = Q.split("=");
            return B[Z] = D, B
        }, {})
    }

    function rq9(A) {
        let B = {};
        return A.forEach((Q, Z) => {
            B[Z] = Q
        }), B
    }

    function oq9(A) {
        let B = A.getAllResponseHeaders();
        if (!B) return {};
        return B.split(`\r
`).reduce((Q, Z) => {
            let [D, G] = Z.split(": ");
            return Q[D] = G, Q
        }, {})
    }

    function tq9(A, B) {
        return A.some((Q) => {
            if (typeof Q === "string") return B.includes(Q);
            return Q.test(B)
        })
    }

    function eq9(A, B) {
        return A.some((Q) => {
            if (typeof Q === "number") return Q === B;
            return B >= Q[0] && B <= Q[1]
        })
    }

    function AN9(A, B) {
        if (!JN.supportsNativeFetch()) return;
        JN.addFetchInstrumentationHandler((Q) => {
            if (NO.getClient() !== A) return;
            let {
                response: Z,
                args: D
            } = Q, [G, F] = D;
            if (!Z) return;
            nq9(B, G, Z, F)
        })
    }

    function BN9(A, B) {
        if (!("XMLHttpRequest" in JN.GLOBAL_OBJ)) return;
        JN.addXhrInstrumentationHandler((Q) => {
            if (NO.getClient() !== A) return;
            let Z = Q.xhr,
                D = Z[JN.SENTRY_XHR_DATA_KEY];
            if (!D) return;
            let {
                method: G,
                request_headers: F
            } = D;
            try {
                aq9(B, Z, G, F)
            } catch (I) {
                pX1.DEBUG_BUILD && JN.logger.warn("Error while extracting response event form XHR response", I)
            }
        })
    }

    function ul0(A, B, Q) {
        return eq9(A.failedRequestStatusCodes, B) && tq9(A.failedRequestTargets, Q) && !NO.isSentryRequestUrl(Q, NO.getClient())
    }

    function ml0(A) {
        let B = `HTTP Client Error with status code: ${A.status}`,
            Q = {
                message: B,
                exception: {
                    values: [{
                        type: "Error",
                        value: B
                    }]
                },
                request: {
                    url: A.url,
                    method: A.method,
                    headers: A.requestHeaders,
                    cookies: A.requestCookies
                },
                contexts: {
                    response: {
                        status_code: A.status,
                        headers: A.responseHeaders,
                        cookies: A.responseCookies,
                        body_size: sq9(A.responseHeaders)
                    }
                }
            };
        return JN.addExceptionMechanism(Q, {
            type: "http.client",
            handled: !1
        }), Q
    }

    function QN9(A, B) {
        if (!B && A instanceof Request) return A;
        if (A instanceof Request && A.bodyUsed) return A;
        return new Request(A, B)
    }

    function dl0() {
        let A = NO.getClient();
        return A ? Boolean(A.getOptions().sendDefaultPii) : !1
    }
    cl0.HttpClient = iq9;
    cl0.httpClientIntegration = hl0
});
var rl0 = E((sl0) => {
    Object.defineProperty(sl0, "__esModule", {
        value: !0
    });
    var pl0 = jQ(),
        sl1 = EA(),
        al1 = sl1.GLOBAL_OBJ,
        GN9 = 7,
        il0 = "ContextLines",
        FN9 = (A = {}) => {
            let B = A.frameContextLines != null ? A.frameContextLines : GN9;
            return {
                name: il0,
                setupOnce() {},
                processEvent(Q) {
                    return YN9(Q, B)
                }
            }
        },
        nl0 = pl0.defineIntegration(FN9),
        IN9 = pl0.convertIntegrationFnToClass(il0, nl0);

    function YN9(A, B) {
        let Q = al1.document,
            Z = al1.location && sl1.stripUrlQueryAndFragment(al1.location.href);
        if (!Q || !Z) return A;
        let D = A.exception && A.exception.values;
        if (!D || !D.length) return A;
        let G = Q.documentElement.innerHTML;
        if (!G) return A;
        let F = ["<!DOCTYPE html>", "<html>", ...G.split(`
`), "</html>"];
        return D.forEach((I) => {
            let Y = I.stacktrace;
            if (Y && Y.frames) Y.frames = Y.frames.map((W) => al0(W, F, Z, B))
        }), A
    }

    function al0(A, B, Q, Z) {
        if (A.filename !== Q || !A.lineno || !B.length) return A;
        return sl1.addContextToFrame(B, A, Z), A
    }
    sl0.ContextLines = IN9;
    sl0.applySourceContextToFrame = al0;
    sl0.contextLinesIntegration = nl0
});
var Ip0 = E((Fp0) => {
    Object.defineProperty(Fp0, "__esModule", {
        value: !0
    });
    var ol0 = pc0(),
        tl0 = rc0(),
        el0 = Il0(),
        Ap0 = Vl0(),
        VN9 = zl0(),
        Bp0 = Nl0(),
        Qp0 = Pl0(),
        Zp0 = _l0(),
        KN9 = bl0(),
        Dp0 = ll0(),
        Gp0 = rl0();
    Fp0.CaptureConsole = ol0.CaptureConsole;
    Fp0.captureConsoleIntegration = ol0.captureConsoleIntegration;
    Fp0.Debug = tl0.Debug;
    Fp0.debugIntegration = tl0.debugIntegration;
    Fp0.Dedupe = el0.Dedupe;
    Fp0.dedupeIntegration = el0.dedupeIntegration;
    Fp0.ExtraErrorData = Ap0.ExtraErrorData;
    Fp0.extraErrorDataIntegration = Ap0.extraErrorDataIntegration;
    Fp0.Offline = VN9.Offline;
    Fp0.ReportingObserver = Bp0.ReportingObserver;
    Fp0.reportingObserverIntegration = Bp0.reportingObserverIntegration;
    Fp0.RewriteFrames = Qp0.RewriteFrames;
    Fp0.rewriteFramesIntegration = Qp0.rewriteFramesIntegration;
    Fp0.SessionTiming = Zp0.SessionTiming;
    Fp0.sessionTimingIntegration = Zp0.sessionTimingIntegration;
    Fp0.Transaction = KN9.Transaction;
    Fp0.HttpClient = Dp0.HttpClient;
    Fp0.httpClientIntegration = Dp0.httpClientIntegration;
    Fp0.ContextLines = Gp0.ContextLines;
    Fp0.contextLinesIntegration = Gp0.contextLinesIntegration
});
var iX1 = E((Yp0) => {
    Object.defineProperty(Yp0, "__esModule", {
        value: !0
    });
    var xN9 = [
        ["january", "1"],
        ["february", "2"],
        ["march", "3"],
        ["april", "4"],
        ["may", "5"],
        ["june", "6"],
        ["july", "7"],
        ["august", "8"],
        ["september", "9"],
        ["october", "10"],
        ["november", "11"],
        ["december", "12"],
        ["jan", "1"],
        ["feb", "2"],
        ["mar", "3"],
        ["apr", "4"],
        ["may", "5"],
        ["jun", "6"],
        ["jul", "7"],
        ["aug", "8"],
        ["sep", "9"],
        ["oct", "10"],
        ["nov", "11"],
        ["dec", "12"],
        ["sunday", "0"],
        ["monday", "1"],
        ["tuesday", "2"],
        ["wednesday", "3"],
        ["thursday", "4"],
        ["friday", "5"],
        ["saturday", "6"],
        ["sun", "0"],
        ["mon", "1"],
        ["tue", "2"],
        ["wed", "3"],
        ["thu", "4"],
        ["fri", "5"],
        ["sat", "6"]
    ];

    function vN9(A) {
        return xN9.reduce((B, [Q, Z]) => B.replace(new RegExp(Q, "gi"), Z), A)
    }
    Yp0.replaceCronNames = vN9
});
var Kp0 = E((Vp0) => {
    Object.defineProperty(Vp0, "__esModule", {
        value: !0
    });
    var Wp0 = jQ(),
        Jp0 = iX1(),
        Xp0 = "Automatic instrumentation of CronJob only supports crontab string";

    function fN9(A, B) {
        let Q = !1;
        return new Proxy(A, {
            construct(Z, D) {
                let [G, F, I, Y, W, ...J] = D;
                if (typeof G !== "string") throw new Error(Xp0);
                if (Q) throw new Error(`A job named '${B}' has already been scheduled`);
                Q = !0;
                let X = Jp0.replaceCronNames(G);

                function V(K, C) {
                    return Wp0.withMonitor(B, () => {
                        return F(K, C)
                    }, {
                        schedule: {
                            type: "crontab",
                            value: X
                        },
                        timezone: W || void 0
                    })
                }
                return new Z(G, V, I, Y, W, ...J)
            },
            get(Z, D) {
                if (D === "from") return (G) => {
                    let {
                        cronTime: F,
                        onTick: I,
                        timeZone: Y
                    } = G;
                    if (typeof F !== "string") throw new Error(Xp0);
                    if (Q) throw new Error(`A job named '${B}' has already been scheduled`);
                    Q = !0;
                    let W = Jp0.replaceCronNames(F);
                    return G.onTick = (J, X) => {
                        return Wp0.withMonitor(B, () => {
                            return I(J, X)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: W
                            },
                            timezone: Y || void 0
                        })
                    }, Z.from(G)
                };
                else return Z[D]
            }
        })
    }
    Vp0.instrumentCron = fN9
});
var zp0 = E((Hp0) => {
    var {
        _optionalChain: Cp0
    } = EA();
    Object.defineProperty(Hp0, "__esModule", {
        value: !0
    });
    var gN9 = jQ(),
        uN9 = iX1();

    function mN9(A) {
        return new Proxy(A, {
            get(B, Q) {
                if (Q === "schedule" && B.schedule) return new Proxy(B.schedule, {
                    apply(Z, D, G) {
                        let [F, , I] = G;
                        if (!Cp0([I, "optionalAccess", (Y) => Y.name])) throw new Error('Missing "name" for scheduled job. A name is required for Sentry check-in monitoring.');
                        return gN9.withMonitor(I.name, () => {
                            return Z.apply(D, G)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: uN9.replaceCronNames(F)
                            },
                            timezone: Cp0([I, "optionalAccess", (Y) => Y.timezone])
                        })
                    }
                });
                else return B[Q]
            }
        })
    }
    Hp0.instrumentNodeCron = mN9
});
var Up0 = E((Ep0) => {
    Object.defineProperty(Ep0, "__esModule", {
        value: !0
    });
    var cN9 = jQ(),
        lN9 = iX1();

    function pN9(A) {
        return new Proxy(A, {
            get(B, Q) {
                if (Q === "scheduleJob") return new Proxy(B.scheduleJob, {
                    apply(Z, D, G) {
                        let [F, I] = G;
                        if (typeof F !== "string" || typeof I !== "string") throw new Error("Automatic instrumentation of 'node-schedule' requires the first parameter of 'scheduleJob' to be a job name string and the second parameter to be a crontab string");
                        let Y = F,
                            W = I;
                        return cN9.withMonitor(Y, () => {
                            return Z.apply(D, G)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: lN9.replaceCronNames(W)
                            }
                        })
                    }
                });
                return B[Q]
            }
        })
    }
    Ep0.instrumentNodeSchedule = pN9
});
var ol1 = E((Lp0) => {
    Object.defineProperty(Lp0, "__esModule", {
        value: !0
    });
    var iB = jQ(),
        nN9 = Mm0(),
        aN9 = Rl1(),
        sN9 = Pl1(),
        zB1 = ml1(),
        rl1 = EA(),
        rN9 = Kc0(),
        wp0 = ul1(),
        oN9 = qc0(),
        tN9 = jc0(),
        eN9 = gc0(),
        AL9 = mc0(),
        Zy = Ip0(),
        BL9 = LX1(),
        QL9 = xX1(),
        ZL9 = bX1(),
        DL9 = yX1(),
        GL9 = OX1(),
        FL9 = MX1(),
        IL9 = jX1(),
        YL9 = fX1(),
        WL9 = dX1(),
        $p0 = il1(),
        qp0 = gX1(),
        Np0 = TX1(),
        JL9 = pl1(),
        XL9 = Kp0(),
        VL9 = zp0(),
        KL9 = Up0(),
        CL9 = wp0.createGetModuleFromFilename(),
        HL9 = {
            ...iB.Integrations,
            ...eN9,
            ...AL9
        },
        zL9 = {
            instrumentCron: XL9.instrumentCron,
            instrumentNodeCron: VL9.instrumentNodeCron,
            instrumentNodeSchedule: KL9.instrumentNodeSchedule
        };
    Lp0.Hub = iB.Hub;
    Lp0.SDK_VERSION = iB.SDK_VERSION;
    Lp0.SEMANTIC_ATTRIBUTE_SENTRY_OP = iB.SEMANTIC_ATTRIBUTE_SENTRY_OP;
    Lp0.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN = iB.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN;
    Lp0.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE = iB.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE;
    Lp0.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE = iB.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE;
    Lp0.Scope = iB.Scope;
    Lp0.addBreadcrumb = iB.addBreadcrumb;
    Lp0.addEventProcessor = iB.addEventProcessor;
    Lp0.addGlobalEventProcessor = iB.addGlobalEventProcessor;
    Lp0.addIntegration = iB.addIntegration;
    Lp0.captureCheckIn = iB.captureCheckIn;
    Lp0.captureEvent = iB.captureEvent;
    Lp0.captureException = iB.captureException;
    Lp0.captureMessage = iB.captureMessage;
    Lp0.captureSession = iB.captureSession;
    Lp0.close = iB.close;
    Lp0.configureScope = iB.configureScope;
    Lp0.continueTrace = iB.continueTrace;
    Lp0.createTransport = iB.createTransport;
    Lp0.endSession = iB.endSession;
    Lp0.extractTraceparentData = iB.extractTraceparentData;
    Lp0.flush = iB.flush;
    Lp0.functionToStringIntegration = iB.functionToStringIntegration;
    Lp0.getActiveSpan = iB.getActiveSpan;
    Lp0.getActiveTransaction = iB.getActiveTransaction;
    Lp0.getClient = iB.getClient;
    Lp0.getCurrentHub = iB.getCurrentHub;
    Lp0.getCurrentScope = iB.getCurrentScope;
    Lp0.getGlobalScope = iB.getGlobalScope;
    Lp0.getHubFromCarrier = iB.getHubFromCarrier;
    Lp0.getIsolationScope = iB.getIsolationScope;
    Lp0.getSpanStatusFromHttpCode = iB.getSpanStatusFromHttpCode;
    Lp0.inboundFiltersIntegration = iB.inboundFiltersIntegration;
    Lp0.isInitialized = iB.isInitialized;
    Lp0.lastEventId = iB.lastEventId;
    Lp0.linkedErrorsIntegration = iB.linkedErrorsIntegration;
    Lp0.makeMain = iB.makeMain;
    Lp0.metrics = iB.metrics;
    Lp0.parameterize = iB.parameterize;
    Lp0.requestDataIntegration = iB.requestDataIntegration;
    Lp0.runWithAsyncContext = iB.runWithAsyncContext;
    Lp0.setContext = iB.setContext;
    Lp0.setCurrentClient = iB.setCurrentClient;
    Lp0.setExtra = iB.setExtra;
    Lp0.setExtras = iB.setExtras;
    Lp0.setHttpStatus = iB.setHttpStatus;
    Lp0.setMeasurement = iB.setMeasurement;
    Lp0.setTag = iB.setTag;
    Lp0.setTags = iB.setTags;
    Lp0.setUser = iB.setUser;
    Lp0.spanStatusfromHttpCode = iB.spanStatusfromHttpCode;
    Lp0.startActiveSpan = iB.startActiveSpan;
    Lp0.startInactiveSpan = iB.startInactiveSpan;
    Lp0.startSession = iB.startSession;
    Lp0.startSpan = iB.startSpan;
    Lp0.startSpanManual = iB.startSpanManual;
    Lp0.startTransaction = iB.startTransaction;
    Lp0.trace = iB.trace;
    Lp0.withActiveSpan = iB.withActiveSpan;
    Lp0.withIsolationScope = iB.withIsolationScope;
    Lp0.withMonitor = iB.withMonitor;
    Lp0.withScope = iB.withScope;
    Lp0.autoDiscoverNodePerformanceMonitoringIntegrations = nN9.autoDiscoverNodePerformanceMonitoringIntegrations;
    Lp0.NodeClient = aN9.NodeClient;
    Lp0.makeNodeTransport = sN9.makeNodeTransport;
    Lp0.defaultIntegrations = zB1.defaultIntegrations;
    Lp0.defaultStackParser = zB1.defaultStackParser;
    Lp0.getDefaultIntegrations = zB1.getDefaultIntegrations;
    Lp0.getSentryRelease = zB1.getSentryRelease;
    Lp0.init = zB1.init;
    Lp0.DEFAULT_USER_INCLUDES = rl1.DEFAULT_USER_INCLUDES;
    Lp0.addRequestDataToEvent = rl1.addRequestDataToEvent;
    Lp0.extractRequestData = rl1.extractRequestData;
    Lp0.deepReadDirSync = rN9.deepReadDirSync;
    Lp0.createGetModuleFromFilename = wp0.createGetModuleFromFilename;
    Lp0.enableAnrDetection = oN9.enableAnrDetection;
    Lp0.Handlers = tN9;
    Lp0.captureConsoleIntegration = Zy.captureConsoleIntegration;
    Lp0.debugIntegration = Zy.debugIntegration;
    Lp0.dedupeIntegration = Zy.dedupeIntegration;
    Lp0.extraErrorDataIntegration = Zy.extraErrorDataIntegration;
    Lp0.httpClientIntegration = Zy.httpClientIntegration;
    Lp0.reportingObserverIntegration = Zy.reportingObserverIntegration;
    Lp0.rewriteFramesIntegration = Zy.rewriteFramesIntegration;
    Lp0.sessionTimingIntegration = Zy.sessionTimingIntegration;
    Lp0.consoleIntegration = BL9.consoleIntegration;
    Lp0.onUncaughtExceptionIntegration = QL9.onUncaughtExceptionIntegration;
    Lp0.onUnhandledRejectionIntegration = ZL9.onUnhandledRejectionIntegration;
    Lp0.modulesIntegration = DL9.modulesIntegration;
    Lp0.contextLinesIntegration = GL9.contextLinesIntegration;
    Lp0.nodeContextIntegration = FL9.nodeContextIntegration;
    Lp0.localVariablesIntegration = IL9.localVariablesIntegration;
    Lp0.spotlightIntegration = YL9.spotlightIntegration;
    Lp0.anrIntegration = WL9.anrIntegration;
    Lp0.hapiErrorPlugin = $p0.hapiErrorPlugin;
    Lp0.hapiIntegration = $p0.hapiIntegration;
    Lp0.Undici = qp0.Undici;
    Lp0.nativeNodeFetchintegration = qp0.nativeNodeFetchintegration;
    Lp0.Http = Np0.Http;
    Lp0.httpIntegration = Np0.httpIntegration;
    Lp0.trpcMiddleware = JL9.trpcMiddleware;
    Lp0.Integrations = HL9;
    Lp0.cron = zL9;
    Lp0.getModuleFromFilename = CL9
});
var U1 = E((nR9) => {
    var wB1 = Symbol.for("react.element"),
        kR9 = Symbol.for("react.portal"),
        _R9 = Symbol.for("react.fragment"),
        xR9 = Symbol.for("react.strict_mode"),
        vR9 = Symbol.for("react.profiler"),
        bR9 = Symbol.for("react.provider"),
        fR9 = Symbol.for("react.context"),
        hR9 = Symbol.for("react.forward_ref"),
        gR9 = Symbol.for("react.suspense"),
        uR9 = Symbol.for("react.memo"),
        mR9 = Symbol.for("react.lazy"),
        gp0 = Symbol.iterator;

    function dR9(A) {
        if (A === null || typeof A !== "object") return null;
        return A = gp0 && A[gp0] || A["@@iterator"], typeof A === "function" ? A : null
    }
    var dp0 = {
            isMounted: function() {
                return !1
            },
            enqueueForceUpdate: function() {},
            enqueueReplaceState: function() {},
            enqueueSetState: function() {}
        },
        cp0 = Object.assign,
        lp0 = {};

    function Ap(A, B, Q) {
        this.props = A, this.context = B, this.refs = lp0, this.updater = Q || dp0
    }
    Ap.prototype.isReactComponent = {};
    Ap.prototype.setState = function(A, B) {
        if (typeof A !== "object" && typeof A !== "function" && A != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, A, B, "setState")
    };
    Ap.prototype.forceUpdate = function(A) {
        this.updater.enqueueForceUpdate(this, A, "forceUpdate")
    };

    function pp0() {}
    pp0.prototype = Ap.prototype;

    function Gp1(A, B, Q) {
        this.props = A, this.context = B, this.refs = lp0, this.updater = Q || dp0
    }
    var Fp1 = Gp1.prototype = new pp0;
    Fp1.constructor = Gp1;
    cp0(Fp1, Ap.prototype);
    Fp1.isPureReactComponent = !0;
    var up0 = Array.isArray,
        ip0 = Object.prototype.hasOwnProperty,
        Ip1 = {
            current: null
        },
        np0 = {
            key: !0,
            ref: !0,
            __self: !0,
            __source: !0
        };

    function ap0(A, B, Q) {
        var Z, D = {},
            G = null,
            F = null;
        if (B != null)
            for (Z in B.ref !== void 0 && (F = B.ref), B.key !== void 0 && (G = "" + B.key), B) ip0.call(B, Z) && !np0.hasOwnProperty(Z) && (D[Z] = B[Z]);
        var I = arguments.length - 2;
        if (I === 1) D.children = Q;
        else if (1 < I) {
            for (var Y = Array(I), W = 0; W < I; W++) Y[W] = arguments[W + 2];
            D.children = Y
        }
        if (A && A.defaultProps)
            for (Z in I = A.defaultProps, I) D[Z] === void 0 && (D[Z] = I[Z]);
        return {
            $$typeof: wB1,
            type: A,
            key: G,
            ref: F,
            props: D,
            _owner: Ip1.current
        }
    }

    function cR9(A, B) {
        return {
            $$typeof: wB1,
            type: A.type,
            key: B,
            ref: A.ref,
            props: A.props,
            _owner: A._owner
        }
    }

    function Yp1(A) {
        return typeof A === "object" && A !== null && A.$$typeof === wB1
    }

    function lR9(A) {
        var B = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + A.replace(/[=:]/g, function(Q) {
            return B[Q]
        })
    }
    var mp0 = /\/+/g;

    function Dp1(A, B) {
        return typeof A === "object" && A !== null && A.key != null ? lR9("" + A.key) : B.toString(36)
    }

    function oX1(A, B, Q, Z, D) {
        var G = typeof A;
        if (G === "undefined" || G === "boolean") A = null;
        var F = !1;
        if (A === null) F = !0;
        else switch (G) {
            case "string":
            case "number":
                F = !0;
                break;
            case "object":
                switch (A.$$typeof) {
                    case wB1:
                    case kR9:
                        F = !0
                }
        }
        if (F) return F = A, D = D(F), A = Z === "" ? "." + Dp1(F, 0) : Z, up0(D) ? (Q = "", A != null && (Q = A.replace(mp0, "$&/") + "/"), oX1(D, B, Q, "", function(W) {
            return W
        })) : D != null && (Yp1(D) && (D = cR9(D, Q + (!D.key || F && F.key === D.key ? "" : ("" + D.key).replace(mp0, "$&/") + "/") + A)), B.push(D)), 1;
        if (F = 0, Z = Z === "" ? "." : Z + ":", up0(A))
            for (var I = 0; I < A.length; I++) {
                G = A[I];
                var Y = Z + Dp1(G, I);
                F += oX1(G, B, Q, Y, D)
            } else if (Y = dR9(A), typeof Y === "function")
                for (A = Y.call(A), I = 0; !(G = A.next()).done;) G = G.value, Y = Z + Dp1(G, I++), F += oX1(G, B, Q, Y, D);
            else if (G === "object") throw B = String(A), Error("Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead.");
        return F
    }

    function rX1(A, B, Q) {
        if (A == null) return A;
        var Z = [],
            D = 0;
        return oX1(A, Z, "", "", function(G) {
            return B.call(Q, G, D++)
        }), Z
    }

    function pR9(A) {
        if (A._status === -1) {
            var B = A._result;
            B = B(), B.then(function(Q) {
                if (A._status === 0 || A._status === -1) A._status = 1, A._result = Q
            }, function(Q) {
                if (A._status === 0 || A._status === -1) A._status = 2, A._result = Q
            }), A._status === -1 && (A._status = 0, A._result = B)
        }
        if (A._status === 1) return A._result.default;
        throw A._result
    }
    var uJ = {
            current: null
        },
        tX1 = {
            transition: null
        },
        iR9 = {
            ReactCurrentDispatcher: uJ,
            ReactCurrentBatchConfig: tX1,
            ReactCurrentOwner: Ip1
        };

    function sp0() {
        throw Error("act(...) is not supported in production builds of React.")
    }
    nR9.Children = {
        map: rX1,
        forEach: function(A, B, Q) {
            rX1(A, function() {
                B.apply(this, arguments)
            }, Q)
        },
        count: function(A) {
            var B = 0;
            return rX1(A, function() {
                B++
            }), B
        },
        toArray: function(A) {
            return rX1(A, function(B) {
                return B
            }) || []
        },
        only: function(A) {
            if (!Yp1(A)) throw Error("React.Children.only expected to receive a single React element child.");
            return A
        }
    };
    nR9.Component = Ap;
    nR9.Fragment = _R9;
    nR9.Profiler = vR9;
    nR9.PureComponent = Gp1;
    nR9.StrictMode = xR9;
    nR9.Suspense = gR9;
    nR9.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = iR9;
    nR9.act = sp0;
    nR9.cloneElement = function(A, B, Q) {
        if (A === null || A === void 0) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + A + ".");
        var Z = cp0({}, A.props),
            D = A.key,
            G = A.ref,
            F = A._owner;
        if (B != null) {
            if (B.ref !== void 0 && (G = B.ref, F = Ip1.current), B.key !== void 0 && (D = "" + B.key), A.type && A.type.defaultProps) var I = A.type.defaultProps;
            for (Y in B) ip0.call(B, Y) && !np0.hasOwnProperty(Y) && (Z[Y] = B[Y] === void 0 && I !== void 0 ? I[Y] : B[Y])
        }
        var Y = arguments.length - 2;
        if (Y === 1) Z.children = Q;
        else if (1 < Y) {
            I = Array(Y);
            for (var W = 0; W < Y; W++) I[W] = arguments[W + 2];
            Z.children = I
        }
        return {
            $$typeof: wB1,
            type: A.type,
            key: D,
            ref: G,
            props: Z,
            _owner: F
        }
    };
    nR9.createContext = function(A) {
        return A = {
            $$typeof: fR9,
            _currentValue: A,
            _currentValue2: A,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        }, A.Provider = {
            $$typeof: bR9,
            _context: A
        }, A.Consumer = A
    };
    nR9.createElement = ap0;
    nR9.createFactory = function(A) {
        var B = ap0.bind(null, A);
        return B.type = A, B
    };
    nR9.createRef = function() {
        return {
            current: null
        }
    };
    nR9.forwardRef = function(A) {
        return {
            $$typeof: hR9,
            render: A
        }
    };
    nR9.isValidElement = Yp1;
    nR9.lazy = function(A) {
        return {
            $$typeof: mR9,
            _payload: {
                _status: -1,
                _result: A
            },
            _init: pR9
        }
    };
    nR9.memo = function(A, B) {
        return {
            $$typeof: uR9,
            type: A,
            compare: B === void 0 ? null : B
        }
    };
    nR9.startTransition = function(A) {
        var B = tX1.transition;
        tX1.transition = {};
        try {
            A()
        } finally {
            tX1.transition = B
        }
    };
    nR9.unstable_act = sp0;
    nR9.useCallback = function(A, B) {
        return uJ.current.useCallback(A, B)
    };
    nR9.useContext = function(A) {
        return uJ.current.useContext(A)
    };
    nR9.useDebugValue = function() {};
    nR9.useDeferredValue = function(A) {
        return uJ.current.useDeferredValue(A)
    };
    nR9.useEffect = function(A, B) {
        return uJ.current.useEffect(A, B)
    };
    nR9.useId = function() {
        return uJ.current.useId()
    };
    nR9.useImperativeHandle = function(A, B, Q) {
        return uJ.current.useImperativeHandle(A, B, Q)
    };
    nR9.useInsertionEffect = function(A, B) {
        return uJ.current.useInsertionEffect(A, B)
    };
    nR9.useLayoutEffect = function(A, B) {
        return uJ.current.useLayoutEffect(A, B)
    };
    nR9.useMemo = function(A, B) {
        return uJ.current.useMemo(A, B)
    };
    nR9.useReducer = function(A, B, Q) {
        return uJ.current.useReducer(A, B, Q)
    };
    nR9.useRef = function(A) {
        return uJ.current.useRef(A)
    };
    nR9.useState = function(A) {
        return uJ.current.useState(A)
    };
    nR9.useSyncExternalStore = function(A, B, Q) {
        return uJ.current.useSyncExternalStore(A, B, Q)
    };
    nR9.useTransition = function() {
        return uJ.current.useTransition()
    };
    nR9.version = "18.3.1"
});
var Ii0 = E((Zp8, Fi0) => {
    var Gi0 = W1("stream").Stream,
        CT9 = W1("util");
    Fi0.exports = Gw;

    function Gw() {
        this.source = null, this.dataSize = 0, this.maxDataSize = 1048576, this.pauseStream = !0, this._maxDataSizeExceeded = !1, this._released = !1, this._bufferedEvents = []
    }
    CT9.inherits(Gw, Gi0);
    Gw.create = function(A, B) {
        var Q = new this;
        B = B || {};
        for (var Z in B) Q[Z] = B[Z];
        Q.source = A;
        var D = A.emit;
        if (A.emit = function() {
                return Q._handleEmit(arguments), D.apply(A, arguments)
            }, A.on("error", function() {}), Q.pauseStream) A.pause();
        return Q
    };
    Object.defineProperty(Gw.prototype, "readable", {
        configurable: !0,
        enumerable: !0,
        get: function() {
            return this.source.readable
        }
    });
    Gw.prototype.setEncoding = function() {
        return this.source.setEncoding.apply(this.source, arguments)
    };
    Gw.prototype.resume = function() {
        if (!this._released) this.release();
        this.source.resume()
    };
    Gw.prototype.pause = function() {
        this.source.pause()
    };
    Gw.prototype.release = function() {
        this._released = !0, this._bufferedEvents.forEach(function(A) {
            this.emit.apply(this, A)
        }.bind(this)), this._bufferedEvents = []
    };
    Gw.prototype.pipe = function() {
        var A = Gi0.prototype.pipe.apply(this, arguments);
        return this.resume(), A
    };
    Gw.prototype._handleEmit = function(A) {
        if (this._released) {
            this.emit.apply(this, A);
            return
        }
        if (A[0] === "data") this.dataSize += A[1].length, this._checkIfMaxDataSizeExceeded();
        this._bufferedEvents.push(A)
    };
    Gw.prototype._checkIfMaxDataSizeExceeded = function() {
        if (this._maxDataSizeExceeded) return;
        if (this.dataSize <= this.maxDataSize) return;
        this._maxDataSizeExceeded = !0;
        var A = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
        this.emit("error", new Error(A))
    }
});
var Xi0 = E((Dp8, Ji0) => {
    var HT9 = W1("util"),
        Wi0 = W1("stream").Stream,
        Yi0 = Ii0();
    Ji0.exports = XD;

    function XD() {
        this.writable = !1, this.readable = !0, this.dataSize = 0, this.maxDataSize = 2097152, this.pauseStreams = !0, this._released = !1, this._streams = [], this._currentStream = null, this._insideLoop = !1, this._pendingNext = !1
    }
    HT9.inherits(XD, Wi0);
    XD.create = function(A) {
        var B = new this;
        A = A || {};
        for (var Q in A) B[Q] = A[Q];
        return B
    };
    XD.isStreamLike = function(A) {
        return typeof A !== "function" && typeof A !== "string" && typeof A !== "boolean" && typeof A !== "number" && !Buffer.isBuffer(A)
    };
    XD.prototype.append = function(A) {
        var B = XD.isStreamLike(A);
        if (B) {
            if (!(A instanceof Yi0)) {
                var Q = Yi0.create(A, {
                    maxDataSize: 1 / 0,
                    pauseStream: this.pauseStreams
                });
                A.on("data", this._checkDataSize.bind(this)), A = Q
            }
            if (this._handleErrors(A), this.pauseStreams) A.pause()
        }
        return this._streams.push(A), this
    };
    XD.prototype.pipe = function(A, B) {
        return Wi0.prototype.pipe.call(this, A, B), this.resume(), A
    };
    XD.prototype._getNext = function() {
        if (this._currentStream = null, this._insideLoop) {
            this._pendingNext = !0;
            return
        }
        this._insideLoop = !0;
        try {
            do this._pendingNext = !1, this._realGetNext(); while (this._pendingNext)
        } finally {
            this._insideLoop = !1
        }
    };
    XD.prototype._realGetNext = function() {
        var A = this._streams.shift();
        if (typeof A == "undefined") {
            this.end();
            return
        }
        if (typeof A !== "function") {
            this._pipeNext(A);
            return
        }
        var B = A;
        B(function(Q) {
            var Z = XD.isStreamLike(Q);
            if (Z) Q.on("data", this._checkDataSize.bind(this)), this._handleErrors(Q);
            this._pipeNext(Q)
        }.bind(this))
    };
    XD.prototype._pipeNext = function(A) {
        this._currentStream = A;
        var B = XD.isStreamLike(A);
        if (B) {
            A.on("end", this._getNext.bind(this)), A.pipe(this, {
                end: !1
            });
            return
        }
        var Q = A;
        this.write(Q), this._getNext()
    };
    XD.prototype._handleErrors = function(A) {
        var B = this;
        A.on("error", function(Q) {
            B._emitError(Q)
        })
    };
    XD.prototype.write = function(A) {
        this.emit("data", A)
    };
    XD.prototype.pause = function() {
        if (!this.pauseStreams) return;
        if (this.pauseStreams && this._currentStream && typeof this._currentStream.pause == "function") this._currentStream.pause();
        this.emit("pause")
    };
    XD.prototype.resume = function() {
        if (!this._released) this._released = !0, this.writable = !0, this._getNext();
        if (this.pauseStreams && this._currentStream && typeof this._currentStream.resume == "function") this._currentStream.resume();
        this.emit("resume")
    };
    XD.prototype.end = function() {
        this._reset(), this.emit("end")
    };
    XD.prototype.destroy = function() {
        this._reset(), this.emit("close")
    };
    XD.prototype._reset = function() {
        this.writable = !1, this._streams = [], this._currentStream = null
    };
    XD.prototype._checkDataSize = function() {
        if (this._updateDataSize(), this.dataSize <= this.maxDataSize) return;
        var A = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
        this._emitError(new Error(A))
    };
    XD.prototype._updateDataSize = function() {
        this.dataSize = 0;
        var A = this;
        if (this._streams.forEach(function(B) {
                if (!B.dataSize) return;
                A.dataSize += B.dataSize
            }), this._currentStream && this._currentStream.dataSize) this.dataSize += this._currentStream.dataSize
    };
    XD.prototype._emitError = function(A) {
        this._reset(), this.emit("error", A)
    }
});
var Vi0 = E((Gp8, zT9) => {
    zT9.exports = {
        "application/1d-interleaved-parityfec": {
            source: "iana"
        },
        "application/3gpdash-qoe-report+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/3gpp-ims+xml": {
            source: "iana",
            compressible: !0
        },
        "application/3gpphal+json": {
            source: "iana",
            compressible: !0
        },
        "application/3gpphalforms+json": {
            source: "iana",
            compressible: !0
        },
        "application/a2l": {
            source: "iana"
        },
        "application/ace+cbor": {
            source: "iana"
        },
        "application/activemessage": {
            source: "iana"
        },
        "application/activity+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-costmap+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-costmapfilter+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-directory+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-endpointcost+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-endpointcostparams+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-endpointprop+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-endpointpropparams+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-error+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-networkmap+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-networkmapfilter+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-updatestreamcontrol+json": {
            source: "iana",
            compressible: !0
        },
        "application/alto-updatestreamparams+json": {
            source: "iana",
            compressible: !0
        },
        "application/aml": {
            source: "iana"
        },
        "application/andrew-inset": {
            source: "iana",
            extensions: ["ez"]
        },
        "application/applefile": {
            source: "iana"
        },
        "application/applixware": {
            source: "apache",
            extensions: ["aw"]
        },
        "application/at+jwt": {
            source: "iana"
        },
        "application/atf": {
            source: "iana"
        },
        "application/atfx": {
            source: "iana"
        },
        "application/atom+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["atom"]
        },
        "application/atomcat+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["atomcat"]
        },
        "application/atomdeleted+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["atomdeleted"]
        },
        "application/atomicmail": {
            source: "iana"
        },
        "application/atomsvc+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["atomsvc"]
        },
        "application/atsc-dwd+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["dwd"]
        },
        "application/atsc-dynamic-event-message": {
            source: "iana"
        },
        "application/atsc-held+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["held"]
        },
        "application/atsc-rdt+json": {
            source: "iana",
            compressible: !0
        },
        "application/atsc-rsat+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rsat"]
        },
        "application/atxml": {
            source: "iana"
        },
        "application/auth-policy+xml": {
            source: "iana",
            compressible: !0
        },
        "application/bacnet-xdd+zip": {
            source: "iana",
            compressible: !1
        },
        "application/batch-smtp": {
            source: "iana"
        },
        "application/bdoc": {
            compressible: !1,
            extensions: ["bdoc"]
        },
        "application/beep+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/calendar+json": {
            source: "iana",
            compressible: !0
        },
        "application/calendar+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xcs"]
        },
        "application/call-completion": {
            source: "iana"
        },
        "application/cals-1840": {
            source: "iana"
        },
        "application/captive+json": {
            source: "iana",
            compressible: !0
        },
        "application/cbor": {
            source: "iana"
        },
        "application/cbor-seq": {
            source: "iana"
        },
        "application/cccex": {
            source: "iana"
        },
        "application/ccmp+xml": {
            source: "iana",
            compressible: !0
        },
        "application/ccxml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["ccxml"]
        },
        "application/cdfx+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["cdfx"]
        },
        "application/cdmi-capability": {
            source: "iana",
            extensions: ["cdmia"]
        },
        "application/cdmi-container": {
            source: "iana",
            extensions: ["cdmic"]
        },
        "application/cdmi-domain": {
            source: "iana",
            extensions: ["cdmid"]
        },
        "application/cdmi-object": {
            source: "iana",
            extensions: ["cdmio"]
        },
        "application/cdmi-queue": {
            source: "iana",
            extensions: ["cdmiq"]
        },
        "application/cdni": {
            source: "iana"
        },
        "application/cea": {
            source: "iana"
        },
        "application/cea-2018+xml": {
            source: "iana",
            compressible: !0
        },
        "application/cellml+xml": {
            source: "iana",
            compressible: !0
        },
        "application/cfw": {
            source: "iana"
        },
        "application/city+json": {
            source: "iana",
            compressible: !0
        },
        "application/clr": {
            source: "iana"
        },
        "application/clue+xml": {
            source: "iana",
            compressible: !0
        },
        "application/clue_info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/cms": {
            source: "iana"
        },
        "application/cnrp+xml": {
            source: "iana",
            compressible: !0
        },
        "application/coap-group+json": {
            source: "iana",
            compressible: !0
        },
        "application/coap-payload": {
            source: "iana"
        },
        "application/commonground": {
            source: "iana"
        },
        "application/conference-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/cose": {
            source: "iana"
        },
        "application/cose-key": {
            source: "iana"
        },
        "application/cose-key-set": {
            source: "iana"
        },
        "application/cpl+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["cpl"]
        },
        "application/csrattrs": {
            source: "iana"
        },
        "application/csta+xml": {
            source: "iana",
            compressible: !0
        },
        "application/cstadata+xml": {
            source: "iana",
            compressible: !0
        },
        "application/csvm+json": {
            source: "iana",
            compressible: !0
        },
        "application/cu-seeme": {
            source: "apache",
            extensions: ["cu"]
        },
        "application/cwt": {
            source: "iana"
        },
        "application/cybercash": {
            source: "iana"
        },
        "application/dart": {
            compressible: !0
        },
        "application/dash+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mpd"]
        },
        "application/dash-patch+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mpp"]
        },
        "application/dashdelta": {
            source: "iana"
        },
        "application/davmount+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["davmount"]
        },
        "application/dca-rft": {
            source: "iana"
        },
        "application/dcd": {
            source: "iana"
        },
        "application/dec-dx": {
            source: "iana"
        },
        "application/dialog-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/dicom": {
            source: "iana"
        },
        "application/dicom+json": {
            source: "iana",
            compressible: !0
        },
        "application/dicom+xml": {
            source: "iana",
            compressible: !0
        },
        "application/dii": {
            source: "iana"
        },
        "application/dit": {
            source: "iana"
        },
        "application/dns": {
            source: "iana"
        },
        "application/dns+json": {
            source: "iana",
            compressible: !0
        },
        "application/dns-message": {
            source: "iana"
        },
        "application/docbook+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["dbk"]
        },
        "application/dots+cbor": {
            source: "iana"
        },
        "application/dskpp+xml": {
            source: "iana",
            compressible: !0
        },
        "application/dssc+der": {
            source: "iana",
            extensions: ["dssc"]
        },
        "application/dssc+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xdssc"]
        },
        "application/dvcs": {
            source: "iana"
        },
        "application/ecmascript": {
            source: "iana",
            compressible: !0,
            extensions: ["es", "ecma"]
        },
        "application/edi-consent": {
            source: "iana"
        },
        "application/edi-x12": {
            source: "iana",
            compressible: !1
        },
        "application/edifact": {
            source: "iana",
            compressible: !1
        },
        "application/efi": {
            source: "iana"
        },
        "application/elm+json": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/elm+xml": {
            source: "iana",
            compressible: !0
        },
        "application/emergencycalldata.cap+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/emergencycalldata.comment+xml": {
            source: "iana",
            compressible: !0
        },
        "application/emergencycalldata.control+xml": {
            source: "iana",
            compressible: !0
        },
        "application/emergencycalldata.deviceinfo+xml": {
            source: "iana",
            compressible: !0
        },
        "application/emergencycalldata.ecall.msd": {
            source: "iana"
        },
        "application/emergencycalldata.providerinfo+xml": {
            source: "iana",
            compressible: !0
        },
        "application/emergencycalldata.serviceinfo+xml": {
            source: "iana",
            compressible: !0
        },
        "application/emergencycalldata.subscriberinfo+xml": {
            source: "iana",
            compressible: !0
        },
        "application/emergencycalldata.veds+xml": {
            source: "iana",
            compressible: !0
        },
        "application/emma+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["emma"]
        },
        "application/emotionml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["emotionml"]
        },
        "application/encaprtp": {
            source: "iana"
        },
        "application/epp+xml": {
            source: "iana",
            compressible: !0
        },
        "application/epub+zip": {
            source: "iana",
            compressible: !1,
            extensions: ["epub"]
        },
        "application/eshop": {
            source: "iana"
        },
        "application/exi": {
            source: "iana",
            extensions: ["exi"]
        },
        "application/expect-ct-report+json": {
            source: "iana",
            compressible: !0
        },
        "application/express": {
            source: "iana",
            extensions: ["exp"]
        },
        "application/fastinfoset": {
            source: "iana"
        },
        "application/fastsoap": {
            source: "iana"
        },
        "application/fdt+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["fdt"]
        },
        "application/fhir+json": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/fhir+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/fido.trusted-apps+json": {
            compressible: !0
        },
        "application/fits": {
            source: "iana"
        },
        "application/flexfec": {
            source: "iana"
        },
        "application/font-sfnt": {
            source: "iana"
        },
        "application/font-tdpfr": {
            source: "iana",
            extensions: ["pfr"]
        },
        "application/font-woff": {
            source: "iana",
            compressible: !1
        },
        "application/framework-attributes+xml": {
            source: "iana",
            compressible: !0
        },
        "application/geo+json": {
            source: "iana",
            compressible: !0,
            extensions: ["geojson"]
        },
        "application/geo+json-seq": {
            source: "iana"
        },
        "application/geopackage+sqlite3": {
            source: "iana"
        },
        "application/geoxacml+xml": {
            source: "iana",
            compressible: !0
        },
        "application/gltf-buffer": {
            source: "iana"
        },
        "application/gml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["gml"]
        },
        "application/gpx+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["gpx"]
        },
        "application/gxf": {
            source: "apache",
            extensions: ["gxf"]
        },
        "application/gzip": {
            source: "iana",
            compressible: !1,
            extensions: ["gz"]
        },
        "application/h224": {
            source: "iana"
        },
        "application/held+xml": {
            source: "iana",
            compressible: !0
        },
        "application/hjson": {
            extensions: ["hjson"]
        },
        "application/http": {
            source: "iana"
        },
        "application/hyperstudio": {
            source: "iana",
            extensions: ["stk"]
        },
        "application/ibe-key-request+xml": {
            source: "iana",
            compressible: !0
        },
        "application/ibe-pkg-reply+xml": {
            source: "iana",
            compressible: !0
        },
        "application/ibe-pp-data": {
            source: "iana"
        },
        "application/iges": {
            source: "iana"
        },
        "application/im-iscomposing+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/index": {
            source: "iana"
        },
        "application/index.cmd": {
            source: "iana"
        },
        "application/index.obj": {
            source: "iana"
        },
        "application/index.response": {
            source: "iana"
        },
        "application/index.vnd": {
            source: "iana"
        },
        "application/inkml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["ink", "inkml"]
        },
        "application/iotp": {
            source: "iana"
        },
        "application/ipfix": {
            source: "iana",
            extensions: ["ipfix"]
        },
        "application/ipp": {
            source: "iana"
        },
        "application/isup": {
            source: "iana"
        },
        "application/its+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["its"]
        },
        "application/java-archive": {
            source: "apache",
            compressible: !1,
            extensions: ["jar", "war", "ear"]
        },
        "application/java-serialized-object": {
            source: "apache",
            compressible: !1,
            extensions: ["ser"]
        },
        "application/java-vm": {
            source: "apache",
            compressible: !1,
            extensions: ["class"]
        },
        "application/javascript": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["js", "mjs"]
        },
        "application/jf2feed+json": {
            source: "iana",
            compressible: !0
        },
        "application/jose": {
            source: "iana"
        },
        "application/jose+json": {
            source: "iana",
            compressible: !0
        },
        "application/jrd+json": {
            source: "iana",
            compressible: !0
        },
        "application/jscalendar+json": {
            source: "iana",
            compressible: !0
        },
        "application/json": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["json", "map"]
        },
        "application/json-patch+json": {
            source: "iana",
            compressible: !0
        },
        "application/json-seq": {
            source: "iana"
        },
        "application/json5": {
            extensions: ["json5"]
        },
        "application/jsonml+json": {
            source: "apache",
            compressible: !0,
            extensions: ["jsonml"]
        },
        "application/jwk+json": {
            source: "iana",
            compressible: !0
        },
        "application/jwk-set+json": {
            source: "iana",
            compressible: !0
        },
        "application/jwt": {
            source: "iana"
        },
        "application/kpml-request+xml": {
            source: "iana",
            compressible: !0
        },
        "application/kpml-response+xml": {
            source: "iana",
            compressible: !0
        },
        "application/ld+json": {
            source: "iana",
            compressible: !0,
            extensions: ["jsonld"]
        },
        "application/lgr+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["lgr"]
        },
        "application/link-format": {
            source: "iana"
        },
        "application/load-control+xml": {
            source: "iana",
            compressible: !0
        },
        "application/lost+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["lostxml"]
        },
        "application/lostsync+xml": {
            source: "iana",
            compressible: !0
        },
        "application/lpf+zip": {
            source: "iana",
            compressible: !1
        },
        "application/lxf": {
            source: "iana"
        },
        "application/mac-binhex40": {
            source: "iana",
            extensions: ["hqx"]
        },
        "application/mac-compactpro": {
            source: "apache",
            extensions: ["cpt"]
        },
        "application/macwriteii": {
            source: "iana"
        },
        "application/mads+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mads"]
        },
        "application/manifest+json": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["webmanifest"]
        },
        "application/marc": {
            source: "iana",
            extensions: ["mrc"]
        },
        "application/marcxml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mrcx"]
        },
        "application/mathematica": {
            source: "iana",
            extensions: ["ma", "nb", "mb"]
        },
        "application/mathml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mathml"]
        },
        "application/mathml-content+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mathml-presentation+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-associated-procedure-description+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-deregister+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-envelope+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-msk+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-msk-response+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-protection-description+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-reception-report+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-register+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-register-response+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-schedule+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbms-user-service-description+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mbox": {
            source: "iana",
            extensions: ["mbox"]
        },
        "application/media-policy-dataset+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mpf"]
        },
        "application/media_control+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mediaservercontrol+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mscml"]
        },
        "application/merge-patch+json": {
            source: "iana",
            compressible: !0
        },
        "application/metalink+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["metalink"]
        },
        "application/metalink4+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["meta4"]
        },
        "application/mets+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mets"]
        },
        "application/mf4": {
            source: "iana"
        },
        "application/mikey": {
            source: "iana"
        },
        "application/mipc": {
            source: "iana"
        },
        "application/missing-blocks+cbor-seq": {
            source: "iana"
        },
        "application/mmt-aei+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["maei"]
        },
        "application/mmt-usd+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["musd"]
        },
        "application/mods+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mods"]
        },
        "application/moss-keys": {
            source: "iana"
        },
        "application/moss-signature": {
            source: "iana"
        },
        "application/mosskey-data": {
            source: "iana"
        },
        "application/mosskey-request": {
            source: "iana"
        },
        "application/mp21": {
            source: "iana",
            extensions: ["m21", "mp21"]
        },
        "application/mp4": {
            source: "iana",
            extensions: ["mp4s", "m4p"]
        },
        "application/mpeg4-generic": {
            source: "iana"
        },
        "application/mpeg4-iod": {
            source: "iana"
        },
        "application/mpeg4-iod-xmt": {
            source: "iana"
        },
        "application/mrb-consumer+xml": {
            source: "iana",
            compressible: !0
        },
        "application/mrb-publish+xml": {
            source: "iana",
            compressible: !0
        },
        "application/msc-ivr+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/msc-mixer+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/msword": {
            source: "iana",
            compressible: !1,
            extensions: ["doc", "dot"]
        },
        "application/mud+json": {
            source: "iana",
            compressible: !0
        },
        "application/multipart-core": {
            source: "iana"
        },
        "application/mxf": {
            source: "iana",
            extensions: ["mxf"]
        },
        "application/n-quads": {
            source: "iana",
            extensions: ["nq"]
        },
        "application/n-triples": {
            source: "iana",
            extensions: ["nt"]
        },
        "application/nasdata": {
            source: "iana"
        },
        "application/news-checkgroups": {
            source: "iana",
            charset: "US-ASCII"
        },
        "application/news-groupinfo": {
            source: "iana",
            charset: "US-ASCII"
        },
        "application/news-transmission": {
            source: "iana"
        },
        "application/nlsml+xml": {
            source: "iana",
            compressible: !0
        },
        "application/node": {
            source: "iana",
            extensions: ["cjs"]
        },
        "application/nss": {
            source: "iana"
        },
        "application/oauth-authz-req+jwt": {
            source: "iana"
        },
        "application/oblivious-dns-message": {
            source: "iana"
        },
        "application/ocsp-request": {
            source: "iana"
        },
        "application/ocsp-response": {
            source: "iana"
        },
        "application/octet-stream": {
            source: "iana",
            compressible: !1,
            extensions: ["bin", "dms", "lrf", "mar", "so", "dist", "distz", "pkg", "bpk", "dump", "elc", "deploy", "exe", "dll", "deb", "dmg", "iso", "img", "msi", "msp", "msm", "buffer"]
        },
        "application/oda": {
            source: "iana",
            extensions: ["oda"]
        },
        "application/odm+xml": {
            source: "iana",
            compressible: !0
        },
        "application/odx": {
            source: "iana"
        },
        "application/oebps-package+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["opf"]
        },
        "application/ogg": {
            source: "iana",
            compressible: !1,
            extensions: ["ogx"]
        },
        "application/omdoc+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["omdoc"]
        },
        "application/onenote": {
            source: "apache",
            extensions: ["onetoc", "onetoc2", "onetmp", "onepkg"]
        },
        "application/opc-nodeset+xml": {
            source: "iana",
            compressible: !0
        },
        "application/oscore": {
            source: "iana"
        },
        "application/oxps": {
            source: "iana",
            extensions: ["oxps"]
        },
        "application/p21": {
            source: "iana"
        },
        "application/p21+zip": {
            source: "iana",
            compressible: !1
        },
        "application/p2p-overlay+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["relo"]
        },
        "application/parityfec": {
            source: "iana"
        },
        "application/passport": {
            source: "iana"
        },
        "application/patch-ops-error+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xer"]
        },
        "application/pdf": {
            source: "iana",
            compressible: !1,
            extensions: ["pdf"]
        },
        "application/pdx": {
            source: "iana"
        },
        "application/pem-certificate-chain": {
            source: "iana"
        },
        "application/pgp-encrypted": {
            source: "iana",
            compressible: !1,
            extensions: ["pgp"]
        },
        "application/pgp-keys": {
            source: "iana",
            extensions: ["asc"]
        },
        "application/pgp-signature": {
            source: "iana",
            extensions: ["asc", "sig"]
        },
        "application/pics-rules": {
            source: "apache",
            extensions: ["prf"]
        },
        "application/pidf+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/pidf-diff+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/pkcs10": {
            source: "iana",
            extensions: ["p10"]
        },
        "application/pkcs12": {
            source: "iana"
        },
        "application/pkcs7-mime": {
            source: "iana",
            extensions: ["p7m", "p7c"]
        },
        "application/pkcs7-signature": {
            source: "iana",
            extensions: ["p7s"]
        },
        "application/pkcs8": {
            source: "iana",
            extensions: ["p8"]
        },
        "application/pkcs8-encrypted": {
            source: "iana"
        },
        "application/pkix-attr-cert": {
            source: "iana",
            extensions: ["ac"]
        },
        "application/pkix-cert": {
            source: "iana",
            extensions: ["cer"]
        },
        "application/pkix-crl": {
            source: "iana",
            extensions: ["crl"]
        },
        "application/pkix-pkipath": {
            source: "iana",
            extensions: ["pkipath"]
        },
        "application/pkixcmp": {
            source: "iana",
            extensions: ["pki"]
        },
        "application/pls+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["pls"]
        },
        "application/poc-settings+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/postscript": {
            source: "iana",
            compressible: !0,
            extensions: ["ai", "eps", "ps"]
        },
        "application/ppsp-tracker+json": {
            source: "iana",
            compressible: !0
        },
        "application/problem+json": {
            source: "iana",
            compressible: !0
        },
        "application/problem+xml": {
            source: "iana",
            compressible: !0
        },
        "application/provenance+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["provx"]
        },
        "application/prs.alvestrand.titrax-sheet": {
            source: "iana"
        },
        "application/prs.cww": {
            source: "iana",
            extensions: ["cww"]
        },
        "application/prs.cyn": {
            source: "iana",
            charset: "7-BIT"
        },
        "application/prs.hpub+zip": {
            source: "iana",
            compressible: !1
        },
        "application/prs.nprend": {
            source: "iana"
        },
        "application/prs.plucker": {
            source: "iana"
        },
        "application/prs.rdf-xml-crypt": {
            source: "iana"
        },
        "application/prs.xsf+xml": {
            source: "iana",
            compressible: !0
        },
        "application/pskc+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["pskcxml"]
        },
        "application/pvd+json": {
            source: "iana",
            compressible: !0
        },
        "application/qsig": {
            source: "iana"
        },
        "application/raml+yaml": {
            compressible: !0,
            extensions: ["raml"]
        },
        "application/raptorfec": {
            source: "iana"
        },
        "application/rdap+json": {
            source: "iana",
            compressible: !0
        },
        "application/rdf+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rdf", "owl"]
        },
        "application/reginfo+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rif"]
        },
        "application/relax-ng-compact-syntax": {
            source: "iana",
            extensions: ["rnc"]
        },
        "application/remote-printing": {
            source: "iana"
        },
        "application/reputon+json": {
            source: "iana",
            compressible: !0
        },
        "application/resource-lists+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rl"]
        },
        "application/resource-lists-diff+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rld"]
        },
        "application/rfc+xml": {
            source: "iana",
            compressible: !0
        },
        "application/riscos": {
            source: "iana"
        },
        "application/rlmi+xml": {
            source: "iana",
            compressible: !0
        },
        "application/rls-services+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rs"]
        },
        "application/route-apd+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rapd"]
        },
        "application/route-s-tsid+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["sls"]
        },
        "application/route-usd+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rusd"]
        },
        "application/rpki-ghostbusters": {
            source: "iana",
            extensions: ["gbr"]
        },
        "application/rpki-manifest": {
            source: "iana",
            extensions: ["mft"]
        },
        "application/rpki-publication": {
            source: "iana"
        },
        "application/rpki-roa": {
            source: "iana",
            extensions: ["roa"]
        },
        "application/rpki-updown": {
            source: "iana"
        },
        "application/rsd+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["rsd"]
        },
        "application/rss+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["rss"]
        },
        "application/rtf": {
            source: "iana",
            compressible: !0,
            extensions: ["rtf"]
        },
        "application/rtploopback": {
            source: "iana"
        },
        "application/rtx": {
            source: "iana"
        },
        "application/samlassertion+xml": {
            source: "iana",
            compressible: !0
        },
        "application/samlmetadata+xml": {
            source: "iana",
            compressible: !0
        },
        "application/sarif+json": {
            source: "iana",
            compressible: !0
        },
        "application/sarif-external-properties+json": {
            source: "iana",
            compressible: !0
        },
        "application/sbe": {
            source: "iana"
        },
        "application/sbml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["sbml"]
        },
        "application/scaip+xml": {
            source: "iana",
            compressible: !0
        },
        "application/scim+json": {
            source: "iana",
            compressible: !0
        },
        "application/scvp-cv-request": {
            source: "iana",
            extensions: ["scq"]
        },
        "application/scvp-cv-response": {
            source: "iana",
            extensions: ["scs"]
        },
        "application/scvp-vp-request": {
            source: "iana",
            extensions: ["spq"]
        },
        "application/scvp-vp-response": {
            source: "iana",
            extensions: ["spp"]
        },
        "application/sdp": {
            source: "iana",
            extensions: ["sdp"]
        },
        "application/secevent+jwt": {
            source: "iana"
        },
        "application/senml+cbor": {
            source: "iana"
        },
        "application/senml+json": {
            source: "iana",
            compressible: !0
        },
        "application/senml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["senmlx"]
        },
        "application/senml-etch+cbor": {
            source: "iana"
        },
        "application/senml-etch+json": {
            source: "iana",
            compressible: !0
        },
        "application/senml-exi": {
            source: "iana"
        },
        "application/sensml+cbor": {
            source: "iana"
        },
        "application/sensml+json": {
            source: "iana",
            compressible: !0
        },
        "application/sensml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["sensmlx"]
        },
        "application/sensml-exi": {
            source: "iana"
        },
        "application/sep+xml": {
            source: "iana",
            compressible: !0
        },
        "application/sep-exi": {
            source: "iana"
        },
        "application/session-info": {
            source: "iana"
        },
        "application/set-payment": {
            source: "iana"
        },
        "application/set-payment-initiation": {
            source: "iana",
            extensions: ["setpay"]
        },
        "application/set-registration": {
            source: "iana"
        },
        "application/set-registration-initiation": {
            source: "iana",
            extensions: ["setreg"]
        },
        "application/sgml": {
            source: "iana"
        },
        "application/sgml-open-catalog": {
            source: "iana"
        },
        "application/shf+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["shf"]
        },
        "application/sieve": {
            source: "iana",
            extensions: ["siv", "sieve"]
        },
        "application/simple-filter+xml": {
            source: "iana",
            compressible: !0
        },
        "application/simple-message-summary": {
            source: "iana"
        },
        "application/simplesymbolcontainer": {
            source: "iana"
        },
        "application/sipc": {
            source: "iana"
        },
        "application/slate": {
            source: "iana"
        },
        "application/smil": {
            source: "iana"
        },
        "application/smil+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["smi", "smil"]
        },
        "application/smpte336m": {
            source: "iana"
        },
        "application/soap+fastinfoset": {
            source: "iana"
        },
        "application/soap+xml": {
            source: "iana",
            compressible: !0
        },
        "application/sparql-query": {
            source: "iana",
            extensions: ["rq"]
        },
        "application/sparql-results+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["srx"]
        },
        "application/spdx+json": {
            source: "iana",
            compressible: !0
        },
        "application/spirits-event+xml": {
            source: "iana",
            compressible: !0
        },
        "application/sql": {
            source: "iana"
        },
        "application/srgs": {
            source: "iana",
            extensions: ["gram"]
        },
        "application/srgs+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["grxml"]
        },
        "application/sru+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["sru"]
        },
        "application/ssdl+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["ssdl"]
        },
        "application/ssml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["ssml"]
        },
        "application/stix+json": {
            source: "iana",
            compressible: !0
        },
        "application/swid+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["swidtag"]
        },
        "application/tamp-apex-update": {
            source: "iana"
        },
        "application/tamp-apex-update-confirm": {
            source: "iana"
        },
        "application/tamp-community-update": {
            source: "iana"
        },
        "application/tamp-community-update-confirm": {
            source: "iana"
        },
        "application/tamp-error": {
            source: "iana"
        },
        "application/tamp-sequence-adjust": {
            source: "iana"
        },
        "application/tamp-sequence-adjust-confirm": {
            source: "iana"
        },
        "application/tamp-status-query": {
            source: "iana"
        },
        "application/tamp-status-response": {
            source: "iana"
        },
        "application/tamp-update": {
            source: "iana"
        },
        "application/tamp-update-confirm": {
            source: "iana"
        },
        "application/tar": {
            compressible: !0
        },
        "application/taxii+json": {
            source: "iana",
            compressible: !0
        },
        "application/td+json": {
            source: "iana",
            compressible: !0
        },
        "application/tei+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["tei", "teicorpus"]
        },
        "application/tetra_isi": {
            source: "iana"
        },
        "application/thraud+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["tfi"]
        },
        "application/timestamp-query": {
            source: "iana"
        },
        "application/timestamp-reply": {
            source: "iana"
        },
        "application/timestamped-data": {
            source: "iana",
            extensions: ["tsd"]
        },
        "application/tlsrpt+gzip": {
            source: "iana"
        },
        "application/tlsrpt+json": {
            source: "iana",
            compressible: !0
        },
        "application/tnauthlist": {
            source: "iana"
        },
        "application/token-introspection+jwt": {
            source: "iana"
        },
        "application/toml": {
            compressible: !0,
            extensions: ["toml"]
        },
        "application/trickle-ice-sdpfrag": {
            source: "iana"
        },
        "application/trig": {
            source: "iana",
            extensions: ["trig"]
        },
        "application/ttml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["ttml"]
        },
        "application/tve-trigger": {
            source: "iana"
        },
        "application/tzif": {
            source: "iana"
        },
        "application/tzif-leap": {
            source: "iana"
        },
        "application/ubjson": {
            compressible: !1,
            extensions: ["ubj"]
        },
        "application/ulpfec": {
            source: "iana"
        },
        "application/urc-grpsheet+xml": {
            source: "iana",
            compressible: !0
        },
        "application/urc-ressheet+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["rsheet"]
        },
        "application/urc-targetdesc+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["td"]
        },
        "application/urc-uisocketdesc+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vcard+json": {
            source: "iana",
            compressible: !0
        },
        "application/vcard+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vemmi": {
            source: "iana"
        },
        "application/vividence.scriptfile": {
            source: "apache"
        },
        "application/vnd.1000minds.decision-model+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["1km"]
        },
        "application/vnd.3gpp-prose+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp-prose-pc3ch+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp-v2x-local-service-information": {
            source: "iana"
        },
        "application/vnd.3gpp.5gnas": {
            source: "iana"
        },
        "application/vnd.3gpp.access-transfer-events+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.bsf+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.gmop+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.gtpc": {
            source: "iana"
        },
        "application/vnd.3gpp.interworking-data": {
            source: "iana"
        },
        "application/vnd.3gpp.lpp": {
            source: "iana"
        },
        "application/vnd.3gpp.mc-signalling-ear": {
            source: "iana"
        },
        "application/vnd.3gpp.mcdata-affiliation-command+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcdata-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcdata-payload": {
            source: "iana"
        },
        "application/vnd.3gpp.mcdata-service-config+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcdata-signalling": {
            source: "iana"
        },
        "application/vnd.3gpp.mcdata-ue-config+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcdata-user-profile+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-affiliation-command+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-floor-request+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-location-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-mbms-usage-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-service-config+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-signed+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-ue-config+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-ue-init-config+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcptt-user-profile+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-affiliation-command+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-affiliation-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-location-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-mbms-usage-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-service-config+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-transmission-request+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-ue-config+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mcvideo-user-profile+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.mid-call+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.ngap": {
            source: "iana"
        },
        "application/vnd.3gpp.pfcp": {
            source: "iana"
        },
        "application/vnd.3gpp.pic-bw-large": {
            source: "iana",
            extensions: ["plb"]
        },
        "application/vnd.3gpp.pic-bw-small": {
            source: "iana",
            extensions: ["psb"]
        },
        "application/vnd.3gpp.pic-bw-var": {
            source: "iana",
            extensions: ["pvb"]
        },
        "application/vnd.3gpp.s1ap": {
            source: "iana"
        },
        "application/vnd.3gpp.sms": {
            source: "iana"
        },
        "application/vnd.3gpp.sms+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.srvcc-ext+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.srvcc-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.state-and-event-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp.ussd+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp2.bcmcsinfo+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.3gpp2.sms": {
            source: "iana"
        },
        "application/vnd.3gpp2.tcap": {
            source: "iana",
            extensions: ["tcap"]
        },
        "application/vnd.3lightssoftware.imagescal": {
            source: "iana"
        },
        "application/vnd.3m.post-it-notes": {
            source: "iana",
            extensions: ["pwn"]
        },
        "application/vnd.accpac.simply.aso": {
            source: "iana",
            extensions: ["aso"]
        },
        "application/vnd.accpac.simply.imp": {
            source: "iana",
            extensions: ["imp"]
        },
        "application/vnd.acucobol": {
            source: "iana",
            extensions: ["acu"]
        },
        "application/vnd.acucorp": {
            source: "iana",
            extensions: ["atc", "acutc"]
        },
        "application/vnd.adobe.air-application-installer-package+zip": {
            source: "apache",
            compressible: !1,
            extensions: ["air"]
        },
        "application/vnd.adobe.flash.movie": {
            source: "iana"
        },
        "application/vnd.adobe.formscentral.fcdt": {
            source: "iana",
            extensions: ["fcdt"]
        },
        "application/vnd.adobe.fxp": {
            source: "iana",
            extensions: ["fxp", "fxpl"]
        },
        "application/vnd.adobe.partial-upload": {
            source: "iana"
        },
        "application/vnd.adobe.xdp+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xdp"]
        },
        "application/vnd.adobe.xfdf": {
            source: "iana",
            extensions: ["xfdf"]
        },
        "application/vnd.aether.imp": {
            source: "iana"
        },
        "application/vnd.afpc.afplinedata": {
            source: "iana"
        },
        "application/vnd.afpc.afplinedata-pagedef": {
            source: "iana"
        },
        "application/vnd.afpc.cmoca-cmresource": {
            source: "iana"
        },
        "application/vnd.afpc.foca-charset": {
            source: "iana"
        },
        "application/vnd.afpc.foca-codedfont": {
            source: "iana"
        },
        "application/vnd.afpc.foca-codepage": {
            source: "iana"
        },
        "application/vnd.afpc.modca": {
            source: "iana"
        },
        "application/vnd.afpc.modca-cmtable": {
            source: "iana"
        },
        "application/vnd.afpc.modca-formdef": {
            source: "iana"
        },
        "application/vnd.afpc.modca-mediummap": {
            source: "iana"
        },
        "application/vnd.afpc.modca-objectcontainer": {
            source: "iana"
        },
        "application/vnd.afpc.modca-overlay": {
            source: "iana"
        },
        "application/vnd.afpc.modca-pagesegment": {
            source: "iana"
        },
        "application/vnd.age": {
            source: "iana",
            extensions: ["age"]
        },
        "application/vnd.ah-barcode": {
            source: "iana"
        },
        "application/vnd.ahead.space": {
            source: "iana",
            extensions: ["ahead"]
        },
        "application/vnd.airzip.filesecure.azf": {
            source: "iana",
            extensions: ["azf"]
        },
        "application/vnd.airzip.filesecure.azs": {
            source: "iana",
            extensions: ["azs"]
        },
        "application/vnd.amadeus+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.amazon.ebook": {
            source: "apache",
            extensions: ["azw"]
        },
        "application/vnd.amazon.mobi8-ebook": {
            source: "iana"
        },
        "application/vnd.americandynamics.acc": {
            source: "iana",
            extensions: ["acc"]
        },
        "application/vnd.amiga.ami": {
            source: "iana",
            extensions: ["ami"]
        },
        "application/vnd.amundsen.maze+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.android.ota": {
            source: "iana"
        },
        "application/vnd.android.package-archive": {
            source: "apache",
            compressible: !1,
            extensions: ["apk"]
        },
        "application/vnd.anki": {
            source: "iana"
        },
        "application/vnd.anser-web-certificate-issue-initiation": {
            source: "iana",
            extensions: ["cii"]
        },
        "application/vnd.anser-web-funds-transfer-initiation": {
            source: "apache",
            extensions: ["fti"]
        },
        "application/vnd.antix.game-component": {
            source: "iana",
            extensions: ["atx"]
        },
        "application/vnd.apache.arrow.file": {
            source: "iana"
        },
        "application/vnd.apache.arrow.stream": {
            source: "iana"
        },
        "application/vnd.apache.thrift.binary": {
            source: "iana"
        },
        "application/vnd.apache.thrift.compact": {
            source: "iana"
        },
        "application/vnd.apache.thrift.json": {
            source: "iana"
        },
        "application/vnd.api+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.aplextor.warrp+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.apothekende.reservation+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.apple.installer+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mpkg"]
        },
        "application/vnd.apple.keynote": {
            source: "iana",
            extensions: ["key"]
        },
        "application/vnd.apple.mpegurl": {
            source: "iana",
            extensions: ["m3u8"]
        },
        "application/vnd.apple.numbers": {
            source: "iana",
            extensions: ["numbers"]
        },
        "application/vnd.apple.pages": {
            source: "iana",
            extensions: ["pages"]
        },
        "application/vnd.apple.pkpass": {
            compressible: !1,
            extensions: ["pkpass"]
        },
        "application/vnd.arastra.swi": {
            source: "iana"
        },
        "application/vnd.aristanetworks.swi": {
            source: "iana",
            extensions: ["swi"]
        },
        "application/vnd.artisan+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.artsquare": {
            source: "iana"
        },
        "application/vnd.astraea-software.iota": {
            source: "iana",
            extensions: ["iota"]
        },
        "application/vnd.audiograph": {
            source: "iana",
            extensions: ["aep"]
        },
        "application/vnd.autopackage": {
            source: "iana"
        },
        "application/vnd.avalon+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.avistar+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.balsamiq.bmml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["bmml"]
        },
        "application/vnd.balsamiq.bmpr": {
            source: "iana"
        },
        "application/vnd.banana-accounting": {
            source: "iana"
        },
        "application/vnd.bbf.usp.error": {
            source: "iana"
        },
        "application/vnd.bbf.usp.msg": {
            source: "iana"
        },
        "application/vnd.bbf.usp.msg+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.bekitzur-stech+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.bint.med-content": {
            source: "iana"
        },
        "application/vnd.biopax.rdf+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.blink-idb-value-wrapper": {
            source: "iana"
        },
        "application/vnd.blueice.multipass": {
            source: "iana",
            extensions: ["mpm"]
        },
        "application/vnd.bluetooth.ep.oob": {
            source: "iana"
        },
        "application/vnd.bluetooth.le.oob": {
            source: "iana"
        },
        "application/vnd.bmi": {
            source: "iana",
            extensions: ["bmi"]
        },
        "application/vnd.bpf": {
            source: "iana"
        },
        "application/vnd.bpf3": {
            source: "iana"
        },
        "application/vnd.businessobjects": {
            source: "iana",
            extensions: ["rep"]
        },
        "application/vnd.byu.uapi+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.cab-jscript": {
            source: "iana"
        },
        "application/vnd.canon-cpdl": {
            source: "iana"
        },
        "application/vnd.canon-lips": {
            source: "iana"
        },
        "application/vnd.capasystems-pg+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.cendio.thinlinc.clientconf": {
            source: "iana"
        },
        "application/vnd.century-systems.tcp_stream": {
            source: "iana"
        },
        "application/vnd.chemdraw+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["cdxml"]
        },
        "application/vnd.chess-pgn": {
            source: "iana"
        },
        "application/vnd.chipnuts.karaoke-mmd": {
            source: "iana",
            extensions: ["mmd"]
        },
        "application/vnd.ciedi": {
            source: "iana"
        },
        "application/vnd.cinderella": {
            source: "iana",
            extensions: ["cdy"]
        },
        "application/vnd.cirpack.isdn-ext": {
            source: "iana"
        },
        "application/vnd.citationstyles.style+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["csl"]
        },
        "application/vnd.claymore": {
            source: "iana",
            extensions: ["cla"]
        },
        "application/vnd.cloanto.rp9": {
            source: "iana",
            extensions: ["rp9"]
        },
        "application/vnd.clonk.c4group": {
            source: "iana",
            extensions: ["c4g", "c4d", "c4f", "c4p", "c4u"]
        },
        "application/vnd.cluetrust.cartomobile-config": {
            source: "iana",
            extensions: ["c11amc"]
        },
        "application/vnd.cluetrust.cartomobile-config-pkg": {
            source: "iana",
            extensions: ["c11amz"]
        },
        "application/vnd.coffeescript": {
            source: "iana"
        },
        "application/vnd.collabio.xodocuments.document": {
            source: "iana"
        },
        "application/vnd.collabio.xodocuments.document-template": {
            source: "iana"
        },
        "application/vnd.collabio.xodocuments.presentation": {
            source: "iana"
        },
        "application/vnd.collabio.xodocuments.presentation-template": {
            source: "iana"
        },
        "application/vnd.collabio.xodocuments.spreadsheet": {
            source: "iana"
        },
        "application/vnd.collabio.xodocuments.spreadsheet-template": {
            source: "iana"
        },
        "application/vnd.collection+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.collection.doc+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.collection.next+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.comicbook+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.comicbook-rar": {
            source: "iana"
        },
        "application/vnd.commerce-battelle": {
            source: "iana"
        },
        "application/vnd.commonspace": {
            source: "iana",
            extensions: ["csp"]
        },
        "application/vnd.contact.cmsg": {
            source: "iana",
            extensions: ["cdbcmsg"]
        },
        "application/vnd.coreos.ignition+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.cosmocaller": {
            source: "iana",
            extensions: ["cmc"]
        },
        "application/vnd.crick.clicker": {
            source: "iana",
            extensions: ["clkx"]
        },
        "application/vnd.crick.clicker.keyboard": {
            source: "iana",
            extensions: ["clkk"]
        },
        "application/vnd.crick.clicker.palette": {
            source: "iana",
            extensions: ["clkp"]
        },
        "application/vnd.crick.clicker.template": {
            source: "iana",
            extensions: ["clkt"]
        },
        "application/vnd.crick.clicker.wordbank": {
            source: "iana",
            extensions: ["clkw"]
        },
        "application/vnd.criticaltools.wbs+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["wbs"]
        },
        "application/vnd.cryptii.pipe+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.crypto-shade-file": {
            source: "iana"
        },
        "application/vnd.cryptomator.encrypted": {
            source: "iana"
        },
        "application/vnd.cryptomator.vault": {
            source: "iana"
        },
        "application/vnd.ctc-posml": {
            source: "iana",
            extensions: ["pml"]
        },
        "application/vnd.ctct.ws+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.cups-pdf": {
            source: "iana"
        },
        "application/vnd.cups-postscript": {
            source: "iana"
        },
        "application/vnd.cups-ppd": {
            source: "iana",
            extensions: ["ppd"]
        },
        "application/vnd.cups-raster": {
            source: "iana"
        },
        "application/vnd.cups-raw": {
            source: "iana"
        },
        "application/vnd.curl": {
            source: "iana"
        },
        "application/vnd.curl.car": {
            source: "apache",
            extensions: ["car"]
        },
        "application/vnd.curl.pcurl": {
            source: "apache",
            extensions: ["pcurl"]
        },
        "application/vnd.cyan.dean.root+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.cybank": {
            source: "iana"
        },
        "application/vnd.cyclonedx+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.cyclonedx+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.d2l.coursepackage1p0+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.d3m-dataset": {
            source: "iana"
        },
        "application/vnd.d3m-problem": {
            source: "iana"
        },
        "application/vnd.dart": {
            source: "iana",
            compressible: !0,
            extensions: ["dart"]
        },
        "application/vnd.data-vision.rdz": {
            source: "iana",
            extensions: ["rdz"]
        },
        "application/vnd.datapackage+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dataresource+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dbf": {
            source: "iana",
            extensions: ["dbf"]
        },
        "application/vnd.debian.binary-package": {
            source: "iana"
        },
        "application/vnd.dece.data": {
            source: "iana",
            extensions: ["uvf", "uvvf", "uvd", "uvvd"]
        },
        "application/vnd.dece.ttml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["uvt", "uvvt"]
        },
        "application/vnd.dece.unspecified": {
            source: "iana",
            extensions: ["uvx", "uvvx"]
        },
        "application/vnd.dece.zip": {
            source: "iana",
            extensions: ["uvz", "uvvz"]
        },
        "application/vnd.denovo.fcselayout-link": {
            source: "iana",
            extensions: ["fe_launch"]
        },
        "application/vnd.desmume.movie": {
            source: "iana"
        },
        "application/vnd.dir-bi.plate-dl-nosuffix": {
            source: "iana"
        },
        "application/vnd.dm.delegation+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dna": {
            source: "iana",
            extensions: ["dna"]
        },
        "application/vnd.document+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dolby.mlp": {
            source: "apache",
            extensions: ["mlp"]
        },
        "application/vnd.dolby.mobile.1": {
            source: "iana"
        },
        "application/vnd.dolby.mobile.2": {
            source: "iana"
        },
        "application/vnd.doremir.scorecloud-binary-document": {
            source: "iana"
        },
        "application/vnd.dpgraph": {
            source: "iana",
            extensions: ["dpg"]
        },
        "application/vnd.dreamfactory": {
            source: "iana",
            extensions: ["dfac"]
        },
        "application/vnd.drive+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ds-keypoint": {
            source: "apache",
            extensions: ["kpxx"]
        },
        "application/vnd.dtg.local": {
            source: "iana"
        },
        "application/vnd.dtg.local.flash": {
            source: "iana"
        },
        "application/vnd.dtg.local.html": {
            source: "iana"
        },
        "application/vnd.dvb.ait": {
            source: "iana",
            extensions: ["ait"]
        },
        "application/vnd.dvb.dvbisl+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dvb.dvbj": {
            source: "iana"
        },
        "application/vnd.dvb.esgcontainer": {
            source: "iana"
        },
        "application/vnd.dvb.ipdcdftnotifaccess": {
            source: "iana"
        },
        "application/vnd.dvb.ipdcesgaccess": {
            source: "iana"
        },
        "application/vnd.dvb.ipdcesgaccess2": {
            source: "iana"
        },
        "application/vnd.dvb.ipdcesgpdd": {
            source: "iana"
        },
        "application/vnd.dvb.ipdcroaming": {
            source: "iana"
        },
        "application/vnd.dvb.iptv.alfec-base": {
            source: "iana"
        },
        "application/vnd.dvb.iptv.alfec-enhancement": {
            source: "iana"
        },
        "application/vnd.dvb.notif-aggregate-root+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dvb.notif-container+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dvb.notif-generic+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dvb.notif-ia-msglist+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dvb.notif-ia-registration-request+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dvb.notif-ia-registration-response+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dvb.notif-init+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.dvb.pfr": {
            source: "iana"
        },
        "application/vnd.dvb.service": {
            source: "iana",
            extensions: ["svc"]
        },
        "application/vnd.dxr": {
            source: "iana"
        },
        "application/vnd.dynageo": {
            source: "iana",
            extensions: ["geo"]
        },
        "application/vnd.dzr": {
            source: "iana"
        },
        "application/vnd.easykaraoke.cdgdownload": {
            source: "iana"
        },
        "application/vnd.ecdis-update": {
            source: "iana"
        },
        "application/vnd.ecip.rlp": {
            source: "iana"
        },
        "application/vnd.eclipse.ditto+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ecowin.chart": {
            source: "iana",
            extensions: ["mag"]
        },
        "application/vnd.ecowin.filerequest": {
            source: "iana"
        },
        "application/vnd.ecowin.fileupdate": {
            source: "iana"
        },
        "application/vnd.ecowin.series": {
            source: "iana"
        },
        "application/vnd.ecowin.seriesrequest": {
            source: "iana"
        },
        "application/vnd.ecowin.seriesupdate": {
            source: "iana"
        },
        "application/vnd.efi.img": {
            source: "iana"
        },
        "application/vnd.efi.iso": {
            source: "iana"
        },
        "application/vnd.emclient.accessrequest+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.enliven": {
            source: "iana",
            extensions: ["nml"]
        },
        "application/vnd.enphase.envoy": {
            source: "iana"
        },
        "application/vnd.eprints.data+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.epson.esf": {
            source: "iana",
            extensions: ["esf"]
        },
        "application/vnd.epson.msf": {
            source: "iana",
            extensions: ["msf"]
        },
        "application/vnd.epson.quickanime": {
            source: "iana",
            extensions: ["qam"]
        },
        "application/vnd.epson.salt": {
            source: "iana",
            extensions: ["slt"]
        },
        "application/vnd.epson.ssf": {
            source: "iana",
            extensions: ["ssf"]
        },
        "application/vnd.ericsson.quickcall": {
            source: "iana"
        },
        "application/vnd.espass-espass+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.eszigno3+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["es3", "et3"]
        },
        "application/vnd.etsi.aoc+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.asic-e+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.etsi.asic-s+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.etsi.cug+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvcommand+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvdiscovery+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvprofile+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvsad-bc+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvsad-cod+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvsad-npvr+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvservice+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvsync+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.iptvueprofile+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.mcid+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.mheg5": {
            source: "iana"
        },
        "application/vnd.etsi.overload-control-policy-dataset+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.pstn+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.sci+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.simservs+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.timestamp-token": {
            source: "iana"
        },
        "application/vnd.etsi.tsl+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.etsi.tsl.der": {
            source: "iana"
        },
        "application/vnd.eu.kasparian.car+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.eudora.data": {
            source: "iana"
        },
        "application/vnd.evolv.ecig.profile": {
            source: "iana"
        },
        "application/vnd.evolv.ecig.settings": {
            source: "iana"
        },
        "application/vnd.evolv.ecig.theme": {
            source: "iana"
        },
        "application/vnd.exstream-empower+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.exstream-package": {
            source: "iana"
        },
        "application/vnd.ezpix-album": {
            source: "iana",
            extensions: ["ez2"]
        },
        "application/vnd.ezpix-package": {
            source: "iana",
            extensions: ["ez3"]
        },
        "application/vnd.f-secure.mobile": {
            source: "iana"
        },
        "application/vnd.familysearch.gedcom+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.fastcopy-disk-image": {
            source: "iana"
        },
        "application/vnd.fdf": {
            source: "iana",
            extensions: ["fdf"]
        },
        "application/vnd.fdsn.mseed": {
            source: "iana",
            extensions: ["mseed"]
        },
        "application/vnd.fdsn.seed": {
            source: "iana",
            extensions: ["seed", "dataless"]
        },
        "application/vnd.ffsns": {
            source: "iana"
        },
        "application/vnd.ficlab.flb+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.filmit.zfc": {
            source: "iana"
        },
        "application/vnd.fints": {
            source: "iana"
        },
        "application/vnd.firemonkeys.cloudcell": {
            source: "iana"
        },
        "application/vnd.flographit": {
            source: "iana",
            extensions: ["gph"]
        },
        "application/vnd.fluxtime.clip": {
            source: "iana",
            extensions: ["ftc"]
        },
        "application/vnd.font-fontforge-sfd": {
            source: "iana"
        },
        "application/vnd.framemaker": {
            source: "iana",
            extensions: ["fm", "frame", "maker", "book"]
        },
        "application/vnd.frogans.fnc": {
            source: "iana",
            extensions: ["fnc"]
        },
        "application/vnd.frogans.ltf": {
            source: "iana",
            extensions: ["ltf"]
        },
        "application/vnd.fsc.weblaunch": {
            source: "iana",
            extensions: ["fsc"]
        },
        "application/vnd.fujifilm.fb.docuworks": {
            source: "iana"
        },
        "application/vnd.fujifilm.fb.docuworks.binder": {
            source: "iana"
        },
        "application/vnd.fujifilm.fb.docuworks.container": {
            source: "iana"
        },
        "application/vnd.fujifilm.fb.jfi+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.fujitsu.oasys": {
            source: "iana",
            extensions: ["oas"]
        },
        "application/vnd.fujitsu.oasys2": {
            source: "iana",
            extensions: ["oa2"]
        },
        "application/vnd.fujitsu.oasys3": {
            source: "iana",
            extensions: ["oa3"]
        },
        "application/vnd.fujitsu.oasysgp": {
            source: "iana",
            extensions: ["fg5"]
        },
        "application/vnd.fujitsu.oasysprs": {
            source: "iana",
            extensions: ["bh2"]
        },
        "application/vnd.fujixerox.art-ex": {
            source: "iana"
        },
        "application/vnd.fujixerox.art4": {
            source: "iana"
        },
        "application/vnd.fujixerox.ddd": {
            source: "iana",
            extensions: ["ddd"]
        },
        "application/vnd.fujixerox.docuworks": {
            source: "iana",
            extensions: ["xdw"]
        },
        "application/vnd.fujixerox.docuworks.binder": {
            source: "iana",
            extensions: ["xbd"]
        },
        "application/vnd.fujixerox.docuworks.container": {
            source: "iana"
        },
        "application/vnd.fujixerox.hbpl": {
            source: "iana"
        },
        "application/vnd.fut-misnet": {
            source: "iana"
        },
        "application/vnd.futoin+cbor": {
            source: "iana"
        },
        "application/vnd.futoin+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.fuzzysheet": {
            source: "iana",
            extensions: ["fzs"]
        },
        "application/vnd.genomatix.tuxedo": {
            source: "iana",
            extensions: ["txd"]
        },
        "application/vnd.gentics.grd+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.geo+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.geocube+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.geogebra.file": {
            source: "iana",
            extensions: ["ggb"]
        },
        "application/vnd.geogebra.slides": {
            source: "iana"
        },
        "application/vnd.geogebra.tool": {
            source: "iana",
            extensions: ["ggt"]
        },
        "application/vnd.geometry-explorer": {
            source: "iana",
            extensions: ["gex", "gre"]
        },
        "application/vnd.geonext": {
            source: "iana",
            extensions: ["gxt"]
        },
        "application/vnd.geoplan": {
            source: "iana",
            extensions: ["g2w"]
        },
        "application/vnd.geospace": {
            source: "iana",
            extensions: ["g3w"]
        },
        "application/vnd.gerber": {
            source: "iana"
        },
        "application/vnd.globalplatform.card-content-mgt": {
            source: "iana"
        },
        "application/vnd.globalplatform.card-content-mgt-response": {
            source: "iana"
        },
        "application/vnd.gmx": {
            source: "iana",
            extensions: ["gmx"]
        },
        "application/vnd.google-apps.document": {
            compressible: !1,
            extensions: ["gdoc"]
        },
        "application/vnd.google-apps.presentation": {
            compressible: !1,
            extensions: ["gslides"]
        },
        "application/vnd.google-apps.spreadsheet": {
            compressible: !1,
            extensions: ["gsheet"]
        },
        "application/vnd.google-earth.kml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["kml"]
        },
        "application/vnd.google-earth.kmz": {
            source: "iana",
            compressible: !1,
            extensions: ["kmz"]
        },
        "application/vnd.gov.sk.e-form+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.gov.sk.e-form+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.gov.sk.xmldatacontainer+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.grafeq": {
            source: "iana",
            extensions: ["gqf", "gqs"]
        },
        "application/vnd.gridmp": {
            source: "iana"
        },
        "application/vnd.groove-account": {
            source: "iana",
            extensions: ["gac"]
        },
        "application/vnd.groove-help": {
            source: "iana",
            extensions: ["ghf"]
        },
        "application/vnd.groove-identity-message": {
            source: "iana",
            extensions: ["gim"]
        },
        "application/vnd.groove-injector": {
            source: "iana",
            extensions: ["grv"]
        },
        "application/vnd.groove-tool-message": {
            source: "iana",
            extensions: ["gtm"]
        },
        "application/vnd.groove-tool-template": {
            source: "iana",
            extensions: ["tpl"]
        },
        "application/vnd.groove-vcard": {
            source: "iana",
            extensions: ["vcg"]
        },
        "application/vnd.hal+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.hal+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["hal"]
        },
        "application/vnd.handheld-entertainment+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["zmm"]
        },
        "application/vnd.hbci": {
            source: "iana",
            extensions: ["hbci"]
        },
        "application/vnd.hc+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.hcl-bireports": {
            source: "iana"
        },
        "application/vnd.hdt": {
            source: "iana"
        },
        "application/vnd.heroku+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.hhe.lesson-player": {
            source: "iana",
            extensions: ["les"]
        },
        "application/vnd.hl7cda+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/vnd.hl7v2+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/vnd.hp-hpgl": {
            source: "iana",
            extensions: ["hpgl"]
        },
        "application/vnd.hp-hpid": {
            source: "iana",
            extensions: ["hpid"]
        },
        "application/vnd.hp-hps": {
            source: "iana",
            extensions: ["hps"]
        },
        "application/vnd.hp-jlyt": {
            source: "iana",
            extensions: ["jlt"]
        },
        "application/vnd.hp-pcl": {
            source: "iana",
            extensions: ["pcl"]
        },
        "application/vnd.hp-pclxl": {
            source: "iana",
            extensions: ["pclxl"]
        },
        "application/vnd.httphone": {
            source: "iana"
        },
        "application/vnd.hydrostatix.sof-data": {
            source: "iana",
            extensions: ["sfd-hdstx"]
        },
        "application/vnd.hyper+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.hyper-item+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.hyperdrive+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.hzn-3d-crossword": {
            source: "iana"
        },
        "application/vnd.ibm.afplinedata": {
            source: "iana"
        },
        "application/vnd.ibm.electronic-media": {
            source: "iana"
        },
        "application/vnd.ibm.minipay": {
            source: "iana",
            extensions: ["mpy"]
        },
        "application/vnd.ibm.modcap": {
            source: "iana",
            extensions: ["afp", "listafp", "list3820"]
        },
        "application/vnd.ibm.rights-management": {
            source: "iana",
            extensions: ["irm"]
        },
        "application/vnd.ibm.secure-container": {
            source: "iana",
            extensions: ["sc"]
        },
        "application/vnd.iccprofile": {
            source: "iana",
            extensions: ["icc", "icm"]
        },
        "application/vnd.ieee.1905": {
            source: "iana"
        },
        "application/vnd.igloader": {
            source: "iana",
            extensions: ["igl"]
        },
        "application/vnd.imagemeter.folder+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.imagemeter.image+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.immervision-ivp": {
            source: "iana",
            extensions: ["ivp"]
        },
        "application/vnd.immervision-ivu": {
            source: "iana",
            extensions: ["ivu"]
        },
        "application/vnd.ims.imsccv1p1": {
            source: "iana"
        },
        "application/vnd.ims.imsccv1p2": {
            source: "iana"
        },
        "application/vnd.ims.imsccv1p3": {
            source: "iana"
        },
        "application/vnd.ims.lis.v2.result+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ims.lti.v2.toolconsumerprofile+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ims.lti.v2.toolproxy+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ims.lti.v2.toolproxy.id+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ims.lti.v2.toolsettings+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ims.lti.v2.toolsettings.simple+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.informedcontrol.rms+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.informix-visionary": {
            source: "iana"
        },
        "application/vnd.infotech.project": {
            source: "iana"
        },
        "application/vnd.infotech.project+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.innopath.wamp.notification": {
            source: "iana"
        },
        "application/vnd.insors.igm": {
            source: "iana",
            extensions: ["igm"]
        },
        "application/vnd.intercon.formnet": {
            source: "iana",
            extensions: ["xpw", "xpx"]
        },
        "application/vnd.intergeo": {
            source: "iana",
            extensions: ["i2g"]
        },
        "application/vnd.intertrust.digibox": {
            source: "iana"
        },
        "application/vnd.intertrust.nncp": {
            source: "iana"
        },
        "application/vnd.intu.qbo": {
            source: "iana",
            extensions: ["qbo"]
        },
        "application/vnd.intu.qfx": {
            source: "iana",
            extensions: ["qfx"]
        },
        "application/vnd.iptc.g2.catalogitem+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.iptc.g2.conceptitem+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.iptc.g2.knowledgeitem+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.iptc.g2.newsitem+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.iptc.g2.newsmessage+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.iptc.g2.packageitem+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.iptc.g2.planningitem+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ipunplugged.rcprofile": {
            source: "iana",
            extensions: ["rcprofile"]
        },
        "application/vnd.irepository.package+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["irp"]
        },
        "application/vnd.is-xpr": {
            source: "iana",
            extensions: ["xpr"]
        },
        "application/vnd.isac.fcs": {
            source: "iana",
            extensions: ["fcs"]
        },
        "application/vnd.iso11783-10+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.jam": {
            source: "iana",
            extensions: ["jam"]
        },
        "application/vnd.japannet-directory-service": {
            source: "iana"
        },
        "application/vnd.japannet-jpnstore-wakeup": {
            source: "iana"
        },
        "application/vnd.japannet-payment-wakeup": {
            source: "iana"
        },
        "application/vnd.japannet-registration": {
            source: "iana"
        },
        "application/vnd.japannet-registration-wakeup": {
            source: "iana"
        },
        "application/vnd.japannet-setstore-wakeup": {
            source: "iana"
        },
        "application/vnd.japannet-verification": {
            source: "iana"
        },
        "application/vnd.japannet-verification-wakeup": {
            source: "iana"
        },
        "application/vnd.jcp.javame.midlet-rms": {
            source: "iana",
            extensions: ["rms"]
        },
        "application/vnd.jisp": {
            source: "iana",
            extensions: ["jisp"]
        },
        "application/vnd.joost.joda-archive": {
            source: "iana",
            extensions: ["joda"]
        },
        "application/vnd.jsk.isdn-ngn": {
            source: "iana"
        },
        "application/vnd.kahootz": {
            source: "iana",
            extensions: ["ktz", "ktr"]
        },
        "application/vnd.kde.karbon": {
            source: "iana",
            extensions: ["karbon"]
        },
        "application/vnd.kde.kchart": {
            source: "iana",
            extensions: ["chrt"]
        },
        "application/vnd.kde.kformula": {
            source: "iana",
            extensions: ["kfo"]
        },
        "application/vnd.kde.kivio": {
            source: "iana",
            extensions: ["flw"]
        },
        "application/vnd.kde.kontour": {
            source: "iana",
            extensions: ["kon"]
        },
        "application/vnd.kde.kpresenter": {
            source: "iana",
            extensions: ["kpr", "kpt"]
        },
        "application/vnd.kde.kspread": {
            source: "iana",
            extensions: ["ksp"]
        },
        "application/vnd.kde.kword": {
            source: "iana",
            extensions: ["kwd", "kwt"]
        },
        "application/vnd.kenameaapp": {
            source: "iana",
            extensions: ["htke"]
        },
        "application/vnd.kidspiration": {
            source: "iana",
            extensions: ["kia"]
        },
        "application/vnd.kinar": {
            source: "iana",
            extensions: ["kne", "knp"]
        },
        "application/vnd.koan": {
            source: "iana",
            extensions: ["skp", "skd", "skt", "skm"]
        },
        "application/vnd.kodak-descriptor": {
            source: "iana",
            extensions: ["sse"]
        },
        "application/vnd.las": {
            source: "iana"
        },
        "application/vnd.las.las+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.las.las+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["lasxml"]
        },
        "application/vnd.laszip": {
            source: "iana"
        },
        "application/vnd.leap+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.liberty-request+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.llamagraphics.life-balance.desktop": {
            source: "iana",
            extensions: ["lbd"]
        },
        "application/vnd.llamagraphics.life-balance.exchange+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["lbe"]
        },
        "application/vnd.logipipe.circuit+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.loom": {
            source: "iana"
        },
        "application/vnd.lotus-1-2-3": {
            source: "iana",
            extensions: ["123"]
        },
        "application/vnd.lotus-approach": {
            source: "iana",
            extensions: ["apr"]
        },
        "application/vnd.lotus-freelance": {
            source: "iana",
            extensions: ["pre"]
        },
        "application/vnd.lotus-notes": {
            source: "iana",
            extensions: ["nsf"]
        },
        "application/vnd.lotus-organizer": {
            source: "iana",
            extensions: ["org"]
        },
        "application/vnd.lotus-screencam": {
            source: "iana",
            extensions: ["scm"]
        },
        "application/vnd.lotus-wordpro": {
            source: "iana",
            extensions: ["lwp"]
        },
        "application/vnd.macports.portpkg": {
            source: "iana",
            extensions: ["portpkg"]
        },
        "application/vnd.mapbox-vector-tile": {
            source: "iana",
            extensions: ["mvt"]
        },
        "application/vnd.marlin.drm.actiontoken+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.marlin.drm.conftoken+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.marlin.drm.license+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.marlin.drm.mdcf": {
            source: "iana"
        },
        "application/vnd.mason+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.maxar.archive.3tz+zip": {
            source: "iana",
            compressible: !1
        },
        "application/vnd.maxmind.maxmind-db": {
            source: "iana"
        },
        "application/vnd.mcd": {
            source: "iana",
            extensions: ["mcd"]
        },
        "application/vnd.medcalcdata": {
            source: "iana",
            extensions: ["mc1"]
        },
        "application/vnd.mediastation.cdkey": {
            source: "iana",
            extensions: ["cdkey"]
        },
        "application/vnd.meridian-slingshot": {
            source: "iana"
        },
        "application/vnd.mfer": {
            source: "iana",
            extensions: ["mwf"]
        },
        "application/vnd.mfmp": {
            source: "iana",
            extensions: ["mfm"]
        },
        "application/vnd.micro+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.micrografx.flo": {
            source: "iana",
            extensions: ["flo"]
        },
        "application/vnd.micrografx.igx": {
            source: "iana",
            extensions: ["igx"]
        },
        "application/vnd.microsoft.portable-executable": {
            source: "iana"
        },
        "application/vnd.microsoft.windows.thumbnail-cache": {
            source: "iana"
        },
        "application/vnd.miele+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.mif": {
            source: "iana",
            extensions: ["mif"]
        },
        "application/vnd.minisoft-hp3000-save": {
            source: "iana"
        },
        "application/vnd.mitsubishi.misty-guard.trustweb": {
            source: "iana"
        },
        "application/vnd.mobius.daf": {
            source: "iana",
            extensions: ["daf"]
        },
        "application/vnd.mobius.dis": {
            source: "iana",
            extensions: ["dis"]
        },
        "application/vnd.mobius.mbk": {
            source: "iana",
            extensions: ["mbk"]
        },
        "application/vnd.mobius.mqy": {
            source: "iana",
            extensions: ["mqy"]
        },
        "application/vnd.mobius.msl": {
            source: "iana",
            extensions: ["msl"]
        },
        "application/vnd.mobius.plc": {
            source: "iana",
            extensions: ["plc"]
        },
        "application/vnd.mobius.txf": {
            source: "iana",
            extensions: ["txf"]
        },
        "application/vnd.mophun.application": {
            source: "iana",
            extensions: ["mpn"]
        },
        "application/vnd.mophun.certificate": {
            source: "iana",
            extensions: ["mpc"]
        },
        "application/vnd.motorola.flexsuite": {
            source: "iana"
        },
        "application/vnd.motorola.flexsuite.adsi": {
            source: "iana"
        },
        "application/vnd.motorola.flexsuite.fis": {
            source: "iana"
        },
        "application/vnd.motorola.flexsuite.gotap": {
            source: "iana"
        },
        "application/vnd.motorola.flexsuite.kmr": {
            source: "iana"
        },
        "application/vnd.motorola.flexsuite.ttc": {
            source: "iana"
        },
        "application/vnd.motorola.flexsuite.wem": {
            source: "iana"
        },
        "application/vnd.motorola.iprm": {
            source: "iana"
        },
        "application/vnd.mozilla.xul+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xul"]
        },
        "application/vnd.ms-3mfdocument": {
            source: "iana"
        },
        "application/vnd.ms-artgalry": {
            source: "iana",
            extensions: ["cil"]
        },
        "application/vnd.ms-asf": {
            source: "iana"
        },
        "application/vnd.ms-cab-compressed": {
            source: "iana",
            extensions: ["cab"]
        },
        "application/vnd.ms-color.iccprofile": {
            source: "apache"
        },
        "application/vnd.ms-excel": {
            source: "iana",
            compressible: !1,
            extensions: ["xls", "xlm", "xla", "xlc", "xlt", "xlw"]
        },
        "application/vnd.ms-excel.addin.macroenabled.12": {
            source: "iana",
            extensions: ["xlam"]
        },
        "application/vnd.ms-excel.sheet.binary.macroenabled.12": {
            source: "iana",
            extensions: ["xlsb"]
        },
        "application/vnd.ms-excel.sheet.macroenabled.12": {
            source: "iana",
            extensions: ["xlsm"]
        },
        "application/vnd.ms-excel.template.macroenabled.12": {
            source: "iana",
            extensions: ["xltm"]
        },
        "application/vnd.ms-fontobject": {
            source: "iana",
            compressible: !0,
            extensions: ["eot"]
        },
        "application/vnd.ms-htmlhelp": {
            source: "iana",
            extensions: ["chm"]
        },
        "application/vnd.ms-ims": {
            source: "iana",
            extensions: ["ims"]
        },
        "application/vnd.ms-lrm": {
            source: "iana",
            extensions: ["lrm"]
        },
        "application/vnd.ms-office.activex+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ms-officetheme": {
            source: "iana",
            extensions: ["thmx"]
        },
        "application/vnd.ms-opentype": {
            source: "apache",
            compressible: !0
        },
        "application/vnd.ms-outlook": {
            compressible: !1,
            extensions: ["msg"]
        },
        "application/vnd.ms-package.obfuscated-opentype": {
            source: "apache"
        },
        "application/vnd.ms-pki.seccat": {
            source: "apache",
            extensions: ["cat"]
        },
        "application/vnd.ms-pki.stl": {
            source: "apache",
            extensions: ["stl"]
        },
        "application/vnd.ms-playready.initiator+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ms-powerpoint": {
            source: "iana",
            compressible: !1,
            extensions: ["ppt", "pps", "pot"]
        },
        "application/vnd.ms-powerpoint.addin.macroenabled.12": {
            source: "iana",
            extensions: ["ppam"]
        },
        "application/vnd.ms-powerpoint.presentation.macroenabled.12": {
            source: "iana",
            extensions: ["pptm"]
        },
        "application/vnd.ms-powerpoint.slide.macroenabled.12": {
            source: "iana",
            extensions: ["sldm"]
        },
        "application/vnd.ms-powerpoint.slideshow.macroenabled.12": {
            source: "iana",
            extensions: ["ppsm"]
        },
        "application/vnd.ms-powerpoint.template.macroenabled.12": {
            source: "iana",
            extensions: ["potm"]
        },
        "application/vnd.ms-printdevicecapabilities+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ms-printing.printticket+xml": {
            source: "apache",
            compressible: !0
        },
        "application/vnd.ms-printschematicket+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ms-project": {
            source: "iana",
            extensions: ["mpp", "mpt"]
        },
        "application/vnd.ms-tnef": {
            source: "iana"
        },
        "application/vnd.ms-windows.devicepairing": {
            source: "iana"
        },
        "application/vnd.ms-windows.nwprinting.oob": {
            source: "iana"
        },
        "application/vnd.ms-windows.printerpairing": {
            source: "iana"
        },
        "application/vnd.ms-windows.wsd.oob": {
            source: "iana"
        },
        "application/vnd.ms-wmdrm.lic-chlg-req": {
            source: "iana"
        },
        "application/vnd.ms-wmdrm.lic-resp": {
            source: "iana"
        },
        "application/vnd.ms-wmdrm.meter-chlg-req": {
            source: "iana"
        },
        "application/vnd.ms-wmdrm.meter-resp": {
            source: "iana"
        },
        "application/vnd.ms-word.document.macroenabled.12": {
            source: "iana",
            extensions: ["docm"]
        },
        "application/vnd.ms-word.template.macroenabled.12": {
            source: "iana",
            extensions: ["dotm"]
        },
        "application/vnd.ms-works": {
            source: "iana",
            extensions: ["wps", "wks", "wcm", "wdb"]
        },
        "application/vnd.ms-wpl": {
            source: "iana",
            extensions: ["wpl"]
        },
        "application/vnd.ms-xpsdocument": {
            source: "iana",
            compressible: !1,
            extensions: ["xps"]
        },
        "application/vnd.msa-disk-image": {
            source: "iana"
        },
        "application/vnd.mseq": {
            source: "iana",
            extensions: ["mseq"]
        },
        "application/vnd.msign": {
            source: "iana"
        },
        "application/vnd.multiad.creator": {
            source: "iana"
        },
        "application/vnd.multiad.creator.cif": {
            source: "iana"
        },
        "application/vnd.music-niff": {
            source: "iana"
        },
        "application/vnd.musician": {
            source: "iana",
            extensions: ["mus"]
        },
        "application/vnd.muvee.style": {
            source: "iana",
            extensions: ["msty"]
        },
        "application/vnd.mynfc": {
            source: "iana",
            extensions: ["taglet"]
        },
        "application/vnd.nacamar.ybrid+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.ncd.control": {
            source: "iana"
        },
        "application/vnd.ncd.reference": {
            source: "iana"
        },
        "application/vnd.nearst.inv+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.nebumind.line": {
            source: "iana"
        },
        "application/vnd.nervana": {
            source: "iana"
        },
        "application/vnd.netfpx": {
            source: "iana"
        },
        "application/vnd.neurolanguage.nlu": {
            source: "iana",
            extensions: ["nlu"]
        },
        "application/vnd.nimn": {
            source: "iana"
        },
        "application/vnd.nintendo.nitro.rom": {
            source: "iana"
        },
        "application/vnd.nintendo.snes.rom": {
            source: "iana"
        },
        "application/vnd.nitf": {
            source: "iana",
            extensions: ["ntf", "nitf"]
        },
        "application/vnd.noblenet-directory": {
            source: "iana",
            extensions: ["nnd"]
        },
        "application/vnd.noblenet-sealer": {
            source: "iana",
            extensions: ["nns"]
        },
        "application/vnd.noblenet-web": {
            source: "iana",
            extensions: ["nnw"]
        },
        "application/vnd.nokia.catalogs": {
            source: "iana"
        },
        "application/vnd.nokia.conml+wbxml": {
            source: "iana"
        },
        "application/vnd.nokia.conml+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.nokia.iptv.config+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.nokia.isds-radio-presets": {
            source: "iana"
        },
        "application/vnd.nokia.landmark+wbxml": {
            source: "iana"
        },
        "application/vnd.nokia.landmark+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.nokia.landmarkcollection+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.nokia.n-gage.ac+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["ac"]
        },
        "application/vnd.nokia.n-gage.data": {
            source: "iana",
            extensions: ["ngdat"]
        },
        "application/vnd.nokia.n-gage.symbian.install": {
            source: "iana",
            extensions: ["n-gage"]
        },
        "application/vnd.nokia.ncd": {
            source: "iana"
        },
        "application/vnd.nokia.pcd+wbxml": {
            source: "iana"
        },
        "application/vnd.nokia.pcd+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.nokia.radio-preset": {
            source: "iana",
            extensions: ["rpst"]
        },
        "application/vnd.nokia.radio-presets": {
            source: "iana",
            extensions: ["rpss"]
        },
        "application/vnd.novadigm.edm": {
            source: "iana",
            extensions: ["edm"]
        },
        "application/vnd.novadigm.edx": {
            source: "iana",
            extensions: ["edx"]
        },
        "application/vnd.novadigm.ext": {
            source: "iana",
            extensions: ["ext"]
        },
        "application/vnd.ntt-local.content-share": {
            source: "iana"
        },
        "application/vnd.ntt-local.file-transfer": {
            source: "iana"
        },
        "application/vnd.ntt-local.ogw_remote-access": {
            source: "iana"
        },
        "application/vnd.ntt-local.sip-ta_remote": {
            source: "iana"
        },
        "application/vnd.ntt-local.sip-ta_tcp_stream": {
            source: "iana"
        },
        "application/vnd.oasis.opendocument.chart": {
            source: "iana",
            extensions: ["odc"]
        },
        "application/vnd.oasis.opendocument.chart-template": {
            source: "iana",
            extensions: ["otc"]
        },
        "application/vnd.oasis.opendocument.database": {
            source: "iana",
            extensions: ["odb"]
        },
        "application/vnd.oasis.opendocument.formula": {
            source: "iana",
            extensions: ["odf"]
        },
        "application/vnd.oasis.opendocument.formula-template": {
            source: "iana",
            extensions: ["odft"]
        },
        "application/vnd.oasis.opendocument.graphics": {
            source: "iana",
            compressible: !1,
            extensions: ["odg"]
        },
        "application/vnd.oasis.opendocument.graphics-template": {
            source: "iana",
            extensions: ["otg"]
        },
        "application/vnd.oasis.opendocument.image": {
            source: "iana",
            extensions: ["odi"]
        },
        "application/vnd.oasis.opendocument.image-template": {
            source: "iana",
            extensions: ["oti"]
        },
        "application/vnd.oasis.opendocument.presentation": {
            source: "iana",
            compressible: !1,
            extensions: ["odp"]
        },
        "application/vnd.oasis.opendocument.presentation-template": {
            source: "iana",
            extensions: ["otp"]
        },
        "application/vnd.oasis.opendocument.spreadsheet": {
            source: "iana",
            compressible: !1,
            extensions: ["ods"]
        },
        "application/vnd.oasis.opendocument.spreadsheet-template": {
            source: "iana",
            extensions: ["ots"]
        },
        "application/vnd.oasis.opendocument.text": {
            source: "iana",
            compressible: !1,
            extensions: ["odt"]
        },
        "application/vnd.oasis.opendocument.text-master": {
            source: "iana",
            extensions: ["odm"]
        },
        "application/vnd.oasis.opendocument.text-template": {
            source: "iana",
            extensions: ["ott"]
        },
        "application/vnd.oasis.opendocument.text-web": {
            source: "iana",
            extensions: ["oth"]
        },
        "application/vnd.obn": {
            source: "iana"
        },
        "application/vnd.ocf+cbor": {
            source: "iana"
        },
        "application/vnd.oci.image.manifest.v1+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oftn.l10n+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.contentaccessdownload+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.contentaccessstreaming+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.cspg-hexbinary": {
            source: "iana"
        },
        "application/vnd.oipf.dae.svg+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.dae.xhtml+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.mippvcontrolmessage+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.pae.gem": {
            source: "iana"
        },
        "application/vnd.oipf.spdiscovery+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.spdlist+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.ueprofile+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oipf.userprofile+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.olpc-sugar": {
            source: "iana",
            extensions: ["xo"]
        },
        "application/vnd.oma-scws-config": {
            source: "iana"
        },
        "application/vnd.oma-scws-http-request": {
            source: "iana"
        },
        "application/vnd.oma-scws-http-response": {
            source: "iana"
        },
        "application/vnd.oma.bcast.associated-procedure-parameter+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.bcast.drm-trigger+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.bcast.imd+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.bcast.ltkm": {
            source: "iana"
        },
        "application/vnd.oma.bcast.notification+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.bcast.provisioningtrigger": {
            source: "iana"
        },
        "application/vnd.oma.bcast.sgboot": {
            source: "iana"
        },
        "application/vnd.oma.bcast.sgdd+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.bcast.sgdu": {
            source: "iana"
        },
        "application/vnd.oma.bcast.simple-symbol-container": {
            source: "iana"
        },
        "application/vnd.oma.bcast.smartcard-trigger+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.bcast.sprov+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.bcast.stkm": {
            source: "iana"
        },
        "application/vnd.oma.cab-address-book+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.cab-feature-handler+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.cab-pcc+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.cab-subs-invite+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.cab-user-prefs+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.dcd": {
            source: "iana"
        },
        "application/vnd.oma.dcdc": {
            source: "iana"
        },
        "application/vnd.oma.dd2+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["dd2"]
        },
        "application/vnd.oma.drm.risd+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.group-usage-list+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.lwm2m+cbor": {
            source: "iana"
        },
        "application/vnd.oma.lwm2m+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.lwm2m+tlv": {
            source: "iana"
        },
        "application/vnd.oma.pal+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.poc.detailed-progress-report+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.poc.final-report+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.poc.groups+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.poc.invocation-descriptor+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.poc.optimized-progress-report+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.push": {
            source: "iana"
        },
        "application/vnd.oma.scidm.messages+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oma.xcap-directory+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.omads-email+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/vnd.omads-file+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/vnd.omads-folder+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/vnd.omaloc-supl-init": {
            source: "iana"
        },
        "application/vnd.onepager": {
            source: "iana"
        },
        "application/vnd.onepagertamp": {
            source: "iana"
        },
        "application/vnd.onepagertamx": {
            source: "iana"
        },
        "application/vnd.onepagertat": {
            source: "iana"
        },
        "application/vnd.onepagertatp": {
            source: "iana"
        },
        "application/vnd.onepagertatx": {
            source: "iana"
        },
        "application/vnd.openblox.game+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["obgx"]
        },
        "application/vnd.openblox.game-binary": {
            source: "iana"
        },
        "application/vnd.openeye.oeb": {
            source: "iana"
        },
        "application/vnd.openofficeorg.extension": {
            source: "apache",
            extensions: ["oxt"]
        },
        "application/vnd.openstreetmap.data+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["osm"]
        },
        "application/vnd.opentimestamps.ots": {
            source: "iana"
        },
        "application/vnd.openxmlformats-officedocument.custom-properties+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.customxmlproperties+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.drawing+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.drawingml.chart+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.drawingml.diagramcolors+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.drawingml.diagramdata+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.drawingml.diagramlayout+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.drawingml.diagramstyle+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.extended-properties+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.commentauthors+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.comments+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.handoutmaster+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.notesmaster+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.notesslide+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.presentation": {
            source: "iana",
            compressible: !1,
            extensions: ["pptx"]
        },
        "application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.presprops+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.slide": {
            source: "iana",
            extensions: ["sldx"]
        },
        "application/vnd.openxmlformats-officedocument.presentationml.slide+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.slidelayout+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.slidemaster+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.slideshow": {
            source: "iana",
            extensions: ["ppsx"]
        },
        "application/vnd.openxmlformats-officedocument.presentationml.slideshow.main+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.slideupdateinfo+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.tablestyles+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.tags+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.template": {
            source: "iana",
            extensions: ["potx"]
        },
        "application/vnd.openxmlformats-officedocument.presentationml.template.main+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.presentationml.viewprops+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.calcchain+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.externallink+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotcachedefinition+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotcacherecords+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.pivottable+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.querytable+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionheaders+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionlog+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedstrings+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
            source: "iana",
            compressible: !1,
            extensions: ["xlsx"]
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetmetadata+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.tablesinglecells+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.template": {
            source: "iana",
            extensions: ["xltx"]
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.usernames+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.volatiledependencies+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.theme+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.themeoverride+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.vmldrawing": {
            source: "iana"
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
            source: "iana",
            compressible: !1,
            extensions: ["docx"]
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document.glossary+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.fonttable+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.template": {
            source: "iana",
            extensions: ["dotx"]
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.template.main+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-officedocument.wordprocessingml.websettings+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-package.core-properties+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-package.digital-signature-xmlsignature+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.openxmlformats-package.relationships+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oracle.resource+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.orange.indata": {
            source: "iana"
        },
        "application/vnd.osa.netdeploy": {
            source: "iana"
        },
        "application/vnd.osgeo.mapguide.package": {
            source: "iana",
            extensions: ["mgp"]
        },
        "application/vnd.osgi.bundle": {
            source: "iana"
        },
        "application/vnd.osgi.dp": {
            source: "iana",
            extensions: ["dp"]
        },
        "application/vnd.osgi.subsystem": {
            source: "iana",
            extensions: ["esa"]
        },
        "application/vnd.otps.ct-kip+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.oxli.countgraph": {
            source: "iana"
        },
        "application/vnd.pagerduty+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.palm": {
            source: "iana",
            extensions: ["pdb", "pqa", "oprc"]
        },
        "application/vnd.panoply": {
            source: "iana"
        },
        "application/vnd.paos.xml": {
            source: "iana"
        },
        "application/vnd.patentdive": {
            source: "iana"
        },
        "application/vnd.patientecommsdoc": {
            source: "iana"
        },
        "application/vnd.pawaafile": {
            source: "iana",
            extensions: ["paw"]
        },
        "application/vnd.pcos": {
            source: "iana"
        },
        "application/vnd.pg.format": {
            source: "iana",
            extensions: ["str"]
        },
        "application/vnd.pg.osasli": {
            source: "iana",
            extensions: ["ei6"]
        },
        "application/vnd.piaccess.application-licence": {
            source: "iana"
        },
        "application/vnd.picsel": {
            source: "iana",
            extensions: ["efif"]
        },
        "application/vnd.pmi.widget": {
            source: "iana",
            extensions: ["wg"]
        },
        "application/vnd.poc.group-advertisement+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.pocketlearn": {
            source: "iana",
            extensions: ["plf"]
        },
        "application/vnd.powerbuilder6": {
            source: "iana",
            extensions: ["pbd"]
        },
        "application/vnd.powerbuilder6-s": {
            source: "iana"
        },
        "application/vnd.powerbuilder7": {
            source: "iana"
        },
        "application/vnd.powerbuilder7-s": {
            source: "iana"
        },
        "application/vnd.powerbuilder75": {
            source: "iana"
        },
        "application/vnd.powerbuilder75-s": {
            source: "iana"
        },
        "application/vnd.preminet": {
            source: "iana"
        },
        "application/vnd.previewsystems.box": {
            source: "iana",
            extensions: ["box"]
        },
        "application/vnd.proteus.magazine": {
            source: "iana",
            extensions: ["mgz"]
        },
        "application/vnd.psfs": {
            source: "iana"
        },
        "application/vnd.publishare-delta-tree": {
            source: "iana",
            extensions: ["qps"]
        },
        "application/vnd.pvi.ptid1": {
            source: "iana",
            extensions: ["ptid"]
        },
        "application/vnd.pwg-multiplexed": {
            source: "iana"
        },
        "application/vnd.pwg-xhtml-print+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.qualcomm.brew-app-res": {
            source: "iana"
        },
        "application/vnd.quarantainenet": {
            source: "iana"
        },
        "application/vnd.quark.quarkxpress": {
            source: "iana",
            extensions: ["qxd", "qxt", "qwd", "qwt", "qxl", "qxb"]
        },
        "application/vnd.quobject-quoxdocument": {
            source: "iana"
        },
        "application/vnd.radisys.moml+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-audit+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-audit-conf+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-audit-conn+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-audit-dialog+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-audit-stream+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-conf+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-dialog+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-dialog-base+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-dialog-fax-detect+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-dialog-fax-sendrecv+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-dialog-group+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-dialog-speech+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.radisys.msml-dialog-transform+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.rainstor.data": {
            source: "iana"
        },
        "application/vnd.rapid": {
            source: "iana"
        },
        "application/vnd.rar": {
            source: "iana",
            extensions: ["rar"]
        },
        "application/vnd.realvnc.bed": {
            source: "iana",
            extensions: ["bed"]
        },
        "application/vnd.recordare.musicxml": {
            source: "iana",
            extensions: ["mxl"]
        },
        "application/vnd.recordare.musicxml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["musicxml"]
        },
        "application/vnd.renlearn.rlprint": {
            source: "iana"
        },
        "application/vnd.resilient.logic": {
            source: "iana"
        },
        "application/vnd.restful+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.rig.cryptonote": {
            source: "iana",
            extensions: ["cryptonote"]
        },
        "application/vnd.rim.cod": {
            source: "apache",
            extensions: ["cod"]
        },
        "application/vnd.rn-realmedia": {
            source: "apache",
            extensions: ["rm"]
        },
        "application/vnd.rn-realmedia-vbr": {
            source: "apache",
            extensions: ["rmvb"]
        },
        "application/vnd.route66.link66+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["link66"]
        },
        "application/vnd.rs-274x": {
            source: "iana"
        },
        "application/vnd.ruckus.download": {
            source: "iana"
        },
        "application/vnd.s3sms": {
            source: "iana"
        },
        "application/vnd.sailingtracker.track": {
            source: "iana",
            extensions: ["st"]
        },
        "application/vnd.sar": {
            source: "iana"
        },
        "application/vnd.sbm.cid": {
            source: "iana"
        },
        "application/vnd.sbm.mid2": {
            source: "iana"
        },
        "application/vnd.scribus": {
            source: "iana"
        },
        "application/vnd.sealed.3df": {
            source: "iana"
        },
        "application/vnd.sealed.csf": {
            source: "iana"
        },
        "application/vnd.sealed.doc": {
            source: "iana"
        },
        "application/vnd.sealed.eml": {
            source: "iana"
        },
        "application/vnd.sealed.mht": {
            source: "iana"
        },
        "application/vnd.sealed.net": {
            source: "iana"
        },
        "application/vnd.sealed.ppt": {
            source: "iana"
        },
        "application/vnd.sealed.tiff": {
            source: "iana"
        },
        "application/vnd.sealed.xls": {
            source: "iana"
        },
        "application/vnd.sealedmedia.softseal.html": {
            source: "iana"
        },
        "application/vnd.sealedmedia.softseal.pdf": {
            source: "iana"
        },
        "application/vnd.seemail": {
            source: "iana",
            extensions: ["see"]
        },
        "application/vnd.seis+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.sema": {
            source: "iana",
            extensions: ["sema"]
        },
        "application/vnd.semd": {
            source: "iana",
            extensions: ["semd"]
        },
        "application/vnd.semf": {
            source: "iana",
            extensions: ["semf"]
        },
        "application/vnd.shade-save-file": {
            source: "iana"
        },
        "application/vnd.shana.informed.formdata": {
            source: "iana",
            extensions: ["ifm"]
        },
        "application/vnd.shana.informed.formtemplate": {
            source: "iana",
            extensions: ["itp"]
        },
        "application/vnd.shana.informed.interchange": {
            source: "iana",
            extensions: ["iif"]
        },
        "application/vnd.shana.informed.package": {
            source: "iana",
            extensions: ["ipk"]
        },
        "application/vnd.shootproof+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.shopkick+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.shp": {
            source: "iana"
        },
        "application/vnd.shx": {
            source: "iana"
        },
        "application/vnd.sigrok.session": {
            source: "iana"
        },
        "application/vnd.simtech-mindmapper": {
            source: "iana",
            extensions: ["twd", "twds"]
        },
        "application/vnd.siren+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.smaf": {
            source: "iana",
            extensions: ["mmf"]
        },
        "application/vnd.smart.notebook": {
            source: "iana"
        },
        "application/vnd.smart.teacher": {
            source: "iana",
            extensions: ["teacher"]
        },
        "application/vnd.snesdev-page-table": {
            source: "iana"
        },
        "application/vnd.software602.filler.form+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["fo"]
        },
        "application/vnd.software602.filler.form-xml-zip": {
            source: "iana"
        },
        "application/vnd.solent.sdkm+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["sdkm", "sdkd"]
        },
        "application/vnd.spotfire.dxp": {
            source: "iana",
            extensions: ["dxp"]
        },
        "application/vnd.spotfire.sfs": {
            source: "iana",
            extensions: ["sfs"]
        },
        "application/vnd.sqlite3": {
            source: "iana"
        },
        "application/vnd.sss-cod": {
            source: "iana"
        },
        "application/vnd.sss-dtf": {
            source: "iana"
        },
        "application/vnd.sss-ntf": {
            source: "iana"
        },
        "application/vnd.stardivision.calc": {
            source: "apache",
            extensions: ["sdc"]
        },
        "application/vnd.stardivision.draw": {
            source: "apache",
            extensions: ["sda"]
        },
        "application/vnd.stardivision.impress": {
            source: "apache",
            extensions: ["sdd"]
        },
        "application/vnd.stardivision.math": {
            source: "apache",
            extensions: ["smf"]
        },
        "application/vnd.stardivision.writer": {
            source: "apache",
            extensions: ["sdw", "vor"]
        },
        "application/vnd.stardivision.writer-global": {
            source: "apache",
            extensions: ["sgl"]
        },
        "application/vnd.stepmania.package": {
            source: "iana",
            extensions: ["smzip"]
        },
        "application/vnd.stepmania.stepchart": {
            source: "iana",
            extensions: ["sm"]
        },
        "application/vnd.street-stream": {
            source: "iana"
        },
        "application/vnd.sun.wadl+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["wadl"]
        },
        "application/vnd.sun.xml.calc": {
            source: "apache",
            extensions: ["sxc"]
        },
        "application/vnd.sun.xml.calc.template": {
            source: "apache",
            extensions: ["stc"]
        },
        "application/vnd.sun.xml.draw": {
            source: "apache",
            extensions: ["sxd"]
        },
        "application/vnd.sun.xml.draw.template": {
            source: "apache",
            extensions: ["std"]
        },
        "application/vnd.sun.xml.impress": {
            source: "apache",
            extensions: ["sxi"]
        },
        "application/vnd.sun.xml.impress.template": {
            source: "apache",
            extensions: ["sti"]
        },
        "application/vnd.sun.xml.math": {
            source: "apache",
            extensions: ["sxm"]
        },
        "application/vnd.sun.xml.writer": {
            source: "apache",
            extensions: ["sxw"]
        },
        "application/vnd.sun.xml.writer.global": {
            source: "apache",
            extensions: ["sxg"]
        },
        "application/vnd.sun.xml.writer.template": {
            source: "apache",
            extensions: ["stw"]
        },
        "application/vnd.sus-calendar": {
            source: "iana",
            extensions: ["sus", "susp"]
        },
        "application/vnd.svd": {
            source: "iana",
            extensions: ["svd"]
        },
        "application/vnd.swiftview-ics": {
            source: "iana"
        },
        "application/vnd.sycle+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.syft+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.symbian.install": {
            source: "apache",
            extensions: ["sis", "sisx"]
        },
        "application/vnd.syncml+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["xsm"]
        },
        "application/vnd.syncml.dm+wbxml": {
            source: "iana",
            charset: "UTF-8",
            extensions: ["bdm"]
        },
        "application/vnd.syncml.dm+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["xdm"]
        },
        "application/vnd.syncml.dm.notification": {
            source: "iana"
        },
        "application/vnd.syncml.dmddf+wbxml": {
            source: "iana"
        },
        "application/vnd.syncml.dmddf+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["ddf"]
        },
        "application/vnd.syncml.dmtnds+wbxml": {
            source: "iana"
        },
        "application/vnd.syncml.dmtnds+xml": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0
        },
        "application/vnd.syncml.ds.notification": {
            source: "iana"
        },
        "application/vnd.tableschema+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.tao.intent-module-archive": {
            source: "iana",
            extensions: ["tao"]
        },
        "application/vnd.tcpdump.pcap": {
            source: "iana",
            extensions: ["pcap", "cap", "dmp"]
        },
        "application/vnd.think-cell.ppttc+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.tmd.mediaflex.api+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.tml": {
            source: "iana"
        },
        "application/vnd.tmobile-livetv": {
            source: "iana",
            extensions: ["tmo"]
        },
        "application/vnd.tri.onesource": {
            source: "iana"
        },
        "application/vnd.trid.tpt": {
            source: "iana",
            extensions: ["tpt"]
        },
        "application/vnd.triscape.mxs": {
            source: "iana",
            extensions: ["mxs"]
        },
        "application/vnd.trueapp": {
            source: "iana",
            extensions: ["tra"]
        },
        "application/vnd.truedoc": {
            source: "iana"
        },
        "application/vnd.ubisoft.webplayer": {
            source: "iana"
        },
        "application/vnd.ufdl": {
            source: "iana",
            extensions: ["ufd", "ufdl"]
        },
        "application/vnd.uiq.theme": {
            source: "iana",
            extensions: ["utz"]
        },
        "application/vnd.umajin": {
            source: "iana",
            extensions: ["umj"]
        },
        "application/vnd.unity": {
            source: "iana",
            extensions: ["unityweb"]
        },
        "application/vnd.uoml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["uoml"]
        },
        "application/vnd.uplanet.alert": {
            source: "iana"
        },
        "application/vnd.uplanet.alert-wbxml": {
            source: "iana"
        },
        "application/vnd.uplanet.bearer-choice": {
            source: "iana"
        },
        "application/vnd.uplanet.bearer-choice-wbxml": {
            source: "iana"
        },
        "application/vnd.uplanet.cacheop": {
            source: "iana"
        },
        "application/vnd.uplanet.cacheop-wbxml": {
            source: "iana"
        },
        "application/vnd.uplanet.channel": {
            source: "iana"
        },
        "application/vnd.uplanet.channel-wbxml": {
            source: "iana"
        },
        "application/vnd.uplanet.list": {
            source: "iana"
        },
        "application/vnd.uplanet.list-wbxml": {
            source: "iana"
        },
        "application/vnd.uplanet.listcmd": {
            source: "iana"
        },
        "application/vnd.uplanet.listcmd-wbxml": {
            source: "iana"
        },
        "application/vnd.uplanet.signal": {
            source: "iana"
        },
        "application/vnd.uri-map": {
            source: "iana"
        },
        "application/vnd.valve.source.material": {
            source: "iana"
        },
        "application/vnd.vcx": {
            source: "iana",
            extensions: ["vcx"]
        },
        "application/vnd.vd-study": {
            source: "iana"
        },
        "application/vnd.vectorworks": {
            source: "iana"
        },
        "application/vnd.vel+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.verimatrix.vcas": {
            source: "iana"
        },
        "application/vnd.veritone.aion+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.veryant.thin": {
            source: "iana"
        },
        "application/vnd.ves.encrypted": {
            source: "iana"
        },
        "application/vnd.vidsoft.vidconference": {
            source: "iana"
        },
        "application/vnd.visio": {
            source: "iana",
            extensions: ["vsd", "vst", "vss", "vsw"]
        },
        "application/vnd.visionary": {
            source: "iana",
            extensions: ["vis"]
        },
        "application/vnd.vividence.scriptfile": {
            source: "iana"
        },
        "application/vnd.vsf": {
            source: "iana",
            extensions: ["vsf"]
        },
        "application/vnd.wap.sic": {
            source: "iana"
        },
        "application/vnd.wap.slc": {
            source: "iana"
        },
        "application/vnd.wap.wbxml": {
            source: "iana",
            charset: "UTF-8",
            extensions: ["wbxml"]
        },
        "application/vnd.wap.wmlc": {
            source: "iana",
            extensions: ["wmlc"]
        },
        "application/vnd.wap.wmlscriptc": {
            source: "iana",
            extensions: ["wmlsc"]
        },
        "application/vnd.webturbo": {
            source: "iana",
            extensions: ["wtb"]
        },
        "application/vnd.wfa.dpp": {
            source: "iana"
        },
        "application/vnd.wfa.p2p": {
            source: "iana"
        },
        "application/vnd.wfa.wsc": {
            source: "iana"
        },
        "application/vnd.windows.devicepairing": {
            source: "iana"
        },
        "application/vnd.wmc": {
            source: "iana"
        },
        "application/vnd.wmf.bootstrap": {
            source: "iana"
        },
        "application/vnd.wolfram.mathematica": {
            source: "iana"
        },
        "application/vnd.wolfram.mathematica.package": {
            source: "iana"
        },
        "application/vnd.wolfram.player": {
            source: "iana",
            extensions: ["nbp"]
        },
        "application/vnd.wordperfect": {
            source: "iana",
            extensions: ["wpd"]
        },
        "application/vnd.wqd": {
            source: "iana",
            extensions: ["wqd"]
        },
        "application/vnd.wrq-hp3000-labelled": {
            source: "iana"
        },
        "application/vnd.wt.stf": {
            source: "iana",
            extensions: ["stf"]
        },
        "application/vnd.wv.csp+wbxml": {
            source: "iana"
        },
        "application/vnd.wv.csp+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.wv.ssp+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.xacml+json": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.xara": {
            source: "iana",
            extensions: ["xar"]
        },
        "application/vnd.xfdl": {
            source: "iana",
            extensions: ["xfdl"]
        },
        "application/vnd.xfdl.webform": {
            source: "iana"
        },
        "application/vnd.xmi+xml": {
            source: "iana",
            compressible: !0
        },
        "application/vnd.xmpie.cpkg": {
            source: "iana"
        },
        "application/vnd.xmpie.dpkg": {
            source: "iana"
        },
        "application/vnd.xmpie.plan": {
            source: "iana"
        },
        "application/vnd.xmpie.ppkg": {
            source: "iana"
        },
        "application/vnd.xmpie.xlim": {
            source: "iana"
        },
        "application/vnd.yamaha.hv-dic": {
            source: "iana",
            extensions: ["hvd"]
        },
        "application/vnd.yamaha.hv-script": {
            source: "iana",
            extensions: ["hvs"]
        },
        "application/vnd.yamaha.hv-voice": {
            source: "iana",
            extensions: ["hvp"]
        },
        "application/vnd.yamaha.openscoreformat": {
            source: "iana",
            extensions: ["osf"]
        },
        "application/vnd.yamaha.openscoreformat.osfpvg+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["osfpvg"]
        },
        "application/vnd.yamaha.remote-setup": {
            source: "iana"
        },
        "application/vnd.yamaha.smaf-audio": {
            source: "iana",
            extensions: ["saf"]
        },
        "application/vnd.yamaha.smaf-phrase": {
            source: "iana",
            extensions: ["spf"]
        },
        "application/vnd.yamaha.through-ngn": {
            source: "iana"
        },
        "application/vnd.yamaha.tunnel-udpencap": {
            source: "iana"
        },
        "application/vnd.yaoweme": {
            source: "iana"
        },
        "application/vnd.yellowriver-custom-menu": {
            source: "iana",
            extensions: ["cmp"]
        },
        "application/vnd.youtube.yt": {
            source: "iana"
        },
        "application/vnd.zul": {
            source: "iana",
            extensions: ["zir", "zirz"]
        },
        "application/vnd.zzazz.deck+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["zaz"]
        },
        "application/voicexml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["vxml"]
        },
        "application/voucher-cms+json": {
            source: "iana",
            compressible: !0
        },
        "application/vq-rtcpxr": {
            source: "iana"
        },
        "application/wasm": {
            source: "iana",
            compressible: !0,
            extensions: ["wasm"]
        },
        "application/watcherinfo+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["wif"]
        },
        "application/webpush-options+json": {
            source: "iana",
            compressible: !0
        },
        "application/whoispp-query": {
            source: "iana"
        },
        "application/whoispp-response": {
            source: "iana"
        },
        "application/widget": {
            source: "iana",
            extensions: ["wgt"]
        },
        "application/winhlp": {
            source: "apache",
            extensions: ["hlp"]
        },
        "application/wita": {
            source: "iana"
        },
        "application/wordperfect5.1": {
            source: "iana"
        },
        "application/wsdl+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["wsdl"]
        },
        "application/wspolicy+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["wspolicy"]
        },
        "application/x-7z-compressed": {
            source: "apache",
            compressible: !1,
            extensions: ["7z"]
        },
        "application/x-abiword": {
            source: "apache",
            extensions: ["abw"]
        },
        "application/x-ace-compressed": {
            source: "apache",
            extensions: ["ace"]
        },
        "application/x-amf": {
            source: "apache"
        },
        "application/x-apple-diskimage": {
            source: "apache",
            extensions: ["dmg"]
        },
        "application/x-arj": {
            compressible: !1,
            extensions: ["arj"]
        },
        "application/x-authorware-bin": {
            source: "apache",
            extensions: ["aab", "x32", "u32", "vox"]
        },
        "application/x-authorware-map": {
            source: "apache",
            extensions: ["aam"]
        },
        "application/x-authorware-seg": {
            source: "apache",
            extensions: ["aas"]
        },
        "application/x-bcpio": {
            source: "apache",
            extensions: ["bcpio"]
        },
        "application/x-bdoc": {
            compressible: !1,
            extensions: ["bdoc"]
        },
        "application/x-bittorrent": {
            source: "apache",
            extensions: ["torrent"]
        },
        "application/x-blorb": {
            source: "apache",
            extensions: ["blb", "blorb"]
        },
        "application/x-bzip": {
            source: "apache",
            compressible: !1,
            extensions: ["bz"]
        },
        "application/x-bzip2": {
            source: "apache",
            compressible: !1,
            extensions: ["bz2", "boz"]
        },
        "application/x-cbr": {
            source: "apache",
            extensions: ["cbr", "cba", "cbt", "cbz", "cb7"]
        },
        "application/x-cdlink": {
            source: "apache",
            extensions: ["vcd"]
        },
        "application/x-cfs-compressed": {
            source: "apache",
            extensions: ["cfs"]
        },
        "application/x-chat": {
            source: "apache",
            extensions: ["chat"]
        },
        "application/x-chess-pgn": {
            source: "apache",
            extensions: ["pgn"]
        },
        "application/x-chrome-extension": {
            extensions: ["crx"]
        },
        "application/x-cocoa": {
            source: "nginx",
            extensions: ["cco"]
        },
        "application/x-compress": {
            source: "apache"
        },
        "application/x-conference": {
            source: "apache",
            extensions: ["nsc"]
        },
        "application/x-cpio": {
            source: "apache",
            extensions: ["cpio"]
        },
        "application/x-csh": {
            source: "apache",
            extensions: ["csh"]
        },
        "application/x-deb": {
            compressible: !1
        },
        "application/x-debian-package": {
            source: "apache",
            extensions: ["deb", "udeb"]
        },
        "application/x-dgc-compressed": {
            source: "apache",
            extensions: ["dgc"]
        },
        "application/x-director": {
            source: "apache",
            extensions: ["dir", "dcr", "dxr", "cst", "cct", "cxt", "w3d", "fgd", "swa"]
        },
        "application/x-doom": {
            source: "apache",
            extensions: ["wad"]
        },
        "application/x-dtbncx+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["ncx"]
        },
        "application/x-dtbook+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["dtb"]
        },
        "application/x-dtbresource+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["res"]
        },
        "application/x-dvi": {
            source: "apache",
            compressible: !1,
            extensions: ["dvi"]
        },
        "application/x-envoy": {
            source: "apache",
            extensions: ["evy"]
        },
        "application/x-eva": {
            source: "apache",
            extensions: ["eva"]
        },
        "application/x-font-bdf": {
            source: "apache",
            extensions: ["bdf"]
        },
        "application/x-font-dos": {
            source: "apache"
        },
        "application/x-font-framemaker": {
            source: "apache"
        },
        "application/x-font-ghostscript": {
            source: "apache",
            extensions: ["gsf"]
        },
        "application/x-font-libgrx": {
            source: "apache"
        },
        "application/x-font-linux-psf": {
            source: "apache",
            extensions: ["psf"]
        },
        "application/x-font-pcf": {
            source: "apache",
            extensions: ["pcf"]
        },
        "application/x-font-snf": {
            source: "apache",
            extensions: ["snf"]
        },
        "application/x-font-speedo": {
            source: "apache"
        },
        "application/x-font-sunos-news": {
            source: "apache"
        },
        "application/x-font-type1": {
            source: "apache",
            extensions: ["pfa", "pfb", "pfm", "afm"]
        },
        "application/x-font-vfont": {
            source: "apache"
        },
        "application/x-freearc": {
            source: "apache",
            extensions: ["arc"]
        },
        "application/x-futuresplash": {
            source: "apache",
            extensions: ["spl"]
        },
        "application/x-gca-compressed": {
            source: "apache",
            extensions: ["gca"]
        },
        "application/x-glulx": {
            source: "apache",
            extensions: ["ulx"]
        },
        "application/x-gnumeric": {
            source: "apache",
            extensions: ["gnumeric"]
        },
        "application/x-gramps-xml": {
            source: "apache",
            extensions: ["gramps"]
        },
        "application/x-gtar": {
            source: "apache",
            extensions: ["gtar"]
        },
        "application/x-gzip": {
            source: "apache"
        },
        "application/x-hdf": {
            source: "apache",
            extensions: ["hdf"]
        },
        "application/x-httpd-php": {
            compressible: !0,
            extensions: ["php"]
        },
        "application/x-install-instructions": {
            source: "apache",
            extensions: ["install"]
        },
        "application/x-iso9660-image": {
            source: "apache",
            extensions: ["iso"]
        },
        "application/x-iwork-keynote-sffkey": {
            extensions: ["key"]
        },
        "application/x-iwork-numbers-sffnumbers": {
            extensions: ["numbers"]
        },
        "application/x-iwork-pages-sffpages": {
            extensions: ["pages"]
        },
        "application/x-java-archive-diff": {
            source: "nginx",
            extensions: ["jardiff"]
        },
        "application/x-java-jnlp-file": {
            source: "apache",
            compressible: !1,
            extensions: ["jnlp"]
        },
        "application/x-javascript": {
            compressible: !0
        },
        "application/x-keepass2": {
            extensions: ["kdbx"]
        },
        "application/x-latex": {
            source: "apache",
            compressible: !1,
            extensions: ["latex"]
        },
        "application/x-lua-bytecode": {
            extensions: ["luac"]
        },
        "application/x-lzh-compressed": {
            source: "apache",
            extensions: ["lzh", "lha"]
        },
        "application/x-makeself": {
            source: "nginx",
            extensions: ["run"]
        },
        "application/x-mie": {
            source: "apache",
            extensions: ["mie"]
        },
        "application/x-mobipocket-ebook": {
            source: "apache",
            extensions: ["prc", "mobi"]
        },
        "application/x-mpegurl": {
            compressible: !1
        },
        "application/x-ms-application": {
            source: "apache",
            extensions: ["application"]
        },
        "application/x-ms-shortcut": {
            source: "apache",
            extensions: ["lnk"]
        },
        "application/x-ms-wmd": {
            source: "apache",
            extensions: ["wmd"]
        },
        "application/x-ms-wmz": {
            source: "apache",
            extensions: ["wmz"]
        },
        "application/x-ms-xbap": {
            source: "apache",
            extensions: ["xbap"]
        },
        "application/x-msaccess": {
            source: "apache",
            extensions: ["mdb"]
        },
        "application/x-msbinder": {
            source: "apache",
            extensions: ["obd"]
        },
        "application/x-mscardfile": {
            source: "apache",
            extensions: ["crd"]
        },
        "application/x-msclip": {
            source: "apache",
            extensions: ["clp"]
        },
        "application/x-msdos-program": {
            extensions: ["exe"]
        },
        "application/x-msdownload": {
            source: "apache",
            extensions: ["exe", "dll", "com", "bat", "msi"]
        },
        "application/x-msmediaview": {
            source: "apache",
            extensions: ["mvb", "m13", "m14"]
        },
        "application/x-msmetafile": {
            source: "apache",
            extensions: ["wmf", "wmz", "emf", "emz"]
        },
        "application/x-msmoney": {
            source: "apache",
            extensions: ["mny"]
        },
        "application/x-mspublisher": {
            source: "apache",
            extensions: ["pub"]
        },
        "application/x-msschedule": {
            source: "apache",
            extensions: ["scd"]
        },
        "application/x-msterminal": {
            source: "apache",
            extensions: ["trm"]
        },
        "application/x-mswrite": {
            source: "apache",
            extensions: ["wri"]
        },
        "application/x-netcdf": {
            source: "apache",
            extensions: ["nc", "cdf"]
        },
        "application/x-ns-proxy-autoconfig": {
            compressible: !0,
            extensions: ["pac"]
        },
        "application/x-nzb": {
            source: "apache",
            extensions: ["nzb"]
        },
        "application/x-perl": {
            source: "nginx",
            extensions: ["pl", "pm"]
        },
        "application/x-pilot": {
            source: "nginx",
            extensions: ["prc", "pdb"]
        },
        "application/x-pkcs12": {
            source: "apache",
            compressible: !1,
            extensions: ["p12", "pfx"]
        },
        "application/x-pkcs7-certificates": {
            source: "apache",
            extensions: ["p7b", "spc"]
        },
        "application/x-pkcs7-certreqresp": {
            source: "apache",
            extensions: ["p7r"]
        },
        "application/x-pki-message": {
            source: "iana"
        },
        "application/x-rar-compressed": {
            source: "apache",
            compressible: !1,
            extensions: ["rar"]
        },
        "application/x-redhat-package-manager": {
            source: "nginx",
            extensions: ["rpm"]
        },
        "application/x-research-info-systems": {
            source: "apache",
            extensions: ["ris"]
        },
        "application/x-sea": {
            source: "nginx",
            extensions: ["sea"]
        },
        "application/x-sh": {
            source: "apache",
            compressible: !0,
            extensions: ["sh"]
        },
        "application/x-shar": {
            source: "apache",
            extensions: ["shar"]
        },
        "application/x-shockwave-flash": {
            source: "apache",
            compressible: !1,
            extensions: ["swf"]
        },
        "application/x-silverlight-app": {
            source: "apache",
            extensions: ["xap"]
        },
        "application/x-sql": {
            source: "apache",
            extensions: ["sql"]
        },
        "application/x-stuffit": {
            source: "apache",
            compressible: !1,
            extensions: ["sit"]
        },
        "application/x-stuffitx": {
            source: "apache",
            extensions: ["sitx"]
        },
        "application/x-subrip": {
            source: "apache",
            extensions: ["srt"]
        },
        "application/x-sv4cpio": {
            source: "apache",
            extensions: ["sv4cpio"]
        },
        "application/x-sv4crc": {
            source: "apache",
            extensions: ["sv4crc"]
        },
        "application/x-t3vm-image": {
            source: "apache",
            extensions: ["t3"]
        },
        "application/x-tads": {
            source: "apache",
            extensions: ["gam"]
        },
        "application/x-tar": {
            source: "apache",
            compressible: !0,
            extensions: ["tar"]
        },
        "application/x-tcl": {
            source: "apache",
            extensions: ["tcl", "tk"]
        },
        "application/x-tex": {
            source: "apache",
            extensions: ["tex"]
        },
        "application/x-tex-tfm": {
            source: "apache",
            extensions: ["tfm"]
        },
        "application/x-texinfo": {
            source: "apache",
            extensions: ["texinfo", "texi"]
        },
        "application/x-tgif": {
            source: "apache",
            extensions: ["obj"]
        },
        "application/x-ustar": {
            source: "apache",
            extensions: ["ustar"]
        },
        "application/x-virtualbox-hdd": {
            compressible: !0,
            extensions: ["hdd"]
        },
        "application/x-virtualbox-ova": {
            compressible: !0,
            extensions: ["ova"]
        },
        "application/x-virtualbox-ovf": {
            compressible: !0,
            extensions: ["ovf"]
        },
        "application/x-virtualbox-vbox": {
            compressible: !0,
            extensions: ["vbox"]
        },
        "application/x-virtualbox-vbox-extpack": {
            compressible: !1,
            extensions: ["vbox-extpack"]
        },
        "application/x-virtualbox-vdi": {
            compressible: !0,
            extensions: ["vdi"]
        },
        "application/x-virtualbox-vhd": {
            compressible: !0,
            extensions: ["vhd"]
        },
        "application/x-virtualbox-vmdk": {
            compressible: !0,
            extensions: ["vmdk"]
        },
        "application/x-wais-source": {
            source: "apache",
            extensions: ["src"]
        },
        "application/x-web-app-manifest+json": {
            compressible: !0,
            extensions: ["webapp"]
        },
        "application/x-www-form-urlencoded": {
            source: "iana",
            compressible: !0
        },
        "application/x-x509-ca-cert": {
            source: "iana",
            extensions: ["der", "crt", "pem"]
        },
        "application/x-x509-ca-ra-cert": {
            source: "iana"
        },
        "application/x-x509-next-ca-cert": {
            source: "iana"
        },
        "application/x-xfig": {
            source: "apache",
            extensions: ["fig"]
        },
        "application/x-xliff+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["xlf"]
        },
        "application/x-xpinstall": {
            source: "apache",
            compressible: !1,
            extensions: ["xpi"]
        },
        "application/x-xz": {
            source: "apache",
            extensions: ["xz"]
        },
        "application/x-zmachine": {
            source: "apache",
            extensions: ["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"]
        },
        "application/x400-bp": {
            source: "iana"
        },
        "application/xacml+xml": {
            source: "iana",
            compressible: !0
        },
        "application/xaml+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["xaml"]
        },
        "application/xcap-att+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xav"]
        },
        "application/xcap-caps+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xca"]
        },
        "application/xcap-diff+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xdf"]
        },
        "application/xcap-el+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xel"]
        },
        "application/xcap-error+xml": {
            source: "iana",
            compressible: !0
        },
        "application/xcap-ns+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xns"]
        },
        "application/xcon-conference-info+xml": {
            source: "iana",
            compressible: !0
        },
        "application/xcon-conference-info-diff+xml": {
            source: "iana",
            compressible: !0
        },
        "application/xenc+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xenc"]
        },
        "application/xhtml+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xhtml", "xht"]
        },
        "application/xhtml-voice+xml": {
            source: "apache",
            compressible: !0
        },
        "application/xliff+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xlf"]
        },
        "application/xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xml", "xsl", "xsd", "rng"]
        },
        "application/xml-dtd": {
            source: "iana",
            compressible: !0,
            extensions: ["dtd"]
        },
        "application/xml-external-parsed-entity": {
            source: "iana"
        },
        "application/xml-patch+xml": {
            source: "iana",
            compressible: !0
        },
        "application/xmpp+xml": {
            source: "iana",
            compressible: !0
        },
        "application/xop+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xop"]
        },
        "application/xproc+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["xpl"]
        },
        "application/xslt+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xsl", "xslt"]
        },
        "application/xspf+xml": {
            source: "apache",
            compressible: !0,
            extensions: ["xspf"]
        },
        "application/xv+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["mxml", "xhvml", "xvml", "xvm"]
        },
        "application/yang": {
            source: "iana",
            extensions: ["yang"]
        },
        "application/yang-data+json": {
            source: "iana",
            compressible: !0
        },
        "application/yang-data+xml": {
            source: "iana",
            compressible: !0
        },
        "application/yang-patch+json": {
            source: "iana",
            compressible: !0
        },
        "application/yang-patch+xml": {
            source: "iana",
            compressible: !0
        },
        "application/yin+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["yin"]
        },
        "application/zip": {
            source: "iana",
            compressible: !1,
            extensions: ["zip"]
        },
        "application/zlib": {
            source: "iana"
        },
        "application/zstd": {
            source: "iana"
        },
        "audio/1d-interleaved-parityfec": {
            source: "iana"
        },
        "audio/32kadpcm": {
            source: "iana"
        },
        "audio/3gpp": {
            source: "iana",
            compressible: !1,
            extensions: ["3gpp"]
        },
        "audio/3gpp2": {
            source: "iana"
        },
        "audio/aac": {
            source: "iana"
        },
        "audio/ac3": {
            source: "iana"
        },
        "audio/adpcm": {
            source: "apache",
            extensions: ["adp"]
        },
        "audio/amr": {
            source: "iana",
            extensions: ["amr"]
        },
        "audio/amr-wb": {
            source: "iana"
        },
        "audio/amr-wb+": {
            source: "iana"
        },
        "audio/aptx": {
            source: "iana"
        },
        "audio/asc": {
            source: "iana"
        },
        "audio/atrac-advanced-lossless": {
            source: "iana"
        },
        "audio/atrac-x": {
            source: "iana"
        },
        "audio/atrac3": {
            source: "iana"
        },
        "audio/basic": {
            source: "iana",
            compressible: !1,
            extensions: ["au", "snd"]
        },
        "audio/bv16": {
            source: "iana"
        },
        "audio/bv32": {
            source: "iana"
        },
        "audio/clearmode": {
            source: "iana"
        },
        "audio/cn": {
            source: "iana"
        },
        "audio/dat12": {
            source: "iana"
        },
        "audio/dls": {
            source: "iana"
        },
        "audio/dsr-es201108": {
            source: "iana"
        },
        "audio/dsr-es202050": {
            source: "iana"
        },
        "audio/dsr-es202211": {
            source: "iana"
        },
        "audio/dsr-es202212": {
            source: "iana"
        },
        "audio/dv": {
            source: "iana"
        },
        "audio/dvi4": {
            source: "iana"
        },
        "audio/eac3": {
            source: "iana"
        },
        "audio/encaprtp": {
            source: "iana"
        },
        "audio/evrc": {
            source: "iana"
        },
        "audio/evrc-qcp": {
            source: "iana"
        },
        "audio/evrc0": {
            source: "iana"
        },
        "audio/evrc1": {
            source: "iana"
        },
        "audio/evrcb": {
            source: "iana"
        },
        "audio/evrcb0": {
            source: "iana"
        },
        "audio/evrcb1": {
            source: "iana"
        },
        "audio/evrcnw": {
            source: "iana"
        },
        "audio/evrcnw0": {
            source: "iana"
        },
        "audio/evrcnw1": {
            source: "iana"
        },
        "audio/evrcwb": {
            source: "iana"
        },
        "audio/evrcwb0": {
            source: "iana"
        },
        "audio/evrcwb1": {
            source: "iana"
        },
        "audio/evs": {
            source: "iana"
        },
        "audio/flexfec": {
            source: "iana"
        },
        "audio/fwdred": {
            source: "iana"
        },
        "audio/g711-0": {
            source: "iana"
        },
        "audio/g719": {
            source: "iana"
        },
        "audio/g722": {
            source: "iana"
        },
        "audio/g7221": {
            source: "iana"
        },
        "audio/g723": {
            source: "iana"
        },
        "audio/g726-16": {
            source: "iana"
        },
        "audio/g726-24": {
            source: "iana"
        },
        "audio/g726-32": {
            source: "iana"
        },
        "audio/g726-40": {
            source: "iana"
        },
        "audio/g728": {
            source: "iana"
        },
        "audio/g729": {
            source: "iana"
        },
        "audio/g7291": {
            source: "iana"
        },
        "audio/g729d": {
            source: "iana"
        },
        "audio/g729e": {
            source: "iana"
        },
        "audio/gsm": {
            source: "iana"
        },
        "audio/gsm-efr": {
            source: "iana"
        },
        "audio/gsm-hr-08": {
            source: "iana"
        },
        "audio/ilbc": {
            source: "iana"
        },
        "audio/ip-mr_v2.5": {
            source: "iana"
        },
        "audio/isac": {
            source: "apache"
        },
        "audio/l16": {
            source: "iana"
        },
        "audio/l20": {
            source: "iana"
        },
        "audio/l24": {
            source: "iana",
            compressible: !1
        },
        "audio/l8": {
            source: "iana"
        },
        "audio/lpc": {
            source: "iana"
        },
        "audio/melp": {
            source: "iana"
        },
        "audio/melp1200": {
            source: "iana"
        },
        "audio/melp2400": {
            source: "iana"
        },
        "audio/melp600": {
            source: "iana"
        },
        "audio/mhas": {
            source: "iana"
        },
        "audio/midi": {
            source: "apache",
            extensions: ["mid", "midi", "kar", "rmi"]
        },
        "audio/mobile-xmf": {
            source: "iana",
            extensions: ["mxmf"]
        },
        "audio/mp3": {
            compressible: !1,
            extensions: ["mp3"]
        },
        "audio/mp4": {
            source: "iana",
            compressible: !1,
            extensions: ["m4a", "mp4a"]
        },
        "audio/mp4a-latm": {
            source: "iana"
        },
        "audio/mpa": {
            source: "iana"
        },
        "audio/mpa-robust": {
            source: "iana"
        },
        "audio/mpeg": {
            source: "iana",
            compressible: !1,
            extensions: ["mpga", "mp2", "mp2a", "mp3", "m2a", "m3a"]
        },
        "audio/mpeg4-generic": {
            source: "iana"
        },
        "audio/musepack": {
            source: "apache"
        },
        "audio/ogg": {
            source: "iana",
            compressible: !1,
            extensions: ["oga", "ogg", "spx", "opus"]
        },
        "audio/opus": {
            source: "iana"
        },
        "audio/parityfec": {
            source: "iana"
        },
        "audio/pcma": {
            source: "iana"
        },
        "audio/pcma-wb": {
            source: "iana"
        },
        "audio/pcmu": {
            source: "iana"
        },
        "audio/pcmu-wb": {
            source: "iana"
        },
        "audio/prs.sid": {
            source: "iana"
        },
        "audio/qcelp": {
            source: "iana"
        },
        "audio/raptorfec": {
            source: "iana"
        },
        "audio/red": {
            source: "iana"
        },
        "audio/rtp-enc-aescm128": {
            source: "iana"
        },
        "audio/rtp-midi": {
            source: "iana"
        },
        "audio/rtploopback": {
            source: "iana"
        },
        "audio/rtx": {
            source: "iana"
        },
        "audio/s3m": {
            source: "apache",
            extensions: ["s3m"]
        },
        "audio/scip": {
            source: "iana"
        },
        "audio/silk": {
            source: "apache",
            extensions: ["sil"]
        },
        "audio/smv": {
            source: "iana"
        },
        "audio/smv-qcp": {
            source: "iana"
        },
        "audio/smv0": {
            source: "iana"
        },
        "audio/sofa": {
            source: "iana"
        },
        "audio/sp-midi": {
            source: "iana"
        },
        "audio/speex": {
            source: "iana"
        },
        "audio/t140c": {
            source: "iana"
        },
        "audio/t38": {
            source: "iana"
        },
        "audio/telephone-event": {
            source: "iana"
        },
        "audio/tetra_acelp": {
            source: "iana"
        },
        "audio/tetra_acelp_bb": {
            source: "iana"
        },
        "audio/tone": {
            source: "iana"
        },
        "audio/tsvcis": {
            source: "iana"
        },
        "audio/uemclip": {
            source: "iana"
        },
        "audio/ulpfec": {
            source: "iana"
        },
        "audio/usac": {
            source: "iana"
        },
        "audio/vdvi": {
            source: "iana"
        },
        "audio/vmr-wb": {
            source: "iana"
        },
        "audio/vnd.3gpp.iufp": {
            source: "iana"
        },
        "audio/vnd.4sb": {
            source: "iana"
        },
        "audio/vnd.audiokoz": {
            source: "iana"
        },
        "audio/vnd.celp": {
            source: "iana"
        },
        "audio/vnd.cisco.nse": {
            source: "iana"
        },
        "audio/vnd.cmles.radio-events": {
            source: "iana"
        },
        "audio/vnd.cns.anp1": {
            source: "iana"
        },
        "audio/vnd.cns.inf1": {
            source: "iana"
        },
        "audio/vnd.dece.audio": {
            source: "iana",
            extensions: ["uva", "uvva"]
        },
        "audio/vnd.digital-winds": {
            source: "iana",
            extensions: ["eol"]
        },
        "audio/vnd.dlna.adts": {
            source: "iana"
        },
        "audio/vnd.dolby.heaac.1": {
            source: "iana"
        },
        "audio/vnd.dolby.heaac.2": {
            source: "iana"
        },
        "audio/vnd.dolby.mlp": {
            source: "iana"
        },
        "audio/vnd.dolby.mps": {
            source: "iana"
        },
        "audio/vnd.dolby.pl2": {
            source: "iana"
        },
        "audio/vnd.dolby.pl2x": {
            source: "iana"
        },
        "audio/vnd.dolby.pl2z": {
            source: "iana"
        },
        "audio/vnd.dolby.pulse.1": {
            source: "iana"
        },
        "audio/vnd.dra": {
            source: "iana",
            extensions: ["dra"]
        },
        "audio/vnd.dts": {
            source: "iana",
            extensions: ["dts"]
        },
        "audio/vnd.dts.hd": {
            source: "iana",
            extensions: ["dtshd"]
        },
        "audio/vnd.dts.uhd": {
            source: "iana"
        },
        "audio/vnd.dvb.file": {
            source: "iana"
        },
        "audio/vnd.everad.plj": {
            source: "iana"
        },
        "audio/vnd.hns.audio": {
            source: "iana"
        },
        "audio/vnd.lucent.voice": {
            source: "iana",
            extensions: ["lvp"]
        },
        "audio/vnd.ms-playready.media.pya": {
            source: "iana",
            extensions: ["pya"]
        },
        "audio/vnd.nokia.mobile-xmf": {
            source: "iana"
        },
        "audio/vnd.nortel.vbk": {
            source: "iana"
        },
        "audio/vnd.nuera.ecelp4800": {
            source: "iana",
            extensions: ["ecelp4800"]
        },
        "audio/vnd.nuera.ecelp7470": {
            source: "iana",
            extensions: ["ecelp7470"]
        },
        "audio/vnd.nuera.ecelp9600": {
            source: "iana",
            extensions: ["ecelp9600"]
        },
        "audio/vnd.octel.sbc": {
            source: "iana"
        },
        "audio/vnd.presonus.multitrack": {
            source: "iana"
        },
        "audio/vnd.qcelp": {
            source: "iana"
        },
        "audio/vnd.rhetorex.32kadpcm": {
            source: "iana"
        },
        "audio/vnd.rip": {
            source: "iana",
            extensions: ["rip"]
        },
        "audio/vnd.rn-realaudio": {
            compressible: !1
        },
        "audio/vnd.sealedmedia.softseal.mpeg": {
            source: "iana"
        },
        "audio/vnd.vmx.cvsd": {
            source: "iana"
        },
        "audio/vnd.wave": {
            compressible: !1
        },
        "audio/vorbis": {
            source: "iana",
            compressible: !1
        },
        "audio/vorbis-config": {
            source: "iana"
        },
        "audio/wav": {
            compressible: !1,
            extensions: ["wav"]
        },
        "audio/wave": {
            compressible: !1,
            extensions: ["wav"]
        },
        "audio/webm": {
            source: "apache",
            compressible: !1,
            extensions: ["weba"]
        },
        "audio/x-aac": {
            source: "apache",
            compressible: !1,
            extensions: ["aac"]
        },
        "audio/x-aiff": {
            source: "apache",
            extensions: ["aif", "aiff", "aifc"]
        },
        "audio/x-caf": {
            source: "apache",
            compressible: !1,
            extensions: ["caf"]
        },
        "audio/x-flac": {
            source: "apache",
            extensions: ["flac"]
        },
        "audio/x-m4a": {
            source: "nginx",
            extensions: ["m4a"]
        },
        "audio/x-matroska": {
            source: "apache",
            extensions: ["mka"]
        },
        "audio/x-mpegurl": {
            source: "apache",
            extensions: ["m3u"]
        },
        "audio/x-ms-wax": {
            source: "apache",
            extensions: ["wax"]
        },
        "audio/x-ms-wma": {
            source: "apache",
            extensions: ["wma"]
        },
        "audio/x-pn-realaudio": {
            source: "apache",
            extensions: ["ram", "ra"]
        },
        "audio/x-pn-realaudio-plugin": {
            source: "apache",
            extensions: ["rmp"]
        },
        "audio/x-realaudio": {
            source: "nginx",
            extensions: ["ra"]
        },
        "audio/x-tta": {
            source: "apache"
        },
        "audio/x-wav": {
            source: "apache",
            extensions: ["wav"]
        },
        "audio/xm": {
            source: "apache",
            extensions: ["xm"]
        },
        "chemical/x-cdx": {
            source: "apache",
            extensions: ["cdx"]
        },
        "chemical/x-cif": {
            source: "apache",
            extensions: ["cif"]
        },
        "chemical/x-cmdf": {
            source: "apache",
            extensions: ["cmdf"]
        },
        "chemical/x-cml": {
            source: "apache",
            extensions: ["cml"]
        },
        "chemical/x-csml": {
            source: "apache",
            extensions: ["csml"]
        },
        "chemical/x-pdb": {
            source: "apache"
        },
        "chemical/x-xyz": {
            source: "apache",
            extensions: ["xyz"]
        },
        "font/collection": {
            source: "iana",
            extensions: ["ttc"]
        },
        "font/otf": {
            source: "iana",
            compressible: !0,
            extensions: ["otf"]
        },
        "font/sfnt": {
            source: "iana"
        },
        "font/ttf": {
            source: "iana",
            compressible: !0,
            extensions: ["ttf"]
        },
        "font/woff": {
            source: "iana",
            extensions: ["woff"]
        },
        "font/woff2": {
            source: "iana",
            extensions: ["woff2"]
        },
        "image/aces": {
            source: "iana",
            extensions: ["exr"]
        },
        "image/apng": {
            compressible: !1,
            extensions: ["apng"]
        },
        "image/avci": {
            source: "iana",
            extensions: ["avci"]
        },
        "image/avcs": {
            source: "iana",
            extensions: ["avcs"]
        },
        "image/avif": {
            source: "iana",
            compressible: !1,
            extensions: ["avif"]
        },
        "image/bmp": {
            source: "iana",
            compressible: !0,
            extensions: ["bmp"]
        },
        "image/cgm": {
            source: "iana",
            extensions: ["cgm"]
        },
        "image/dicom-rle": {
            source: "iana",
            extensions: ["drle"]
        },
        "image/emf": {
            source: "iana",
            extensions: ["emf"]
        },
        "image/fits": {
            source: "iana",
            extensions: ["fits"]
        },
        "image/g3fax": {
            source: "iana",
            extensions: ["g3"]
        },
        "image/gif": {
            source: "iana",
            compressible: !1,
            extensions: ["gif"]
        },
        "image/heic": {
            source: "iana",
            extensions: ["heic"]
        },
        "image/heic-sequence": {
            source: "iana",
            extensions: ["heics"]
        },
        "image/heif": {
            source: "iana",
            extensions: ["heif"]
        },
        "image/heif-sequence": {
            source: "iana",
            extensions: ["heifs"]
        },
        "image/hej2k": {
            source: "iana",
            extensions: ["hej2"]
        },
        "image/hsj2": {
            source: "iana",
            extensions: ["hsj2"]
        },
        "image/ief": {
            source: "iana",
            extensions: ["ief"]
        },
        "image/jls": {
            source: "iana",
            extensions: ["jls"]
        },
        "image/jp2": {
            source: "iana",
            compressible: !1,
            extensions: ["jp2", "jpg2"]
        },
        "image/jpeg": {
            source: "iana",
            compressible: !1,
            extensions: ["jpeg", "jpg", "jpe"]
        },
        "image/jph": {
            source: "iana",
            extensions: ["jph"]
        },
        "image/jphc": {
            source: "iana",
            extensions: ["jhc"]
        },
        "image/jpm": {
            source: "iana",
            compressible: !1,
            extensions: ["jpm"]
        },
        "image/jpx": {
            source: "iana",
            compressible: !1,
            extensions: ["jpx", "jpf"]
        },
        "image/jxr": {
            source: "iana",
            extensions: ["jxr"]
        },
        "image/jxra": {
            source: "iana",
            extensions: ["jxra"]
        },
        "image/jxrs": {
            source: "iana",
            extensions: ["jxrs"]
        },
        "image/jxs": {
            source: "iana",
            extensions: ["jxs"]
        },
        "image/jxsc": {
            source: "iana",
            extensions: ["jxsc"]
        },
        "image/jxsi": {
            source: "iana",
            extensions: ["jxsi"]
        },
        "image/jxss": {
            source: "iana",
            extensions: ["jxss"]
        },
        "image/ktx": {
            source: "iana",
            extensions: ["ktx"]
        },
        "image/ktx2": {
            source: "iana",
            extensions: ["ktx2"]
        },
        "image/naplps": {
            source: "iana"
        },
        "image/pjpeg": {
            compressible: !1
        },
        "image/png": {
            source: "iana",
            compressible: !1,
            extensions: ["png"]
        },
        "image/prs.btif": {
            source: "iana",
            extensions: ["btif"]
        },
        "image/prs.pti": {
            source: "iana",
            extensions: ["pti"]
        },
        "image/pwg-raster": {
            source: "iana"
        },
        "image/sgi": {
            source: "apache",
            extensions: ["sgi"]
        },
        "image/svg+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["svg", "svgz"]
        },
        "image/t38": {
            source: "iana",
            extensions: ["t38"]
        },
        "image/tiff": {
            source: "iana",
            compressible: !1,
            extensions: ["tif", "tiff"]
        },
        "image/tiff-fx": {
            source: "iana",
            extensions: ["tfx"]
        },
        "image/vnd.adobe.photoshop": {
            source: "iana",
            compressible: !0,
            extensions: ["psd"]
        },
        "image/vnd.airzip.accelerator.azv": {
            source: "iana",
            extensions: ["azv"]
        },
        "image/vnd.cns.inf2": {
            source: "iana"
        },
        "image/vnd.dece.graphic": {
            source: "iana",
            extensions: ["uvi", "uvvi", "uvg", "uvvg"]
        },
        "image/vnd.djvu": {
            source: "iana",
            extensions: ["djvu", "djv"]
        },
        "image/vnd.dvb.subtitle": {
            source: "iana",
            extensions: ["sub"]
        },
        "image/vnd.dwg": {
            source: "iana",
            extensions: ["dwg"]
        },
        "image/vnd.dxf": {
            source: "iana",
            extensions: ["dxf"]
        },
        "image/vnd.fastbidsheet": {
            source: "iana",
            extensions: ["fbs"]
        },
        "image/vnd.fpx": {
            source: "iana",
            extensions: ["fpx"]
        },
        "image/vnd.fst": {
            source: "iana",
            extensions: ["fst"]
        },
        "image/vnd.fujixerox.edmics-mmr": {
            source: "iana",
            extensions: ["mmr"]
        },
        "image/vnd.fujixerox.edmics-rlc": {
            source: "iana",
            extensions: ["rlc"]
        },
        "image/vnd.globalgraphics.pgb": {
            source: "iana"
        },
        "image/vnd.microsoft.icon": {
            source: "iana",
            compressible: !0,
            extensions: ["ico"]
        },
        "image/vnd.mix": {
            source: "iana"
        },
        "image/vnd.mozilla.apng": {
            source: "iana"
        },
        "image/vnd.ms-dds": {
            compressible: !0,
            extensions: ["dds"]
        },
        "image/vnd.ms-modi": {
            source: "iana",
            extensions: ["mdi"]
        },
        "image/vnd.ms-photo": {
            source: "apache",
            extensions: ["wdp"]
        },
        "image/vnd.net-fpx": {
            source: "iana",
            extensions: ["npx"]
        },
        "image/vnd.pco.b16": {
            source: "iana",
            extensions: ["b16"]
        },
        "image/vnd.radiance": {
            source: "iana"
        },
        "image/vnd.sealed.png": {
            source: "iana"
        },
        "image/vnd.sealedmedia.softseal.gif": {
            source: "iana"
        },
        "image/vnd.sealedmedia.softseal.jpg": {
            source: "iana"
        },
        "image/vnd.svf": {
            source: "iana"
        },
        "image/vnd.tencent.tap": {
            source: "iana",
            extensions: ["tap"]
        },
        "image/vnd.valve.source.texture": {
            source: "iana",
            extensions: ["vtf"]
        },
        "image/vnd.wap.wbmp": {
            source: "iana",
            extensions: ["wbmp"]
        },
        "image/vnd.xiff": {
            source: "iana",
            extensions: ["xif"]
        },
        "image/vnd.zbrush.pcx": {
            source: "iana",
            extensions: ["pcx"]
        },
        "image/webp": {
            source: "apache",
            extensions: ["webp"]
        },
        "image/wmf": {
            source: "iana",
            extensions: ["wmf"]
        },
        "image/x-3ds": {
            source: "apache",
            extensions: ["3ds"]
        },
        "image/x-cmu-raster": {
            source: "apache",
            extensions: ["ras"]
        },
        "image/x-cmx": {
            source: "apache",
            extensions: ["cmx"]
        },
        "image/x-freehand": {
            source: "apache",
            extensions: ["fh", "fhc", "fh4", "fh5", "fh7"]
        },
        "image/x-icon": {
            source: "apache",
            compressible: !0,
            extensions: ["ico"]
        },
        "image/x-jng": {
            source: "nginx",
            extensions: ["jng"]
        },
        "image/x-mrsid-image": {
            source: "apache",
            extensions: ["sid"]
        },
        "image/x-ms-bmp": {
            source: "nginx",
            compressible: !0,
            extensions: ["bmp"]
        },
        "image/x-pcx": {
            source: "apache",
            extensions: ["pcx"]
        },
        "image/x-pict": {
            source: "apache",
            extensions: ["pic", "pct"]
        },
        "image/x-portable-anymap": {
            source: "apache",
            extensions: ["pnm"]
        },
        "image/x-portable-bitmap": {
            source: "apache",
            extensions: ["pbm"]
        },
        "image/x-portable-graymap": {
            source: "apache",
            extensions: ["pgm"]
        },
        "image/x-portable-pixmap": {
            source: "apache",
            extensions: ["ppm"]
        },
        "image/x-rgb": {
            source: "apache",
            extensions: ["rgb"]
        },
        "image/x-tga": {
            source: "apache",
            extensions: ["tga"]
        },
        "image/x-xbitmap": {
            source: "apache",
            extensions: ["xbm"]
        },
        "image/x-xcf": {
            compressible: !1
        },
        "image/x-xpixmap": {
            source: "apache",
            extensions: ["xpm"]
        },
        "image/x-xwindowdump": {
            source: "apache",
            extensions: ["xwd"]
        },
        "message/cpim": {
            source: "iana"
        },
        "message/delivery-status": {
            source: "iana"
        },
        "message/disposition-notification": {
            source: "iana",
            extensions: ["disposition-notification"]
        },
        "message/external-body": {
            source: "iana"
        },
        "message/feedback-report": {
            source: "iana"
        },
        "message/global": {
            source: "iana",
            extensions: ["u8msg"]
        },
        "message/global-delivery-status": {
            source: "iana",
            extensions: ["u8dsn"]
        },
        "message/global-disposition-notification": {
            source: "iana",
            extensions: ["u8mdn"]
        },
        "message/global-headers": {
            source: "iana",
            extensions: ["u8hdr"]
        },
        "message/http": {
            source: "iana",
            compressible: !1
        },
        "message/imdn+xml": {
            source: "iana",
            compressible: !0
        },
        "message/news": {
            source: "iana"
        },
        "message/partial": {
            source: "iana",
            compressible: !1
        },
        "message/rfc822": {
            source: "iana",
            compressible: !0,
            extensions: ["eml", "mime"]
        },
        "message/s-http": {
            source: "iana"
        },
        "message/sip": {
            source: "iana"
        },
        "message/sipfrag": {
            source: "iana"
        },
        "message/tracking-status": {
            source: "iana"
        },
        "message/vnd.si.simp": {
            source: "iana"
        },
        "message/vnd.wfa.wsc": {
            source: "iana",
            extensions: ["wsc"]
        },
        "model/3mf": {
            source: "iana",
            extensions: ["3mf"]
        },
        "model/e57": {
            source: "iana"
        },
        "model/gltf+json": {
            source: "iana",
            compressible: !0,
            extensions: ["gltf"]
        },
        "model/gltf-binary": {
            source: "iana",
            compressible: !0,
            extensions: ["glb"]
        },
        "model/iges": {
            source: "iana",
            compressible: !1,
            extensions: ["igs", "iges"]
        },
        "model/mesh": {
            source: "iana",
            compressible: !1,
            extensions: ["msh", "mesh", "silo"]
        },
        "model/mtl": {
            source: "iana",
            extensions: ["mtl"]
        },
        "model/obj": {
            source: "iana",
            extensions: ["obj"]
        },
        "model/step": {
            source: "iana"
        },
        "model/step+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["stpx"]
        },
        "model/step+zip": {
            source: "iana",
            compressible: !1,
            extensions: ["stpz"]
        },
        "model/step-xml+zip": {
            source: "iana",
            compressible: !1,
            extensions: ["stpxz"]
        },
        "model/stl": {
            source: "iana",
            extensions: ["stl"]
        },
        "model/vnd.collada+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["dae"]
        },
        "model/vnd.dwf": {
            source: "iana",
            extensions: ["dwf"]
        },
        "model/vnd.flatland.3dml": {
            source: "iana"
        },
        "model/vnd.gdl": {
            source: "iana",
            extensions: ["gdl"]
        },
        "model/vnd.gs-gdl": {
            source: "apache"
        },
        "model/vnd.gs.gdl": {
            source: "iana"
        },
        "model/vnd.gtw": {
            source: "iana",
            extensions: ["gtw"]
        },
        "model/vnd.moml+xml": {
            source: "iana",
            compressible: !0
        },
        "model/vnd.mts": {
            source: "iana",
            extensions: ["mts"]
        },
        "model/vnd.opengex": {
            source: "iana",
            extensions: ["ogex"]
        },
        "model/vnd.parasolid.transmit.binary": {
            source: "iana",
            extensions: ["x_b"]
        },
        "model/vnd.parasolid.transmit.text": {
            source: "iana",
            extensions: ["x_t"]
        },
        "model/vnd.pytha.pyox": {
            source: "iana"
        },
        "model/vnd.rosette.annotated-data-model": {
            source: "iana"
        },
        "model/vnd.sap.vds": {
            source: "iana",
            extensions: ["vds"]
        },
        "model/vnd.usdz+zip": {
            source: "iana",
            compressible: !1,
            extensions: ["usdz"]
        },
        "model/vnd.valve.source.compiled-map": {
            source: "iana",
            extensions: ["bsp"]
        },
        "model/vnd.vtu": {
            source: "iana",
            extensions: ["vtu"]
        },
        "model/vrml": {
            source: "iana",
            compressible: !1,
            extensions: ["wrl", "vrml"]
        },
        "model/x3d+binary": {
            source: "apache",
            compressible: !1,
            extensions: ["x3db", "x3dbz"]
        },
        "model/x3d+fastinfoset": {
            source: "iana",
            extensions: ["x3db"]
        },
        "model/x3d+vrml": {
            source: "apache",
            compressible: !1,
            extensions: ["x3dv", "x3dvz"]
        },
        "model/x3d+xml": {
            source: "iana",
            compressible: !0,
            extensions: ["x3d", "x3dz"]
        },
        "model/x3d-vrml": {
            source: "iana",
            extensions: ["x3dv"]
        },
        "multipart/alternative": {
            source: "iana",
            compressible: !1
        },
        "multipart/appledouble": {
            source: "iana"
        },
        "multipart/byteranges": {
            source: "iana"
        },
        "multipart/digest": {
            source: "iana"
        },
        "multipart/encrypted": {
            source: "iana",
            compressible: !1
        },
        "multipart/form-data": {
            source: "iana",
            compressible: !1
        },
        "multipart/header-set": {
            source: "iana"
        },
        "multipart/mixed": {
            source: "iana"
        },
        "multipart/multilingual": {
            source: "iana"
        },
        "multipart/parallel": {
            source: "iana"
        },
        "multipart/related": {
            source: "iana",
            compressible: !1
        },
        "multipart/report": {
            source: "iana"
        },
        "multipart/signed": {
            source: "iana",
            compressible: !1
        },
        "multipart/vnd.bint.med-plus": {
            source: "iana"
        },
        "multipart/voice-message": {
            source: "iana"
        },
        "multipart/x-mixed-replace": {
            source: "iana"
        },
        "text/1d-interleaved-parityfec": {
            source: "iana"
        },
        "text/cache-manifest": {
            source: "iana",
            compressible: !0,
            extensions: ["appcache", "manifest"]
        },
        "text/calendar": {
            source: "iana",
            extensions: ["ics", "ifb"]
        },
        "text/calender": {
            compressible: !0
        },
        "text/cmd": {
            compressible: !0
        },
        "text/coffeescript": {
            extensions: ["coffee", "litcoffee"]
        },
        "text/cql": {
            source: "iana"
        },
        "text/cql-expression": {
            source: "iana"
        },
        "text/cql-identifier": {
            source: "iana"
        },
        "text/css": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["css"]
        },
        "text/csv": {
            source: "iana",
            compressible: !0,
            extensions: ["csv"]
        },
        "text/csv-schema": {
            source: "iana"
        },
        "text/directory": {
            source: "iana"
        },
        "text/dns": {
            source: "iana"
        },
        "text/ecmascript": {
            source: "iana"
        },
        "text/encaprtp": {
            source: "iana"
        },
        "text/enriched": {
            source: "iana"
        },
        "text/fhirpath": {
            source: "iana"
        },
        "text/flexfec": {
            source: "iana"
        },
        "text/fwdred": {
            source: "iana"
        },
        "text/gff3": {
            source: "iana"
        },
        "text/grammar-ref-list": {
            source: "iana"
        },
        "text/html": {
            source: "iana",
            compressible: !0,
            extensions: ["html", "htm", "shtml"]
        },
        "text/jade": {
            extensions: ["jade"]
        },
        "text/javascript": {
            source: "iana",
            compressible: !0
        },
        "text/jcr-cnd": {
            source: "iana"
        },
        "text/jsx": {
            compressible: !0,
            extensions: ["jsx"]
        },
        "text/less": {
            compressible: !0,
            extensions: ["less"]
        },
        "text/markdown": {
            source: "iana",
            compressible: !0,
            extensions: ["markdown", "md"]
        },
        "text/mathml": {
            source: "nginx",
            extensions: ["mml"]
        },
        "text/mdx": {
            compressible: !0,
            extensions: ["mdx"]
        },
        "text/mizar": {
            source: "iana"
        },
        "text/n3": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["n3"]
        },
        "text/parameters": {
            source: "iana",
            charset: "UTF-8"
        },
        "text/parityfec": {
            source: "iana"
        },
        "text/plain": {
            source: "iana",
            compressible: !0,
            extensions: ["txt", "text", "conf", "def", "list", "log", "in", "ini"]
        },
        "text/provenance-notation": {
            source: "iana",
            charset: "UTF-8"
        },
        "text/prs.fallenstein.rst": {
            source: "iana"
        },
        "text/prs.lines.tag": {
            source: "iana",
            extensions: ["dsc"]
        },
        "text/prs.prop.logic": {
            source: "iana"
        },
        "text/raptorfec": {
            source: "iana"
        },
        "text/red": {
            source: "iana"
        },
        "text/rfc822-headers": {
            source: "iana"
        },
        "text/richtext": {
            source: "iana",
            compressible: !0,
            extensions: ["rtx"]
        },
        "text/rtf": {
            source: "iana",
            compressible: !0,
            extensions: ["rtf"]
        },
        "text/rtp-enc-aescm128": {
            source: "iana"
        },
        "text/rtploopback": {
            source: "iana"
        },
        "text/rtx": {
            source: "iana"
        },
        "text/sgml": {
            source: "iana",
            extensions: ["sgml", "sgm"]
        },
        "text/shaclc": {
            source: "iana"
        },
        "text/shex": {
            source: "iana",
            extensions: ["shex"]
        },
        "text/slim": {
            extensions: ["slim", "slm"]
        },
        "text/spdx": {
            source: "iana",
            extensions: ["spdx"]
        },
        "text/strings": {
            source: "iana"
        },
        "text/stylus": {
            extensions: ["stylus", "styl"]
        },
        "text/t140": {
            source: "iana"
        },
        "text/tab-separated-values": {
            source: "iana",
            compressible: !0,
            extensions: ["tsv"]
        },
        "text/troff": {
            source: "iana",
            extensions: ["t", "tr", "roff", "man", "me", "ms"]
        },
        "text/turtle": {
            source: "iana",
            charset: "UTF-8",
            extensions: ["ttl"]
        },
        "text/ulpfec": {
            source: "iana"
        },
        "text/uri-list": {
            source: "iana",
            compressible: !0,
            extensions: ["uri", "uris", "urls"]
        },
        "text/vcard": {
            source: "iana",
            compressible: !0,
            extensions: ["vcard"]
        },
        "text/vnd.a": {
            source: "iana"
        },
        "text/vnd.abc": {
            source: "iana"
        },
        "text/vnd.ascii-art": {
            source: "iana"
        },
        "text/vnd.curl": {
            source: "iana",
            extensions: ["curl"]
        },
        "text/vnd.curl.dcurl": {
            source: "apache",
            extensions: ["dcurl"]
        },
        "text/vnd.curl.mcurl": {
            source: "apache",
            extensions: ["mcurl"]
        },
        "text/vnd.curl.scurl": {
            source: "apache",
            extensions: ["scurl"]
        },
        "text/vnd.debian.copyright": {
            source: "iana",
            charset: "UTF-8"
        },
        "text/vnd.dmclientscript": {
            source: "iana"
        },
        "text/vnd.dvb.subtitle": {
            source: "iana",
            extensions: ["sub"]
        },
        "text/vnd.esmertec.theme-descriptor": {
            source: "iana",
            charset: "UTF-8"
        },
        "text/vnd.familysearch.gedcom": {
            source: "iana",
            extensions: ["ged"]
        },
        "text/vnd.ficlab.flt": {
            source: "iana"
        },
        "text/vnd.fly": {
            source: "iana",
            extensions: ["fly"]
        },
        "text/vnd.fmi.flexstor": {
            source: "iana",
            extensions: ["flx"]
        },
        "text/vnd.gml": {
            source: "iana"
        },
        "text/vnd.graphviz": {
            source: "iana",
            extensions: ["gv"]
        },
        "text/vnd.hans": {
            source: "iana"
        },
        "text/vnd.hgl": {
            source: "iana"
        },
        "text/vnd.in3d.3dml": {
            source: "iana",
            extensions: ["3dml"]
        },
        "text/vnd.in3d.spot": {
            source: "iana",
            extensions: ["spot"]
        },
        "text/vnd.iptc.newsml": {
            source: "iana"
        },
        "text/vnd.iptc.nitf": {
            source: "iana"
        },
        "text/vnd.latex-z": {
            source: "iana"
        },
        "text/vnd.motorola.reflex": {
            source: "iana"
        },
        "text/vnd.ms-mediapackage": {
            source: "iana"
        },
        "text/vnd.net2phone.commcenter.command": {
            source: "iana"
        },
        "text/vnd.radisys.msml-basic-layout": {
            source: "iana"
        },
        "text/vnd.senx.warpscript": {
            source: "iana"
        },
        "text/vnd.si.uricatalogue": {
            source: "iana"
        },
        "text/vnd.sosi": {
            source: "iana"
        },
        "text/vnd.sun.j2me.app-descriptor": {
            source: "iana",
            charset: "UTF-8",
            extensions: ["jad"]
        },
        "text/vnd.trolltech.linguist": {
            source: "iana",
            charset: "UTF-8"
        },
        "text/vnd.wap.si": {
            source: "iana"
        },
        "text/vnd.wap.sl": {
            source: "iana"
        },
        "text/vnd.wap.wml": {
            source: "iana",
            extensions: ["wml"]
        },
        "text/vnd.wap.wmlscript": {
            source: "iana",
            extensions: ["wmls"]
        },
        "text/vtt": {
            source: "iana",
            charset: "UTF-8",
            compressible: !0,
            extensions: ["vtt"]
        },
        "text/x-asm": {
            source: "apache",
            extensions: ["s", "asm"]
        },
        "text/x-c": {
            source: "apache",
            extensions: ["c", "cc", "cxx", "cpp", "h", "hh", "dic"]
        },
        "text/x-component": {
            source: "nginx",
            extensions: ["htc"]
        },
        "text/x-fortran": {
            source: "apache",
            extensions: ["f", "for", "f77", "f90"]
        },
        "text/x-gwt-rpc": {
            compressible: !0
        },
        "text/x-handlebars-template": {
            extensions: ["hbs"]
        },
        "text/x-java-source": {
            source: "apache",
            extensions: ["java"]
        },
        "text/x-jquery-tmpl": {
            compressible: !0
        },
        "text/x-lua": {
            extensions: ["lua"]
        },
        "text/x-markdown": {
            compressible: !0,
            extensions: ["mkd"]
        },
        "text/x-nfo": {
            source: "apache",
            extensions: ["nfo"]
        },
        "text/x-opml": {
            source: "apache",
            extensions: ["opml"]
        },
        "text/x-org": {
            compressible: !0,
            extensions: ["org"]
        },
        "text/x-pascal": {
            source: "apache",
            extensions: ["p", "pas"]
        },
        "text/x-processing": {
            compressible: !0,
            extensions: ["pde"]
        },
        "text/x-sass": {
            extensions: ["sass"]
        },
        "text/x-scss": {
            extensions: ["scss"]
        },
        "text/x-setext": {
            source: "apache",
            extensions: ["etx"]
        },
        "text/x-sfv": {
            source: "apache",
            extensions: ["sfv"]
        },
        "text/x-suse-ymp": {
            compressible: !0,
            extensions: ["ymp"]
        },
        "text/x-uuencode": {
            source: "apache",
            extensions: ["uu"]
        },
        "text/x-vcalendar": {
            source: "apache",
            extensions: ["vcs"]
        },
        "text/x-vcard": {
            source: "apache",
            extensions: ["vcf"]
        },
        "text/xml": {
            source: "iana",
            compressible: !0,
            extensions: ["xml"]
        },
        "text/xml-external-parsed-entity": {
            source: "iana"
        },
        "text/yaml": {
            compressible: !0,
            extensions: ["yaml", "yml"]
        },
        "video/1d-interleaved-parityfec": {
            source: "iana"
        },
        "video/3gpp": {
            source: "iana",
            extensions: ["3gp", "3gpp"]
        },
        "video/3gpp-tt": {
            source: "iana"
        },
        "video/3gpp2": {
            source: "iana",
            extensions: ["3g2"]
        },
        "video/av1": {
            source: "iana"
        },
        "video/bmpeg": {
            source: "iana"
        },
        "video/bt656": {
            source: "iana"
        },
        "video/celb": {
            source: "iana"
        },
        "video/dv": {
            source: "iana"
        },
        "video/encaprtp": {
            source: "iana"
        },
        "video/ffv1": {
            source: "iana"
        },
        "video/flexfec": {
            source: "iana"
        },
        "video/h261": {
            source: "iana",
            extensions: ["h261"]
        },
        "video/h263": {
            source: "iana",
            extensions: ["h263"]
        },
        "video/h263-1998": {
            source: "iana"
        },
        "video/h263-2000": {
            source: "iana"
        },
        "video/h264": {
            source: "iana",
            extensions: ["h264"]
        },
        "video/h264-rcdo": {
            source: "iana"
        },
        "video/h264-svc": {
            source: "iana"
        },
        "video/h265": {
            source: "iana"
        },
        "video/iso.segment": {
            source: "iana",
            extensions: ["m4s"]
        },
        "video/jpeg": {
            source: "iana",
            extensions: ["jpgv"]
        },
        "video/jpeg2000": {
            source: "iana"
        },
        "video/jpm": {
            source: "apache",
            extensions: ["jpm", "jpgm"]
        },
        "video/jxsv": {
            source: "iana"
        },
        "video/mj2": {
            source: "iana",
            extensions: ["mj2", "mjp2"]
        },
        "video/mp1s": {
            source: "iana"
        },
        "video/mp2p": {
            source: "iana"
        },
        "video/mp2t": {
            source: "iana",
            extensions: ["ts"]
        },
        "video/mp4": {
            source: "iana",
            compressible: !1,
            extensions: ["mp4", "mp4v", "mpg4"]
        },
        "video/mp4v-es": {
            source: "iana"
        },
        "video/mpeg": {
            source: "iana",
            compressible: !1,
            extensions: ["mpeg", "mpg", "mpe", "m1v", "m2v"]
        },
        "video/mpeg4-generic": {
            source: "iana"
        },
        "video/mpv": {
            source: "iana"
        },
        "video/nv": {
            source: "iana"
        },
        "video/ogg": {
            source: "iana",
            compressible: !1,
            extensions: ["ogv"]
        },
        "video/parityfec": {
            source: "iana"
        },
        "video/pointer": {
            source: "iana"
        },
        "video/quicktime": {
            source: "iana",
            compressible: !1,
            extensions: ["qt", "mov"]
        },
        "video/raptorfec": {
            source: "iana"
        },
        "video/raw": {
            source: "iana"
        },
        "video/rtp-enc-aescm128": {
            source: "iana"
        },
        "video/rtploopback": {
            source: "iana"
        },
        "video/rtx": {
            source: "iana"
        },
        "video/scip": {
            source: "iana"
        },
        "video/smpte291": {
            source: "iana"
        },
        "video/smpte292m": {
            source: "iana"
        },
        "video/ulpfec": {
            source: "iana"
        },
        "video/vc1": {
            source: "iana"
        },
        "video/vc2": {
            source: "iana"
        },
        "video/vnd.cctv": {
            source: "iana"
        },
        "video/vnd.dece.hd": {
            source: "iana",
            extensions: ["uvh", "uvvh"]
        },
        "video/vnd.dece.mobile": {
            source: "iana",
            extensions: ["uvm", "uvvm"]
        },
        "video/vnd.dece.mp4": {
            source: "iana"
        },
        "video/vnd.dece.pd": {
            source: "iana",
            extensions: ["uvp", "uvvp"]
        },
        "video/vnd.dece.sd": {
            source: "iana",
            extensions: ["uvs", "uvvs"]
        },
        "video/vnd.dece.video": {
            source: "iana",
            extensions: ["uvv", "uvvv"]
        },
        "video/vnd.directv.mpeg": {
            source: "iana"
        },
        "video/vnd.directv.mpeg-tts": {
            source: "iana"
        },
        "video/vnd.dlna.mpeg-tts": {
            source: "iana"
        },
        "video/vnd.dvb.file": {
            source: "iana",
            extensions: ["dvb"]
        },
        "video/vnd.fvt": {
            source: "iana",
            extensions: ["fvt"]
        },
        "video/vnd.hns.video": {
            source: "iana"
        },
        "video/vnd.iptvforum.1dparityfec-1010": {
            source: "iana"
        },
        "video/vnd.iptvforum.1dparityfec-2005": {
            source: "iana"
        },
        "video/vnd.iptvforum.2dparityfec-1010": {
            source: "iana"
        },
        "video/vnd.iptvforum.2dparityfec-2005": {
            source: "iana"
        },
        "video/vnd.iptvforum.ttsavc": {
            source: "iana"
        },
        "video/vnd.iptvforum.ttsmpeg2": {
            source: "iana"
        },
        "video/vnd.motorola.video": {
            source: "iana"
        },
        "video/vnd.motorola.videop": {
            source: "iana"
        },
        "video/vnd.mpegurl": {
            source: "iana",
            extensions: ["mxu", "m4u"]
        },
        "video/vnd.ms-playready.media.pyv": {
            source: "iana",
            extensions: ["pyv"]
        },
        "video/vnd.nokia.interleaved-multimedia": {
            source: "iana"
        },
        "video/vnd.nokia.mp4vr": {
            source: "iana"
        },
        "video/vnd.nokia.videovoip": {
            source: "iana"
        },
        "video/vnd.objectvideo": {
            source: "iana"
        },
        "video/vnd.radgamettools.bink": {
            source: "iana"
        },
        "video/vnd.radgamettools.smacker": {
            source: "iana"
        },
        "video/vnd.sealed.mpeg1": {
            source: "iana"
        },
        "video/vnd.sealed.mpeg4": {
            source: "iana"
        },
        "video/vnd.sealed.swf": {
            source: "iana"
        },
        "video/vnd.sealedmedia.softseal.mov": {
            source: "iana"
        },
        "video/vnd.uvvu.mp4": {
            source: "iana",
            extensions: ["uvu", "uvvu"]
        },
        "video/vnd.vivo": {
            source: "iana",
            extensions: ["viv"]
        },
        "video/vnd.youtube.yt": {
            source: "iana"
        },
        "video/vp8": {
            source: "iana"
        },
        "video/vp9": {
            source: "iana"
        },
        "video/webm": {
            source: "apache",
            compressible: !1,
            extensions: ["webm"]
        },
        "video/x-f4v": {
            source: "apache",
            extensions: ["f4v"]
        },
        "video/x-fli": {
            source: "apache",
            extensions: ["fli"]
        },
        "video/x-flv": {
            source: "apache",
            compressible: !1,
            extensions: ["flv"]
        },
        "video/x-m4v": {
            source: "apache",
            extensions: ["m4v"]
        },
        "video/x-matroska": {
            source: "apache",
            compressible: !1,
            extensions: ["mkv", "mk3d", "mks"]
        },
        "video/x-mng": {
            source: "apache",
            extensions: ["mng"]
        },
        "video/x-ms-asf": {
            source: "apache",
            extensions: ["asf", "asx"]
        },
        "video/x-ms-vob": {
            source: "apache",
            extensions: ["vob"]
        },
        "video/x-ms-wm": {
            source: "apache",
            extensions: ["wm"]
        },
        "video/x-ms-wmv": {
            source: "apache",
            compressible: !1,
            extensions: ["wmv"]
        },
        "video/x-ms-wmx": {
            source: "apache",
            extensions: ["wmx"]
        },
        "video/x-ms-wvx": {
            source: "apache",
            extensions: ["wvx"]
        },
        "video/x-msvideo": {
            source: "apache",
            extensions: ["avi"]
        },
        "video/x-sgi-movie": {
            source: "apache",
            extensions: ["movie"]
        },
        "video/x-smv": {
            source: "apache",
            extensions: ["smv"]
        },
        "x-conference/x-cooltalk": {
            source: "apache",
            extensions: ["ice"]
        },
        "x-shader/x-fragment": {
            compressible: !0
        },
        "x-shader/x-vertex": {
            compressible: !0
        }
    }
});