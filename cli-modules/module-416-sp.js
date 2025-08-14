var sp = E((N15, G4A) => {
    var {
        defineProperty: kC1,
        getOwnPropertyDescriptor: Ja9,
        getOwnPropertyNames: Xa9
    } = Object, Va9 = Object.prototype.hasOwnProperty, yO = (A, B) => kC1(A, "name", {
        value: B,
        configurable: !0
    }), Ka9 = (A, B) => {
        for (var Q in B) kC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ca9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Xa9(B))
                if (!Va9.call(A, D) && D !== Q) kC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ja9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ha9 = (A) => Ca9(kC1({}, "__esModule", {
        value: !0
    }), A), oQA = {};
    Ka9(oQA, {
        DEFAULT_UA_APP_ID: () => tQA,
        getUserAgentMiddlewareOptions: () => D4A,
        getUserAgentPlugin: () => La9,
        resolveUserAgentConfig: () => A4A,
        userAgentMiddleware: () => Z4A
    });
    G4A.exports = Ha9(oQA);
    var za9 = CB(),
        tQA = void 0;

    function eQA(A) {
        if (A === void 0) return !0;
        return typeof A === "string" && A.length <= 50
    }
    yO(eQA, "isValidUserAgentAppId");

    function A4A(A) {
        let B = za9.normalizeProvider(A.userAgentAppId ?? tQA),
            {
                customUserAgent: Q
            } = A;
        return Object.assign(A, {
            customUserAgent: typeof Q === "string" ? [
                [Q]
            ] : Q,
            userAgentAppId: yO(async () => {
                let Z = await B();
                if (!eQA(Z)) {
                    let D = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console : A.logger;
                    if (typeof Z !== "string") D?.warn("userAgentAppId must be a string or undefined.");
                    else if (Z.length > 50) D?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.")
                }
                return Z
            }, "userAgentAppId")
        })
    }
    yO(A4A, "resolveUserAgentConfig");
    var Ea9 = cp(),
        Ua9 = VV(),
        NN = YI(),
        wa9 = /\d{12}\.ddb/;
    async function B4A(A, B, Q) {
        if (Q.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor") NN.setFeature(A, "PROTOCOL_RPC_V2_CBOR", "M");
        if (typeof B.retryStrategy === "function") {
            let G = await B.retryStrategy();
            if (typeof G.acquireInitialRetryToken === "function")
                if (G.constructor?.name?.includes("Adaptive")) NN.setFeature(A, "RETRY_MODE_ADAPTIVE", "F");
                else NN.setFeature(A, "RETRY_MODE_STANDARD", "E");
            else NN.setFeature(A, "RETRY_MODE_LEGACY", "D")
        }
        if (typeof B.accountIdEndpointMode === "function") {
            let G = A.endpointV2;
            if (String(G?.url?.hostname).match(wa9)) NN.setFeature(A, "ACCOUNT_ID_ENDPOINT", "O");
            switch (await B.accountIdEndpointMode?.()) {
                case "disabled":
                    NN.setFeature(A, "ACCOUNT_ID_MODE_DISABLED", "Q");
                    break;
                case "preferred":
                    NN.setFeature(A, "ACCOUNT_ID_MODE_PREFERRED", "P");
                    break;
                case "required":
                    NN.setFeature(A, "ACCOUNT_ID_MODE_REQUIRED", "R");
                    break
            }
        }
        let D = A.__smithy_context?.selectedHttpAuthScheme?.identity;
        if (D?.$source) {
            let G = D;
            if (G.accountId) NN.setFeature(A, "RESOLVED_ACCOUNT_ID", "T");
            for (let [F, I] of Object.entries(G.$source ?? {})) NN.setFeature(A, F, I)
        }
    }
    yO(B4A, "checkFeatures");
    var aQA = "user-agent",
        da1 = "x-amz-user-agent",
        sQA = " ",
        ca1 = "/",
        $a9 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w]/g,
        qa9 = /[^\!\$\%\&\'\*\+\-\.\^\_\`\|\~\d\w\#]/g,
        rQA = "-",
        Na9 = 1024;

    function Q4A(A) {
        let B = "";
        for (let Q in A) {
            let Z = A[Q];
            if (B.length + Z.length + 1 <= Na9) {
                if (B.length) B += "," + Z;
                else B += Z;
                continue
            }
            break
        }
        return B
    }
    yO(Q4A, "encodeFeatures");
    var Z4A = yO((A) => (B, Q) => async (Z) => {
            let {
                request: D
            } = Z;
            if (!Ua9.HttpRequest.isInstance(D)) return B(Z);
            let {
                headers: G
            } = D, F = Q?.userAgent?.map(yC1) || [], I = (await A.defaultUserAgentProvider()).map(yC1);
            await B4A(Q, A, Z);
            let Y = Q;
            I.push(`m/${Q4A(Object.assign({},Q.__smithy_context?.features,Y.__aws_sdk_context?.features))}`);
            let W = A?.customUserAgent?.map(yC1) || [],
                J = await A.userAgentAppId();
            if (J) I.push(yC1([`app/${J}`]));
            let X = Ea9.getUserAgentPrefix(),
                V = (X ? [X] : []).concat([...I, ...F, ...W]).join(sQA),
                K = [...I.filter((C) => C.startsWith("aws-sdk-")), ...W].join(sQA);
            if (A.runtime !== "browser") {
                if (K) G[da1] = G[da1] ? `${G[aQA]} ${K}` : K;
                G[aQA] = V
            } else G[da1] = V;
            return B({
                ...Z,
                request: D
            })
        }, "userAgentMiddleware"),
        yC1 = yO((A) => {
            let B = A[0].split(ca1).map((F) => F.replace($a9, rQA)).join(ca1),
                Q = A[1]?.replace(qa9, rQA),
                Z = B.indexOf(ca1),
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
        D4A = {
            name: "getUserAgentMiddleware",
            step: "build",
            priority: "low",
            tags: ["SET_USER_AGENT", "USER_AGENT"],
            override: !0
        },
        La9 = yO((A) => ({
            applyToStack: yO((B) => {
                B.add(Z4A(A), D4A)
            }, "applyToStack")
        }), "getUserAgentPlugin")
});