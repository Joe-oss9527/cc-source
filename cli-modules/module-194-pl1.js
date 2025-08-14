var pl1 = E((Mc0) => {
    var {
        _optionalChain: Nc0
    } = EA();
    Object.defineProperty(Mc0, "__esModule", {
        value: !0
    });
    var rl = jQ(),
        Lc0 = EA();

    function dw9(A = {}) {
        return function({
            path: B,
            type: Q,
            next: Z,
            rawInput: D
        }) {
            let G = Nc0([rl.getClient, "call", (W) => W(), "optionalAccess", (W) => W.getOptions, "call", (W) => W()]),
                F = rl.getCurrentScope().getTransaction();
            if (F) {
                F.updateName(`trpc/${B}`), F.setAttribute(rl.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, "route"), F.op = "rpc.server";
                let W = {
                    procedure_type: Q
                };
                if (A.attachRpcInput !== void 0 ? A.attachRpcInput : Nc0([G, "optionalAccess", (J) => J.sendDefaultPii])) W.input = Lc0.normalize(D);
                F.setContext("trpc", W)
            }

            function I(W) {
                if (!W.ok) rl.captureException(W.error, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                })
            }
            let Y;
            try {
                Y = Z()
            } catch (W) {
                throw rl.captureException(W, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                }), W
            }
            if (Lc0.isThenable(Y)) Promise.resolve(Y).then((W) => {
                I(W)
            }, (W) => {
                rl.captureException(W, {
                    mechanism: {
                        handled: !1,
                        data: {
                            function: "trpcMiddleware"
                        }
                    }
                })
            });
            else I(Y);
            return Y
        }
    }
    Mc0.trpcMiddleware = dw9
});