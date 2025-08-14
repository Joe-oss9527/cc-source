var ml1 = E((Xc0) => {
    var {
        _optionalChain: sU9
    } = EA();
    Object.defineProperty(Xc0, "__esModule", {
        value: !0
    });
    var rH = jQ(),
        lf = EA(),
        rU9 = rm0(),
        oU9 = Rl1(),
        tU9 = LX1(),
        eU9 = MX1(),
        Aw9 = OX1(),
        Bw9 = TX1(),
        Qw9 = jX1(),
        Zw9 = yX1(),
        Dw9 = xX1(),
        Gw9 = bX1(),
        Fw9 = fX1(),
        Iw9 = gX1(),
        Yw9 = ul1(),
        Ww9 = Pl1(),
        Ic0 = [rH.inboundFiltersIntegration(), rH.functionToStringIntegration(), rH.linkedErrorsIntegration(), rH.requestDataIntegration(), tU9.consoleIntegration(), Bw9.httpIntegration(), Iw9.nativeNodeFetchintegration(), Dw9.onUncaughtExceptionIntegration(), Gw9.onUnhandledRejectionIntegration(), Aw9.contextLinesIntegration(), Qw9.localVariablesIntegration(), eU9.nodeContextIntegration(), Zw9.modulesIntegration()];

    function Yc0(A) {
        let B = rH.getMainCarrier(),
            Q = sU9([B, "access", (Z) => Z.__SENTRY__, "optionalAccess", (Z) => Z.integrations]) || [];
        return [...Ic0, ...Q]
    }

    function Jw9(A = {}) {
        if (rU9.setNodeAsyncContextStrategy(), A.defaultIntegrations === void 0) A.defaultIntegrations = Yc0();
        if (A.dsn === void 0 && process.env.SENTRY_DSN) A.dsn = process.env.SENTRY_DSN;
        let B = process.env.SENTRY_TRACES_SAMPLE_RATE;
        if (A.tracesSampleRate === void 0 && B) {
            let Z = parseFloat(B);
            if (isFinite(Z)) A.tracesSampleRate = Z
        }
        if (A.release === void 0) {
            let Z = Wc0();
            if (Z !== void 0) A.release = Z;
            else A.autoSessionTracking = !1
        }
        if (A.environment === void 0 && process.env.SENTRY_ENVIRONMENT) A.environment = process.env.SENTRY_ENVIRONMENT;
        if (A.autoSessionTracking === void 0 && A.dsn !== void 0) A.autoSessionTracking = !0;
        if (A.instrumenter === void 0) A.instrumenter = "sentry";
        let Q = {
            ...A,
            stackParser: lf.stackParserFromStackParserOptions(A.stackParser || Jc0),
            integrations: rH.getIntegrationsToSetup(A),
            transport: A.transport || Ww9.makeNodeTransport
        };
        if (rH.initAndBind(A.clientClass || oU9.NodeClient, Q), A.autoSessionTracking) Vw9();
        if (Kw9(), A.spotlight) {
            let Z = rH.getClient();
            if (Z && Z.addIntegration) {
                let D = Z.getOptions().integrations;
                for (let G of D) Z.addIntegration(G);
                Z.addIntegration(Fw9.spotlightIntegration({
                    sidecarUrl: typeof A.spotlight === "string" ? A.spotlight : void 0
                }))
            }
        }
    }

    function Xw9(A) {
        if (A === void 0) return !1;
        let B = A && A.getOptions();
        if (B && B.autoSessionTracking !== void 0) return B.autoSessionTracking;
        return !1
    }

    function Wc0(A) {
        if (process.env.SENTRY_RELEASE) return process.env.SENTRY_RELEASE;
        if (lf.GLOBAL_OBJ.SENTRY_RELEASE && lf.GLOBAL_OBJ.SENTRY_RELEASE.id) return lf.GLOBAL_OBJ.SENTRY_RELEASE.id;
        return process.env.GITHUB_SHA || process.env.COMMIT_REF || process.env.VERCEL_GIT_COMMIT_SHA || process.env.VERCEL_GITHUB_COMMIT_SHA || process.env.VERCEL_GITLAB_COMMIT_SHA || process.env.VERCEL_BITBUCKET_COMMIT_SHA || process.env.ZEIT_GITHUB_COMMIT_SHA || process.env.ZEIT_GITLAB_COMMIT_SHA || process.env.ZEIT_BITBUCKET_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || A
    }
    var Jc0 = lf.createStackParser(lf.nodeStackLineParser(Yw9.createGetModuleFromFilename()));

    function Vw9() {
        rH.startSession(), process.on("beforeExit", () => {
            let A = rH.getIsolationScope().getSession();
            if (A && !["exited", "crashed"].includes(A.status)) rH.endSession()
        })
    }

    function Kw9() {
        let A = (process.env.SENTRY_USE_ENVIRONMENT || "").toLowerCase();
        if (!["false", "n", "no", "off", "0"].includes(A)) {
            let B = process.env.SENTRY_TRACE,
                Q = process.env.SENTRY_BAGGAGE,
                Z = lf.propagationContextFromHeaders(B, Q);
            rH.getCurrentScope().setPropagationContext(Z)
        }
    }
    Xc0.defaultIntegrations = Ic0;
    Xc0.defaultStackParser = Jc0;
    Xc0.getDefaultIntegrations = Yc0;
    Xc0.getSentryRelease = Wc0;
    Xc0.init = Jw9;
    Xc0.isAutoSessionTrackingEnabled = Xw9
});