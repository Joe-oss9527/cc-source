var jv0 = E((Sv0) => {
    Object.defineProperty(Sv0, "__esModule", {
        value: !0
    });
    var td1 = lH(),
        Tv0 = M21(),
        SQ9 = P21(),
        jQ9 = pH();

    function ed1(A, B) {
        return A(B.stack || "", 1)
    }

    function Pv0(A, B) {
        let Q = {
                type: B.name || B.constructor.name,
                value: B.message
            },
            Z = ed1(A, B);
        if (Z.length) Q.stacktrace = {
            frames: Z
        };
        return Q
    }

    function yQ9(A) {
        if ("name" in A && typeof A.name === "string") {
            let B = `'${A.name}' captured as exception`;
            if ("message" in A && typeof A.message === "string") B += ` with message '${A.message}'`;
            return B
        } else if ("message" in A && typeof A.message === "string") return A.message;
        else return `Object captured as exception with keys: ${jQ9.extractExceptionKeysForMessage(A)}`
    }

    function kQ9(A, B, Q, Z) {
        let D = typeof A === "function" ? A().getClient() : A,
            G = Q,
            I = Z && Z.data && Z.data.mechanism || {
                handled: !0,
                type: "generic"
            },
            Y;
        if (!td1.isError(Q)) {
            if (td1.isPlainObject(Q)) {
                let J = D && D.getOptions().normalizeDepth;
                Y = {
                    ["__serialized__"]: SQ9.normalizeToSize(Q, J)
                };
                let X = yQ9(Q);
                G = Z && Z.syntheticException || new Error(X), G.message = X
            } else G = Z && Z.syntheticException || new Error(Q), G.message = Q;
            I.synthetic = !0
        }
        let W = {
            exception: {
                values: [Pv0(B, G)]
            }
        };
        if (Y) W.extra = Y;
        return Tv0.addExceptionTypeValue(W, void 0, void 0), Tv0.addExceptionMechanism(W, I), {
            ...W,
            event_id: Z && Z.event_id
        }
    }

    function _Q9(A, B, Q = "info", Z, D) {
        let G = {
            event_id: Z && Z.event_id,
            level: Q
        };
        if (D && Z && Z.syntheticException) {
            let F = ed1(A, Z.syntheticException);
            if (F.length) G.exception = {
                values: [{
                    value: B,
                    stacktrace: {
                        frames: F
                    }
                }]
            }
        }
        if (td1.isParameterizedString(B)) {
            let {
                __sentry_template_string__: F,
                __sentry_template_values__: I
            } = B;
            return G.logentry = {
                message: F,
                params: I
            }, G
        }
        return G.message = B, G
    }
    Sv0.eventFromMessage = _Q9;
    Sv0.eventFromUnknownInput = kQ9;
    Sv0.exceptionFromError = Pv0;
    Sv0.parseStackFrames = ed1
});