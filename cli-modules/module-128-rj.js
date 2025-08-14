var rj = E((Lg0) => {
    var {
        _optionalChain: Ng0
    } = EA();
    Object.defineProperty(Lg0, "__esModule", {
        value: !0
    });

    function CX9(A) {
        let B = Ng0([A, "call", (Z) => Z(), "access", (Z) => Z.getClient, "call", (Z) => Z(), "optionalAccess", (Z) => Z.getOptions, "call", (Z) => Z()]);
        return (Ng0([B, "optionalAccess", (Z) => Z.instrumenter]) || "sentry") !== "sentry"
    }
    Lg0.shouldDisableAutoInstrumentation = CX9
});