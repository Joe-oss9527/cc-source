var SV0 = E((r0B) => {
    Object.defineProperty(r0B, "__esModule", {
        value: !0
    });
    r0B.NoopLogRecordProcessor = void 0;
    class s0B {
        forceFlush() {
            return Promise.resolve()
        }
        onEmit(A, B) {}
        shutdown() {
            return Promise.resolve()
        }
    }
    r0B.NoopLogRecordProcessor = s0B
});