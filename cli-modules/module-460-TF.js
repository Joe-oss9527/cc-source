var TF = E((P05, Q3A) => {
    var {
        defineProperty: YH1,
        getOwnPropertyDescriptor: i1Q,
        getOwnPropertyNames: n1Q
    } = Object, a1Q = Object.prototype.hasOwnProperty, uG = (A, B) => YH1(A, "name", {
        value: B,
        configurable: !0
    }), s1Q = (A, B) => {
        for (var Q in B) YH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, r1Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of n1Q(B))
                if (!a1Q.call(A, D) && D !== Q) YH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = i1Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, o1Q = (A) => r1Q(YH1({}, "__esModule", {
        value: !0
    }), A), n5A = {};
    s1Q(n5A, {
        DEFAULT_MAX_RETRIES: () => o5A,
        DEFAULT_TIMEOUT: () => r5A,
        ENV_CMDS_AUTH_TOKEN: () => Ss1,
        ENV_CMDS_FULL_URI: () => FH1,
        ENV_CMDS_RELATIVE_URI: () => IH1,
        Endpoint: () => t5A,
        fromContainerMetadata: () => B0Q,
        fromInstanceMetadata: () => N0Q,
        getInstanceMetadataEndpoint: () => A3A,
        httpRequest: () => ep,
        providerConfigFromInit: () => js1
    });
    Q3A.exports = o1Q(n5A);
    var t1Q = W1("url"),
        LN = Z9(),
        e1Q = W1("buffer"),
        A0Q = W1("http");

    function ep(A) {
        return new Promise((B, Q) => {
            let Z = A0Q.request({
                method: "GET",
                ...A,
                hostname: A.hostname?.replace(/^\[(.+)\]$/, "$1")
            });
            Z.on("error", (D) => {
                Q(Object.assign(new LN.ProviderError("Unable to connect to instance metadata service"), D)), Z.destroy()
            }), Z.on("timeout", () => {
                Q(new LN.ProviderError("TimeoutError from instance metadata service")), Z.destroy()
            }), Z.on("response", (D) => {
                let {
                    statusCode: G = 400
                } = D;
                if (G < 200 || 300 <= G) Q(Object.assign(new LN.ProviderError("Error response received from instance metadata service"), {
                    statusCode: G
                })), Z.destroy();
                let F = [];
                D.on("data", (I) => {
                    F.push(I)
                }), D.on("end", () => {
                    B(e1Q.Buffer.concat(F)), Z.destroy()
                })
            }), Z.end()
        })
    }
    uG(ep, "httpRequest");
    var a5A = uG((A) => Boolean(A) && typeof A === "object" && typeof A.AccessKeyId === "string" && typeof A.SecretAccessKey === "string" && typeof A.Token === "string" && typeof A.Expiration === "string", "isImdsCredentials"),
        s5A = uG((A) => ({
            accessKeyId: A.AccessKeyId,
            secretAccessKey: A.SecretAccessKey,
            sessionToken: A.Token,
            expiration: new Date(A.Expiration),
            ...A.AccountId && {
                accountId: A.AccountId
            }
        }), "fromImdsCredentials"),
        r5A = 1000,
        o5A = 0,
        js1 = uG(({
            maxRetries: A = o5A,
            timeout: B = r5A
        }) => ({
            maxRetries: A,
            timeout: B
        }), "providerConfigFromInit"),
        Ps1 = uG((A, B) => {
            let Q = A();
            for (let Z = 0; Z < B; Z++) Q = Q.catch(A);
            return Q
        }, "retry"),
        FH1 = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        IH1 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        Ss1 = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        B0Q = uG((A = {}) => {
            let {
                timeout: B,
                maxRetries: Q
            } = js1(A);
            return () => Ps1(async () => {
                let Z = await F0Q({
                        logger: A.logger
                    }),
                    D = JSON.parse(await Q0Q(B, Z));
                if (!a5A(D)) throw new LN.CredentialsProviderError("Invalid response received from instance metadata service.", {
                    logger: A.logger
                });
                return s5A(D)
            }, Q)
        }, "fromContainerMetadata"),
        Q0Q = uG(async (A, B) => {
            if (process.env[Ss1]) B.headers = {
                ...B.headers,
                Authorization: process.env[Ss1]
            };
            return (await ep({
                ...B,
                timeout: A
            })).toString()
        }, "requestFromEcsImds"),
        Z0Q = "169.254.170.2",
        D0Q = {
            localhost: !0,
            "127.0.0.1": !0
        },
        G0Q = {
            "http:": !0,
            "https:": !0
        },
        F0Q = uG(async ({
            logger: A
        }) => {
            if (process.env[IH1]) return {
                hostname: Z0Q,
                path: process.env[IH1]
            };
            if (process.env[FH1]) {
                let B = t1Q.parse(process.env[FH1]);
                if (!B.hostname || !(B.hostname in D0Q)) throw new LN.CredentialsProviderError(`${B.hostname} is not a valid container metadata service hostname`, {
                    tryNextLink: !1,
                    logger: A
                });
                if (!B.protocol || !(B.protocol in G0Q)) throw new LN.CredentialsProviderError(`${B.protocol} is not a valid container metadata service protocol`, {
                    tryNextLink: !1,
                    logger: A
                });
                return {
                    ...B,
                    port: B.port ? parseInt(B.port, 10) : void 0
                }
            }
            throw new LN.CredentialsProviderError(`The container metadata credential provider cannot be used unless the ${IH1} or ${FH1} environment variable is set`, {
                tryNextLink: !1,
                logger: A
            })
        }, "getCmdsUri"),
        I0Q = class A extends LN.CredentialsProviderError {
            constructor(B, Q = !0) {
                super(B, Q);
                this.tryNextLink = Q, this.name = "InstanceMetadataV1FallbackError", Object.setPrototypeOf(this, A.prototype)
            }
            static {
                uG(this, "InstanceMetadataV1FallbackError")
            }
        },
        ys1 = FZ(),
        Y0Q = VD(),
        t5A = ((A) => {
            return A.IPv4 = "http://169.254.169.254", A.IPv6 = "http://[fd00:ec2::254]", A
        })(t5A || {}),
        W0Q = "AWS_EC2_METADATA_SERVICE_ENDPOINT",
        J0Q = "ec2_metadata_service_endpoint",
        X0Q = {
            environmentVariableSelector: (A) => A[W0Q],
            configFileSelector: (A) => A[J0Q],
            default: void 0
        },
        e5A = ((A) => {
            return A.IPv4 = "IPv4", A.IPv6 = "IPv6", A
        })(e5A || {}),
        V0Q = "AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE",
        K0Q = "ec2_metadata_service_endpoint_mode",
        C0Q = {
            environmentVariableSelector: (A) => A[V0Q],
            configFileSelector: (A) => A[K0Q],
            default: "IPv4"
        },
        A3A = uG(async () => Y0Q.parseUrl(await H0Q() || await z0Q()), "getInstanceMetadataEndpoint"),
        H0Q = uG(async () => ys1.loadConfig(X0Q)(), "getFromEndpointConfig"),
        z0Q = uG(async () => {
            let A = await ys1.loadConfig(C0Q)();
            switch (A) {
                case "IPv4":
                    return "http://169.254.169.254";
                case "IPv6":
                    return "http://[fd00:ec2::254]";
                default:
                    throw new Error(`Unsupported endpoint mode: ${A}. Select from ${Object.values(e5A)}`)
            }
        }, "getFromEndpointModeConfig"),
        E0Q = 300,
        U0Q = 300,
        w0Q = "https://docs.aws.amazon.com/sdkref/latest/guide/feature-static-credentials.html",
        l5A = uG((A, B) => {
            let Q = E0Q + Math.floor(Math.random() * U0Q),
                Z = new Date(Date.now() + Q * 1000);
            B.warn(`Attempting credential expiration extension due to a credential service availability issue. A refresh of these credentials will be attempted after ${new Date(Z)}.
For more information, please visit: ` + w0Q);
            let D = A.originalExpiration ?? A.expiration;
            return {
                ...A,
                ...D ? {
                    originalExpiration: D
                } : {},
                expiration: Z
            }
        }, "getExtendedInstanceMetadataCredentials"),
        $0Q = uG((A, B = {}) => {
            let Q = B?.logger || console,
                Z;
            return async () => {
                let D;
                try {
                    if (D = await A(), D.expiration && D.expiration.getTime() < Date.now()) D = l5A(D, Q)
                } catch (G) {
                    if (Z) Q.warn("Credential renew failed: ", G), D = l5A(Z, Q);
                    else throw G
                }
                return Z = D, D
            }
        }, "staticStabilityProvider"),
        B3A = "/latest/meta-data/iam/security-credentials/",
        q0Q = "/latest/api/token",
        Ts1 = "AWS_EC2_METADATA_V1_DISABLED",
        p5A = "ec2_metadata_v1_disabled",
        i5A = "x-aws-ec2-metadata-token",
        N0Q = uG((A = {}) => $0Q(L0Q(A), {
            logger: A.logger
        }), "fromInstanceMetadata"),
        L0Q = uG((A = {}) => {
            let B = !1,
                {
                    logger: Q,
                    profile: Z
                } = A,
                {
                    timeout: D,
                    maxRetries: G
                } = js1(A),
                F = uG(async (I, Y) => {
                    if (B || Y.headers?.[i5A] == null) {
                        let X = !1,
                            V = !1,
                            K = await ys1.loadConfig({
                                environmentVariableSelector: (C) => {
                                    let H = C[Ts1];
                                    if (V = !!H && H !== "false", H === void 0) throw new LN.CredentialsProviderError(`${Ts1} not set in env, checking config file next.`, {
                                        logger: A.logger
                                    });
                                    return V
                                },
                                configFileSelector: (C) => {
                                    let H = C[p5A];
                                    return X = !!H && H !== "false", X
                                },
                                default: !1
                            }, {
                                profile: Z
                            })();
                        if (A.ec2MetadataV1Disabled || K) {
                            let C = [];
                            if (A.ec2MetadataV1Disabled) C.push("credential provider initialization (runtime option ec2MetadataV1Disabled)");
                            if (X) C.push(`config file profile (${p5A})`);
                            if (V) C.push(`process environment variable (${Ts1})`);
                            throw new I0Q(`AWS EC2 Metadata v1 fallback has been blocked by AWS SDK configuration in the following: [${C.join(", ")}].`)
                        }
                    }
                    let J = (await Ps1(async () => {
                        let X;
                        try {
                            X = await R0Q(Y)
                        } catch (V) {
                            if (V.statusCode === 401) B = !1;
                            throw V
                        }
                        return X
                    }, I)).trim();
                    return Ps1(async () => {
                        let X;
                        try {
                            X = await O0Q(J, Y, A)
                        } catch (V) {
                            if (V.statusCode === 401) B = !1;
                            throw V
                        }
                        return X
                    }, I)
                }, "getCredentials");
            return async () => {
                let I = await A3A();
                if (B) return Q?.debug("AWS SDK Instance Metadata", "using v1 fallback (no token fetch)"), F(G, {
                    ...I,
                    timeout: D
                });
                else {
                    let Y;
                    try {
                        Y = (await M0Q({
                            ...I,
                            timeout: D
                        })).toString()
                    } catch (W) {
                        if (W?.statusCode === 400) throw Object.assign(W, {
                            message: "EC2 Metadata token request returned error"
                        });
                        else if (W.message === "TimeoutError" || [403, 404, 405].includes(W.statusCode)) B = !0;
                        return Q?.debug("AWS SDK Instance Metadata", "using v1 fallback (initial)"), F(G, {
                            ...I,
                            timeout: D
                        })
                    }
                    return F(G, {
                        ...I,
                        headers: {
                            [i5A]: Y
                        },
                        timeout: D
                    })
                }
            }
        }, "getInstanceMetadataProvider"),
        M0Q = uG(async (A) => ep({
            ...A,
            path: q0Q,
            method: "PUT",
            headers: {
                "x-aws-ec2-metadata-token-ttl-seconds": "21600"
            }
        }), "getMetadataToken"),
        R0Q = uG(async (A) => (await ep({
            ...A,
            path: B3A
        })).toString(), "getProfile"),
        O0Q = uG(async (A, B, Q) => {
            let Z = JSON.parse((await ep({
                ...B,
                path: B3A + A
            })).toString());
            if (!a5A(Z)) throw new LN.CredentialsProviderError("Invalid response received from instance metadata service.", {
                logger: Q.logger
            });
            return s5A(Z)
        }, "getCredentialsFromProfile")
});