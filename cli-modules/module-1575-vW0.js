var vW0 = E((Hi2) => {
    Object.defineProperty(Hi2, "__esModule", {
        value: !0
    });
    Hi2.createExportTraceServiceRequest = Hi2.toOtlpSpanEvent = Hi2.toOtlpLink = Hi2.sdkSpanToOtlpSpan = void 0;
    var b31 = nT1(),
        TY6 = iT1();

    function Vi2(A, B) {
        let Q = A.spanContext(),
            Z = A.status,
            D = A.parentSpanContext?.spanId ? B.encodeSpanContext(A.parentSpanContext?.spanId) : void 0;
        return {
            traceId: B.encodeSpanContext(Q.traceId),
            spanId: B.encodeSpanContext(Q.spanId),
            parentSpanId: D,
            traceState: Q.traceState?.serialize(),
            name: A.name,
            kind: A.kind == null ? 0 : A.kind + 1,
            startTimeUnixNano: B.encodeHrTime(A.startTime),
            endTimeUnixNano: B.encodeHrTime(A.endTime),
            attributes: b31.toAttributes(A.attributes),
            droppedAttributesCount: A.droppedAttributesCount,
            events: A.events.map((G) => Ci2(G, B)),
            droppedEventsCount: A.droppedEventsCount,
            status: {
                code: Z.code,
                message: Z.message
            },
            links: A.links.map((G) => Ki2(G, B)),
            droppedLinksCount: A.droppedLinksCount
        }
    }
    Hi2.sdkSpanToOtlpSpan = Vi2;

    function Ki2(A, B) {
        return {
            attributes: A.attributes ? b31.toAttributes(A.attributes) : [],
            spanId: B.encodeSpanContext(A.context.spanId),
            traceId: B.encodeSpanContext(A.context.traceId),
            traceState: A.context.traceState?.serialize(),
            droppedAttributesCount: A.droppedAttributesCount || 0
        }
    }
    Hi2.toOtlpLink = Ki2;

    function Ci2(A, B) {
        return {
            attributes: A.attributes ? b31.toAttributes(A.attributes) : [],
            name: A.name,
            timeUnixNano: B.encodeHrTime(A.time),
            droppedAttributesCount: A.droppedAttributesCount || 0
        }
    }
    Hi2.toOtlpSpanEvent = Ci2;

    function PY6(A, B) {
        let Q = TY6.getOtlpEncoder(B);
        return {
            resourceSpans: jY6(A, Q)
        }
    }
    Hi2.createExportTraceServiceRequest = PY6;

    function SY6(A) {
        let B = new Map;
        for (let Q of A) {
            let Z = B.get(Q.resource);
            if (!Z) Z = new Map, B.set(Q.resource, Z);
            let D = `${Q.instrumentationScope.name}@${Q.instrumentationScope.version||""}:${Q.instrumentationScope.schemaUrl||""}`,
                G = Z.get(D);
            if (!G) G = [], Z.set(D, G);
            G.push(Q)
        }
        return B
    }

    function jY6(A, B) {
        let Q = SY6(A),
            Z = [],
            D = Q.entries(),
            G = D.next();
        while (!G.done) {
            let [F, I] = G.value, Y = [], W = I.values(), J = W.next();
            while (!J.done) {
                let V = J.value;
                if (V.length > 0) {
                    let K = V.map((C) => Vi2(C, B));
                    Y.push({
                        scope: b31.createInstrumentationScope(V[0].instrumentationScope),
                        spans: K,
                        schemaUrl: V[0].instrumentationScope.schemaUrl
                    })
                }
                J = W.next()
            }
            let X = {
                resource: b31.createResource(F),
                scopeSpans: Y,
                schemaUrl: void 0
            };
            Z.push(X), G = D.next()
        }
        return Z
    }
});