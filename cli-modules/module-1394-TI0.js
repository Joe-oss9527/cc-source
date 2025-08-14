var TI0 = E((PT2) => {
    Object.defineProperty(PT2, "__esModule", {
        value: !0
    });
    PT2.ProxyTracerProvider = void 0;
    var jt4 = OI0(),
        yt4 = OT2(),
        kt4 = new yt4.NoopTracerProvider;
    class TT2 {
        getTracer(A, B, Q) {
            var Z;
            return (Z = this.getDelegateTracer(A, B, Q)) !== null && Z !== void 0 ? Z : new jt4.ProxyTracer(this, A, B, Q)
        }
        getDelegate() {
            var A;
            return (A = this._delegate) !== null && A !== void 0 ? A : kt4
        }
        setDelegate(A) {
            this._delegate = A
        }
        getDelegateTracer(A, B, Q) {
            var Z;
            return (Z = this._delegate) === null || Z === void 0 ? void 0 : Z.getTracer(A, B, Q)
        }
    }
    PT2.ProxyTracerProvider = TT2
});