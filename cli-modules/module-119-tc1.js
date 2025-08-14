var tc1 = E((Th0) => {
    Object.defineProperty(Th0, "__esModule", {
        value: !0
    });
    var DI = EA(),
        kf = vG(),
        Mh0 = KO(),
        gI9 = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/],
        uI9 = [/^.*\/healthcheck$/, /^.*\/healthy$/, /^.*\/live$/, /^.*\/ready$/, /^.*\/heartbeat$/, /^.*\/health$/, /^.*\/healthz$/],
        Rh0 = "InboundFilters",
        mI9 = (A = {}) => {
            return {
                name: Rh0,
                setupOnce() {},
                processEvent(B, Q, Z) {
                    let D = Z.getOptions(),
                        G = cI9(A, D);
                    return lI9(B, G) ? null : B
                }
            }
        },
        Oh0 = Mh0.defineIntegration(mI9),
        dI9 = Mh0.convertIntegrationFnToClass(Rh0, Oh0);

    function cI9(A = {}, B = {}) {
        return {
            allowUrls: [...A.allowUrls || [], ...B.allowUrls || []],
            denyUrls: [...A.denyUrls || [], ...B.denyUrls || []],
            ignoreErrors: [...A.ignoreErrors || [], ...B.ignoreErrors || [], ...A.disableErrorDefaults ? [] : gI9],
            ignoreTransactions: [...A.ignoreTransactions || [], ...B.ignoreTransactions || [], ...A.disableTransactionDefaults ? [] : uI9],
            ignoreInternal: A.ignoreInternal !== void 0 ? A.ignoreInternal : !0
        }
    }

    function lI9(A, B) {
        if (B.ignoreInternal && rI9(A)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to being internal Sentry Error.
Event: ${DI.getEventDescription(A)}`), !0;
        if (pI9(A, B.ignoreErrors)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${DI.getEventDescription(A)}`), !0;
        if (iI9(A, B.ignoreTransactions)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${DI.getEventDescription(A)}`), !0;
        if (nI9(A, B.denyUrls)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${DI.getEventDescription(A)}.
Url: ${aJ1(A)}`), !0;
        if (!aI9(A, B.allowUrls)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${DI.getEventDescription(A)}.
Url: ${aJ1(A)}`), !0;
        return !1
    }

    function pI9(A, B) {
        if (A.type || !B || !B.length) return !1;
        return sI9(A).some((Q) => DI.stringMatchesSomePattern(Q, B))
    }

    function iI9(A, B) {
        if (A.type !== "transaction" || !B || !B.length) return !1;
        let Q = A.transaction;
        return Q ? DI.stringMatchesSomePattern(Q, B) : !1
    }

    function nI9(A, B) {
        if (!B || !B.length) return !1;
        let Q = aJ1(A);
        return !Q ? !1 : DI.stringMatchesSomePattern(Q, B)
    }

    function aI9(A, B) {
        if (!B || !B.length) return !0;
        let Q = aJ1(A);
        return !Q ? !0 : DI.stringMatchesSomePattern(Q, B)
    }

    function sI9(A) {
        let B = [];
        if (A.message) B.push(A.message);
        let Q;
        try {
            Q = A.exception.values[A.exception.values.length - 1]
        } catch (Z) {}
        if (Q) {
            if (Q.value) {
                if (B.push(Q.value), Q.type) B.push(`${Q.type}: ${Q.value}`)
            }
        }
        if (kf.DEBUG_BUILD && B.length === 0) DI.logger.error(`Could not extract message for event ${DI.getEventDescription(A)}`);
        return B
    }

    function rI9(A) {
        try {
            return A.exception.values[0].type === "SentryError"
        } catch (B) {}
        return !1
    }

    function oI9(A = []) {
        for (let B = A.length - 1; B >= 0; B--) {
            let Q = A[B];
            if (Q && Q.filename !== "<anonymous>" && Q.filename !== "[native code]") return Q.filename || null
        }
        return null
    }

    function aJ1(A) {
        try {
            let B;
            try {
                B = A.exception.values[0].stacktrace.frames
            } catch (Q) {}
            return B ? oI9(B) : null
        } catch (B) {
            return kf.DEBUG_BUILD && DI.logger.error(`Cannot extract url for event ${DI.getEventDescription(A)}`), null
        }
    }
    Th0.InboundFilters = dI9;
    Th0.inboundFiltersIntegration = Oh0
});