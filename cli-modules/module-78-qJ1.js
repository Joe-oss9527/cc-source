var qJ1 = E((wb0) => {
    Object.defineProperty(wb0, "__esModule", {
        value: !0
    });
    var h21 = EA(),
        R79 = Pf(),
        O79 = Pl(),
        Ub0 = QV();

    function T79(A, B) {
        let {
            fingerprint: Q,
            span: Z,
            breadcrumbs: D,
            sdkProcessingMetadata: G
        } = B;
        if (S79(A, B), Z) k79(A, Z);
        _79(A, Q), j79(A, D), y79(A, G)
    }

    function P79(A, B) {
        let {
            extra: Q,
            tags: Z,
            user: D,
            contexts: G,
            level: F,
            sdkProcessingMetadata: I,
            breadcrumbs: Y,
            fingerprint: W,
            eventProcessors: J,
            attachments: X,
            propagationContext: V,
            transactionName: K,
            span: C
        } = B;
        if (Sl(A, "extra", Q), Sl(A, "tags", Z), Sl(A, "user", D), Sl(A, "contexts", G), Sl(A, "sdkProcessingMetadata", I), F) A.level = F;
        if (K) A.transactionName = K;
        if (C) A.span = C;
        if (Y.length) A.breadcrumbs = [...A.breadcrumbs, ...Y];
        if (W.length) A.fingerprint = [...A.fingerprint, ...W];
        if (J.length) A.eventProcessors = [...A.eventProcessors, ...J];
        if (X.length) A.attachments = [...A.attachments, ...X];
        A.propagationContext = {
            ...A.propagationContext,
            ...V
        }
    }

    function Sl(A, B, Q) {
        if (Q && Object.keys(Q).length) {
            A[B] = {
                ...A[B]
            };
            for (let Z in Q)
                if (Object.prototype.hasOwnProperty.call(Q, Z)) A[B][Z] = Q[Z]
        }
    }

    function S79(A, B) {
        let {
            extra: Q,
            tags: Z,
            user: D,
            contexts: G,
            level: F,
            transactionName: I
        } = B, Y = h21.dropUndefinedKeys(Q);
        if (Y && Object.keys(Y).length) A.extra = {
            ...Y,
            ...A.extra
        };
        let W = h21.dropUndefinedKeys(Z);
        if (W && Object.keys(W).length) A.tags = {
            ...W,
            ...A.tags
        };
        let J = h21.dropUndefinedKeys(D);
        if (J && Object.keys(J).length) A.user = {
            ...J,
            ...A.user
        };
        let X = h21.dropUndefinedKeys(G);
        if (X && Object.keys(X).length) A.contexts = {
            ...X,
            ...A.contexts
        };
        if (F) A.level = F;
        if (I) A.transaction = I
    }

    function j79(A, B) {
        let Q = [...A.breadcrumbs || [], ...B];
        A.breadcrumbs = Q.length ? Q : void 0
    }

    function y79(A, B) {
        A.sdkProcessingMetadata = {
            ...A.sdkProcessingMetadata,
            ...B
        }
    }

    function k79(A, B) {
        A.contexts = {
            trace: Ub0.spanToTraceContext(B),
            ...A.contexts
        };
        let Q = O79.getRootSpan(B);
        if (Q) {
            A.sdkProcessingMetadata = {
                dynamicSamplingContext: R79.getDynamicSamplingContextFromSpan(B),
                ...A.sdkProcessingMetadata
            };
            let Z = Ub0.spanToJSON(Q).description;
            if (Z) A.tags = {
                transaction: Z,
                ...A.tags
            }
        }
    }

    function _79(A, B) {
        if (A.fingerprint = A.fingerprint ? h21.arrayify(A.fingerprint) : [], B) A.fingerprint = A.fingerprint.concat(B);
        if (A.fingerprint && !A.fingerprint.length) delete A.fingerprint
    }
    wb0.applyScopeDataToEvent = T79;
    wb0.mergeAndOverwriteScopeData = Sl;
    wb0.mergeScopeData = P79
});