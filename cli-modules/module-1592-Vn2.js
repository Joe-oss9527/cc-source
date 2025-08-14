var Vn2 = E((Jn2) => {
    Object.defineProperty(Jn2, "__esModule", {
        value: !0
    });
    Jn2.validateAndNormalizeHeaders = void 0;
    var TW6 = JQ();

    function PW6(A) {
        return () => {
            let B = {};
            return Object.entries(A?.() ?? {}).forEach(([Q, Z]) => {
                if (typeof Z !== "undefined") B[Q] = String(Z);
                else TW6.diag.warn(`Header "${Q}" has invalid value (${Z}) and will be ignored`)
            }), B
        }
    }
    Jn2.validateAndNormalizeHeaders = PW6
});