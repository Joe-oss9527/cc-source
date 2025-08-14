var sI0 = E((rP2) => {
    Object.defineProperty(rP2, "__esModule", {
        value: !0
    });
    rP2.ProxyLogger = void 0;
    var je4 = GT1();
    class sP2 {
        constructor(A, B, Q, Z) {
            this._provider = A, this.name = B, this.version = Q, this.options = Z
        }
        emit(A) {
            this._getLogger().emit(A)
        }
        _getLogger() {
            if (this._delegate) return this._delegate;
            let A = this._provider.getDelegateLogger(this.name, this.version, this.options);
            if (!A) return je4.NOOP_LOGGER;
            return this._delegate = A, this._delegate
        }
    }
    rP2.ProxyLogger = sP2
});