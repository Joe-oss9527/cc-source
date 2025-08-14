var $$2 = E((mL) => {
    var el4 = mL && mL.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            var D = Object.getOwnPropertyDescriptor(B, Q);
            if (!D || ("get" in D ? !B.__esModule : D.writable || D.configurable)) D = {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            };
            Object.defineProperty(A, Z, D)
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        Ap4 = mL && mL.__setModuleDefault || (Object.create ? function(A, B) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: B
            })
        } : function(A, B) {
            A.default = B
        }),
        Bp4 = mL && mL.__importStar || function() {
            var A = function(B) {
                return A = Object.getOwnPropertyNames || function(Q) {
                    var Z = [];
                    for (var D in Q)
                        if (Object.prototype.hasOwnProperty.call(Q, D)) Z[Z.length] = D;
                    return Z
                }, A(B)
            };
            return function(B) {
                if (B && B.__esModule) return B;
                var Q = {};
                if (B != null) {
                    for (var Z = A(B), D = 0; D < Z.length; D++)
                        if (Z[D] !== "default") el4(Q, B, Z[D])
                }
                return Ap4(Q, B), Q
            }
        }();
    Object.defineProperty(mL, "__esModule", {
        value: !0
    });
    mL.fromTemporaryCredentials = void 0;
    var Qp4 = CB(),
        U$2 = Z9(),
        Zp4 = "us-east-1",
        Dp4 = (A, B, Q) => {
            let Z;
            return async (D = {}) => {
                let {
                    callerClientConfig: G
                } = D, F = A.clientConfig?.profile ?? G?.profile, I = A.logger ?? G?.logger;
                I?.debug("@aws-sdk/credential-providers - fromTemporaryCredentials (STS)");
                let Y = {
                    ...A.params,
                    RoleSessionName: A.params.RoleSessionName ?? "aws-sdk-js-" + Date.now()
                };
                if (Y?.SerialNumber) {
                    if (!A.mfaCodeProvider) throw new U$2.CredentialsProviderError("Temporary credential requires multi-factor authentication, but no MFA code callback was provided.", {
                        tryNextLink: !1,
                        logger: I
                    });
                    Y.TokenCode = await A.mfaCodeProvider(Y?.SerialNumber)
                }
                let {
                    AssumeRoleCommand: W,
                    STSClient: J
                } = await Promise.resolve().then(() => Bp4(E$2()));
                if (!Z) {
                    let V = typeof B === "function" ? B() : void 0,
                        K = [A.masterCredentials, A.clientConfig?.credentials, void G?.credentials, G?.credentialDefaultProvider?.(), V],
                        C = "STS client default credentials";
                    if (K[0]) C = "options.masterCredentials";
                    else if (K[1]) C = "options.clientConfig.credentials";
                    else if (K[2]) throw C = "caller client's credentials", new Error("fromTemporaryCredentials recursion in callerClientConfig.credentials");
                    else if (K[3]) C = "caller client's credentialDefaultProvider";
                    else if (K[4]) C = "AWS SDK default credentials";
                    let H = [A.clientConfig?.region, G?.region, await Q?.({
                            profile: F
                        }), Zp4],
                        z = "default partition's default region";
                    if (H[0]) z = "options.clientConfig.region";
                    else if (H[1]) z = "caller client's region";
                    else if (H[2]) z = "file or env region";
                    let $ = [w$2(A.clientConfig?.requestHandler), w$2(G?.requestHandler)],
                        L = "STS default requestHandler";
                    if ($[0]) L = "options.clientConfig.requestHandler";
                    else if ($[1]) L = "caller client's requestHandler";
                    I?.debug?.(`@aws-sdk/credential-providers - fromTemporaryCredentials STS client init with ${z}=${await Qp4.normalizeProvider(JR1(H))()}, ${C}, ${L}.`), Z = new J({
                        ...A.clientConfig,
                        credentials: JR1(K),
                        logger: I,
                        profile: F,
                        region: JR1(H),
                        requestHandler: JR1($)
                    })
                }
                if (A.clientPlugins)
                    for (let V of A.clientPlugins) Z.middlewareStack.use(V);
                let {
                    Credentials: X
                } = await Z.send(new W(Y));
                if (!X || !X.AccessKeyId || !X.SecretAccessKey) throw new U$2.CredentialsProviderError(`Invalid response from STS.assumeRole call with role ${Y.RoleArn}`, {
                    logger: I
                });
                return {
                    accessKeyId: X.AccessKeyId,
                    secretAccessKey: X.SecretAccessKey,
                    sessionToken: X.SessionToken,
                    expiration: X.Expiration,
                    credentialScope: X.CredentialScope
                }
            }
        };
    mL.fromTemporaryCredentials = Dp4;
    var w$2 = (A) => {
            return A?.metadata?.handlerProtocol === "h2" ? void 0 : A
        },
        JR1 = (A) => {
            for (let B of A)
                if (B !== void 0) return B
        }
});