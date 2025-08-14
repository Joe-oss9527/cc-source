var Q61 = E((kfA) => {
    Object.defineProperty(kfA, "__esModule", {
        value: !0
    });
    kfA.timeout = kfA.TimeoutError = void 0;
    var mcQ = PV(),
        dcQ = D$1(),
        ccQ = FB(),
        lcQ = W4(),
        pcQ = wk(),
        icQ = U9(),
        ncQ = VT();
    kfA.TimeoutError = pcQ.createErrorClass(function(A) {
        return function B(Q) {
            if (Q === void 0) Q = null;
            A(this), this.message = "Timeout has occurred", this.name = "TimeoutError", this.info = Q
        }
    });

    function acQ(A, B) {
        var Q = dcQ.isValidDate(A) ? {
                first: A
            } : typeof A === "number" ? {
                each: A
            } : A,
            Z = Q.first,
            D = Q.each,
            G = Q.with,
            F = G === void 0 ? scQ : G,
            I = Q.scheduler,
            Y = I === void 0 ? B !== null && B !== void 0 ? B : mcQ.asyncScheduler : I,
            W = Q.meta,
            J = W === void 0 ? null : W;
        if (Z == null && D == null) throw new TypeError("No timeout provided.");
        return ccQ.operate(function(X, V) {
            var K, C, H = null,
                z = 0,
                $ = function(L) {
                    C = ncQ.executeSchedule(V, Y, function() {
                        try {
                            K.unsubscribe(), lcQ.innerFrom(F({
                                meta: J,
                                lastValue: H,
                                seen: z
                            })).subscribe(V)
                        } catch (N) {
                            V.error(N)
                        }
                    }, L)
                };
            K = X.subscribe(icQ.createOperatorSubscriber(V, function(L) {
                C === null || C === void 0 || C.unsubscribe(), z++, V.next(H = L), D > 0 && $(D)
            }, void 0, void 0, function() {
                if (!(C === null || C === void 0 ? void 0 : C.closed)) C === null || C === void 0 || C.unsubscribe();
                H = null
            })), !z && $(Z != null ? typeof Z === "number" ? Z : +Z - Y.now() : D)
        })
    }
    kfA.timeout = acQ;

    function scQ(A) {
        throw new kfA.TimeoutError(A)
    }
});