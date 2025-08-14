var yW0 = E((np2) => {
    Object.defineProperty(np2, "__esModule", {
        value: !0
    });
    np2.toLogAttributes = np2.createExportLogsServiceRequest = void 0;
    var BY6 = iT1(),
        aT1 = nT1();

    function QY6(A, B) {
        let Q = BY6.getOtlpEncoder(B);
        return {
            resourceLogs: DY6(A, Q)
        }
    }
    np2.createExportLogsServiceRequest = QY6;

    function ZY6(A) {
        let B = new Map;
        for (let Q of A) {
            let {
                resource: Z,
                instrumentationScope: {
                    name: D,
                    version: G = "",
                    schemaUrl: F = ""
                }
            } = Q, I = B.get(Z);
            if (!I) I = new Map, B.set(Z, I);
            let Y = `${D}@${G}:${F}`,
                W = I.get(Y);
            if (!W) W = [], I.set(Y, W);
            W.push(Q)
        }
        return B
    }

    function DY6(A, B) {
        let Q = ZY6(A);
        return Array.from(Q, ([Z, D]) => ({
            resource: aT1.createResource(Z),
            scopeLogs: Array.from(D, ([, G]) => {
                return {
                    scope: aT1.createInstrumentationScope(G[0].instrumentationScope),
                    logRecords: G.map((F) => GY6(F, B)),
                    schemaUrl: G[0].instrumentationScope.schemaUrl
                }
            }),
            schemaUrl: void 0
        }))
    }

    function GY6(A, B) {
        return {
            timeUnixNano: B.encodeHrTime(A.hrTime),
            observedTimeUnixNano: B.encodeHrTime(A.hrTimeObserved),
            severityNumber: FY6(A.severityNumber),
            severityText: A.severityText,
            body: aT1.toAnyValue(A.body),
            attributes: ip2(A.attributes),
            droppedAttributesCount: A.droppedAttributesCount,
            flags: A.spanContext?.traceFlags,
            traceId: B.encodeOptionalSpanContext(A.spanContext?.traceId),
            spanId: B.encodeOptionalSpanContext(A.spanContext?.spanId)
        }
    }

    function FY6(A) {
        return A
    }

    function ip2(A) {
        return Object.keys(A).map((B) => aT1.toKeyValue(B, A[B]))
    }
    np2.toLogAttributes = ip2
});