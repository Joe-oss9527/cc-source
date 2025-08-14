var wl1 = E((lu0) => {
    Object.defineProperty(lu0, "__esModule", {
        value: !0
    });
    var DN = jQ(),
        ff = EA();

    function XC9(A, B, Q, Z, D = "auto.http.browser") {
        if (!DN.hasTracingEnabled() || !A.fetchData) return;
        let G = B(A.fetchData.url);
        if (A.endTimestamp && G) {
            let K = A.fetchData.__span;
            if (!K) return;
            let C = Z[K];
            if (C) KC9(C, A), delete Z[K];
            return
        }
        let F = DN.getCurrentScope(),
            I = DN.getClient(),
            {
                method: Y,
                url: W
            } = A.fetchData,
            J = VC9(W),
            X = J ? ff.parseUrl(J).host : void 0,
            V = G ? DN.startInactiveSpan({
                name: `${Y} ${W}`,
                onlyIfParent: !0,
                attributes: {
                    url: W,
                    type: "fetch",
                    "http.method": Y,
                    "http.url": J,
                    "server.address": X,
                    [DN.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: D
                },
                op: "http.client"
            }) : void 0;
        if (V) A.fetchData.__span = V.spanContext().spanId, Z[V.spanContext().spanId] = V;
        if (Q(A.fetchData.url) && I) {
            let K = A.args[0];
            A.args[1] = A.args[1] || {};
            let C = A.args[1];
            C.headers = cu0(K, I, F, C, V)
        }
        return V
    }

    function cu0(A, B, Q, Z, D) {
        let G = D || Q.getSpan(),
            F = DN.getIsolationScope(),
            {
                traceId: I,
                spanId: Y,
                sampled: W,
                dsc: J
            } = {
                ...F.getPropagationContext(),
                ...Q.getPropagationContext()
            },
            X = G ? DN.spanToTraceHeader(G) : ff.generateSentryTraceHeader(I, Y, W),
            V = ff.dynamicSamplingContextToSentryBaggageHeader(J || (G ? DN.getDynamicSamplingContextFromSpan(G) : DN.getDynamicSamplingContextFromClient(I, B, Q))),
            K = Z.headers || (typeof Request !== "undefined" && ff.isInstanceOf(A, Request) ? A.headers : void 0);
        if (!K) return {
            "sentry-trace": X,
            baggage: V
        };
        else if (typeof Headers !== "undefined" && ff.isInstanceOf(K, Headers)) {
            let C = new Headers(K);
            if (C.append("sentry-trace", X), V) C.append(ff.BAGGAGE_HEADER_NAME, V);
            return C
        } else if (Array.isArray(K)) {
            let C = [...K, ["sentry-trace", X]];
            if (V) C.push([ff.BAGGAGE_HEADER_NAME, V]);
            return C
        } else {
            let C = "baggage" in K ? K.baggage : void 0,
                H = [];
            if (Array.isArray(C)) H.push(...C);
            else if (C) H.push(C);
            if (V) H.push(V);
            return {
                ...K,
                "sentry-trace": X,
                baggage: H.length > 0 ? H.join(",") : void 0
            }
        }
    }

    function VC9(A) {
        try {
            return new URL(A).href
        } catch (B) {
            return
        }
    }

    function KC9(A, B) {
        if (B.response) {
            DN.setHttpStatus(A, B.response.status);
            let Q = B.response && B.response.headers && B.response.headers.get("content-length");
            if (Q) {
                let Z = parseInt(Q);
                if (Z > 0) A.setAttribute("http.response_content_length", Z)
            }
        } else if (B.error) A.setStatus("internal_error");
        A.end()
    }
    lu0.addTracingHeadersToFetchRequest = cu0;
    lu0.instrumentFetchRequest = XC9
});