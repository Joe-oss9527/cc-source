var dX1 = E((Uc0, wc0) => {
    var {
        _optionalChain: Mw9,
        _optionalChainDelete: Hc0
    } = EA();
    Object.defineProperty(Uc0, "__esModule", {
        value: !0
    });
    var Rw9 = W1("url"),
        qO = jQ(),
        mX1 = EA(),
        cl1 = gf(),
        Ow9 = Cc0(),
        Tw9 = 50,
        Pw9 = 5000;

    function ll1(A, ...B) {
        mX1.logger.log(`[ANR] ${A}`, ...B)
    }

    function Sw9() {
        return mX1.GLOBAL_OBJ
    }

    function jw9() {
        let A = qO.getGlobalScope().getScopeData();
        return qO.mergeScopeData(A, qO.getIsolationScope().getScopeData()), qO.mergeScopeData(A, qO.getCurrentScope().getScopeData()), A.attachments = [], A.eventProcessors = [], A
    }

    function yw9() {
        return mX1.dynamicRequire(wc0, "worker_threads")
    }
    async function kw9(A) {
        let B = {
                message: "ANR"
            },
            Q = {};
        for (let Z of A.getEventProcessors()) {
            if (B === null) break;
            B = await Z(B, Q)
        }
        return Mw9([B, "optionalAccess", (Z) => Z.contexts]) || {}
    }
    var zc0 = "Anr",
        _w9 = (A = {}) => {
            if (cl1.NODE_VERSION.major < 16 || cl1.NODE_VERSION.major === 16 && cl1.NODE_VERSION.minor < 17) throw new Error("ANR detection requires Node 16.17.0 or later");
            let B, Q, Z = Sw9();
            return Z.__SENTRY_GET_SCOPES__ = jw9, {
                name: zc0,
                setupOnce() {},
                startWorker: () => {
                    if (B) return;
                    if (Q) B = vw9(Q, A)
                },
                stopWorker: () => {
                    if (B) B.then((D) => {
                        D(), B = void 0
                    })
                },
                setup(D) {
                    Q = D, setImmediate(() => this.startWorker())
                }
            }
        },
        Ec0 = qO.defineIntegration(_w9),
        xw9 = qO.convertIntegrationFnToClass(zc0, Ec0);
    async function vw9(A, B) {
        let Q = A.getDsn();
        if (!Q) return () => {};
        let Z = await kw9(A);
        Hc0([Z, "access", (J) => J.app, "optionalAccess", (J) => delete J.app_memory]), Hc0([Z, "access", (J) => J.device, "optionalAccess", (J) => delete J.free_memory]);
        let D = A.getOptions(),
            G = A.getSdkMetadata() || {};
        if (G.sdk) G.sdk.integrations = D.integrations.map((J) => J.name);
        let F = {
            debug: mX1.logger.isEnabled(),
            dsn: Q,
            environment: D.environment || "production",
            release: D.release,
            dist: D.dist,
            sdkMetadata: G,
            appRootPath: B.appRootPath,
            pollInterval: B.pollInterval || Tw9,
            anrThreshold: B.anrThreshold || Pw9,
            captureStackTrace: !!B.captureStackTrace,
            staticTags: B.staticTags || {},
            contexts: Z
        };
        if (F.captureStackTrace) {
            let J = W1("inspector");
            if (!J.url()) J.open(0)
        }
        let {
            Worker: I
        } = yw9(), Y = new I(new Rw9.URL(`data:application/javascript;base64,${Ow9.base64WorkerScript}`), {
            workerData: F
        });
        process.on("exit", () => {
            Y.terminate()
        });
        let W = setInterval(() => {
            try {
                let J = qO.getCurrentScope().getSession(),
                    X = J ? {
                        ...J,
                        toJSON: void 0
                    } : void 0;
                Y.postMessage({
                    session: X
                })
            } catch (J) {}
        }, F.pollInterval);
        return W.unref(), Y.on("message", (J) => {
            if (J === "session-ended") ll1("ANR event sent from ANR worker. Clearing session in this thread."), qO.getCurrentScope().setSession(void 0)
        }), Y.once("error", (J) => {
            clearInterval(W), ll1("ANR worker error", J)
        }), Y.once("exit", (J) => {
            clearInterval(W), ll1("ANR worker exit", J)
        }), Y.unref(), () => {
            Y.terminate(), clearInterval(W)
        }
    }
    Uc0.Anr = xw9;
    Uc0.anrIntegration = Ec0
});