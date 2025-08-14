var tV1 = E((Go0) => {
    Object.defineProperty(Go0, "__esModule", {
        value: !0
    });
    Go0.StatsigSession = Go0.SessionID = void 0;
    var ak9 = cB1(),
        sk9 = hW(),
        Ao0 = MO(),
        Bo0 = lV1(),
        Qo0 = 1800000,
        Zo0 = 14400000,
        oV1 = {};
    Go0.SessionID = {
        get: (A) => {
            return Go0.StatsigSession.get(A).data.sessionID
        }
    };
    Go0.StatsigSession = {
        get: (A) => {
            if (oV1[A] == null) oV1[A] = rk9(A);
            let B = oV1[A];
            return tk9(B)
        },
        overrideInitialSessionID: (A, B) => {
            oV1[B] = ok9(A, B)
        }
    };

    function rk9(A) {
        let B = Q_9(A),
            Q = Date.now();
        if (!B) B = {
            sessionID: Bo0.getUUID(),
            startTime: Q,
            lastUpdate: Q
        };
        return {
            data: B,
            sdkKey: A
        }
    }

    function ok9(A, B) {
        let Q = Date.now();
        return {
            data: {
                sessionID: A,
                startTime: Q,
                lastUpdate: Q
            },
            sdkKey: B
        }
    }

    function tk9(A) {
        let B = Date.now(),
            Q = A.data;
        if (ek9(Q) || A_9(Q)) Q.sessionID = Bo0.getUUID(), Q.startTime = B;
        Q.lastUpdate = B, B_9(Q, A.sdkKey), clearTimeout(A.idleTimeoutID), clearTimeout(A.ageTimeoutID);
        let Z = B - Q.startTime,
            D = A.sdkKey;
        return A.idleTimeoutID = er0(D, Qo0), A.ageTimeoutID = er0(D, Zo0 - Z), A
    }

    function er0(A, B) {
        return setTimeout(() => {
            let Q = __STATSIG__ === null || __STATSIG__ === void 0 ? void 0 : __STATSIG__.instance(A);
            if (Q) Q.$emt({
                name: "session_expired"
            })
        }, B)
    }

    function ek9({
        lastUpdate: A
    }) {
        return Date.now() - A > Qo0
    }

    function A_9({
        startTime: A
    }) {
        return Date.now() - A > Zo0
    }

    function Do0(A) {
        return `statsig.session_id.${ak9._getStorageKey(A)}`
    }

    function B_9(A, B) {
        let Q = Do0(B);
        try {
            Ao0._setObjectInStorage(Q, A)
        } catch (Z) {
            sk9.Log.warn("Failed to save SessionID")
        }
    }

    function Q_9(A) {
        let B = Do0(A);
        return Ao0._getObjectFromStorage(B)
    }
});