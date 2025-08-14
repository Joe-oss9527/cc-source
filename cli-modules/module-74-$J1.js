var $J1 = E((Jb0) => {
    Object.defineProperty(Jb0, "__esModule", {
        value: !0
    });
    var gK = EA(),
        I39 = Ol(),
        Fb0 = v21(),
        Kc1 = NJ1(),
        Vc1 = qJ1(),
        Y39 = QV();

    function W39(A, B, Q, Z, D, G) {
        let {
            normalizeDepth: F = 3,
            normalizeMaxBreadth: I = 1000
        } = A, Y = {
            ...B,
            event_id: B.event_id || Q.event_id || gK.uuid4(),
            timestamp: B.timestamp || gK.dateTimestampInSeconds()
        }, W = Q.integrations || A.integrations.map((z) => z.name);
        if (J39(Y, A), X39(Y, W), B.type === void 0) Yb0(Y, A.stackParser);
        let J = K39(Z, Q.captureContext);
        if (Q.mechanism) gK.addExceptionMechanism(Y, Q.mechanism);
        let X = D && D.getEventProcessors ? D.getEventProcessors() : [],
            V = Kc1.getGlobalScope().getScopeData();
        if (G) {
            let z = G.getScopeData();
            Vc1.mergeScopeData(V, z)
        }
        if (J) {
            let z = J.getScopeData();
            Vc1.mergeScopeData(V, z)
        }
        let K = [...Q.attachments || [], ...V.attachments];
        if (K.length) Q.attachments = K;
        Vc1.applyScopeDataToEvent(Y, V);
        let C = [...X, ...Fb0.getGlobalEventProcessors(), ...V.eventProcessors];
        return Fb0.notifyEventProcessors(C, Y, Q).then((z) => {
            if (z) Wb0(z);
            if (typeof F === "number" && F > 0) return V39(z, F, I);
            return z
        })
    }

    function J39(A, B) {
        let {
            environment: Q,
            release: Z,
            dist: D,
            maxValueLength: G = 250
        } = B;
        if (!("environment" in A)) A.environment = "environment" in B ? Q : I39.DEFAULT_ENVIRONMENT;
        if (A.release === void 0 && Z !== void 0) A.release = Z;
        if (A.dist === void 0 && D !== void 0) A.dist = D;
        if (A.message) A.message = gK.truncate(A.message, G);
        let F = A.exception && A.exception.values && A.exception.values[0];
        if (F && F.value) F.value = gK.truncate(F.value, G);
        let I = A.request;
        if (I && I.url) I.url = gK.truncate(I.url, G)
    }
    var Ib0 = new WeakMap;

    function Yb0(A, B) {
        let Q = gK.GLOBAL_OBJ._sentryDebugIds;
        if (!Q) return;
        let Z, D = Ib0.get(B);
        if (D) Z = D;
        else Z = new Map, Ib0.set(B, Z);
        let G = Object.keys(Q).reduce((F, I) => {
            let Y, W = Z.get(I);
            if (W) Y = W;
            else Y = B(I), Z.set(I, Y);
            for (let J = Y.length - 1; J >= 0; J--) {
                let X = Y[J];
                if (X.filename) {
                    F[X.filename] = Q[I];
                    break
                }
            }
            return F
        }, {});
        try {
            A.exception.values.forEach((F) => {
                F.stacktrace.frames.forEach((I) => {
                    if (I.filename) I.debug_id = G[I.filename]
                })
            })
        } catch (F) {}
    }

    function Wb0(A) {
        let B = {};
        try {
            A.exception.values.forEach((Z) => {
                Z.stacktrace.frames.forEach((D) => {
                    if (D.debug_id) {
                        if (D.abs_path) B[D.abs_path] = D.debug_id;
                        else if (D.filename) B[D.filename] = D.debug_id;
                        delete D.debug_id
                    }
                })
            })
        } catch (Z) {}
        if (Object.keys(B).length === 0) return;
        A.debug_meta = A.debug_meta || {}, A.debug_meta.images = A.debug_meta.images || [];
        let Q = A.debug_meta.images;
        Object.keys(B).forEach((Z) => {
            Q.push({
                type: "sourcemap",
                code_file: Z,
                debug_id: B[Z]
            })
        })
    }

    function X39(A, B) {
        if (B.length > 0) A.sdk = A.sdk || {}, A.sdk.integrations = [...A.sdk.integrations || [], ...B]
    }

    function V39(A, B, Q) {
        if (!A) return null;
        let Z = {
            ...A,
            ...A.breadcrumbs && {
                breadcrumbs: A.breadcrumbs.map((D) => ({
                    ...D,
                    ...D.data && {
                        data: gK.normalize(D.data, B, Q)
                    }
                }))
            },
            ...A.user && {
                user: gK.normalize(A.user, B, Q)
            },
            ...A.contexts && {
                contexts: gK.normalize(A.contexts, B, Q)
            },
            ...A.extra && {
                extra: gK.normalize(A.extra, B, Q)
            }
        };
        if (A.contexts && A.contexts.trace && Z.contexts) {
            if (Z.contexts.trace = A.contexts.trace, A.contexts.trace.data) Z.contexts.trace.data = gK.normalize(A.contexts.trace.data, B, Q)
        }
        if (A.spans) Z.spans = A.spans.map((D) => {
            let G = Y39.spanToJSON(D).data;
            if (G) D.data = gK.normalize(G, B, Q);
            return D
        });
        return Z
    }

    function K39(A, B) {
        if (!B) return A;
        let Q = A ? A.clone() : new Kc1.Scope;
        return Q.update(B), Q
    }

    function C39(A) {
        if (!A) return;
        if (H39(A)) return {
            captureContext: A
        };
        if (E39(A)) return {
            captureContext: A
        };
        return A
    }

    function H39(A) {
        return A instanceof Kc1.Scope || typeof A === "function"
    }
    var z39 = ["user", "level", "extra", "contexts", "tags", "fingerprint", "requestSession", "propagationContext"];

    function E39(A) {
        return Object.keys(A).some((B) => z39.includes(B))
    }
    Jb0.applyDebugIds = Yb0;
    Jb0.applyDebugMeta = Wb0;
    Jb0.parseEventHintOrCaptureContext = C39;
    Jb0.prepareEvent = W39
});