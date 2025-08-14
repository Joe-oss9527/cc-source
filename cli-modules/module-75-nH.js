var nH = E((Kb0) => {
    Object.defineProperty(Kb0, "__esModule", {
        value: !0
    });
    var XO = EA(),
        N39 = Ol(),
        LJ1 = vG(),
        dD = eq(),
        Cc1 = Tl(),
        L39 = $J1();

    function M39(A, B) {
        return dD.getCurrentHub().captureException(A, L39.parseEventHintOrCaptureContext(B))
    }

    function R39(A, B) {
        let Q = typeof B === "string" ? B : void 0,
            Z = typeof B !== "string" ? {
                captureContext: B
            } : void 0;
        return dD.getCurrentHub().captureMessage(A, Q, Z)
    }

    function O39(A, B) {
        return dD.getCurrentHub().captureEvent(A, B)
    }

    function T39(A) {
        dD.getCurrentHub().configureScope(A)
    }

    function P39(A, B) {
        dD.getCurrentHub().addBreadcrumb(A, B)
    }

    function S39(A, B) {
        dD.getCurrentHub().setContext(A, B)
    }

    function j39(A) {
        dD.getCurrentHub().setExtras(A)
    }

    function y39(A, B) {
        dD.getCurrentHub().setExtra(A, B)
    }

    function k39(A) {
        dD.getCurrentHub().setTags(A)
    }

    function _39(A, B) {
        dD.getCurrentHub().setTag(A, B)
    }

    function x39(A) {
        dD.getCurrentHub().setUser(A)
    }

    function Xb0(...A) {
        let B = dD.getCurrentHub();
        if (A.length === 2) {
            let [Q, Z] = A;
            if (!Q) return B.withScope(Z);
            return B.withScope(() => {
                return B.getStackTop().scope = Q, Z(Q)
            })
        }
        return B.withScope(A[0])
    }

    function v39(A) {
        return dD.runWithAsyncContext(() => {
            return A(dD.getIsolationScope())
        })
    }

    function b39(A, B) {
        return Xb0((Q) => {
            return Q.setSpan(A), B(Q)
        })
    }

    function f39(A, B) {
        return dD.getCurrentHub().startTransaction({
            ...A
        }, B)
    }

    function Hc1(A, B) {
        let Q = f21(),
            Z = Tf();
        if (!Z) LJ1.DEBUG_BUILD && XO.logger.warn("Cannot capture check-in. No client defined.");
        else if (!Z.captureCheckIn) LJ1.DEBUG_BUILD && XO.logger.warn("Cannot capture check-in. Client does not support sending check-ins.");
        else return Z.captureCheckIn(A, B, Q);
        return XO.uuid4()
    }

    function h39(A, B, Q) {
        let Z = Hc1({
                monitorSlug: A,
                status: "in_progress"
            }, Q),
            D = XO.timestampInSeconds();

        function G(I) {
            Hc1({
                monitorSlug: A,
                status: I,
                checkInId: Z,
                duration: XO.timestampInSeconds() - D
            })
        }
        let F;
        try {
            F = B()
        } catch (I) {
            throw G("error"), I
        }
        if (XO.isThenable(F)) Promise.resolve(F).then(() => {
            G("ok")
        }, () => {
            G("error")
        });
        else G("ok");
        return F
    }
    async function g39(A) {
        let B = Tf();
        if (B) return B.flush(A);
        return LJ1.DEBUG_BUILD && XO.logger.warn("Cannot flush events. No client defined."), Promise.resolve(!1)
    }
    async function u39(A) {
        let B = Tf();
        if (B) return B.close(A);
        return LJ1.DEBUG_BUILD && XO.logger.warn("Cannot flush events and disable SDK. No client defined."), Promise.resolve(!1)
    }

    function m39() {
        return dD.getCurrentHub().lastEventId()
    }

    function Tf() {
        return dD.getCurrentHub().getClient()
    }

    function d39() {
        return !!Tf()
    }

    function f21() {
        return dD.getCurrentHub().getScope()
    }

    function c39(A) {
        let B = Tf(),
            Q = dD.getIsolationScope(),
            Z = f21(),
            {
                release: D,
                environment: G = N39.DEFAULT_ENVIRONMENT
            } = B && B.getOptions() || {},
            {
                userAgent: F
            } = XO.GLOBAL_OBJ.navigator || {},
            I = Cc1.makeSession({
                release: D,
                environment: G,
                user: Z.getUser() || Q.getUser(),
                ...F && {
                    userAgent: F
                },
                ...A
            }),
            Y = Q.getSession();
        if (Y && Y.status === "ok") Cc1.updateSession(Y, {
            status: "exited"
        });
        return zc1(), Q.setSession(I), Z.setSession(I), I
    }

    function zc1() {
        let A = dD.getIsolationScope(),
            B = f21(),
            Q = B.getSession() || A.getSession();
        if (Q) Cc1.closeSession(Q);
        Vb0(), A.setSession(), B.setSession()
    }

    function Vb0() {
        let A = dD.getIsolationScope(),
            B = f21(),
            Q = Tf(),
            Z = B.getSession() || A.getSession();
        if (Z && Q && Q.captureSession) Q.captureSession(Z)
    }

    function l39(A = !1) {
        if (A) {
            zc1();
            return
        }
        Vb0()
    }
    Kb0.addBreadcrumb = P39;
    Kb0.captureCheckIn = Hc1;
    Kb0.captureEvent = O39;
    Kb0.captureException = M39;
    Kb0.captureMessage = R39;
    Kb0.captureSession = l39;
    Kb0.close = u39;
    Kb0.configureScope = T39;
    Kb0.endSession = zc1;
    Kb0.flush = g39;
    Kb0.getClient = Tf;
    Kb0.getCurrentScope = f21;
    Kb0.isInitialized = d39;
    Kb0.lastEventId = m39;
    Kb0.setContext = S39;
    Kb0.setExtra = y39;
    Kb0.setExtras = j39;
    Kb0.setTag = _39;
    Kb0.setTags = k39;
    Kb0.setUser = x39;
    Kb0.startSession = c39;
    Kb0.startTransaction = f39;
    Kb0.withActiveSpan = b39;
    Kb0.withIsolationScope = v39;
    Kb0.withMonitor = h39;
    Kb0.withScope = Xb0
});