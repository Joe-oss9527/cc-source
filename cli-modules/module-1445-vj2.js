var vj2 = E((_j2) => {
    Object.defineProperty(_j2, "__esModule", {
        value: !0
    });
    _j2.globalErrorHandler = _j2.setGlobalErrorHandler = void 0;
    var $06 = CY0(),
        kj2 = $06.loggingErrorHandler();

    function q06(A) {
        kj2 = A
    }
    _j2.setGlobalErrorHandler = q06;

    function N06(A) {
        try {
            kj2(A)
        } catch {}
    }
    _j2.globalErrorHandler = N06
});