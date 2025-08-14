var yi = E((Z95, jHA) => {
    var {
        defineProperty: gz1,
        getOwnPropertyDescriptor: mVQ,
        getOwnPropertyNames: dVQ
    } = Object, cVQ = Object.prototype.hasOwnProperty, uO = (A, B) => gz1(A, "name", {
        value: B,
        configurable: !0
    }), lVQ = (A, B) => {
        for (var Q in B) gz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, pVQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of dVQ(B))
                if (!cVQ.call(A, D) && D !== Q) gz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = mVQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, iVQ = (A) => pVQ(gz1({}, "__esModule", {
        value: !0
    }), A), NHA = {};
    lVQ(NHA, {
        DEFAULT_UA_APP_ID: () => LHA,
        getUserAgentMiddlewareOptions: () => SHA,
        getUserAgentPlugin: () => AKQ,
        resolveUserAgentConfig: () => RHA,
        userAgentMiddleware: () => PHA
    });
    jHA.exports = iVQ(NHA);
    var nVQ = CB(),
        LHA = void 0;

    function MHA(A) {
        if (A === void 0) return !0;
        return typeof A === "string" && A.length <= 50
    }
    uO(MHA, "isValidUserAgentAppId");

    function RHA(A) {
        let B = nVQ.normalizeProvider(A.userAgentAppId ?? LHA),
            {
                customUserAgent: Q
            } = A;
        return Object.assign(A, {
            customUserAgent: typeof Q === "string" ? [
                [Q]
            ] : Q,
            userAgentAppId: uO(async () => {
                let Z = await B();
                if (!MHA(Z)) {
                    let D = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console : A.logger;
                    if (typeof Z !== "string") D?.warn("userAgentAppId must be a string or undefined.");
                    else if (Z.length > 50) D?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.")
                }
                return Z
            }, "userAgentAppId")
        })
    }
    uO(RHA, "resolveUserAgentConfig");
    var aVQ = Ri(),
        sVQ = CKA(),
        _N = WI(),
        rVQ = /\d{12}\.ddb/;
    async function OHA(A, B, Q) {
        if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") _N.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
        if (typeof B.retryStrategy === "function") {
            let G = await B.retryStrategy();
            if (typeof G.acquireInitialRetryToken === "function")
                if (G.constructor?.name?.includes("Adaptive")) _N.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
                else _N.setFeature(A, "RETRY_MODE_STANDARD", "E");
            else _N.setFeature(A, "RETRY_MODE_LEGACY", "D")
        }
        if (typeof B.accountIdEndpointMode === "function") {
            let G = A.endpointV2;
            if (String(G?.url?.hostname).match(rVQ)) _N.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
            switch (await B.accountIdEndpointMode?.()) {
                case "disabled":
                    _N.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
                    break;
                case "preferred":
                    _N.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
                    break;
                case "required":
                    _N.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
                    break
            }
        }
        let D = A.__smithy_context?.selectedHttpAuthScheme?.identity;
        if (D?.$source) {
            let G = D;
            if (G.accountId) _N.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
            for (let [F, I] of Object.entries(G.$source ?? {})) _N.setFeature(A, F, I)
        }
    }
    uO(OHA, "checkFeatures");
    var wHA = "user-agent",
        ht1 = "x-amz-user-agent",
        $HA = " ",
        gt1 = "/",
        oVQ = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g,
        tVQ = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g,
        qHA = "-",
        eVQ = 1024;

    function THA(A) {
        let B = "";
        for (let Q in A) {
            let Z = A[Q];
            if (B.length + Z.length + 1 <= eVQ) {
                if (B.length) B += "," + Z;
                else B += Z;
                continue
            }
            break
        }
        return B
    }
    uO(THA, "encodeFeatures");
    var PHA = uO((A) => (B, Q) => async (Z) => {
            let {
                request: D
            } = Z;
            if (!sVQ.HttpRequest.isInstance(D)) return B(Z);
            let {
                headers: G
            } = D, F = Q?.userAgent?.map(hz1) || [], I = (await A.defaultUserAgentProvider()).map(hz1);
            await OHA(Q, A, Z);
            let Y = Q;
            I.push(`m/${THA(Object.assign({},Q.__smithy_context?.features,Y.__aws_sdk_context?.features))}`);
            let W = A?.customUserAgent?.map(hz1) || [],
                J = await A.userAgentAppId();
            if (J) I.push(hz1([`app/${J}`]));
            let X = aVQ.getUserAgentPrefix(),
                V = (X ? [X] : []).concat([...I, ...F, ...W]).join($HA),
                K = [...I.filter((C) => C.startsWith("aws-sdk-")), ...W].join($HA);
            if (A.runtime !== "browser") {
                if (K) G[ht1] = G[ht1] ? `${G[wHA]} ${K}` : K;
                G[wHA] = V
            } else G[ht1] = V;
            return B({
                ...Z,
                request: D
            })
        }, "userAgentMiddleware"),
        hz1 = uO((A) => {
            let B = A[0].split(gt1).map((F) => F.replace(oVQ, qHA)).join(gt1),
                Q = A[1]?.replace(tVQ, qHA),
                Z = B.indexOf(gt1),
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
        SHA = {
            name: "getUserAgentMiddleware",
            step: "build",
            priority: "low",
            tags: ["SET_USER_AGENT", "USER_AGENT"],
            override: !0
        },
        AKQ = uO((A) => ({
            applyToStack: uO((B) => {
                B.add(PHA(A), SHA)
            }, "applyToStack")
        }), "getUserAgentPlugin")
});