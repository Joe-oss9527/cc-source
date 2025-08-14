var ec1 = E((_h0) => {
    Object.defineProperty(_h0, "__esModule", {
        value: !0
    });
    var AY9 = EA(),
        BY9 = nH(),
        jh0 = KO(),
        Ph0, yh0 = "FunctionToString",
        Sh0 = new WeakMap,
        QY9 = () => {
            return {
                name: yh0,
                setupOnce() {
                    Ph0 = Function.prototype.toString;
                    try {
                        Function.prototype.toString = function(...A) {
                            let B = AY9.getOriginalFunction(this),
                                Q = Sh0.has(BY9.getClient()) && B !== void 0 ? B : this;
                            return Ph0.apply(Q, A)
                        }
                    } catch (A) {}
                },
                setup(A) {
                    Sh0.set(A, !0)
                }
            }
        },
        kh0 = jh0.defineIntegration(QY9),
        ZY9 = jh0.convertIntegrationFnToClass(yh0, kh0);
    _h0.FunctionToString = ZY9;
    _h0.functionToStringIntegration = kh0
});