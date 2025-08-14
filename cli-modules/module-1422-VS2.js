var VS2 = E((JS2) => {
    Object.defineProperty(JS2, "__esModule", {
        value: !0
    });
    JS2.LogsAPI = void 0;
    var zE = YS2(),
        de4 = FT1(),
        WS2 = rI0();
    class eI0 {
        constructor() {
            this._proxyLoggerProvider = new WS2.ProxyLoggerProvider
        }
        static getInstance() {
            if (!this._instance) this._instance = new eI0;
            return this._instance
        }
        setGlobalLoggerProvider(A) {
            if (zE._global[zE.GLOBAL_LOGS_API_KEY]) return this.getLoggerProvider();
            return zE._global[zE.GLOBAL_LOGS_API_KEY] = zE.makeGetter(zE.API_BACKWARDS_COMPATIBILITY_VERSION, A, de4.NOOP_LOGGER_PROVIDER), this._proxyLoggerProvider.setDelegate(A), A
        }
        getLoggerProvider() {
            var A, B;
            return (B = (A = zE._global[zE.GLOBAL_LOGS_API_KEY]) === null || A === void 0 ? void 0 : A.call(zE._global, zE.API_BACKWARDS_COMPATIBILITY_VERSION)) !== null && B !== void 0 ? B : this._proxyLoggerProvider
        }
        getLogger(A, B, Q) {
            return this.getLoggerProvider().getLogger(A, B, Q)
        }
        disable() {
            delete zE._global[zE.GLOBAL_LOGS_API_KEY], this._proxyLoggerProvider = new WS2.ProxyLoggerProvider
        }
    }
    JS2.LogsAPI = eI0
});