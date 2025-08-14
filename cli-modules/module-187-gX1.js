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