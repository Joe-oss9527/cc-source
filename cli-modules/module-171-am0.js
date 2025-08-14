var am0 = E((nm0) => {
    var {
        _optionalChain: Pz9
    } = EA();
    Object.defineProperty(nm0, "__esModule", {
        value: !0
    });
    var Sl1 = jQ(),
        Sz9 = W1("async_hooks"),
        qX1;

    function jz9() {
        if (!qX1) qX1 = new Sz9.AsyncLocalStorage;

        function A() {
            return qX1.getStore()
        }

        function B(Z) {
            let D = {};
            return Sl1.ensureHubOnCarrier(D, Z), Sl1.getHubFromCarrier(D)
        }

        function Q(Z, D) {
            let G = A();
            if (G && Pz9([D, "optionalAccess", (I) => I.reuseExisting])) return Z();
            let F = B(G);
            return qX1.run(F, () => {
                return Z()
            })
        }
        Sl1.setAsyncContextStrategy({
            getCurrentHub: A,
            runWithAsyncContext: Q
        })
    }
    nm0.setHooksAsyncContextStrategy = jz9
});