var YAB = E((GAB) => {
    Object.defineProperty(GAB, "__esModule", {
        value: !0
    });
    GAB.LoggerProvider = GAB.DEFAULT_LOGGER_NAME = void 0;
    var R71 = JQ(),
        WN6 = AY0(),
        JN6 = yT1(),
        QAB = b3(),
        XN6 = m0B(),
        ZAB = l0B(),
        VN6 = a0B(),
        KN6 = BAB();
    GAB.DEFAULT_LOGGER_NAME = "unknown";
    class DAB {
        _shutdownOnce;
        _sharedState;
        constructor(A = {}) {
            let B = QAB.merge({}, ZAB.loadDefaultConfig(), A),
                Q = A.resource ?? JN6.defaultResource();
            this._sharedState = new KN6.LoggerProviderSharedState(Q, B.forceFlushTimeoutMillis, ZAB.reconfigureLimits(B.logRecordLimits)), this._shutdownOnce = new QAB.BindOnceFuture(this._shutdown, this)
        }
        getLogger(A, B, Q) {
            if (this._shutdownOnce.isCalled) return R71.diag.warn("A shutdown LoggerProvider cannot provide a Logger"), WN6.NOOP_LOGGER;
            if (!A) R71.diag.warn("Logger requested without instrumentation scope name.");
            let Z = A || GAB.DEFAULT_LOGGER_NAME,
                D = `${Z}@${B||""}:${Q?.schemaUrl||""}`;
            if (!this._sharedState.loggers.has(D)) this._sharedState.loggers.set(D, new XN6.Logger({
                name: Z,
                version: B,
                schemaUrl: Q?.schemaUrl
            }, this._sharedState));
            return this._sharedState.loggers.get(D)
        }
        addLogRecordProcessor(A) {
            if (this._sharedState.registeredLogRecordProcessors.length === 0) this._sharedState.activeProcessor.shutdown().catch((B) => R71.diag.error("Error while trying to shutdown current log record processor", B));
            this._sharedState.registeredLogRecordProcessors.push(A), this._sharedState.activeProcessor = new VN6.MultiLogRecordProcessor(this._sharedState.registeredLogRecordProcessors, this._sharedState.forceFlushTimeoutMillis)
        }
        forceFlush() {
            if (this._shutdownOnce.isCalled) return R71.diag.warn("invalid attempt to force flush after LoggerProvider shutdown"), this._shutdownOnce.promise;
            return this._sharedState.activeProcessor.forceFlush()
        }
        shutdown() {
            if (this._shutdownOnce.isCalled) return R71.diag.warn("shutdown may only be called once per LoggerProvider"), this._shutdownOnce.promise;
            return this._shutdownOnce.call()
        }
        _shutdown() {
            return this._sharedState.activeProcessor.shutdown()
        }
    }
    GAB.LoggerProvider = DAB
});