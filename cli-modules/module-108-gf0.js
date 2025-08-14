var gf0 = E((hf0) => {
    Object.defineProperty(hf0, "__esModule", {
        value: !0
    });
    var bf0 = EA(),
        mF9 = vG(),
        dF9 = nH(),
        cF9 = eq();

    function lF9(A, B) {
        if (B.debug === !0)
            if (mF9.DEBUG_BUILD) bf0.logger.enable();
            else bf0.consoleSandbox(() => {
                console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.")
            });
        dF9.getCurrentScope().update(B.initialScope);
        let Z = new A(B);
        ff0(Z), pF9(Z)
    }

    function ff0(A) {
        let Q = cF9.getCurrentHub().getStackTop();
        Q.client = A, Q.scope.setClient(A)
    }

    function pF9(A) {
        if (A.init) A.init();
        else if (A.setupIntegrations) A.setupIntegrations()
    }
    hf0.initAndBind = lF9;
    hf0.setCurrentClient = ff0
});