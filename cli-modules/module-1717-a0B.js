var a0B = E((i0B) => {
    Object.defineProperty(i0B, "__esModule", {
        value: !0
    });
    i0B.MultiLogRecordProcessor = void 0;
    var IN6 = b3();
    class p0B {
        processors;
        forceFlushTimeoutMillis;
        constructor(A, B) {
            this.processors = A, this.forceFlushTimeoutMillis = B
        }
        async forceFlush() {
            let A = this.forceFlushTimeoutMillis;
            await Promise.all(this.processors.map((B) => IN6.callWithTimeout(B.forceFlush(), A)))
        }
        onEmit(A, B) {
            this.processors.forEach((Q) => Q.onEmit(A, B))
        }
        async shutdown() {
            await Promise.all(this.processors.map((A) => A.shutdown()))
        }
    }
    i0B.MultiLogRecordProcessor = p0B
});