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