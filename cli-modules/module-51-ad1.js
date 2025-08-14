var ad1 = E((Fv0) => {
    Object.defineProperty(Fv0, "__esModule", {
        value: !0
    });
    var L99 = rq(),
        M99 = lH(),
        R99 = tU(),
        O99 = "baggage",
        nd1 = "sentry-",
        Dv0 = /^sentry-/,
        Gv0 = 8192;

    function T99(A) {
        if (!M99.isString(A) && !Array.isArray(A)) return;
        let B = {};
        if (Array.isArray(A)) B = A.reduce((Z, D) => {
            let G = Zv0(D);
            for (let F of Object.keys(G)) Z[F] = G[F];
            return Z
        }, {});
        else {
            if (!A) return;
            B = Zv0(A)
        }
        let Q = Object.entries(B).reduce((Z, [D, G]) => {
            if (D.match(Dv0)) {
                let F = D.slice(nd1.length);
                Z[F] = G
            }
            return Z
        }, {});
        if (Object.keys(Q).length > 0) return Q;
        else return
    }

    function P99(A) {
        if (!A) return;
        let B = Object.entries(A).reduce((Q, [Z, D]) => {
            if (D) Q[`${nd1}${Z}`] = D;
            return Q
        }, {});
        return S99(B)
    }

    function Zv0(A) {
        return A.split(",").map((B) => B.split("=").map((Q) => decodeURIComponent(Q.trim()))).reduce((B, [Q, Z]) => {
            return B[Q] = Z, B
        }, {})
    }

    function S99(A) {
        if (Object.keys(A).length === 0) return;
        return Object.entries(A).reduce((B, [Q, Z], D) => {
            let G = `${encodeURIComponent(Q)}=${encodeURIComponent(Z)}`,
                F = D === 0 ? G : `${B},${G}`;
            if (F.length > Gv0) return L99.DEBUG_BUILD && R99.logger.warn(`Not adding key: ${Q} with val: ${Z} to baggage header due to exceeding baggage size limits.`), B;
            else return F
        }, "")
    }
    Fv0.BAGGAGE_HEADER_NAME = O99;
    Fv0.MAX_BAGGAGE_STRING_LENGTH = Gv0;
    Fv0.SENTRY_BAGGAGE_KEY_PREFIX = nd1;
    Fv0.SENTRY_BAGGAGE_KEY_PREFIX_REGEX = Dv0;
    Fv0.baggageHeaderToDynamicSamplingContext = T99;
    Fv0.dynamicSamplingContextToSentryBaggageHeader = P99
});