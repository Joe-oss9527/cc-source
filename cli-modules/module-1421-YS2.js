var YS2 = E((FS2) => {
    Object.defineProperty(FS2, "__esModule", {
        value: !0
    });
    FS2.API_BACKWARDS_COMPATIBILITY_VERSION = FS2.makeGetter = FS2._global = FS2.GLOBAL_LOGS_API_KEY = void 0;
    var fe4 = GS2();
    FS2.GLOBAL_LOGS_API_KEY = Symbol.for("io.opentelemetry.js.api.logs");
    FS2._global = fe4._globalThis;

    function he4(A, B, Q) {
        return (Z) => Z === A ? B : Q
    }
    FS2.makeGetter = he4;
    FS2.API_BACKWARDS_COMPATIBILITY_VERSION = 1
});