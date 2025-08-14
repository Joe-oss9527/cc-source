var M21 = E((s_0) => {
    Object.defineProperty(s_0, "__esModule", {
        value: !0
    });
    var VA9 = pH(),
        Ed1 = N21(),
        KA9 = _W();

    function CA9() {
        let A = KA9.GLOBAL_OBJ,
            B = A.crypto || A.msCrypto,
            Q = () => Math.random() * 16;
        try {
            if (B && B.randomUUID) return B.randomUUID().replace(/-/g, "");
            if (B && B.getRandomValues) Q = () => {
                let Z = new Uint8Array(1);
                return B.getRandomValues(Z), Z[0]
            }
        } catch (Z) {}
        return ([1e7] + 1000 + 4000 + 8000 + 100000000000).replace(/[018]/g, (Z) => (Z ^ (Q() & 15) >> Z / 4).toString(16))
    }

    function a_0(A) {
        return A.exception && A.exception.values ? A.exception.values[0] : void 0
    }

    function HA9(A) {
        let {
            message: B,
            event_id: Q
        } = A;
        if (B) return B;
        let Z = a_0(A);
        if (Z) {
            if (Z.type && Z.value) return `${Z.type}: ${Z.value}`;
            return Z.type || Z.value || Q || "<unknown>"
        }
        return Q || "<unknown>"
    }

    function zA9(A, B, Q) {
        let Z = A.exception = A.exception || {},
            D = Z.values = Z.values || [],
            G = D[0] = D[0] || {};
        if (!G.value) G.value = B || "";
        if (!G.type) G.type = Q || "Error"
    }

    function EA9(A, B) {
        let Q = a_0(A);
        if (!Q) return;
        let Z = {
                type: "generic",
                handled: !0
            },
            D = Q.mechanism;
        if (Q.mechanism = {
                ...Z,
                ...D,
                ...B
            }, B && "data" in B) {
            let G = {
                ...D && D.data,
                ...B.data
            };
            Q.mechanism.data = G
        }
    }
    var UA9 = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

    function wA9(A) {
        let B = A.match(UA9) || [],
            Q = parseInt(B[1], 10),
            Z = parseInt(B[2], 10),
            D = parseInt(B[3], 10);
        return {
            buildmetadata: B[5],
            major: isNaN(Q) ? void 0 : Q,
            minor: isNaN(Z) ? void 0 : Z,
            patch: isNaN(D) ? void 0 : D,
            prerelease: B[4]
        }
    }

    function $A9(A, B, Q = 5) {
        if (B.lineno === void 0) return;
        let Z = A.length,
            D = Math.max(Math.min(Z - 1, B.lineno - 1), 0);
        B.pre_context = A.slice(Math.max(0, D - Q), D).map((G) => Ed1.snipLine(G, 0)), B.context_line = Ed1.snipLine(A[Math.min(Z - 1, D)], B.colno || 0), B.post_context = A.slice(Math.min(D + 1, Z), D + 1 + Q).map((G) => Ed1.snipLine(G, 0))
    }

    function qA9(A) {
        if (A && A.__sentry_captured__) return !0;
        try {
            VA9.addNonEnumerableProperty(A, "__sentry_captured__", !0)
        } catch (B) {}
        return !1
    }

    function NA9(A) {
        return Array.isArray(A) ? A : [A]
    }
    s_0.addContextToFrame = $A9;
    s_0.addExceptionMechanism = EA9;
    s_0.addExceptionTypeValue = zA9;
    s_0.arrayify = NA9;
    s_0.checkOrSetAlreadyCaught = qA9;
    s_0.getEventDescription = HA9;
    s_0.parseSemver = wA9;
    s_0.uuid4 = CA9
});