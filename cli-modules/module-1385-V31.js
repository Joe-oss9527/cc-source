var V31 = E((tO2) => {
    Object.defineProperty(tO2, "__esModule", {
        value: !0
    });
    tO2.ContextAPI = void 0;
    var eo4 = rO2(),
        HI0 = fu(),
        oO2 = hu(),
        zI0 = "context",
        At4 = new eo4.NoopContextManager;
    class EI0 {
        constructor() {}
        static getInstance() {
            if (!this._instance) this._instance = new EI0;
            return this._instance
        }
        setGlobalContextManager(A) {
            return HI0.registerGlobal(zI0, A, oO2.DiagAPI.instance())
        }
        active() {
            return this._getContextManager().active()
        }
        with(A, B, Q, ...Z) {
            return this._getContextManager().with(A, B, Q, ...Z)
        }
        bind(A, B) {
            return this._getContextManager().bind(A, B)
        }
        _getContextManager() {
            return HI0.getGlobal(zI0) || At4
        }
        disable() {
            this._getContextManager().disable(), HI0.unregisterGlobal(zI0, oO2.DiagAPI.instance())
        }
    }
    tO2.ContextAPI = EI0
});