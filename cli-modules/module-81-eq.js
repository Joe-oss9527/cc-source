var eq = E((Pb0) => {
    Object.defineProperty(Pb0, "__esModule", {
        value: !0
    });
    var gJ = EA(),
        n79 = Ol(),
        Uc1 = vG(),
        Mb0 = NJ1(),
        wc1 = Tl(),
        a79 = RJ1(),
        OJ1 = parseFloat(a79.SDK_VERSION),
        s79 = 100;
    class u21 {
        constructor(A, B, Q, Z = OJ1) {
            this._version = Z;
            let D;
            if (!B) D = new Mb0.Scope, D.setClient(A);
            else D = B;
            let G;
            if (!Q) G = new Mb0.Scope, G.setClient(A);
            else G = Q;
            if (this._stack = [{
                    scope: D
                }], A) this.bindClient(A);
            this._isolationScope = G
        }
        isOlderThan(A) {
            return this._version < A
        }
        bindClient(A) {
            let B = this.getStackTop();
            if (B.client = A, B.scope.setClient(A), A && A.setupIntegrations) A.setupIntegrations()
        }
        pushScope() {
            let A = this.getScope().clone();
            return this.getStack().push({
                client: this.getClient(),
                scope: A
            }), A
        }
        popScope() {
            if (this.getStack().length <= 1) return !1;
            return !!this.getStack().pop()
        }
        withScope(A) {
            let B = this.pushScope(),
                Q;
            try {
                Q = A(B)
            } catch (Z) {
                throw this.popScope(), Z
            }
            if (gJ.isThenable(Q)) return Q.then((Z) => {
                return this.popScope(), Z
            }, (Z) => {
                throw this.popScope(), Z
            });
            return this.popScope(), Q
        }
        getClient() {
            return this.getStackTop().client
        }
        getScope() {
            return this.getStackTop().scope
        }
        getIsolationScope() {
            return this._isolationScope
        }
        getStack() {
            return this._stack
        }
        getStackTop() {
            return this._stack[this._stack.length - 1]
        }
        captureException(A, B) {
            let Q = this._lastEventId = B && B.event_id ? B.event_id : gJ.uuid4(),
                Z = new Error("Sentry syntheticException");
            return this.getScope().captureException(A, {
                originalException: A,
                syntheticException: Z,
                ...B,
                event_id: Q
            }), Q
        }
        captureMessage(A, B, Q) {
            let Z = this._lastEventId = Q && Q.event_id ? Q.event_id : gJ.uuid4(),
                D = new Error(A);
            return this.getScope().captureMessage(A, B, {
                originalException: A,
                syntheticException: D,
                ...Q,
                event_id: Z
            }), Z
        }
        captureEvent(A, B) {
            let Q = B && B.event_id ? B.event_id : gJ.uuid4();
            if (!A.type) this._lastEventId = Q;
            return this.getScope().captureEvent(A, {
                ...B,
                event_id: Q
            }), Q
        }
        lastEventId() {
            return this._lastEventId
        }
        addBreadcrumb(A, B) {
            let {
                scope: Q,
                client: Z
            } = this.getStackTop();
            if (!Z) return;
            let {
                beforeBreadcrumb: D = null,
                maxBreadcrumbs: G = s79
            } = Z.getOptions && Z.getOptions() || {};
            if (G <= 0) return;
            let I = {
                    timestamp: gJ.dateTimestampInSeconds(),
                    ...A
                },
                Y = D ? gJ.consoleSandbox(() => D(I, B)) : I;
            if (Y === null) return;
            if (Z.emit) Z.emit("beforeAddBreadcrumb", Y, B);
            Q.addBreadcrumb(Y, G)
        }
        setUser(A) {
            this.getScope().setUser(A), this.getIsolationScope().setUser(A)
        }
        setTags(A) {
            this.getScope().setTags(A), this.getIsolationScope().setTags(A)
        }
        setExtras(A) {
            this.getScope().setExtras(A), this.getIsolationScope().setExtras(A)
        }
        setTag(A, B) {
            this.getScope().setTag(A, B), this.getIsolationScope().setTag(A, B)
        }
        setExtra(A, B) {
            this.getScope().setExtra(A, B), this.getIsolationScope().setExtra(A, B)
        }
        setContext(A, B) {
            this.getScope().setContext(A, B), this.getIsolationScope().setContext(A, B)
        }
        configureScope(A) {
            let {
                scope: B,
                client: Q
            } = this.getStackTop();
            if (Q) A(B)
        }
        run(A) {
            let B = $c1(this);
            try {
                A(this)
            } finally {
                $c1(B)
            }
        }
        getIntegration(A) {
            let B = this.getClient();
            if (!B) return null;
            try {
                return B.getIntegration(A)
            } catch (Q) {
                return Uc1.DEBUG_BUILD && gJ.logger.warn(`Cannot retrieve integration ${A.id} from the current Hub`), null
            }
        }
        startTransaction(A, B) {
            let Q = this._callExtensionMethod("startTransaction", A, B);
            if (Uc1.DEBUG_BUILD && !Q)
                if (!this.getClient()) gJ.logger.warn("Tracing extension 'startTransaction' is missing. You should 'init' the SDK before calling 'startTransaction'");
                else gJ.logger.warn(`Tracing extension 'startTransaction' has not been added. Call 'addTracingExtensions' before calling 'init':
Sentry.addTracingExtensions();
Sentry.init({...});
`);
            return Q
        }
        traceHeaders() {
            return this._callExtensionMethod("traceHeaders")
        }
        captureSession(A = !1) {
            if (A) return this.endSession();
            this._sendSessionUpdate()
        }
        endSession() {
            let B = this.getStackTop().scope,
                Q = B.getSession();
            if (Q) wc1.closeSession(Q);
            this._sendSessionUpdate(), B.setSession()
        }
        startSession(A) {
            let {
                scope: B,
                client: Q
            } = this.getStackTop(), {
                release: Z,
                environment: D = n79.DEFAULT_ENVIRONMENT
            } = Q && Q.getOptions() || {}, {
                userAgent: G
            } = gJ.GLOBAL_OBJ.navigator || {}, F = wc1.makeSession({
                release: Z,
                environment: D,
                user: B.getUser(),
                ...G && {
                    userAgent: G
                },
                ...A
            }), I = B.getSession && B.getSession();
            if (I && I.status === "ok") wc1.updateSession(I, {
                status: "exited"
            });
            return this.endSession(), B.setSession(F), F
        }
        shouldSendDefaultPii() {
            let A = this.getClient(),
                B = A && A.getOptions();
            return Boolean(B && B.sendDefaultPii)
        }
        _sendSessionUpdate() {
            let {
                scope: A,
                client: B
            } = this.getStackTop(), Q = A.getSession();
            if (Q && B && B.captureSession) B.captureSession(Q)
        }
        _callExtensionMethod(A, ...B) {
            let Z = Sf().__SENTRY__;
            if (Z && Z.extensions && typeof Z.extensions[A] === "function") return Z.extensions[A].apply(this, B);
            Uc1.DEBUG_BUILD && gJ.logger.warn(`Extension method ${A} couldn't be found, doing nothing.`)
        }
    }

    function Sf() {
        return gJ.GLOBAL_OBJ.__SENTRY__ = gJ.GLOBAL_OBJ.__SENTRY__ || {
            extensions: {},
            hub: void 0
        }, gJ.GLOBAL_OBJ
    }

    function $c1(A) {
        let B = Sf(),
            Q = g21(B);
        return TJ1(B, A), Q
    }

    function Rb0() {
        let A = Sf();
        if (A.__SENTRY__ && A.__SENTRY__.acs) {
            let B = A.__SENTRY__.acs.getCurrentHub();
            if (B) return B
        }
        return Ob0(A)
    }

    function r79() {
        return Rb0().getIsolationScope()
    }

    function Ob0(A = Sf()) {
        if (!Tb0(A) || g21(A).isOlderThan(OJ1)) TJ1(A, new u21);
        return g21(A)
    }

    function o79(A, B = Ob0()) {
        if (!Tb0(A) || g21(A).isOlderThan(OJ1)) {
            let Q = B.getClient(),
                Z = B.getScope(),
                D = B.getIsolationScope();
            TJ1(A, new u21(Q, Z.clone(), D.clone()))
        }
    }

    function t79(A) {
        let B = Sf();
        B.__SENTRY__ = B.__SENTRY__ || {}, B.__SENTRY__.acs = A
    }

    function e79(A, B = {}) {
        let Q = Sf();
        if (Q.__SENTRY__ && Q.__SENTRY__.acs) return Q.__SENTRY__.acs.runWithAsyncContext(A, B);
        return A()
    }

    function Tb0(A) {
        return !!(A && A.__SENTRY__ && A.__SENTRY__.hub)
    }

    function g21(A) {
        return gJ.getGlobalSingleton("hub", () => new u21, A)
    }

    function TJ1(A, B) {
        if (!A) return !1;
        let Q = A.__SENTRY__ = A.__SENTRY__ || {};
        return Q.hub = B, !0
    }
    Pb0.API_VERSION = OJ1;
    Pb0.Hub = u21;
    Pb0.ensureHubOnCarrier = o79;
    Pb0.getCurrentHub = Rb0;
    Pb0.getHubFromCarrier = g21;
    Pb0.getIsolationScope = r79;
    Pb0.getMainCarrier = Sf;
    Pb0.makeMain = $c1;
    Pb0.runWithAsyncContext = e79;
    Pb0.setAsyncContextStrategy = t79;
    Pb0.setHubOnCarrier = TJ1
});