var IP2 = E((GP2) => {
    Object.defineProperty(GP2, "__esModule", {
        value: !0
    });
    GP2.MetricsAPI = void 0;
    var ot4 = ZP2(),
        xI0 = fu(),
        DP2 = hu(),
        vI0 = "metrics";
    class bI0 {
        constructor() {}
        static getInstance() {
            if (!this._instance) this._instance = new bI0;
            return this._instance
        }
        setGlobalMeterProvider(A) {
            return xI0.registerGlobal(vI0, A, DP2.DiagAPI.instance())
        }
        getMeterProvider() {
            return xI0.getGlobal(vI0) || ot4.NOOP_METER_PROVIDER
        }
        getMeter(A, B, Q) {
            return this.getMeterProvider().getMeter(A, B, Q)
        }
        disable() {
            xI0.unregisterGlobal(vI0, DP2.DiagAPI.instance())
        }
    }
    GP2.MetricsAPI = bI0
});