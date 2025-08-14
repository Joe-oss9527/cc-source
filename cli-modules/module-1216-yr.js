var yr = E((SU5, dD2) => {
    var {
        defineProperty: OL1,
        getOwnPropertyDescriptor: JM4,
        getOwnPropertyNames: XM4
    } = Object, VM4 = Object.prototype.hasOwnProperty, nT = (A, B) => OL1(A, "name", {
        value: B,
        configurable: !0
    }), KM4 = (A, B) => {
        for (var Q in B) OL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, CM4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of XM4(B))
                if (!VM4.call(A, D) && D !== Q) OL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = JM4(B, D)) || Z.enumerable
                })
        }
        return A
    }, HM4 = (A) => CM4(OL1({}, "__esModule", {
        value: !0
    }), A), xD2 = {};
    KM4(xD2, {
        DEFAULT_UA_APP_ID: () => vD2,
        getUserAgentMiddlewareOptions: () => mD2,
        getUserAgentPlugin: () => LM4,
        resolveUserAgentConfig: () => fD2,
        userAgentMiddleware: () => uD2
    });
    dD2.exports = HM4(xD2);
    var zM4 = CB(),
        vD2 = void 0;

    function bD2(A) {
        if (A === void 0) return !0;
        return typeof A === "string" && A.length <= 50
    }
    nT(bD2, "isValidUserAgentAppId");

    function fD2(A) {
        let B = zM4.normalizeProvider(A.userAgentAppId ?? vD2),
            {
                customUserAgent: Q
            } = A;
        return Object.assign(A, {
            customUserAgent: typeof Q === "string" ? [
                [Q]
            ] : Q,
            userAgentAppId: nT(async () => {
                let Z = await B();
                if (!bD2(Z)) {
                    let D = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console : A.logger;
                    if (typeof Z !== "string") D?.warn("userAgentAppId must be a string or undefined.");
                    else if (Z.length > 50) D?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.")
                }
                return Z
            }, "userAgentAppId")
        })
    }
    nT(fD2, "resolveUserAgentConfig");
    var EM4 = Rr(),
        UM4 = xV(),
        yL = UI(),
        wM4 = /\d{12}\.ddb/;
    async function hD2(A, B, Q) {
        if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") yL.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
        if (typeof B.retryStrategy === "function") {
            let G = await B.retryStrategy();
            if (typeof G.acquireInitialRetryToken === "function")
                if (G.constructor?.name?.includes("Adaptive")) yL.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
                else yL.setFeature(A, "RETRY_MODE_STANDARD", "E");
            else yL.setFeature(A, "RETRY_MODE_LEGACY", "D")
        }
        if (typeof B.accountIdEndpointMode === "function") {
            let G = A.endpointV2;
            if (String(G?.url?.hostname).match(wM4)) yL.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
            switch (await B.accountIdEndpointMode?.()) {
                case "disabled":
                    yL.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
                    break;
                case "preferred":
                    yL.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
                    break;
                case "required":
                    yL.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
                    break
            }
        }
        let D = A.__smithy_context?.selectedHttpAuthScheme?.identity;
        if (D?.$source) {
            let G = D;
            if (G.accountId) yL.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
            for (let [F, I] of Object.entries(G.$source ?? {})) yL.setFeature(A, F, I)
        }
    }
    nT(hD2, "checkFeatures");
    var yD2 = "user-agent",
        b30 = "x-amz-user-agent",
        kD2 = " ",
        f30 = "/",
        $M4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g,
        qM4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g,
        _D2 = "-",
        NM4 = 1024;

    function gD2(A) {
        let B = "";
        for (let Q in A) {
            let Z = A[Q];
            if (B.length + Z.length + 1 <= NM4) {
                if (B.length) B += "," + Z;
                else B += Z;
                continue
            }
            break
        }
        return B
    }
    nT(gD2, "encodeFeatures");
    var uD2 = nT((A) => (B, Q) => async (Z) => {
            let {
                request: D
            } = Z;
            if (!UM4.HttpRequest.isInstance(D)) return B(Z);
            let {
                headers: G
            } = D, F = Q?.userAgent?.map(RL1) || [], I = (await A.defaultUserAgentProvider()).map(RL1);
            await hD2(Q, A, Z);
            let Y = Q;
            I.push(`m/${gD2(Object.assign({},Q.__smithy_context?.features,Y.__aws_sdk_context?.features))}`);
            let W = A?.customUserAgent?.map(RL1) || [],
                J = await A.userAgentAppId();
            if (J) I.push(RL1([`app/${J}`]));
            let X = EM4.getUserAgentPrefix(),
                V = (X ? [X] : []).concat([...I, ...F, ...W]).join(kD2),
                K = [...I.filter((C) => C.startsWith("aws-sdk-")), ...W].join(kD2);
            if (A.runtime !== "browser") {
                if (K) G[b30] = G[b30] ? `${G[yD2]} ${K}` : K;
                G[yD2] = V
            } else G[b30] = V;
            return B({
                ...Z,
                request: D
            })
        }, "userAgentMiddleware"),
        RL1 = nT((A) => {
            let B = A[0].split(f30).map((F) => F.replace($M4, _D2)).join(f30),
                Q = A[1]?.replace(qM4, _D2),
                Z = B.indexOf(f30),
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
        mD2 = {
            name: "getUserAgentMiddleware",
            step: "build",
            priority: "low",
            tags: ["SET_USER_AGENT", "USER_AGENT"],
            override: !0
        },
        LM4 = nT((A) => ({
            applyToStack: nT((B) => {
                B.add(uD2(A), mD2)
            }, "applyToStack")
        }), "getUserAgentPlugin")
});