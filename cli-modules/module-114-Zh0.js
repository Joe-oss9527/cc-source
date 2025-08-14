var Zh0 = E((Qh0) => {
    Object.defineProperty(Qh0, "__esModule", {
        value: !0
    });

    function EI9(A, ...B) {
        let Q = new String(String.raw(A, ...B));
        return Q.__sentry_template_string__ = A.join("\x00").replace(/%/g, "%%").replace(/\0/g, "%s"), Q.__sentry_template_values__ = B, Q
    }
    Qh0.parameterize = EI9
});