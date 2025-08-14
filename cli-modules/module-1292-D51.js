var D51 = E((Vq5, ZH2) => {
    var {
        defineProperty: vM1,
        getOwnPropertyDescriptor: Kh4,
        getOwnPropertyNames: Ch4
    } = Object, Hh4 = Object.prototype.hasOwnProperty, QP = (A, B) => vM1(A, "name", {
        value: B,
        configurable: !0
    }), zh4 = (A, B) => {
        for (var Q in B) vM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Eh4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ch4(B))
                if (!Hh4.call(A, D) && D !== Q) vM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Kh4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Uh4 = (A) => Eh4(vM1({}, "__esModule", {
        value: !0
    }), A), sC2 = {};
    zh4(sC2, {
        DEFAULT_UA_APP_ID: () => rC2,
        getUserAgentMiddlewareOptions: () => QH2,
        getUserAgentPlugin: () => Oh4,
        resolveUserAgentConfig: () => tC2,
        userAgentMiddleware: () => BH2
    });
    ZH2.exports = Uh4(sC2);
    var wh4 = CB(),
        rC2 = void 0;

    function oC2(A) {
        if (A === void 0) return !0;
        return typeof A === "string" && A.length <= 50
    }
    QP(oC2, "isValidUserAgentAppId");

    function tC2(A) {
        let B = wh4.normalizeProvider(A.userAgentAppId ?? rC2),
            {
                customUserAgent: Q
            } = A;
        return Object.assign(A, {
            customUserAgent: typeof Q === "string" ? [
                [Q]
            ] : Q,
            userAgentAppId: QP(async () => {
                let Z = await B();
                if (!oC2(Z)) {
                    let D = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console : A.logger;
                    if (typeof Z !== "string") D?.warn("userAgentAppId must be a string or undefined.");
                    else if (Z.length > 50) D?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.")
                }
                return Z
            }, "userAgentAppId")
        })
    }
    QP(tC2, "resolveUserAgentConfig");
    var $h4 = t81(),
        qh4 = TC(),
        fL = vV(),
        Nh4 = /\d{12}\.ddb/;
    async function eC2(A, B, Q) {
        if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") fL.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
        if (typeof B.retryStrategy === "function") {
            let G = await B.retryStrategy();
            if (typeof G.acquireInitialRetryToken === "function")
                if (G.constructor?.name?.includes("Adaptive")) fL.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
                else fL.setFeature(A, "RETRY_MODE_STANDARD", "E");
            else fL.setFeature(A, "RETRY_MODE_LEGACY", "D")
        }
        if (typeof B.accountIdEndpointMode === "function") {
            let G = A.endpointV2;
            if (String(G?.url?.hostname).match(Nh4)) fL.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
            switch (await B.accountIdEndpointMode?.()) {
                case "disabled":
                    fL.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
                    break;
                case "preferred":
                    fL.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
                    break;
                case "required":
                    fL.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
                    break
            }
        }
        let D = A.__smithy_context?.selectedHttpAuthScheme?.identity;
        if (D?.$source) {
            let G = D;
            if (G.accountId) fL.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
            for (let [F, I] of Object.entries(G.$source ?? {})) fL.setFeature(A, F, I)
        }
    }
    QP(eC2, "checkFeatures");
    var iC2 = "user-agent",
        QD0 = "x-amz-user-agent",
        nC2 = " ",
        ZD0 = "/",
        Lh4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g,
        Mh4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g,
        aC2 = "-",
        Rh4 = 1024;

    function AH2(A) {
        let B = "";
        for (let Q in A) {
            let Z = A[Q];
            if (B.length + Z.length + 1 <= Rh4) {
                if (B.length) B += "," + Z;
                else B += Z;
                continue
            }
            break
        }
        return B
    }
    QP(AH2, "encodeFeatures");
    var BH2 = QP((A) => (B, Q) => async (Z) => {
            let {
                request: D
            } = Z;
            if (!qh4.HttpRequest.isInstance(D)) return B(Z);
            let {
                headers: G
            } = D, F = Q?.userAgent?.map(xM1) || [], I = (await A.defaultUserAgentProvider()).map(xM1);
            await eC2(Q, A, Z);
            let Y = Q;
            I.push(`m/${AH2(Object.assign({},Q.__smithy_context?.features,Y.__aws_sdk_context?.features))}`);
            let W = A?.customUserAgent?.map(xM1) || [],
                J = await A.userAgentAppId();
            if (J) I.push(xM1([`app/${J}`]));
            let X = $h4.getUserAgentPrefix(),
                V = (X ? [X] : []).concat([...I, ...F, ...W]).join(nC2),
                K = [...I.filter((C) => C.startsWith("aws-sdk-")), ...W].join(nC2);
            if (A.runtime !== "browser") {
                if (K) G[QD0] = G[QD0] ? `${G[iC2]} ${K}` : K;
                G[iC2] = V
            } else G[QD0] = V;
            return B({
                ...Z,
                request: D
            })
        }, "userAgentMiddleware"),
        xM1 = QP((A) => {
            let B = A[0].split(ZD0).map((F) => F.replace(Lh4, aC2)).join(ZD0),
                Q = A[1]?.replace(Mh4, aC2),
                Z = B.indexOf(ZD0),
                D = B.substring(0, Z),
                G = B.substring(Z + 1);
            if (D === "api") G = G.toLowerCase();
            return [D, G, Q].filter((F) => F && F.length > 0).reduce((F, I, Y) => {
                switch (Y) {
                    case 0:
                        return I;
                    case 1:
                        return `${F}/${I}`;
                    default:
                        return `${F}#${I}`
                }
            }, "")
        }, "escapeUserAgent"),
        QH2 = {
            name: "getUserAgentMiddleware",
            step: "build",
            priority: "low",
            tags: ["SET_USER_AGENT", "USER_AGENT"],
            override: !0
        },
        Oh4 = QP((A) => ({
            applyToStack: QP((B) => {
                B.add(BH2(A), QH2)
            }, "applyToStack")
        }), "getUserAgentPlugin")
});