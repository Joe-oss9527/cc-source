var kP2 = E((jP2) => {
    Object.defineProperty(jP2, "__esModule", {
        value: !0
    });
    jP2.TraceAPI = void 0;
    var mI0 = fu(),
        TP2 = TI0(),
        PP2 = ZT1(),
        Bt = NI0(),
        SP2 = hu(),
        dI0 = "trace";
    class cI0 {
        constructor() {
            this._proxyTracerProvider = new TP2.ProxyTracerProvider, this.wrapSpanContext = PP2.wrapSpanContext, this.isSpanContextValid = PP2.isSpanContextValid, this.deleteSpan = Bt.deleteSpan, this.getSpan = Bt.getSpan, this.getActiveSpan = Bt.getActiveSpan, this.getSpanContext = Bt.getSpanContext, this.setSpan = Bt.setSpan, this.setSpanContext = Bt.setSpanContext
        }
        static getInstance() {
            if (!this._instance) this._instance = new cI0;
            return this._instance
        }
        setGlobalTracerProvider(A) {
            let B = mI0.registerGlobal(dI0, this._proxyTracerProvider, SP2.DiagAPI.instance());
            if (B) this._proxyTracerProvider.setDelegate(A);
            return B
        }
        getTracerProvider() {
            return mI0.getGlobal(dI0) || this._proxyTracerProvider
        }
        getTracer(A, B) {
            return this.getTracerProvider().getTracer(A, B)
        }
        disable() {
            mI0.unregisterGlobal(dI0, SP2.DiagAPI.instance()), this._proxyTracerProvider = new TP2.ProxyTracerProvider
        }
    }
    jP2.TraceAPI = cI0
});