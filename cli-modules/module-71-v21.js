var v21 = E((ev0) => {
    Object.defineProperty(ev0, "__esModule", {
        value: !0
    });
    var wJ1 = EA(),
        h59 = vG();

    function tv0() {
        return wJ1.getGlobalSingleton("globalEventProcessors", () => [])
    }

    function g59(A) {
        tv0().push(A)
    }

    function Wc1(A, B, Q, Z = 0) {
        return new wJ1.SyncPromise((D, G) => {
            let F = A[Z];
            if (B === null || typeof F !== "function") D(B);
            else {
                let I = F({
                    ...B
                }, Q);
                if (h59.DEBUG_BUILD && F.id && I === null && wJ1.logger.log(`Event processor "${F.id}" dropped event`), wJ1.isThenable(I)) I.then((Y) => Wc1(A, Y, Q, Z + 1).then(D)).then(null, G);
                else Wc1(A, I, Q, Z + 1).then(D).then(null, G)
            }
        })
    }
    ev0.addGlobalEventProcessor = g59;
    ev0.getGlobalEventProcessors = tv0;
    ev0.notifyEventProcessors = Wc1
});