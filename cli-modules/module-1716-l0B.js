var l0B = E((d0B) => {
    Object.defineProperty(d0B, "__esModule", {
        value: !0
    });
    d0B.reconfigureLimits = d0B.loadDefaultConfig = void 0;
    var it = b3();

    function DN6() {
        return {
            forceFlushTimeoutMillis: 30000,
            logRecordLimits: {
                attributeValueLengthLimit: it.getNumberFromEnv("OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0,
                attributeCountLimit: it.getNumberFromEnv("OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT") ?? 128
            },
            includeTraceContext: !0
        }
    }
    d0B.loadDefaultConfig = DN6;

    function GN6(A) {
        return {
            attributeCountLimit: A.attributeCountLimit ?? it.getNumberFromEnv("OTEL_LOGRECORD_ATTRIBUTE_COUNT_LIMIT") ?? it.getNumberFromEnv("OTEL_ATTRIBUTE_COUNT_LIMIT") ?? 128,
            attributeValueLengthLimit: A.attributeValueLengthLimit ?? it.getNumberFromEnv("OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? it.getNumberFromEnv("OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT") ?? 1 / 0
        }
    }
    d0B.reconfigureLimits = GN6
});