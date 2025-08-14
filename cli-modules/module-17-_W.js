var _W = E((w_0) => {
    Object.defineProperty(w_0, "__esModule", {
        value: !0
    });

    function rW1(A) {
        return A && A.Math == Math ? A : void 0
    }
    var Gd1 = typeof globalThis == "object" && rW1(globalThis) || typeof window == "object" && rW1(window) || typeof self == "object" && rW1(self) || typeof global == "object" && rW1(global) || function() {
        return this
    }() || {};

    function f19() {
        return Gd1
    }

    function h19(A, B, Q) {
        let Z = Q || Gd1,
            D = Z.__SENTRY__ = Z.__SENTRY__ || {};
        return D[A] || (D[A] = B())
    }
    w_0.GLOBAL_OBJ = Gd1;
    w_0.getGlobalObject = f19;
    w_0.getGlobalSingleton = h19
});