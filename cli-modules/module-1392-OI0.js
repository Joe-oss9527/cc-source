var OI0 = E((qT2) => {
    Object.defineProperty(qT2, "__esModule", {
        value: !0
    });
    qT2.ProxyTracer = void 0;
    var Tt4 = RI0(),
        Pt4 = new Tt4.NoopTracer;
    class $T2 {
        constructor(A, B, Q, Z) {
            this._provider = A, this.name = B, this.version = Q, this.options = Z
        }
        startSpan(A, B, Q) {
            return this._getTracer().startSpan(A, B, Q)
        }
        startActiveSpan(A, B, Q, Z) {
            let D = this._getTracer();
            return Reflect.apply(D.startActiveSpan, D, arguments)
        }
        _getTracer() {
            if (this._delegate) return this._delegate;
            let A = this._provider.getDelegateTracer(this.name, this.version, this.options);
            if (!A) return Pt4;
            return this._delegate = A, this._delegate
        }
    }
    qT2.ProxyTracer = $T2
});