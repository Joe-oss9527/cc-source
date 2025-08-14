var Kl2 = E((Xl2) => {
    Object.defineProperty(Xl2, "__esModule", {
        value: !0
    });
    Xl2.OTLPExporterBase = void 0;
    class Jl2 {
        _delegate;
        constructor(A) {
            this._delegate = A
        }
        export (A, B) {
            this._delegate.export(A, B)
        }
        forceFlush() {
            return this._delegate.forceFlush()
        }
        shutdown() {
            return this._delegate.shutdown()
        }
    }
    Xl2.OTLPExporterBase = Jl2
});