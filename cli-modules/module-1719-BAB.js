var BAB = E((e0B) => {
    Object.defineProperty(e0B, "__esModule", {
        value: !0
    });
    e0B.LoggerProviderSharedState = void 0;
    var YN6 = SV0();
    class t0B {
        resource;
        forceFlushTimeoutMillis;
        logRecordLimits;
        loggers = new Map;
        activeProcessor;
        registeredLogRecordProcessors = [];
        constructor(A, B, Q) {
            this.resource = A, this.forceFlushTimeoutMillis = B, this.logRecordLimits = Q, this.activeProcessor = new YN6.NoopLogRecordProcessor
        }
    }
    e0B.LoggerProviderSharedState = t0B
});