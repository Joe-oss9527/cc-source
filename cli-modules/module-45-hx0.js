var hx0 = E((fx0) => {
    Object.defineProperty(fx0, "__esModule", {
        value: !0
    });
    var xB9 = Xd1(),
        cd1 = dd1();

    function vB9(A) {
        let B = [];

        function Q() {
            return A === void 0 || B.length < A
        }

        function Z(F) {
            return B.splice(B.indexOf(F), 1)[0]
        }

        function D(F) {
            if (!Q()) return cd1.rejectedSyncPromise(new xB9.SentryError("Not adding Promise because buffer limit was reached."));
            let I = F();
            if (B.indexOf(I) === -1) B.push(I);
            return I.then(() => Z(I)).then(null, () => Z(I).then(null, () => {})), I
        }

        function G(F) {
            return new cd1.SyncPromise((I, Y) => {
                let W = B.length;
                if (!W) return I(!0);
                let J = setTimeout(() => {
                    if (F && F > 0) I(!1)
                }, F);
                B.forEach((X) => {
                    cd1.resolvedSyncPromise(X).then(() => {
                        if (!--W) clearTimeout(J), I(!0)
                    }, Y)
                })
            })
        }
        return {
            $: B,
            add: D,
            drain: G
        }
    }
    fx0.makePromiseBuffer = vB9
});