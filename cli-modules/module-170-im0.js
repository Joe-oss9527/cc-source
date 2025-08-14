var im0 = E((pm0) => {
    var {
        _optionalChain: Nz9
    } = EA();
    Object.defineProperty(pm0, "__esModule", {
        value: !0
    });
    var cm0 = W1("domain"),
        uf = jQ();

    function lm0() {
        return cm0.active
    }

    function Lz9() {
        let A = lm0();
        if (!A) return;
        return uf.ensureHubOnCarrier(A), uf.getHubFromCarrier(A)
    }

    function Mz9(A) {
        let B = {};
        return uf.ensureHubOnCarrier(B, A), uf.getHubFromCarrier(B)
    }

    function Rz9(A, B) {
        let Q = lm0();
        if (Q && Nz9([B, "optionalAccess", (F) => F.reuseExisting])) return A();
        let Z = cm0.create(),
            D = Q ? uf.getHubFromCarrier(Q) : void 0,
            G = Mz9(D);
        return uf.setHubOnCarrier(Z, G), Z.bind(() => {
            return A()
        })()
    }

    function Oz9() {
        uf.setAsyncContextStrategy({
            getCurrentHub: Lz9,
            runWithAsyncContext: Rz9
        })
    }
    pm0.setDomainAsyncContextStrategy = Oz9
});