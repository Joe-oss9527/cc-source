var FT1 = E((nP2) => {
    Object.defineProperty(nP2, "__esModule", {
        value: !0
    });
    nP2.NOOP_LOGGER_PROVIDER = nP2.NoopLoggerProvider = void 0;
    var Pe4 = GT1();
    class aI0 {
        getLogger(A, B, Q) {
            return new Pe4.NoopLogger
        }
    }
    nP2.NoopLoggerProvider = aI0;
    nP2.NOOP_LOGGER_PROVIDER = new aI0
});