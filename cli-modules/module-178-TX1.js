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