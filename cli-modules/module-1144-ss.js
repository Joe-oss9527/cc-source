var ss = E((Vz5, BB2) => {
    var {
        defineProperty: qN1,
        getOwnPropertyDescriptor: _J4,
        getOwnPropertyNames: xJ4
    } = Object, vJ4 = Object.prototype.hasOwnProperty, TT = (A, B) => qN1(A, "name", {
        value: B,
        configurable: !0
    }), bJ4 = (A, B) => {
        for (var Q in B) qN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, fJ4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of xJ4(B))
                if (!vJ4.call(A, D) && D !== Q) qN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = _J4(B, D)) || Z.enumerable
                })
        }
        return A
    }, hJ4 = (A) => fJ4(qN1({}, "__esModule", {
        value: !0
    }), A), n22 = {};
    bJ4(n22, {
        DEFAULT_UA_APP_ID: () => a22,
        getUserAgentMiddlewareOptions: () => AB2,
        getUserAgentPlugin: () => iJ4,
        resolveUserAgentConfig: () => r22,
        userAgentMiddleware: () => e22
    });
    BB2.exports = hJ4(n22);
    var gJ4 = CB(),
        a22 = void 0;

    function s22(A) {
        if (A === void 0) return !0;
        return typeof A === "string" && A.length <= 50
    }
    TT(s22, "isValidUserAgentAppId");

    function r22(A) {
        let B = gJ4.normalizeProvider(A.userAgentAppId ?? a22),
            {
                customUserAgent: Q
            } = A;
        return Object.assign(A, {
            customUserAgent: typeof Q === "string" ? [
                [Q]
            ] : Q,
            userAgentAppId: TT(async () => {
                let Z = await B();
                if (!s22(Z)) {
                    let D = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console : A.logger;
                    if (typeof Z !== "string") D?.warn("userAgentAppId must be a string or undefined.");
                    else if (Z.length > 50) D?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.")
                }
                return Z
            }, "userAgentAppId")
        })
    }
    TT(r22, "resolveUserAgentConfig");
    var uJ4 = cs(),
        mJ4 = tJ(),
        LL = HI(),
        dJ4 = /\d{12}\.ddb/;
    async function o22(A, B, Q) {
        if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") LL.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
        if (typeof B.retryStrategy === "function") {
            let G = await B.retryStrategy();
            if (typeof G.acquireInitialRetryToken === "function")
                if (G.constructor?.name?.includes("Adaptive")) LL.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
                else LL.setFeature(A, "RETRY_MODE_STANDARD", "E");
            else LL.setFeature(A, "RETRY_MODE_LEGACY", "D")
        }
        if (typeof B.accountIdEndpointMode === "function") {
            let G = A.endpointV2;
            if (String(G?.url?.hostname).match(dJ4)) LL.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
            switch (await B.accountIdEndpointMode?.()) {
                case "disabled":
                    LL.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
                    break;
                case "preferred":
                    LL.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
                    break;
                case "required":
                    LL.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
                    break
            }
        }
        let D = A.__smithy_context?.selectedHttpAuthScheme?.identity;
        if (D?.$source) {
            let G = D;
            if (G.accountId) LL.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
            for (let [F, I] of Object.entries(G.$source ?? {})) LL.setFeature(A, F, I)
        }
    }
    TT(o22, "checkFeatures");
    var l22 = "user-agent",
        f60 = "x-amz-user-agent",
        p22 = " ",
        h60 = "/",
        cJ4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g,
        lJ4 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g,
        i22 = "-",
        pJ4 = 1024;

    function t22(A) {
        let B = "";
        for (let Q in A) {
            let Z = A[Q];
            if (B.length + Z.length + 1 <= pJ4) {
                if (B.length) B += "," + Z;
                else B += Z;
                continue
            }
            break
        }
        return B
    }
    TT(t22, "encodeFeatures");
    var e22 = TT((A) => (B, Q) => async (Z) => {
            let {
                request: D
            } = Z;
            if (!mJ4.HttpRequest.isInstance(D)) return B(Z);
            let {
                headers: G
            } = D, F = Q?.userAgent?.map($N1) || [], I = (await A.defaultUserAgentProvider()).map($N1);
            await o22(Q, A, Z);
            let Y = Q;
            I.push(`m/${t22(Object.assign({},Q.__smithy_context?.features,Y.__aws_sdk_context?.features))}`);
            let W = A?.customUserAgent?.map($N1) || [],
                J = await A.userAgentAppId();
            if (J) I.push($N1([`app/${J}`]));
            let X = uJ4.getUserAgentPrefix(),
                V = (X ? [X] : []).concat([...I, ...F, ...W]).join(p22),
                K = [...I.filter((C) => C.startsWith("aws-sdk-")), ...W].join(p22);
            if (A.runtime !== "browser") {
                if (K) G[f60] = G[f60] ? `${G[l22]} ${K}` : K;
                G[l22] = V
            } else G[f60] = V;
            return B({
                ...Z,
                request: D
            })
        }, "userAgentMiddleware"),
        $N1 = TT((A) => {
            let B = A[0].split(h60).map((F) => F.replace(cJ4, i22)).join(h60),
                Q = A[1]?.replace(lJ4, i22),
                Z = B.indexOf(h60),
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
        AB2 = {
            name: "getUserAgentMiddleware",
            step: "build",
            priority: "low",
            tags: ["SET_USER_AGENT", "USER_AGENT"],
            override: !0
        },
        iJ4 = TT((A) => ({
            applyToStack: TT((B) => {
                B.add(e22(A), AB2)
            }, "applyToStack")
        }), "getUserAgentPlugin")
});