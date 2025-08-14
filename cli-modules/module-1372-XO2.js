var XO2 = E((WO2) => {
    Object.defineProperty(WO2, "__esModule", {
        value: !0
    });
    WO2.DiagComponentLogger = void 0;
    var Mo4 = fu();
    class YO2 {
        constructor(A) {
            this._namespace = A.namespace || "DiagComponentLogger"
        }
        debug(...A) {
            return W31("debug", this._namespace, A)
        }
        error(...A) {
            return W31("error", this._namespace, A)
        }
        info(...A) {
            return W31("info", this._namespace, A)
        }
        warn(...A) {
            return W31("warn", this._namespace, A)
        }
        verbose(...A) {
            return W31("verbose", this._namespace, A)
        }
    }
    WO2.DiagComponentLogger = YO2;

    function W31(A, B, Q) {
        let Z = Mo4.getGlobal("diag");
        if (!Z) return;
        return Q.unshift(B), Z[A](...Q)
    }
});