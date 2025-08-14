var Lh0 = E((Nh0) => {
    Object.defineProperty(Nh0, "__esModule", {
        value: !0
    });
    var Uh0 = EA(),
        wh0 = KO(),
        kI9 = QV(),
        oc1 = {
            include: {
                cookies: !0,
                data: !0,
                headers: !0,
                ip: !1,
                query_string: !0,
                url: !0,
                user: {
                    id: !0,
                    username: !0,
                    email: !0
                }
            },
            transactionNamingScheme: "methodPath"
        },
        $h0 = "RequestData",
        _I9 = (A = {}) => {
            let B = Uh0.addRequestDataToEvent,
                Q = {
                    ...oc1,
                    ...A,
                    include: {
                        method: !0,
                        ...oc1.include,
                        ...A.include,
                        user: A.include && typeof A.include.user === "boolean" ? A.include.user : {
                            ...oc1.include.user,
                            ...(A.include || {}).user
                        }
                    }
                };
            return {
                name: $h0,
                setupOnce() {},
                processEvent(Z, D, G) {
                    let {
                        transactionNamingScheme: F
                    } = Q, {
                        sdkProcessingMetadata: I = {}
                    } = Z, Y = I.request;
                    if (!Y) return Z;
                    let W = I.requestDataOptionsFromExpressHandler || I.requestDataOptionsFromGCPWrapper || vI9(Q),
                        J = B(Z, Y, W);
                    if (Z.type === "transaction" || F === "handler") return J;
                    let V = Y._sentryTransaction;
                    if (V) {
                        let K = kI9.spanToJSON(V).description || "",
                            C = bI9(G) === "sentry.javascript.nextjs" ? K.startsWith("/api") : F !== "path",
                            [H] = Uh0.extractPathForTransaction(Y, {
                                path: !0,
                                method: C,
                                customRoute: K
                            });
                        J.transaction = H
                    }
                    return J
                }
            }
        },
        qh0 = wh0.defineIntegration(_I9),
        xI9 = wh0.convertIntegrationFnToClass($h0, qh0);

    function vI9(A) {
        let {
            transactionNamingScheme: B,
            include: {
                ip: Q,
                user: Z,
                ...D
            }
        } = A, G = [];
        for (let [I, Y] of Object.entries(D))
            if (Y) G.push(I);
        let F;
        if (Z === void 0) F = !0;
        else if (typeof Z === "boolean") F = Z;
        else {
            let I = [];
            for (let [Y, W] of Object.entries(Z))
                if (W) I.push(Y);
            F = I
        }
        return {
            include: {
                ip: Q,
                user: F,
                request: G.length !== 0 ? G : void 0,
                transaction: B
            }
        }
    }

    function bI9(A) {
        try {
            return A.getOptions()._metadata.sdk.name
        } catch (B) {
            return
        }
    }
    Nh0.RequestData = xI9;
    Nh0.requestDataIntegration = qh0
});