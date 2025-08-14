var S91 = E((b05, R3A) => {
    var {
        defineProperty: XH1,
        getOwnPropertyDescriptor: YAQ,
        getOwnPropertyNames: WAQ
    } = Object, JAQ = Object.prototype.hasOwnProperty, JH1 = (A, B) => XH1(A, "name", {
        value: B,
        configurable: !0
    }), XAQ = (A, B) => {
        for (var Q in B) XH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, VAQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of WAQ(B))
                if (!JAQ.call(A, D) && D !== Q) XH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = YAQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, KAQ = (A) => VAQ(XH1({}, "__esModule", {
        value: !0
    }), A), $3A = {};
    XAQ($3A, {
        NODE_APP_ID_CONFIG_OPTIONS: () => UAQ,
        UA_APP_ID_ENV_NAME: () => L3A,
        UA_APP_ID_INI_NAME: () => M3A,
        createDefaultUserAgentProvider: () => N3A,
        crtAvailability: () => q3A,
        defaultUserAgent: () => HAQ
    });
    R3A.exports = KAQ($3A);
    var w3A = W1("os"),
        fs1 = W1("process"),
        q3A = {
            isCrtAvailable: !1
        },
        CAQ = JH1(() => {
            if (q3A.isCrtAvailable) return ["md/crt-avail"];
            return null
        }, "isCrtAvailable"),
        N3A = JH1(({
            serviceId: A,
            clientVersion: B
        }) => {
            return async (Q) => {
                let Z = [
                        ["aws-sdk-js", B],
                        ["ua", "2.1"],
                        [`os/${w3A.platform()}`, w3A.release()],
                        ["lang/js"],
                        ["md/nodejs", `${fs1.versions.node}`]
                    ],
                    D = CAQ();
                if (D) Z.push(D);
                if (A) Z.push([`api/${A}`, B]);
                if (fs1.env.AWS_EXECUTION_ENV) Z.push([`exec-env/${fs1.env.AWS_EXECUTION_ENV}`]);
                let G = await Q?.userAgentAppId?.();
                return G ? [...Z, [`app/${G}`]] : [...Z]
            }
        }, "createDefaultUserAgentProvider"),
        HAQ = N3A,
        zAQ = sp(),
        L3A = "AWS_SDK_UA_APP_ID",
        M3A = "sdk_ua_app_id",
        EAQ = "sdk-ua-app-id",
        UAQ = {
            environmentVariableSelector: JH1((A) => A[L3A], "environmentVariableSelector"),
            configFileSelector: JH1((A) => A[M3A] ?? A[EAQ], "configFileSelector"),
            default: zAQ.DEFAULT_UA_APP_ID
        }
});
var mG = E((f05, S3A) => {
    var {
        defineProperty: VH1,
        getOwnPropertyDescriptor: wAQ,
        getOwnPropertyNames: $AQ
    } = Object, qAQ = Object.prototype.hasOwnProperty, T3A = (A, B) => VH1(A, "name", {
        value: B,
        configurable: !0
    }), NAQ = (A, B) => {
        for (var Q in B) VH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, LAQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $AQ(B))
                if (!qAQ.call(A, D) && D !== Q) VH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wAQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, MAQ = (A) => LAQ(VH1({}, "__esModule", {
        value: !0
    }), A), P3A = {};
    NAQ(P3A, {
        Hash: () => TAQ
    });
    S3A.exports = MAQ(P3A);
    var hs1 = DZ(),
        RAQ = nB(),
        OAQ = W1("buffer"),
        O3A = W1("crypto"),
        TAQ = class {
            static {
                T3A(this, "Hash")
            }
            constructor(A, B) {
                this.algorithmIdentifier = A, this.secret = B, this.reset()
            }
            update(A, B) {
                this.hash.update(RAQ.toUint8Array(gs1(A, B)))
            }
            digest() {
                return Promise.resolve(this.hash.digest())
            }
            reset() {
                this.hash = this.secret ? O3A.createHmac(this.algorithmIdentifier, gs1(this.secret)) : O3A.createHash(this.algorithmIdentifier)
            }
        };

    function gs1(A, B) {
        if (OAQ.Buffer.isBuffer(A)) return A;
        if (typeof A === "string") return hs1.fromString(A, B);
        if (ArrayBuffer.isView(A)) return hs1.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength);
        return hs1.fromArrayBuffer(A)
    }
    T3A(gs1, "castSourceData")
});
var dG = E((g05, k3A) => {
    var {
        defineProperty: KH1,
        getOwnPropertyDescriptor: PAQ,
        getOwnPropertyNames: SAQ
    } = Object, jAQ = Object.prototype.hasOwnProperty, yAQ = (A, B) => KH1(A, "name", {
        value: B,
        configurable: !0
    }), kAQ = (A, B) => {
        for (var Q in B) KH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, _AQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of SAQ(B))
                if (!jAQ.call(A, D) && D !== Q) KH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = PAQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, xAQ = (A) => _AQ(KH1({}, "__esModule", {
        value: !0
    }), A), y3A = {};
    kAQ(y3A, {
        calculateBodyLength: () => vAQ
    });
    k3A.exports = xAQ(y3A);
    var j3A = W1("fs"),
        vAQ = yAQ((A) => {
            if (!A) return 0;
            if (typeof A === "string") return Buffer.byteLength(A);
            else if (typeof A.byteLength === "number") return A.byteLength;
            else if (typeof A.size === "number") return A.size;
            else if (typeof A.start === "number" && typeof A.end === "number") return A.end + 1 - A.start;
            else if (typeof A.path === "string" || Buffer.isBuffer(A.path)) return j3A.lstatSync(A.path).size;
            else if (typeof A.fd === "number") return j3A.fstatSync(A.fd).size;
            throw new Error(`Body Length computation failed for ${A}`)
        }, "calculateBodyLength")
});
var s3A = E((n3A) => {
    Object.defineProperty(n3A, "__esModule", {
        value: !0
    });
    n3A.ruleSet = void 0;
    var c3A = "required",
        Zz = "fn",
        Dz = "argv",
        Qi = "ref",
        _3A = !0,
        x3A = "isSet",
        j91 = "booleanEquals",
        Ai = "error",
        Bi = "endpoint",
        _O = "tree",
        us1 = "PartitionResult",
        ms1 = "getAttr",
        v3A = {
            [c3A]: !1,
            type: "String"
        },
        b3A = {
            [c3A]: !0,
            default: !1,
            type: "Boolean"
        },
        f3A = {
            [Qi]: "Endpoint"
        },
        l3A = {
            [Zz]: j91,
            [Dz]: [{
                [Qi]: "UseFIPS"
            }, !0]
        },
        p3A = {
            [Zz]: j91,
            [Dz]: [{
                [Qi]: "UseDualStack"
            }, !0]
        },
        Qz = {},
        h3A = {
            [Zz]: ms1,
            [Dz]: [{
                [Qi]: us1
            }, "supportsFIPS"]
        },
        i3A = {
            [Qi]: us1
        },
        g3A = {
            [Zz]: j91,
            [Dz]: [!0, {
                [Zz]: ms1,
                [Dz]: [i3A, "supportsDualStack"]
            }]
        },
        u3A = [l3A],
        m3A = [p3A],
        d3A = [{
            [Qi]: "Region"
        }],
        bAQ = {
            version: "1.0",
            parameters: {
                Region: v3A,
                UseDualStack: b3A,
                UseFIPS: b3A,
                Endpoint: v3A
            },
            rules: [{
                conditions: [{
                    [Zz]: x3A,
                    [Dz]: [f3A]
                }],
                rules: [{
                    conditions: u3A,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Ai
                }, {
                    conditions: m3A,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: Ai
                }, {
                    endpoint: {
                        url: f3A,
                        properties: Qz,
                        headers: Qz
                    },
                    type: Bi
                }],
                type: _O
            }, {
                conditions: [{
                    [Zz]: x3A,
                    [Dz]: d3A
                }],
                rules: [{
                    conditions: [{
                        [Zz]: "aws.partition",
                        [Dz]: d3A,
                        assign: us1
                    }],
                    rules: [{
                        conditions: [l3A, p3A],
                        rules: [{
                            conditions: [{
                                [Zz]: j91,
                                [Dz]: [_3A, h3A]
                            }, g3A],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Qz,
                                    headers: Qz
                                },
                                type: Bi
                            }],
                            type: _O
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: Ai
                        }],
                        type: _O
                    }, {
                        conditions: u3A,
                        rules: [{
                            conditions: [{
                                [Zz]: j91,
                                [Dz]: [h3A, _3A]
                            }],
                            rules: [{
                                conditions: [{
                                    [Zz]: "stringEquals",
                                    [Dz]: [{
                                        [Zz]: ms1,
                                        [Dz]: [i3A, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://portal.sso.{Region}.amazonaws.com",
                                    properties: Qz,
                                    headers: Qz
                                },
                                type: Bi
                            }, {
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: Qz,
                                    headers: Qz
                                },
                                type: Bi
                            }],
                            type: _O
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: Ai
                        }],
                        type: _O
                    }, {
                        conditions: m3A,
                        rules: [{
                            conditions: [g3A],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Qz,
                                    headers: Qz
                                },
                                type: Bi
                            }],
                            type: _O
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: Ai
                        }],
                        type: _O
                    }, {
                        endpoint: {
                            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
                            properties: Qz,
                            headers: Qz
                        },
                        type: Bi
                    }],
                    type: _O
                }],
                type: _O
            }, {
                error: "Invalid Configuration: Missing Region",
                type: Ai
            }]
        };
    n3A.ruleSet = bAQ
});
var t3A = E((r3A) => {
    Object.defineProperty(r3A, "__esModule", {
        value: !0
    });
    r3A.defaultEndpointResolver = void 0;
    var fAQ = cp(),
        ds1 = O7(),
        hAQ = s3A(),
        gAQ = new ds1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        uAQ = (A, B = {}) => {
            return gAQ.get(A, () => ds1.resolveEndpoint(hAQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    r3A.defaultEndpointResolver = uAQ;
    ds1.customEndpointFunctions.aws = fAQ.awsEndpointFunctions
});
var Z7A = E((B7A) => {
    Object.defineProperty(B7A, "__esModule", {
        value: !0
    });
    B7A.getRuntimeConfig = void 0;
    var mAQ = YI(),
        dAQ = CB(),
        cAQ = C6(),
        lAQ = VD(),
        e3A = qy(),
        A7A = nB(),
        pAQ = bs1(),
        iAQ = t3A(),
        nAQ = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? e3A.fromBase64,
                base64Encoder: A?.base64Encoder ?? e3A.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? iAQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? pAQ.defaultSSOHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new mAQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new dAQ.NoAuthSigner
                }],
                logger: A?.logger ?? new cAQ.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO",
                urlParser: A?.urlParser ?? lAQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? A7A.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? A7A.toUtf8
            }
        };
    B7A.getRuntimeConfig = nAQ
});
var cG = E((c05, W7A) => {
    var {
        create: aAQ,
        defineProperty: y91,
        getOwnPropertyDescriptor: sAQ,
        getOwnPropertyNames: rAQ,
        getPrototypeOf: oAQ
    } = Object, tAQ = Object.prototype.hasOwnProperty, cs1 = (A, B) => y91(A, "name", {
        value: B,
        configurable: !0
    }), eAQ = (A, B) => {
        for (var Q in B) y91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, I7A = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of rAQ(B))
                if (!tAQ.call(A, D) && D !== Q) y91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = sAQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, A2Q = (A, B, Q) => (Q = A != null ? aAQ(oAQ(A)) : {}, I7A(B || !A || !A.__esModule ? y91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), B2Q = (A) => I7A(y91({}, "__esModule", {
        value: !0
    }), A), Y7A = {};
    eAQ(Y7A, {
        resolveDefaultsModeConfig: () => X2Q
    });
    W7A.exports = B2Q(Y7A);
    var Q2Q = H4(),
        D7A = FZ(),
        Z2Q = Z9(),
        D2Q = "AWS_EXECUTION_ENV",
        G7A = "AWS_REGION",
        F7A = "AWS_DEFAULT_REGION",
        G2Q = "AWS_EC2_METADATA_DISABLED",
        F2Q = ["in-region", "cross-region", "mobile", "standard", "legacy"],
        I2Q = "/latest/meta-data/placement/region",
        Y2Q = "AWS_DEFAULTS_MODE",
        W2Q = "defaults_mode",
        J2Q = {
            environmentVariableSelector: (A) => {
                return A[Y2Q]
            },
            configFileSelector: (A) => {
                return A[W2Q]
            },
            default: "legacy"
        },
        X2Q = cs1(({
            region: A = D7A.loadConfig(Q2Q.NODE_REGION_CONFIG_OPTIONS),
            defaultsMode: B = D7A.loadConfig(J2Q)
        } = {}) => Z2Q.memoize(async () => {
            let Q = typeof B === "function" ? await B() : B;
            switch (Q?.toLowerCase()) {
                case "auto":
                    return V2Q(A);
                case "in-region":
                case "cross-region":
                case "mobile":
                case "standard":
                case "legacy":
                    return Promise.resolve(Q?.toLocaleLowerCase());
                case void 0:
                    return Promise.resolve("legacy");
                default:
                    throw new Error(`Invalid parameter for "defaultsMode", expect ${F2Q.join(", ")}, got ${Q}`)
            }
        }), "resolveDefaultsModeConfig"),
        V2Q = cs1(async (A) => {
            if (A) {
                let B = typeof A === "function" ? await A() : A,
                    Q = await K2Q();
                if (!Q) return "standard";
                if (B === Q) return "in-region";
                else return "cross-region"
            }
            return "standard"
        }, "resolveNodeDefaultsModeAuto"),
        K2Q = cs1(async () => {
            if (process.env[D2Q] && (process.env[G7A] || process.env[F7A])) return process.env[G7A] ?? process.env[F7A];
            if (!process.env[G2Q]) try {
                let {
                    getInstanceMetadataEndpoint: A,
                    httpRequest: B
                } = await Promise.resolve().then(() => A2Q(TF())), Q = await A();
                return (await B({
                    ...Q,
                    path: I2Q
                })).toString()
            } catch (A) {}
        }, "inferPhysicalRegion")
});
var z7A = E((C7A) => {
    Object.defineProperty(C7A, "__esModule", {
        value: !0
    });
    C7A.getRuntimeConfig = void 0;
    var C2Q = Eh(),
        H2Q = C2Q.__importDefault(U3A()),
        J7A = YI(),
        X7A = S91(),
        CH1 = H4(),
        z2Q = mG(),
        V7A = h4(),
        Oh = FZ(),
        K7A = _3(),
        E2Q = dG(),
        U2Q = aD(),
        w2Q = Z7A(),
        $2Q = C6(),
        q2Q = cG(),
        N2Q = C6(),
        L2Q = (A) => {
            N2Q.emitWarningIfUnsupportedVersion(process.version);
            let B = q2Q.resolveDefaultsModeConfig(A),
                Q = () => B().then($2Q.loadConfigsForDefaultMode),
                Z = w2Q.getRuntimeConfig(A);
            J7A.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Oh.loadConfig(J7A.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? E2Q.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? X7A.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: H2Q.default.version
                }),
                maxAttempts: A?.maxAttempts ?? Oh.loadConfig(V7A.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Oh.loadConfig(CH1.NODE_REGION_CONFIG_OPTIONS, {
                    ...CH1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: K7A.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Oh.loadConfig({
                    ...V7A.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || U2Q.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? z2Q.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? K7A.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Oh.loadConfig(CH1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Oh.loadConfig(CH1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Oh.loadConfig(X7A.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    C7A.getRuntimeConfig = L2Q
});
var k91 = E((p05, N7A) => {
    var {
        defineProperty: HH1,
        getOwnPropertyDescriptor: M2Q,
        getOwnPropertyNames: R2Q
    } = Object, O2Q = Object.prototype.hasOwnProperty, MN = (A, B) => HH1(A, "name", {
        value: B,
        configurable: !0
    }), T2Q = (A, B) => {
        for (var Q in B) HH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, P2Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of R2Q(B))
                if (!O2Q.call(A, D) && D !== Q) HH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = M2Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, S2Q = (A) => P2Q(HH1({}, "__esModule", {
        value: !0
    }), A), U7A = {};
    T2Q(U7A, {
        NODE_REGION_CONFIG_FILE_OPTIONS: () => _2Q,
        NODE_REGION_CONFIG_OPTIONS: () => k2Q,
        REGION_ENV_NAME: () => w7A,
        REGION_INI_NAME: () => $7A,
        getAwsRegionExtensionConfiguration: () => j2Q,
        resolveAwsRegionExtensionConfiguration: () => y2Q,
        resolveRegionConfig: () => x2Q
    });
    N7A.exports = S2Q(U7A);
    var j2Q = MN((A) => {
            return {
                setRegion(B) {
                    A.region = B
                },
                region() {
                    return A.region
                }
            }
        }, "getAwsRegionExtensionConfiguration"),
        y2Q = MN((A) => {
            return {
                region: A.region()
            }
        }, "resolveAwsRegionExtensionConfiguration"),
        w7A = "AWS_REGION",
        $7A = "region",
        k2Q = {
            environmentVariableSelector: MN((A) => A[w7A], "environmentVariableSelector"),
            configFileSelector: MN((A) => A[$7A], "configFileSelector"),
            default: MN(() => {
                throw new Error("Region is missing")
            }, "default")
        },
        _2Q = {
            preferredFile: "credentials"
        },
        q7A = MN((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        E7A = MN((A) => q7A(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        x2Q = MN((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: MN(async () => {
                    if (typeof B === "string") return E7A(B);
                    let Z = await B();
                    return E7A(Z)
                }, "region"),
                useFipsEndpoint: MN(async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if (q7A(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }, "useFipsEndpoint")
            })
        }, "resolveRegionConfig")
});
var r7A = E((i05, s7A) => {
    var {
        defineProperty: zH1,
        getOwnPropertyDescriptor: v2Q,
        getOwnPropertyNames: b2Q
    } = Object, f2Q = Object.prototype.hasOwnProperty, S6 = (A, B) => zH1(A, "name", {
        value: B,
        configurable: !0
    }), h2Q = (A, B) => {
        for (var Q in B) zH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, g2Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of b2Q(B))
                if (!f2Q.call(A, D) && D !== Q) zH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = v2Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, u2Q = (A) => g2Q(zH1({}, "__esModule", {
        value: !0
    }), A), S7A = {};
    h2Q(S7A, {
        GetRoleCredentialsCommand: () => i7A,
        GetRoleCredentialsRequestFilterSensitiveLog: () => x7A,
        GetRoleCredentialsResponseFilterSensitiveLog: () => b7A,
        InvalidRequestException: () => j7A,
        ListAccountRolesCommand: () => ls1,
        ListAccountRolesRequestFilterSensitiveLog: () => f7A,
        ListAccountsCommand: () => ps1,
        ListAccountsRequestFilterSensitiveLog: () => h7A,
        LogoutCommand: () => n7A,
        LogoutRequestFilterSensitiveLog: () => g7A,
        ResourceNotFoundException: () => y7A,
        RoleCredentialsFilterSensitiveLog: () => v7A,
        SSO: () => a7A,
        SSOClient: () => UH1,
        SSOServiceException: () => Zi,
        TooManyRequestsException: () => k7A,
        UnauthorizedException: () => _7A,
        __Client: () => TB.Client,
        paginateListAccountRoles: () => VBQ,
        paginateListAccounts: () => KBQ
    });
    s7A.exports = u2Q(S7A);
    var L7A = A91(),
        m2Q = B91(),
        d2Q = Q91(),
        M7A = sp(),
        c2Q = H4(),
        xO = CB(),
        l2Q = hG(),
        x91 = P6(),
        R7A = h4(),
        O7A = bs1(),
        p2Q = S6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "awsssoportal"
            })
        }, "resolveClientEndpointParameters"),
        EH1 = {
            UseFIPS: {
                type: "builtInParams",
                name: "useFipsEndpoint"
            },
            Endpoint: {
                type: "builtInParams",
                name: "endpoint"
            },
            Region: {
                type: "builtInParams",
                name: "region"
            },
            UseDualStack: {
                type: "builtInParams",
                name: "useDualstackEndpoint"
            }
        },
        i2Q = z7A(),
        T7A = k91(),
        P7A = VV(),
        TB = C6(),
        n2Q = S6((A) => {
            let {
                httpAuthSchemes: B,
                httpAuthSchemeProvider: Q,
                credentials: Z
            } = A;
            return {
                setHttpAuthScheme(D) {
                    let G = B.findIndex((F) => F.schemeId === D.schemeId);
                    if (G === -1) B.push(D);
                    else B.splice(G, 1, D)
                },
                httpAuthSchemes() {
                    return B
                },
                setHttpAuthSchemeProvider(D) {
                    Q = D
                },
                httpAuthSchemeProvider() {
                    return Q
                },
                setCredentials(D) {
                    Z = D
                },
                credentials() {
                    return Z
                }
            }
        }, "getHttpAuthExtensionConfiguration"),
        a2Q = S6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        s2Q = S6((A, B) => {
            let Q = Object.assign(T7A.getAwsRegionExtensionConfiguration(A), TB.getDefaultExtensionConfiguration(A), P7A.getHttpHandlerExtensionConfiguration(A), n2Q(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, T7A.resolveAwsRegionExtensionConfiguration(Q), TB.resolveDefaultRuntimeConfig(Q), P7A.resolveHttpHandlerRuntimeConfig(Q), a2Q(Q))
        }, "resolveRuntimeExtensions"),
        UH1 = class extends TB.Client {
            static {
                S6(this, "SSOClient")
            }
            config;
            constructor(...[A]) {
                let B = i2Q.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = p2Q(B),
                    Z = M7A.resolveUserAgentConfig(Q),
                    D = R7A.resolveRetryConfig(Z),
                    G = c2Q.resolveRegionConfig(D),
                    F = L7A.resolveHostHeaderConfig(G),
                    I = x91.resolveEndpointConfig(F),
                    Y = O7A.resolveHttpAuthSchemeConfig(I),
                    W = s2Q(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(M7A.getUserAgentPlugin(this.config)), this.middlewareStack.use(R7A.getRetryPlugin(this.config)), this.middlewareStack.use(l2Q.getContentLengthPlugin(this.config)), this.middlewareStack.use(L7A.getHostHeaderPlugin(this.config)), this.middlewareStack.use(m2Q.getLoggerPlugin(this.config)), this.middlewareStack.use(d2Q.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(xO.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: O7A.defaultSSOHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: S6(async (J) => new xO.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(xO.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        wH1 = y3(),
        Zi = class A extends TB.ServiceException {
            static {
                S6(this, "SSOServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        j7A = class A extends Zi {
            static {
                S6(this, "InvalidRequestException")
            }
            name = "InvalidRequestException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "InvalidRequestException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        y7A = class A extends Zi {
            static {
                S6(this, "ResourceNotFoundException")
            }
            name = "ResourceNotFoundException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ResourceNotFoundException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        k7A = class A extends Zi {
            static {
                S6(this, "TooManyRequestsException")
            }
            name = "TooManyRequestsException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "TooManyRequestsException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        _7A = class A extends Zi {
            static {
                S6(this, "UnauthorizedException")
            }
            name = "UnauthorizedException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "UnauthorizedException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        x7A = S6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: TB.SENSITIVE_STRING
            }
        }), "GetRoleCredentialsRequestFilterSensitiveLog"),
        v7A = S6((A) => ({
            ...A,
            ...A.secretAccessKey && {
                secretAccessKey: TB.SENSITIVE_STRING
            },
            ...A.sessionToken && {
                sessionToken: TB.SENSITIVE_STRING
            }
        }), "RoleCredentialsFilterSensitiveLog"),
        b7A = S6((A) => ({
            ...A,
            ...A.roleCredentials && {
                roleCredentials: v7A(A.roleCredentials)
            }
        }), "GetRoleCredentialsResponseFilterSensitiveLog"),
        f7A = S6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: TB.SENSITIVE_STRING
            }
        }), "ListAccountRolesRequestFilterSensitiveLog"),
        h7A = S6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: TB.SENSITIVE_STRING
            }
        }), "ListAccountsRequestFilterSensitiveLog"),
        g7A = S6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: TB.SENSITIVE_STRING
            }
        }), "LogoutRequestFilterSensitiveLog"),
        _91 = YI(),
        r2Q = S6(async (A, B) => {
            let Q = xO.requestBuilder(A, B),
                Z = TB.map({}, TB.isSerializableHeaderValue, {
                    [NH1]: A[qH1]
                });
            Q.bp("/federation/credentials");
            let D = TB.map({
                    [JBQ]: [, TB.expectNonNull(A[WBQ], "roleName")],
                    [m7A]: [, TB.expectNonNull(A[u7A], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetRoleCredentialsCommand"),
        o2Q = S6(async (A, B) => {
            let Q = xO.requestBuilder(A, B),
                Z = TB.map({}, TB.isSerializableHeaderValue, {
                    [NH1]: A[qH1]
                });
            Q.bp("/assignment/roles");
            let D = TB.map({
                    [p7A]: [, A[l7A]],
                    [c7A]: [() => A.maxResults !== void 0, () => A[d7A].toString()],
                    [m7A]: [, TB.expectNonNull(A[u7A], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountRolesCommand"),
        t2Q = S6(async (A, B) => {
            let Q = xO.requestBuilder(A, B),
                Z = TB.map({}, TB.isSerializableHeaderValue, {
                    [NH1]: A[qH1]
                });
            Q.bp("/assignment/accounts");
            let D = TB.map({
                    [p7A]: [, A[l7A]],
                    [c7A]: [() => A.maxResults !== void 0, () => A[d7A].toString()]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountsCommand"),
        e2Q = S6(async (A, B) => {
            let Q = xO.requestBuilder(A, B),
                Z = TB.map({}, TB.isSerializableHeaderValue, {
                    [NH1]: A[qH1]
                });
            Q.bp("/logout");
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_LogoutCommand"),
        ABQ = S6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $H1(A, B);
            let Q = TB.map({
                    $metadata: Sy(A)
                }),
                Z = TB.expectNonNull(TB.expectObject(await _91.parseJsonBody(A.body, B)), "body"),
                D = TB.take(Z, {
                    roleCredentials: TB._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetRoleCredentialsCommand"),
        BBQ = S6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $H1(A, B);
            let Q = TB.map({
                    $metadata: Sy(A)
                }),
                Z = TB.expectNonNull(TB.expectObject(await _91.parseJsonBody(A.body, B)), "body"),
                D = TB.take(Z, {
                    nextToken: TB.expectString,
                    roleList: TB._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountRolesCommand"),
        QBQ = S6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $H1(A, B);
            let Q = TB.map({
                    $metadata: Sy(A)
                }),
                Z = TB.expectNonNull(TB.expectObject(await _91.parseJsonBody(A.body, B)), "body"),
                D = TB.take(Z, {
                    accountList: TB._json,
                    nextToken: TB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountsCommand"),
        ZBQ = S6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $H1(A, B);
            let Q = TB.map({
                $metadata: Sy(A)
            });
            return await TB.collectBody(A.body, B), Q
        }, "de_LogoutCommand"),
        $H1 = S6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await _91.parseJsonErrorBody(A.body, B)
                },
                Z = _91.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "InvalidRequestException":
                case "com.amazonaws.sso#InvalidRequestException":
                    throw await GBQ(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.sso#ResourceNotFoundException":
                    throw await FBQ(Q, B);
                case "TooManyRequestsException":
                case "com.amazonaws.sso#TooManyRequestsException":
                    throw await IBQ(Q, B);
                case "UnauthorizedException":
                case "com.amazonaws.sso#UnauthorizedException":
                    throw await YBQ(Q, B);
                default:
                    let D = Q.body;
                    return DBQ({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        DBQ = TB.withBaseException(Zi),
        GBQ = S6(async (A, B) => {
            let Q = TB.map({}),
                Z = A.body,
                D = TB.take(Z, {
                    message: TB.expectString
                });
            Object.assign(Q, D);
            let G = new j7A({
                $metadata: Sy(A),
                ...Q
            });
            return TB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        FBQ = S6(async (A, B) => {
            let Q = TB.map({}),
                Z = A.body,
                D = TB.take(Z, {
                    message: TB.expectString
                });
            Object.assign(Q, D);
            let G = new y7A({
                $metadata: Sy(A),
                ...Q
            });
            return TB.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        IBQ = S6(async (A, B) => {
            let Q = TB.map({}),
                Z = A.body,
                D = TB.take(Z, {
                    message: TB.expectString
                });
            Object.assign(Q, D);
            let G = new k7A({
                $metadata: Sy(A),
                ...Q
            });
            return TB.decorateServiceException(G, A.body)
        }, "de_TooManyRequestsExceptionRes"),
        YBQ = S6(async (A, B) => {
            let Q = TB.map({}),
                Z = A.body,
                D = TB.take(Z, {
                    message: TB.expectString
                });
            Object.assign(Q, D);
            let G = new _7A({
                $metadata: Sy(A),
                ...Q
            });
            return TB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedExceptionRes"),
        Sy = S6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        u7A = "accountId",
        qH1 = "accessToken",
        m7A = "account_id",
        d7A = "maxResults",
        c7A = "max_result",
        l7A = "nextToken",
        p7A = "next_token",
        WBQ = "roleName",
        JBQ = "role_name",
        NH1 = "x-amz-sso_bearer_token",
        i7A = class extends TB.Command.classBuilder().ep(EH1).m(function(A, B, Q, Z) {
            return [wH1.getSerdePlugin(Q, this.serialize, this.deserialize), x91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(x7A, b7A).ser(r2Q).de(ABQ).build() {
            static {
                S6(this, "GetRoleCredentialsCommand")
            }
        },
        ls1 = class extends TB.Command.classBuilder().ep(EH1).m(function(A, B, Q, Z) {
            return [wH1.getSerdePlugin(Q, this.serialize, this.deserialize), x91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(f7A, void 0).ser(o2Q).de(BBQ).build() {
            static {
                S6(this, "ListAccountRolesCommand")
            }
        },
        ps1 = class extends TB.Command.classBuilder().ep(EH1).m(function(A, B, Q, Z) {
            return [wH1.getSerdePlugin(Q, this.serialize, this.deserialize), x91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(h7A, void 0).ser(t2Q).de(QBQ).build() {
            static {
                S6(this, "ListAccountsCommand")
            }
        },
        n7A = class extends TB.Command.classBuilder().ep(EH1).m(function(A, B, Q, Z) {
            return [wH1.getSerdePlugin(Q, this.serialize, this.deserialize), x91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(g7A, void 0).ser(e2Q).de(ZBQ).build() {
            static {
                S6(this, "LogoutCommand")
            }
        },
        XBQ = {
            GetRoleCredentialsCommand: i7A,
            ListAccountRolesCommand: ls1,
            ListAccountsCommand: ps1,
            LogoutCommand: n7A
        },
        a7A = class extends UH1 {
            static {
                S6(this, "SSO")
            }
        };
    TB.createAggregatedClient(XBQ, a7A);
    var VBQ = xO.createPaginator(UH1, ls1, "nextToken", "nextToken", "maxResults"),
        KBQ = xO.createPaginator(UH1, ps1, "nextToken", "nextToken", "maxResults")
});
var ns1 = E((o7A) => {
    Object.defineProperty(o7A, "__esModule", {
        value: !0
    });
    o7A.resolveHttpAuthSchemeConfig = o7A.defaultSSOOIDCHttpAuthSchemeProvider = o7A.defaultSSOOIDCHttpAuthSchemeParametersProvider = void 0;
    var CBQ = YI(),
        is1 = C5(),
        HBQ = async (A, B, Q) => {
            return {
                operation: is1.getSmithyContext(B).operation,
                region: await is1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    o7A.defaultSSOOIDCHttpAuthSchemeParametersProvider = HBQ;

    function zBQ(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "sso-oauth",
                region: A.region
            },
            propertiesExtractor: (B, Q) => ({
                signingProperties: {
                    config: B,
                    context: Q
                }
            })
        }
    }

    function EBQ(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var UBQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "CreateToken": {
                B.push(EBQ(A));
                break
            }
            default:
                B.push(zBQ(A))
        }
        return B
    };
    o7A.defaultSSOOIDCHttpAuthSchemeProvider = UBQ;
    var wBQ = (A) => {
        let B = CBQ.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: is1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    o7A.resolveHttpAuthSchemeConfig = wBQ
});
var as1 = E((AA5, NBQ) => {
    NBQ.exports = {
        name: "@aws-sdk/nested-clients",
        version: "3.840.0",
        description: "Nested clients for AWS SDK packages.",
        main: "./dist-cjs/index.js",
        module: "./dist-es/index.js",
        types: "./dist-types/index.d.ts",
        scripts: {
            build: "yarn lint && concurrently 'yarn:build:cjs' 'yarn:build:es' 'yarn:build:types'",
            "build:cjs": "node ../../scripts/compilation/inline nested-clients",
            "build:es": "tsc -p tsconfig.es.json",
            "build:include:deps": "lerna run --scope $npm_package_name --include-dependencies build",
            "build:types": "tsc -p tsconfig.types.json",
            "build:types:downlevel": "downlevel-dts dist-types dist-types/ts3.4",
            clean: "rimraf ./dist-* && rimraf *.tsbuildinfo",
            lint: "node ../../scripts/validation/submodules-linter.js --pkg nested-clients",
            test: "yarn g:vitest run",
            "test:watch": "yarn g:vitest watch"
        },
        engines: {
            node: ">=18.0.0"
        },
        author: {
            name: "AWS SDK for JavaScript Team",
            url: "https://aws.amazon.com/javascript/"
        },
        license: "Apache-2.0",
        dependencies: {
            "@aws-crypto/sha256-browser": "5.2.0",
            "@aws-crypto/sha256-js": "5.2.0",
            "@aws-sdk/core": "3.840.0",
            "@aws-sdk/middleware-host-header": "3.840.0",
            "@aws-sdk/middleware-logger": "3.840.0",
            "@aws-sdk/middleware-recursion-detection": "3.840.0",
            "@aws-sdk/middleware-user-agent": "3.840.0",
            "@aws-sdk/region-config-resolver": "3.840.0",
            "@aws-sdk/types": "3.840.0",
            "@aws-sdk/util-endpoints": "3.840.0",
            "@aws-sdk/util-user-agent-browser": "3.840.0",
            "@aws-sdk/util-user-agent-node": "3.840.0",
            "@smithy/config-resolver": "^4.1.4",
            "@smithy/core": "^3.6.0",
            "@smithy/fetch-http-handler": "^5.0.4",
            "@smithy/hash-node": "^4.0.4",
            "@smithy/invalid-dependency": "^4.0.4",
            "@smithy/middleware-content-length": "^4.0.4",
            "@smithy/middleware-endpoint": "^4.1.13",
            "@smithy/middleware-retry": "^4.1.14",
            "@smithy/middleware-serde": "^4.0.8",
            "@smithy/middleware-stack": "^4.0.4",
            "@smithy/node-config-provider": "^4.1.3",
            "@smithy/node-http-handler": "^4.0.6",
            "@smithy/protocol-http": "^5.1.2",
            "@smithy/smithy-client": "^4.4.5",
            "@smithy/types": "^4.3.1",
            "@smithy/url-parser": "^4.0.4",
            "@smithy/util-base64": "^4.0.0",
            "@smithy/util-body-length-browser": "^4.0.0",
            "@smithy/util-body-length-node": "^4.0.0",
            "@smithy/util-defaults-mode-browser": "^4.0.21",
            "@smithy/util-defaults-mode-node": "^4.0.21",
            "@smithy/util-endpoints": "^3.0.6",
            "@smithy/util-middleware": "^4.0.4",
            "@smithy/util-retry": "^4.0.6",
            "@smithy/util-utf8": "^4.0.0",
            tslib: "^2.6.2"
        },
        devDependencies: {
            concurrently: "7.0.0",
            "downlevel-dts": "0.10.1",
            rimraf: "3.0.2",
            typescript: "~5.8.3"
        },
        typesVersions: {
            "<4.0": {
                "dist-types/*": ["dist-types/ts3.4/*"]
            }
        },
        files: ["./sso-oidc.d.ts", "./sso-oidc.js", "./sts.d.ts", "./sts.js", "dist-*/**"],
        browser: {
            "./dist-es/submodules/sso-oidc/runtimeConfig": "./dist-es/submodules/sso-oidc/runtimeConfig.browser",
            "./dist-es/submodules/sts/runtimeConfig": "./dist-es/submodules/sts/runtimeConfig.browser"
        },
        "react-native": {},
        homepage: "https://github.com/aws/aws-sdk-js-v3/tree/main/packages/nested-clients",
        repository: {
            type: "git",
            url: "https://github.com/aws/aws-sdk-js-v3.git",
            directory: "packages/nested-clients"
        },
        exports: {
            "./sso-oidc": {
                types: "./dist-types/submodules/sso-oidc/index.d.ts",
                module: "./dist-es/submodules/sso-oidc/index.js",
                node: "./dist-cjs/submodules/sso-oidc/index.js",
                import: "./dist-es/submodules/sso-oidc/index.js",
                require: "./dist-cjs/submodules/sso-oidc/index.js"
            },
            "./sts": {
                types: "./dist-types/submodules/sts/index.d.ts",
                module: "./dist-es/submodules/sts/index.js",
                node: "./dist-cjs/submodules/sts/index.js",
                import: "./dist-es/submodules/sts/index.js",
                require: "./dist-cjs/submodules/sts/index.js"
            }
        }
    }
});
var HZA = E((KZA) => {
    Object.defineProperty(KZA, "__esModule", {
        value: !0
    });
    KZA.ruleSet = void 0;
    var WZA = "required",
        Fz = "fn",
        Iz = "argv",
        Fi = "ref",
        e7A = !0,
        AZA = "isSet",
        v91 = "booleanEquals",
        Di = "error",
        Gi = "endpoint",
        vO = "tree",
        ss1 = "PartitionResult",
        rs1 = "getAttr",
        BZA = {
            [WZA]: !1,
            type: "String"
        },
        QZA = {
            [WZA]: !0,
            default: !1,
            type: "Boolean"
        },
        ZZA = {
            [Fi]: "Endpoint"
        },
        JZA = {
            [Fz]: v91,
            [Iz]: [{
                [Fi]: "UseFIPS"
            }, !0]
        },
        XZA = {
            [Fz]: v91,
            [Iz]: [{
                [Fi]: "UseDualStack"
            }, !0]
        },
        Gz = {},
        DZA = {
            [Fz]: rs1,
            [Iz]: [{
                [Fi]: ss1
            }, "supportsFIPS"]
        },
        VZA = {
            [Fi]: ss1
        },
        GZA = {
            [Fz]: v91,
            [Iz]: [!0, {
                [Fz]: rs1,
                [Iz]: [VZA, "supportsDualStack"]
            }]
        },
        FZA = [JZA],
        IZA = [XZA],
        YZA = [{
            [Fi]: "Region"
        }],
        LBQ = {
            version: "1.0",
            parameters: {
                Region: BZA,
                UseDualStack: QZA,
                UseFIPS: QZA,
                Endpoint: BZA
            },
            rules: [{
                conditions: [{
                    [Fz]: AZA,
                    [Iz]: [ZZA]
                }],
                rules: [{
                    conditions: FZA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Di
                }, {
                    conditions: IZA,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: Di
                }, {
                    endpoint: {
                        url: ZZA,
                        properties: Gz,
                        headers: Gz
                    },
                    type: Gi
                }],
                type: vO
            }, {
                conditions: [{
                    [Fz]: AZA,
                    [Iz]: YZA
                }],
                rules: [{
                    conditions: [{
                        [Fz]: "aws.partition",
                        [Iz]: YZA,
                        assign: ss1
                    }],
                    rules: [{
                        conditions: [JZA, XZA],
                        rules: [{
                            conditions: [{
                                [Fz]: v91,
                                [Iz]: [e7A, DZA]
                            }, GZA],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Gz,
                                    headers: Gz
                                },
                                type: Gi
                            }],
                            type: vO
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: Di
                        }],
                        type: vO
                    }, {
                        conditions: FZA,
                        rules: [{
                            conditions: [{
                                [Fz]: v91,
                                [Iz]: [DZA, e7A]
                            }],
                            rules: [{
                                conditions: [{
                                    [Fz]: "stringEquals",
                                    [Iz]: [{
                                        [Fz]: rs1,
                                        [Iz]: [VZA, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://oidc.{Region}.amazonaws.com",
                                    properties: Gz,
                                    headers: Gz
                                },
                                type: Gi
                            }, {
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: Gz,
                                    headers: Gz
                                },
                                type: Gi
                            }],
                            type: vO
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: Di
                        }],
                        type: vO
                    }, {
                        conditions: IZA,
                        rules: [{
                            conditions: [GZA],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Gz,
                                    headers: Gz
                                },
                                type: Gi
                            }],
                            type: vO
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: Di
                        }],
                        type: vO
                    }, {
                        endpoint: {
                            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
                            properties: Gz,
                            headers: Gz
                        },
                        type: Gi
                    }],
                    type: vO
                }],
                type: vO
            }, {
                error: "Invalid Configuration: Missing Region",
                type: Di
            }]
        };
    KZA.ruleSet = LBQ
});
var UZA = E((zZA) => {
    Object.defineProperty(zZA, "__esModule", {
        value: !0
    });
    zZA.defaultEndpointResolver = void 0;
    var MBQ = cp(),
        os1 = O7(),
        RBQ = HZA(),
        OBQ = new os1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        TBQ = (A, B = {}) => {
            return OBQ.get(A, () => os1.resolveEndpoint(RBQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    zZA.defaultEndpointResolver = TBQ;
    os1.customEndpointFunctions.aws = MBQ.awsEndpointFunctions
});
var LZA = E((qZA) => {
    Object.defineProperty(qZA, "__esModule", {
        value: !0
    });
    qZA.getRuntimeConfig = void 0;
    var PBQ = YI(),
        SBQ = CB(),
        jBQ = C6(),
        yBQ = VD(),
        wZA = qy(),
        $ZA = nB(),
        kBQ = ns1(),
        _BQ = UZA(),
        xBQ = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? wZA.fromBase64,
                base64Encoder: A?.base64Encoder ?? wZA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? _BQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? kBQ.defaultSSOOIDCHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new PBQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new SBQ.NoAuthSigner
                }],
                logger: A?.logger ?? new jBQ.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO OIDC",
                urlParser: A?.urlParser ?? yBQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? $ZA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? $ZA.toUtf8
            }
        };
    qZA.getRuntimeConfig = xBQ
});
var jZA = E((PZA) => {
    Object.defineProperty(PZA, "__esModule", {
        value: !0
    });
    PZA.getRuntimeConfig = void 0;
    var vBQ = Eh(),
        bBQ = vBQ.__importDefault(as1()),
        MZA = YI(),
        RZA = S91(),
        LH1 = H4(),
        fBQ = mG(),
        OZA = h4(),
        Th = FZ(),
        TZA = _3(),
        hBQ = dG(),
        gBQ = aD(),
        uBQ = LZA(),
        mBQ = C6(),
        dBQ = cG(),
        cBQ = C6(),
        lBQ = (A) => {
            cBQ.emitWarningIfUnsupportedVersion(process.version);
            let B = dBQ.resolveDefaultsModeConfig(A),
                Q = () => B().then(mBQ.loadConfigsForDefaultMode),
                Z = uBQ.getRuntimeConfig(A);
            MZA.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Th.loadConfig(MZA.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? hBQ.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? RZA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: bBQ.default.version
                }),
                maxAttempts: A?.maxAttempts ?? Th.loadConfig(OZA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Th.loadConfig(LH1.NODE_REGION_CONFIG_OPTIONS, {
                    ...LH1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: TZA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Th.loadConfig({
                    ...OZA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || gBQ.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? fBQ.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? TZA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Th.loadConfig(LH1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Th.loadConfig(LH1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Th.loadConfig(RZA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    PZA.getRuntimeConfig = lBQ
});
var Ar1 = E((GA5, ZDA) => {
    var {
        defineProperty: MH1,
        getOwnPropertyDescriptor: pBQ,
        getOwnPropertyNames: iBQ
    } = Object, nBQ = Object.prototype.hasOwnProperty, o4 = (A, B) => MH1(A, "name", {
        value: B,
        configurable: !0
    }), aBQ = (A, B) => {
        for (var Q in B) MH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sBQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of iBQ(B))
                if (!nBQ.call(A, D) && D !== Q) MH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = pBQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, rBQ = (A) => sBQ(MH1({}, "__esModule", {
        value: !0
    }), A), hZA = {};
    aBQ(hZA, {
        $Command: () => mZA.Command,
        AccessDeniedException: () => dZA,
        AuthorizationPendingException: () => cZA,
        CreateTokenCommand: () => BDA,
        CreateTokenRequestFilterSensitiveLog: () => lZA,
        CreateTokenResponseFilterSensitiveLog: () => pZA,
        ExpiredTokenException: () => iZA,
        InternalServerException: () => nZA,
        InvalidClientException: () => aZA,
        InvalidGrantException: () => sZA,
        InvalidRequestException: () => rZA,
        InvalidScopeException: () => oZA,
        SSOOIDC: () => QDA,
        SSOOIDCClient: () => uZA,
        SSOOIDCServiceException: () => iK,
        SlowDownException: () => tZA,
        UnauthorizedClientException: () => eZA,
        UnsupportedGrantTypeException: () => ADA,
        __Client: () => gZA.Client
    });
    ZDA.exports = rBQ(hZA);
    var yZA = A91(),
        oBQ = B91(),
        tBQ = Q91(),
        kZA = sp(),
        eBQ = H4(),
        ts1 = CB(),
        A9Q = hG(),
        B9Q = P6(),
        _ZA = h4(),
        gZA = C6(),
        xZA = ns1(),
        Q9Q = o4((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "sso-oauth"
            })
        }, "resolveClientEndpointParameters"),
        Z9Q = {
            UseFIPS: {
                type: "builtInParams",
                name: "useFipsEndpoint"
            },
            Endpoint: {
                type: "builtInParams",
                name: "endpoint"
            },
            Region: {
                type: "builtInParams",
                name: "region"
            },
            UseDualStack: {
                type: "builtInParams",
                name: "useDualstackEndpoint"
            }
        },
        D9Q = jZA(),
        vZA = k91(),
        bZA = VV(),
        fZA = C6(),
        G9Q = o4((A) => {
            let {
                httpAuthSchemes: B,
                httpAuthSchemeProvider: Q,
                credentials: Z
            } = A;
            return {
                setHttpAuthScheme(D) {
                    let G = B.findIndex((F) => F.schemeId === D.schemeId);
                    if (G === -1) B.push(D);
                    else B.splice(G, 1, D)
                },
                httpAuthSchemes() {
                    return B
                },
                setHttpAuthSchemeProvider(D) {
                    Q = D
                },
                httpAuthSchemeProvider() {
                    return Q
                },
                setCredentials(D) {
                    Z = D
                },
                credentials() {
                    return Z
                }
            }
        }, "getHttpAuthExtensionConfiguration"),
        F9Q = o4((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        I9Q = o4((A, B) => {
            let Q = Object.assign(vZA.getAwsRegionExtensionConfiguration(A), fZA.getDefaultExtensionConfiguration(A), bZA.getHttpHandlerExtensionConfiguration(A), G9Q(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, vZA.resolveAwsRegionExtensionConfiguration(Q), fZA.resolveDefaultRuntimeConfig(Q), bZA.resolveHttpHandlerRuntimeConfig(Q), F9Q(Q))
        }, "resolveRuntimeExtensions"),
        uZA = class extends gZA.Client {
            static {
                o4(this, "SSOOIDCClient")
            }
            config;
            constructor(...[A]) {
                let B = D9Q.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = Q9Q(B),
                    Z = kZA.resolveUserAgentConfig(Q),
                    D = _ZA.resolveRetryConfig(Z),
                    G = eBQ.resolveRegionConfig(D),
                    F = yZA.resolveHostHeaderConfig(G),
                    I = B9Q.resolveEndpointConfig(F),
                    Y = xZA.resolveHttpAuthSchemeConfig(I),
                    W = I9Q(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(kZA.getUserAgentPlugin(this.config)), this.middlewareStack.use(_ZA.getRetryPlugin(this.config)), this.middlewareStack.use(A9Q.getContentLengthPlugin(this.config)), this.middlewareStack.use(yZA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(oBQ.getLoggerPlugin(this.config)), this.middlewareStack.use(tBQ.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(ts1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: xZA.defaultSSOOIDCHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: o4(async (J) => new ts1.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(ts1.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        Y9Q = C6(),
        W9Q = P6(),
        J9Q = y3(),
        mZA = C6(),
        Ii = C6(),
        X9Q = C6(),
        iK = class A extends X9Q.ServiceException {
            static {
                o4(this, "SSOOIDCServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        dZA = class A extends iK {
            static {
                o4(this, "AccessDeniedException")
            }
            name = "AccessDeniedException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "AccessDeniedException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        cZA = class A extends iK {
            static {
                o4(this, "AuthorizationPendingException")
            }
            name = "AuthorizationPendingException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "AuthorizationPendingException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        lZA = o4((A) => ({
            ...A,
            ...A.clientSecret && {
                clientSecret: Ii.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: Ii.SENSITIVE_STRING
            },
            ...A.codeVerifier && {
                codeVerifier: Ii.SENSITIVE_STRING
            }
        }), "CreateTokenRequestFilterSensitiveLog"),
        pZA = o4((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: Ii.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: Ii.SENSITIVE_STRING
            },
            ...A.idToken && {
                idToken: Ii.SENSITIVE_STRING
            }
        }), "CreateTokenResponseFilterSensitiveLog"),
        iZA = class A extends iK {
            static {
                o4(this, "ExpiredTokenException")
            }
            name = "ExpiredTokenException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "ExpiredTokenException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        nZA = class A extends iK {
            static {
                o4(this, "InternalServerException")
            }
            name = "InternalServerException";
            $fault = "server";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InternalServerException",
                    $fault: "server",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        aZA = class A extends iK {
            static {
                o4(this, "InvalidClientException")
            }
            name = "InvalidClientException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InvalidClientException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        sZA = class A extends iK {
            static {
                o4(this, "InvalidGrantException")
            }
            name = "InvalidGrantException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InvalidGrantException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        rZA = class A extends iK {
            static {
                o4(this, "InvalidRequestException")
            }
            name = "InvalidRequestException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InvalidRequestException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        oZA = class A extends iK {
            static {
                o4(this, "InvalidScopeException")
            }
            name = "InvalidScopeException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InvalidScopeException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        tZA = class A extends iK {
            static {
                o4(this, "SlowDownException")
            }
            name = "SlowDownException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "SlowDownException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        eZA = class A extends iK {
            static {
                o4(this, "UnauthorizedClientException")
            }
            name = "UnauthorizedClientException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "UnauthorizedClientException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        ADA = class A extends iK {
            static {
                o4(this, "UnsupportedGrantTypeException")
            }
            name = "UnsupportedGrantTypeException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "UnsupportedGrantTypeException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        es1 = YI(),
        V9Q = CB(),
        UB = C6(),
        K9Q = o4(async (A, B) => {
            let Q = V9Q.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/token");
            let D;
            return D = JSON.stringify(UB.take(A, {
                clientId: [],
                clientSecret: [],
                code: [],
                codeVerifier: [],
                deviceCode: [],
                grantType: [],
                redirectUri: [],
                refreshToken: [],
                scope: o4((G) => UB._json(G), "scope")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateTokenCommand"),
        C9Q = o4(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return H9Q(A, B);
            let Q = UB.map({
                    $metadata: Yz(A)
                }),
                Z = UB.expectNonNull(UB.expectObject(await es1.parseJsonBody(A.body, B)), "body"),
                D = UB.take(Z, {
                    accessToken: UB.expectString,
                    expiresIn: UB.expectInt32,
                    idToken: UB.expectString,
                    refreshToken: UB.expectString,
                    tokenType: UB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateTokenCommand"),
        H9Q = o4(async (A, B) => {
            let Q = {
                    ...A,
                    body: await es1.parseJsonErrorBody(A.body, B)
                },
                Z = es1.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.ssooidc#AccessDeniedException":
                    throw await E9Q(Q, B);
                case "AuthorizationPendingException":
                case "com.amazonaws.ssooidc#AuthorizationPendingException":
                    throw await U9Q(Q, B);
                case "ExpiredTokenException":
                case "com.amazonaws.ssooidc#ExpiredTokenException":
                    throw await w9Q(Q, B);
                case "InternalServerException":
                case "com.amazonaws.ssooidc#InternalServerException":
                    throw await $9Q(Q, B);
                case "InvalidClientException":
                case "com.amazonaws.ssooidc#InvalidClientException":
                    throw await q9Q(Q, B);
                case "InvalidGrantException":
                case "com.amazonaws.ssooidc#InvalidGrantException":
                    throw await N9Q(Q, B);
                case "InvalidRequestException":
                case "com.amazonaws.ssooidc#InvalidRequestException":
                    throw await L9Q(Q, B);
                case "InvalidScopeException":
                case "com.amazonaws.ssooidc#InvalidScopeException":
                    throw await M9Q(Q, B);
                case "SlowDownException":
                case "com.amazonaws.ssooidc#SlowDownException":
                    throw await R9Q(Q, B);
                case "UnauthorizedClientException":
                case "com.amazonaws.ssooidc#UnauthorizedClientException":
                    throw await O9Q(Q, B);
                case "UnsupportedGrantTypeException":
                case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
                    throw await T9Q(Q, B);
                default:
                    let D = Q.body;
                    return z9Q({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        z9Q = UB.withBaseException(iK),
        E9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new dZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        U9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new cZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_AuthorizationPendingExceptionRes"),
        w9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new iZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_ExpiredTokenExceptionRes"),
        $9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new nZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        q9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new aZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InvalidClientExceptionRes"),
        N9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new sZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InvalidGrantExceptionRes"),
        L9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new rZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        M9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new oZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InvalidScopeExceptionRes"),
        R9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new tZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_SlowDownExceptionRes"),
        O9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new eZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedClientExceptionRes"),
        T9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new ADA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_UnsupportedGrantTypeExceptionRes"),
        Yz = o4((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        BDA = class extends mZA.Command.classBuilder().ep(Z9Q).m(function(A, B, Q, Z) {
            return [J9Q.getSerdePlugin(Q, this.serialize, this.deserialize), W9Q.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(lZA, pZA).ser(K9Q).de(C9Q).build() {
            static {
                o4(this, "CreateTokenCommand")
            }
        },
        P9Q = {
            CreateTokenCommand: BDA
        },
        QDA = class extends uZA {
            static {
                o4(this, "SSOOIDC")
            }
        };
    Y9Q.createAggregatedClient(P9Q, QDA)
});
var Qr1 = E((WA5, JDA) => {
    var {
        create: S9Q,
        defineProperty: f91,
        getOwnPropertyDescriptor: j9Q,
        getOwnPropertyNames: y9Q,
        getPrototypeOf: k9Q
    } = Object, _9Q = Object.prototype.hasOwnProperty, bO = (A, B) => f91(A, "name", {
        value: B,
        configurable: !0
    }), x9Q = (A, B) => {
        for (var Q in B) f91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, FDA = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of y9Q(B))
                if (!_9Q.call(A, D) && D !== Q) f91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = j9Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, IDA = (A, B, Q) => (Q = A != null ? S9Q(k9Q(A)) : {}, FDA(B || !A || !A.__esModule ? f91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), v9Q = (A) => FDA(f91({}, "__esModule", {
        value: !0
    }), A), YDA = {};
    x9Q(YDA, {
        fromEnvSigningName: () => h9Q,
        fromSso: () => WDA,
        fromStatic: () => p9Q,
        nodeProvider: () => i9Q
    });
    JDA.exports = v9Q(YDA);
    var b9Q = Ww(),
        f9Q = Ea1(),
        nK = Z9(),
        h9Q = bO(({
            logger: A,
            signingName: B
        } = {}) => async () => {
            if (A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName"), !B) throw new nK.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
                logger: A
            });
            let Q = f9Q.getBearerTokenEnvKey(B);
            if (!(Q in process.env)) throw new nK.TokenProviderError(`Token not present in '${Q}' environment variable`, {
                logger: A
            });
            let Z = {
                token: process.env[Q]
            };
            return b9Q.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3"), Z
        }, "fromEnvSigningName"),
        g9Q = 300000,
        Br1 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.",
        u9Q = bO(async (A, B = {}) => {
            let {
                SSOOIDCClient: Q
            } = await Promise.resolve().then(() => IDA(Ar1()));
            return new Q(Object.assign({}, B.clientConfig ?? {}, {
                region: A ?? B.clientConfig?.region,
                logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
            }))
        }, "getSsoOidcClient"),
        m9Q = bO(async (A, B, Q = {}) => {
            let {
                CreateTokenCommand: Z
            } = await Promise.resolve().then(() => IDA(Ar1()));
            return (await u9Q(B, Q)).send(new Z({
                clientId: A.clientId,
                clientSecret: A.clientSecret,
                refreshToken: A.refreshToken,
                grantType: "refresh_token"
            }))
        }, "getNewSsoOidcToken"),
        DDA = bO((A) => {
            if (A.expiration && A.expiration.getTime() < Date.now()) throw new nK.TokenProviderError(`Token is expired. ${Br1}`, !1)
        }, "validateTokenExpiry"),
        Ph = bO((A, B, Q = !1) => {
            if (typeof B === "undefined") throw new nK.TokenProviderError(`Value not present for '${A}' in SSO Token${Q?". Cannot refresh":""}. ${Br1}`, !1)
        }, "validateTokenKey"),
        b91 = G3(),
        d9Q = W1("fs"),
        {
            writeFile: c9Q
        } = d9Q.promises,
        l9Q = bO((A, B) => {
            let Q = b91.getSSOTokenFilepath(A),
                Z = JSON.stringify(B, null, 2);
            return c9Q(Q, Z)
        }, "writeSSOTokenToFile"),
        GDA = new Date(0),
        WDA = bO((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            let Q = {
                ...A,
                parentClientConfig: {
                    ...B,
                    ...A.parentClientConfig
                }
            };
            Q.logger?.debug("@aws-sdk/token-providers - fromSso");
            let Z = await b91.parseKnownFiles(Q),
                D = b91.getProfileName({
                    profile: Q.profile ?? B?.profile
                }),
                G = Z[D];
            if (!G) throw new nK.TokenProviderError(`Profile '${D}' could not be found in shared credentials file.`, !1);
            else if (!G.sso_session) throw new nK.TokenProviderError(`Profile '${D}' is missing required property 'sso_session'.`);
            let F = G.sso_session,
                Y = (await b91.loadSsoSessionData(Q))[F];
            if (!Y) throw new nK.TokenProviderError(`Sso session '${F}' could not be found in shared credentials file.`, !1);
            for (let H of ["sso_start_url", "sso_region"])
                if (!Y[H]) throw new nK.TokenProviderError(`Sso session '${F}' is missing required property '${H}'.`, !1);
            let {
                sso_start_url: W,
                sso_region: J
            } = Y, X;
            try {
                X = await b91.getSSOTokenFromFile(F)
            } catch (H) {
                throw new nK.TokenProviderError(`The SSO session token associated with profile=${D} was not found or is invalid. ${Br1}`, !1)
            }
            Ph("accessToken", X.accessToken), Ph("expiresAt", X.expiresAt);
            let {
                accessToken: V,
                expiresAt: K
            } = X, C = {
                token: V,
                expiration: new Date(K)
            };
            if (C.expiration.getTime() - Date.now() > g9Q) return C;
            if (Date.now() - GDA.getTime() < 30000) return DDA(C), C;
            Ph("clientId", X.clientId, !0), Ph("clientSecret", X.clientSecret, !0), Ph("refreshToken", X.refreshToken, !0);
            try {
                GDA.setTime(Date.now());
                let H = await m9Q(X, J, Q);
                Ph("accessToken", H.accessToken), Ph("expiresIn", H.expiresIn);
                let z = new Date(Date.now() + H.expiresIn * 1000);
                try {
                    await l9Q(F, {
                        ...X,
                        accessToken: H.accessToken,
                        expiresAt: z.toISOString(),
                        refreshToken: H.refreshToken
                    })
                } catch ($) {}
                return {
                    token: H.accessToken,
                    expiration: z
                }
            } catch (H) {
                return DDA(C), C
            }
        }, "fromSso"),
        p9Q = bO(({
            token: A,
            logger: B
        }) => async () => {
            if (B?.debug("@aws-sdk/token-providers - fromStatic"), !A || !A.token) throw new nK.TokenProviderError("Please pass a valid token to fromStatic", !1);
            return A
        }, "fromStatic"),
        i9Q = bO((A = {}) => nK.memoize(nK.chain(WDA(A), async () => {
            throw new nK.TokenProviderError("Could not load token from any providers", !1)
        }), (B) => B.expiration !== void 0 && B.expiration.getTime() - Date.now() < 300000, (B) => B.expiration !== void 0), "nodeProvider")
});
var Dr1 = E((JA5, wDA) => {
    var {
        defineProperty: OH1,
        getOwnPropertyDescriptor: n9Q,
        getOwnPropertyNames: KDA
    } = Object, a9Q = Object.prototype.hasOwnProperty, TH1 = (A, B) => OH1(A, "name", {
        value: B,
        configurable: !0
    }), s9Q = (A, B) => function Q() {
        return A && (B = A[KDA(A)[0]](A = 0)), B
    }, CDA = (A, B) => {
        for (var Q in B) OH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, r9Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of KDA(B))
                if (!a9Q.call(A, D) && D !== Q) OH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = n9Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, o9Q = (A) => r9Q(OH1({}, "__esModule", {
        value: !0
    }), A), HDA = {};
    CDA(HDA, {
        GetRoleCredentialsCommand: () => Zr1.GetRoleCredentialsCommand,
        SSOClient: () => Zr1.SSOClient
    });
    var Zr1, t9Q = s9Q({
            "src/loadSso.ts"() {
                Zr1 = r7A()
            }
        }),
        zDA = {};
    CDA(zDA, {
        fromSSO: () => AQQ,
        isSsoProfile: () => EDA,
        validateSsoProfile: () => UDA
    });
    wDA.exports = o9Q(zDA);
    var EDA = TH1((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        XDA = Ww(),
        e9Q = Qr1(),
        Cw = Z9(),
        RH1 = G3(),
        h91 = !1,
        VDA = TH1(async ({
            ssoStartUrl: A,
            ssoSession: B,
            ssoAccountId: Q,
            ssoRegion: Z,
            ssoRoleName: D,
            ssoClient: G,
            clientConfig: F,
            parentClientConfig: I,
            profile: Y,
            logger: W
        }) => {
            let J, X = "To refresh this SSO session run aws sso login with the corresponding profile.";
            if (B) try {
                let b = await e9Q.fromSso({
                    profile: Y
                })();
                J = {
                    accessToken: b.token,
                    expiresAt: new Date(b.expiration).toISOString()
                }
            } catch (b) {
                throw new Cw.CredentialsProviderError(b.message, {
                    tryNextLink: h91,
                    logger: W
                })
            } else try {
                J = await RH1.getSSOTokenFromFile(A)
            } catch (b) {
                throw new Cw.CredentialsProviderError("The SSO session associated with this profile is invalid. To refresh this SSO session run aws sso login with the corresponding profile.", {
                    tryNextLink: h91,
                    logger: W
                })
            }
            if (new Date(J.expiresAt).getTime() - Date.now() <= 0) throw new Cw.CredentialsProviderError("The SSO session associated with this profile has expired. To refresh this SSO session run aws sso login with the corresponding profile.", {
                tryNextLink: h91,
                logger: W
            });
            let {
                accessToken: V
            } = J, {
                SSOClient: K,
                GetRoleCredentialsCommand: C
            } = await Promise.resolve().then(() => (t9Q(), HDA)), H = G || new K(Object.assign({}, F ?? {}, {
                logger: F?.logger ?? I?.logger,
                region: F?.region ?? Z
            })), z;
            try {
                z = await H.send(new C({
                    accountId: Q,
                    roleName: D,
                    accessToken: V
                }))
            } catch (b) {
                throw new Cw.CredentialsProviderError(b, {
                    tryNextLink: h91,
                    logger: W
                })
            }
            let {
                roleCredentials: {
                    accessKeyId: $,
                    secretAccessKey: L,
                    sessionToken: N,
                    expiration: R,
                    credentialScope: O,
                    accountId: P
                } = {}
            } = z;
            if (!$ || !L || !N || !R) throw new Cw.CredentialsProviderError("SSO returns an invalid temporary credential.", {
                tryNextLink: h91,
                logger: W
            });
            let j = {
                accessKeyId: $,
                secretAccessKey: L,
                sessionToken: N,
                expiration: new Date(R),
                ...O && {
                    credentialScope: O
                },
                ...P && {
                    accountId: P
                }
            };
            if (B) XDA.setCredentialFeature(j, "CREDENTIALS_SSO", "s");
            else XDA.setCredentialFeature(j, "CREDENTIALS_SSO_LEGACY", "u");
            return j
        }, "resolveSSOCredentials"),
        UDA = TH1((A, B) => {
            let {
                sso_start_url: Q,
                sso_account_id: Z,
                sso_region: D,
                sso_role_name: G
            } = A;
            if (!Q || !Z || !D || !G) throw new Cw.CredentialsProviderError(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(A).join(", ")}
Reference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
                tryNextLink: !1,
                logger: B
            });
            return A
        }, "validateSsoProfile"),
        AQQ = TH1((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-sso - fromSSO");
            let {
                ssoStartUrl: Q,
                ssoAccountId: Z,
                ssoRegion: D,
                ssoRoleName: G,
                ssoSession: F
            } = A, {
                ssoClient: I
            } = A, Y = RH1.getProfileName({
                profile: A.profile ?? B?.profile
            });
            if (!Q && !Z && !D && !G && !F) {
                let J = (await RH1.parseKnownFiles(A))[Y];
                if (!J) throw new Cw.CredentialsProviderError(`Profile ${Y} was not found.`, {
                    logger: A.logger
                });
                if (!EDA(J)) throw new Cw.CredentialsProviderError(`Profile ${Y} is not configured with SSO credentials.`, {
                    logger: A.logger
                });
                if (J?.sso_session) {
                    let $ = (await RH1.loadSsoSessionData(A))[J.sso_session],
                        L = ` configurations in profile ${Y} and sso-session ${J.sso_session}`;
                    if (D && D !== $.sso_region) throw new Cw.CredentialsProviderError("Conflicting SSO region" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    if (Q && Q !== $.sso_start_url) throw new Cw.CredentialsProviderError("Conflicting SSO start_url" + L, {
                        tryNextLink: !1,
                        logger: A.logger
                    });
                    J.sso_region = $.sso_region, J.sso_start_url = $.sso_start_url
                }
                let {
                    sso_start_url: X,
                    sso_account_id: V,
                    sso_region: K,
                    sso_role_name: C,
                    sso_session: H
                } = UDA(J, A.logger);
                return VDA({
                    ssoStartUrl: X,
                    ssoSession: H,
                    ssoAccountId: V,
                    ssoRegion: K,
                    ssoRoleName: C,
                    ssoClient: I,
                    clientConfig: A.clientConfig,
                    parentClientConfig: A.parentClientConfig,
                    profile: Y
                })
            } else if (!Q || !Z || !D || !G) throw new Cw.CredentialsProviderError('Incomplete configuration. The fromSSO() argument hash must include "ssoStartUrl", "ssoAccountId", "ssoRegion", "ssoRoleName"', {
                tryNextLink: !1,
                logger: A.logger
            });
            else return VDA({
                ssoStartUrl: Q,
                ssoSession: F,
                ssoAccountId: Z,
                ssoRegion: D,
                ssoRoleName: G,
                ssoClient: I,
                clientConfig: A.clientConfig,
                parentClientConfig: A.parentClientConfig,
                profile: Y
            })
        }, "fromSSO")
});
var Fr1 = E(($DA) => {
    Object.defineProperty($DA, "__esModule", {
        value: !0
    });
    $DA.resolveHttpAuthSchemeConfig = $DA.resolveStsAuthConfig = $DA.defaultSTSHttpAuthSchemeProvider = $DA.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var BQQ = YI(),
        Gr1 = C5(),
        QQQ = g91(),
        ZQQ = async (A, B, Q) => {
            return {
                operation: Gr1.getSmithyContext(B).operation,
                region: await Gr1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    $DA.defaultSTSHttpAuthSchemeParametersProvider = ZQQ;

    function DQQ(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "sts",
                region: A.region
            },
            propertiesExtractor: (B, Q) => ({
                signingProperties: {
                    config: B,
                    context: Q
                }
            })
        }
    }

    function GQQ(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var FQQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "AssumeRoleWithWebIdentity": {
                B.push(GQQ(A));
                break
            }
            default:
                B.push(DQQ(A))
        }
        return B
    };
    $DA.defaultSTSHttpAuthSchemeProvider = FQQ;
    var IQQ = (A) => Object.assign(A, {
        stsClientCtor: QQQ.STSClient
    });
    $DA.resolveStsAuthConfig = IQQ;
    var YQQ = (A) => {
        let B = $DA.resolveStsAuthConfig(A),
            Q = BQQ.resolveAwsSdkSigV4Config(B);
        return Object.assign(Q, {
            authSchemePreference: Gr1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    $DA.resolveHttpAuthSchemeConfig = YQQ
});
var u91 = E((LDA) => {
    Object.defineProperty(LDA, "__esModule", {
        value: !0
    });
    LDA.commonParams = LDA.resolveClientEndpointParameters = void 0;
    var XQQ = (A) => {
        return Object.assign(A, {
            useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
            useFipsEndpoint: A.useFipsEndpoint ?? !1,
            useGlobalEndpoint: A.useGlobalEndpoint ?? !1,
            defaultSigningName: "sts"
        })
    };
    LDA.resolveClientEndpointParameters = XQQ;
    LDA.commonParams = {
        UseGlobalEndpoint: {
            type: "builtInParams",
            name: "useGlobalEndpoint"
        },
        UseFIPS: {
            type: "builtInParams",
            name: "useFipsEndpoint"
        },
        Endpoint: {
            type: "builtInParams",
            name: "endpoint"
        },
        Region: {
            type: "builtInParams",
            name: "region"
        },
        UseDualStack: {
            type: "builtInParams",
            name: "useDualstackEndpoint"
        }
    }
});
var aDA = E((iDA) => {
    Object.defineProperty(iDA, "__esModule", {
        value: !0
    });
    iDA.ruleSet = void 0;
    var bDA = "required",
        z4 = "type",
        u8 = "fn",
        m8 = "argv",
        yy = "ref",
        RDA = !1,
        Ir1 = !0,
        jy = "booleanEquals",
        EY = "stringEquals",
        fDA = "sigv4",
        hDA = "sts",
        gDA = "us-east-1",
        IZ = "endpoint",
        ODA = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        RN = "tree",
        Yi = "error",
        Wr1 = "getAttr",
        TDA = {
            [bDA]: !1,
            [z4]: "String"
        },
        Yr1 = {
            [bDA]: !0,
            default: !1,
            [z4]: "Boolean"
        },
        uDA = {
            [yy]: "Endpoint"
        },
        PDA = {
            [u8]: "isSet",
            [m8]: [{
                [yy]: "Region"
            }]
        },
        UY = {
            [yy]: "Region"
        },
        SDA = {
            [u8]: "aws.partition",
            [m8]: [UY],
            assign: "PartitionResult"
        },
        mDA = {
            [yy]: "UseFIPS"
        },
        dDA = {
            [yy]: "UseDualStack"
        },
        gW = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: fDA,
                    signingName: hDA,
                    signingRegion: gDA
                }]
            },
            headers: {}
        },
        aK = {},
        jDA = {
            conditions: [{
                [u8]: EY,
                [m8]: [UY, "aws-global"]
            }],
            [IZ]: gW,
            [z4]: IZ
        },
        cDA = {
            [u8]: jy,
            [m8]: [mDA, !0]
        },
        lDA = {
            [u8]: jy,
            [m8]: [dDA, !0]
        },
        yDA = {
            [u8]: Wr1,
            [m8]: [{
                [yy]: "PartitionResult"
            }, "supportsFIPS"]
        },
        pDA = {
            [yy]: "PartitionResult"
        },
        kDA = {
            [u8]: jy,
            [m8]: [!0, {
                [u8]: Wr1,
                [m8]: [pDA, "supportsDualStack"]
            }]
        },
        _DA = [{
            [u8]: "isSet",
            [m8]: [uDA]
        }],
        xDA = [cDA],
        vDA = [lDA],
        KQQ = {
            version: "1.0",
            parameters: {
                Region: TDA,
                UseDualStack: Yr1,
                UseFIPS: Yr1,
                Endpoint: TDA,
                UseGlobalEndpoint: Yr1
            },
            rules: [{
                conditions: [{
                    [u8]: jy,
                    [m8]: [{
                        [yy]: "UseGlobalEndpoint"
                    }, Ir1]
                }, {
                    [u8]: "not",
                    [m8]: _DA
                }, PDA, SDA, {
                    [u8]: jy,
                    [m8]: [mDA, RDA]
                }, {
                    [u8]: jy,
                    [m8]: [dDA, RDA]
                }],
                rules: [{
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ap-northeast-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ap-south-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ap-southeast-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ap-southeast-2"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, jDA, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ca-central-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-central-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-north-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-west-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-west-2"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-west-3"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "sa-east-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, gDA]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "us-east-2"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "us-west-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "us-west-2"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    endpoint: {
                        url: ODA,
                        properties: {
                            authSchemes: [{
                                name: fDA,
                                signingName: hDA,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: aK
                    },
                    [z4]: IZ
                }],
                [z4]: RN
            }, {
                conditions: _DA,
                rules: [{
                    conditions: xDA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [z4]: Yi
                }, {
                    conditions: vDA,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [z4]: Yi
                }, {
                    endpoint: {
                        url: uDA,
                        properties: aK,
                        headers: aK
                    },
                    [z4]: IZ
                }],
                [z4]: RN
            }, {
                conditions: [PDA],
                rules: [{
                    conditions: [SDA],
                    rules: [{
                        conditions: [cDA, lDA],
                        rules: [{
                            conditions: [{
                                [u8]: jy,
                                [m8]: [Ir1, yDA]
                            }, kDA],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: aK,
                                    headers: aK
                                },
                                [z4]: IZ
                            }],
                            [z4]: RN
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [z4]: Yi
                        }],
                        [z4]: RN
                    }, {
                        conditions: xDA,
                        rules: [{
                            conditions: [{
                                [u8]: jy,
                                [m8]: [yDA, Ir1]
                            }],
                            rules: [{
                                conditions: [{
                                    [u8]: EY,
                                    [m8]: [{
                                        [u8]: Wr1,
                                        [m8]: [pDA, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: aK,
                                    headers: aK
                                },
                                [z4]: IZ
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: aK,
                                    headers: aK
                                },
                                [z4]: IZ
                            }],
                            [z4]: RN
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [z4]: Yi
                        }],
                        [z4]: RN
                    }, {
                        conditions: vDA,
                        rules: [{
                            conditions: [kDA],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: aK,
                                    headers: aK
                                },
                                [z4]: IZ
                            }],
                            [z4]: RN
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [z4]: Yi
                        }],
                        [z4]: RN
                    }, jDA, {
                        endpoint: {
                            url: ODA,
                            properties: aK,
                            headers: aK
                        },
                        [z4]: IZ
                    }],
                    [z4]: RN
                }],
                [z4]: RN
            }, {
                error: "Invalid Configuration: Missing Region",
                [z4]: Yi
            }]
        };
    iDA.ruleSet = KQQ
});
var oDA = E((sDA) => {
    Object.defineProperty(sDA, "__esModule", {
        value: !0
    });
    sDA.defaultEndpointResolver = void 0;
    var CQQ = cp(),
        Jr1 = O7(),
        HQQ = aDA(),
        zQQ = new Jr1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        EQQ = (A, B = {}) => {
            return zQQ.get(A, () => Jr1.resolveEndpoint(HQQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    sDA.defaultEndpointResolver = EQQ;
    Jr1.customEndpointFunctions.aws = CQQ.awsEndpointFunctions
});
var QGA = E((AGA) => {
    Object.defineProperty(AGA, "__esModule", {
        value: !0
    });
    AGA.getRuntimeConfig = void 0;
    var UQQ = YI(),
        wQQ = CB(),
        $QQ = C6(),
        qQQ = VD(),
        tDA = qy(),
        eDA = nB(),
        NQQ = Fr1(),
        LQQ = oDA(),
        MQQ = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? tDA.fromBase64,
                base64Encoder: A?.base64Encoder ?? tDA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? LQQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? NQQ.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new UQQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new wQQ.NoAuthSigner
                }],
                logger: A?.logger ?? new $QQ.NoOpLogger,
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? qQQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? eDA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? eDA.toUtf8
            }
        };
    AGA.getRuntimeConfig = MQQ
});
var YGA = E((FGA) => {
    Object.defineProperty(FGA, "__esModule", {
        value: !0
    });
    FGA.getRuntimeConfig = void 0;
    var RQQ = Eh(),
        OQQ = RQQ.__importDefault(as1()),
        Xr1 = YI(),
        ZGA = S91(),
        PH1 = H4(),
        TQQ = CB(),
        PQQ = mG(),
        DGA = h4(),
        Sh = FZ(),
        GGA = _3(),
        SQQ = dG(),
        jQQ = aD(),
        yQQ = QGA(),
        kQQ = C6(),
        _QQ = cG(),
        xQQ = C6(),
        vQQ = (A) => {
            xQQ.emitWarningIfUnsupportedVersion(process.version);
            let B = _QQ.resolveDefaultsModeConfig(A),
                Q = () => B().then(kQQ.loadConfigsForDefaultMode),
                Z = yQQ.getRuntimeConfig(A);
            Xr1.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Sh.loadConfig(Xr1.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? SQQ.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? ZGA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: OQQ.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4") || (async (F) => await A.credentialDefaultProvider(F?.__config || {})()),
                    signer: new Xr1.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new TQQ.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? Sh.loadConfig(DGA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Sh.loadConfig(PH1.NODE_REGION_CONFIG_OPTIONS, {
                    ...PH1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: GGA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Sh.loadConfig({
                    ...DGA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || jQQ.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? PQQ.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? GGA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Sh.loadConfig(PH1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Sh.loadConfig(PH1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Sh.loadConfig(ZGA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    FGA.getRuntimeConfig = vQQ
});
var XGA = E((WGA) => {
    Object.defineProperty(WGA, "__esModule", {
        value: !0
    });
    WGA.resolveHttpAuthRuntimeConfig = WGA.getHttpAuthExtensionConfiguration = void 0;
    var bQQ = (A) => {
        let {
            httpAuthSchemes: B,
            httpAuthSchemeProvider: Q,
            credentials: Z
        } = A;
        return {
            setHttpAuthScheme(D) {
                let G = B.findIndex((F) => F.schemeId === D.schemeId);
                if (G === -1) B.push(D);
                else B.splice(G, 1, D)
            },
            httpAuthSchemes() {
                return B
            },
            setHttpAuthSchemeProvider(D) {
                Q = D
            },
            httpAuthSchemeProvider() {
                return Q
            },
            setCredentials(D) {
                Z = D
            },
            credentials() {
                return Z
            }
        }
    };
    WGA.getHttpAuthExtensionConfiguration = bQQ;
    var fQQ = (A) => {
        return {
            httpAuthSchemes: A.httpAuthSchemes(),
            httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
            credentials: A.credentials()
        }
    };
    WGA.resolveHttpAuthRuntimeConfig = fQQ
});
var UGA = E((zGA) => {
    Object.defineProperty(zGA, "__esModule", {
        value: !0
    });
    zGA.resolveRuntimeExtensions = void 0;
    var VGA = k91(),
        KGA = VV(),
        CGA = C6(),
        HGA = XGA(),
        gQQ = (A, B) => {
            let Q = Object.assign(VGA.getAwsRegionExtensionConfiguration(A), CGA.getDefaultExtensionConfiguration(A), KGA.getHttpHandlerExtensionConfiguration(A), HGA.getHttpAuthExtensionConfiguration(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, VGA.resolveAwsRegionExtensionConfiguration(Q), CGA.resolveDefaultRuntimeConfig(Q), KGA.resolveHttpHandlerRuntimeConfig(Q), HGA.resolveHttpAuthRuntimeConfig(Q))
        };
    zGA.resolveRuntimeExtensions = gQQ
});
var g91 = E((Kr1) => {
    Object.defineProperty(Kr1, "__esModule", {
        value: !0
    });
    Kr1.STSClient = Kr1.__Client = void 0;
    var wGA = A91(),
        uQQ = B91(),
        mQQ = Q91(),
        $GA = sp(),
        dQQ = H4(),
        Vr1 = CB(),
        cQQ = hG(),
        lQQ = P6(),
        qGA = h4(),
        LGA = C6();
    Object.defineProperty(Kr1, "__Client", {
        enumerable: !0,
        get: function() {
            return LGA.Client
        }
    });
    var NGA = Fr1(),
        pQQ = u91(),
        iQQ = YGA(),
        nQQ = UGA();
    class MGA extends LGA.Client {
        config;
        constructor(...[A]) {
            let B = iQQ.getRuntimeConfig(A || {});
            super(B);
            this.initConfig = B;
            let Q = pQQ.resolveClientEndpointParameters(B),
                Z = $GA.resolveUserAgentConfig(Q),
                D = qGA.resolveRetryConfig(Z),
                G = dQQ.resolveRegionConfig(D),
                F = wGA.resolveHostHeaderConfig(G),
                I = lQQ.resolveEndpointConfig(F),
                Y = NGA.resolveHttpAuthSchemeConfig(I),
                W = nQQ.resolveRuntimeExtensions(Y, A?.extensions || []);
            this.config = W, this.middlewareStack.use($GA.getUserAgentPlugin(this.config)), this.middlewareStack.use(qGA.getRetryPlugin(this.config)), this.middlewareStack.use(cQQ.getContentLengthPlugin(this.config)), this.middlewareStack.use(wGA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(uQQ.getLoggerPlugin(this.config)), this.middlewareStack.use(mQQ.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(Vr1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: NGA.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (J) => new Vr1.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": J.credentials
                })
            })), this.middlewareStack.use(Vr1.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    Kr1.STSClient = MGA
});
var lr1 = E((qA5, cr1) => {
    var {
        defineProperty: SH1,
        getOwnPropertyDescriptor: aQQ,
        getOwnPropertyNames: sQQ
    } = Object, rQQ = Object.prototype.hasOwnProperty, D9 = (A, B) => SH1(A, "name", {
        value: B,
        configurable: !0
    }), oQQ = (A, B) => {
        for (var Q in B) SH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, br1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of sQQ(B))
                if (!rQQ.call(A, D) && D !== Q) SH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = aQQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, tQQ = (A, B, Q) => (br1(A, B, "default"), Q && br1(Q, B, "default")), eQQ = (A) => br1(SH1({}, "__esModule", {
        value: !0
    }), A), hr1 = {};
    oQQ(hr1, {
        AssumeRoleCommand: () => mr1,
        AssumeRoleResponseFilterSensitiveLog: () => PGA,
        AssumeRoleWithWebIdentityCommand: () => dr1,
        AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => vGA,
        AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => bGA,
        ClientInputEndpointParameters: () => p4Q.ClientInputEndpointParameters,
        CredentialsFilterSensitiveLog: () => gr1,
        ExpiredTokenException: () => SGA,
        IDPCommunicationErrorException: () => fGA,
        IDPRejectedClaimException: () => _GA,
        InvalidIdentityTokenException: () => xGA,
        MalformedPolicyDocumentException: () => jGA,
        PackedPolicyTooLargeException: () => yGA,
        RegionDisabledException: () => kGA,
        STS: () => aGA,
        STSServiceException: () => hO,
        decorateDefaultCredentialProvider: () => a4Q,
        getDefaultRoleAssumer: () => AFA,
        getDefaultRoleAssumerWithWebIdentity: () => BFA
    });
    cr1.exports = eQQ(hr1);
    tQQ(hr1, g91(), cr1.exports);
    var A4Q = C6(),
        B4Q = P6(),
        Q4Q = y3(),
        Z4Q = C6(),
        D4Q = u91(),
        TGA = C6(),
        G4Q = C6(),
        hO = class A extends G4Q.ServiceException {
            static {
                D9(this, "STSServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        gr1 = D9((A) => ({
            ...A,
            ...A.SecretAccessKey && {
                SecretAccessKey: TGA.SENSITIVE_STRING
            }
        }), "CredentialsFilterSensitiveLog"),
        PGA = D9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: gr1(A.Credentials)
            }
        }), "AssumeRoleResponseFilterSensitiveLog"),
        SGA = class A extends hO {
            static {
                D9(this, "ExpiredTokenException")
            }
            name = "ExpiredTokenException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ExpiredTokenException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        jGA = class A extends hO {
            static {
                D9(this, "MalformedPolicyDocumentException")
            }
            name = "MalformedPolicyDocumentException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "MalformedPolicyDocumentException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        yGA = class A extends hO {
            static {
                D9(this, "PackedPolicyTooLargeException")
            }
            name = "PackedPolicyTooLargeException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "PackedPolicyTooLargeException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        kGA = class A extends hO {
            static {
                D9(this, "RegionDisabledException")
            }
            name = "RegionDisabledException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "RegionDisabledException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        _GA = class A extends hO {
            static {
                D9(this, "IDPRejectedClaimException")
            }
            name = "IDPRejectedClaimException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "IDPRejectedClaimException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        xGA = class A extends hO {
            static {
                D9(this, "InvalidIdentityTokenException")
            }
            name = "InvalidIdentityTokenException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "InvalidIdentityTokenException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        vGA = D9((A) => ({
            ...A,
            ...A.WebIdentityToken && {
                WebIdentityToken: TGA.SENSITIVE_STRING
            }
        }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog"),
        bGA = D9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: gr1(A.Credentials)
            }
        }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog"),
        fGA = class A extends hO {
            static {
                D9(this, "IDPCommunicationErrorException")
            }
            name = "IDPCommunicationErrorException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "IDPCommunicationErrorException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        ur1 = YI(),
        F4Q = VV(),
        H5 = C6(),
        I4Q = D9(async (A, B) => {
            let Q = cGA,
                Z;
            return Z = nGA({
                ...U4Q(A, B),
                [pGA]: b4Q,
                [iGA]: lGA
            }), dGA(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleCommand"),
        Y4Q = D9(async (A, B) => {
            let Q = cGA,
                Z;
            return Z = nGA({
                ...w4Q(A, B),
                [pGA]: f4Q,
                [iGA]: lGA
            }), dGA(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleWithWebIdentityCommand"),
        W4Q = D9(async (A, B) => {
            if (A.statusCode >= 300) return hGA(A, B);
            let Q = await ur1.parseXmlBody(A.body, B),
                Z = {};
            return Z = O4Q(Q.AssumeRoleResult, B), {
                $metadata: gO(A),
                ...Z
            }
        }, "de_AssumeRoleCommand"),
        J4Q = D9(async (A, B) => {
            if (A.statusCode >= 300) return hGA(A, B);
            let Q = await ur1.parseXmlBody(A.body, B),
                Z = {};
            return Z = T4Q(Q.AssumeRoleWithWebIdentityResult, B), {
                $metadata: gO(A),
                ...Z
            }
        }, "de_AssumeRoleWithWebIdentityCommand"),
        hGA = D9(async (A, B) => {
            let Q = {
                    ...A,
                    body: await ur1.parseXmlErrorBody(A.body, B)
                },
                Z = h4Q(A, Q.body);
            switch (Z) {
                case "ExpiredTokenException":
                case "com.amazonaws.sts#ExpiredTokenException":
                    throw await X4Q(Q, B);
                case "MalformedPolicyDocument":
                case "com.amazonaws.sts#MalformedPolicyDocumentException":
                    throw await H4Q(Q, B);
                case "PackedPolicyTooLarge":
                case "com.amazonaws.sts#PackedPolicyTooLargeException":
                    throw await z4Q(Q, B);
                case "RegionDisabledException":
                case "com.amazonaws.sts#RegionDisabledException":
                    throw await E4Q(Q, B);
                case "IDPCommunicationError":
                case "com.amazonaws.sts#IDPCommunicationErrorException":
                    throw await V4Q(Q, B);
                case "IDPRejectedClaim":
                case "com.amazonaws.sts#IDPRejectedClaimException":
                    throw await K4Q(Q, B);
                case "InvalidIdentityToken":
                case "com.amazonaws.sts#InvalidIdentityTokenException":
                    throw await C4Q(Q, B);
                default:
                    let D = Q.body;
                    return v4Q({
                        output: A,
                        parsedBody: D.Error,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        X4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = P4Q(Q.Error, B),
                D = new SGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_ExpiredTokenExceptionRes"),
        V4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = S4Q(Q.Error, B),
                D = new fGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_IDPCommunicationErrorExceptionRes"),
        K4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = j4Q(Q.Error, B),
                D = new _GA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_IDPRejectedClaimExceptionRes"),
        C4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = y4Q(Q.Error, B),
                D = new xGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_InvalidIdentityTokenExceptionRes"),
        H4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = k4Q(Q.Error, B),
                D = new jGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_MalformedPolicyDocumentExceptionRes"),
        z4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = _4Q(Q.Error, B),
                D = new yGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_PackedPolicyTooLargeExceptionRes"),
        E4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = x4Q(Q.Error, B),
                D = new kGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_RegionDisabledExceptionRes"),
        U4Q = D9((A, B) => {
            let Q = {};
            if (A[Hi] != null) Q[Hi] = A[Hi];
            if (A[zi] != null) Q[zi] = A[zi];
            if (A[Ki] != null) {
                let Z = gGA(A[Ki], B);
                if (A[Ki]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Vi] != null) Q[Vi] = A[Vi];
            if (A[Xi] != null) Q[Xi] = A[Xi];
            if (A[jr1] != null) {
                let Z = R4Q(A[jr1], B);
                if (A[jr1]?.length === 0) Q.Tags = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `Tags.${D}`;
                    Q[F] = G
                })
            }
            if (A[kr1] != null) {
                let Z = M4Q(A[kr1], B);
                if (A[kr1]?.length === 0) Q.TransitiveTagKeys = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `TransitiveTagKeys.${D}`;
                    Q[F] = G
                })
            }
            if (A[$r1] != null) Q[$r1] = A[$r1];
            if (A[Pr1] != null) Q[Pr1] = A[Pr1];
            if (A[yr1] != null) Q[yr1] = A[yr1];
            if (A[fO] != null) Q[fO] = A[fO];
            if (A[Lr1] != null) {
                let Z = N4Q(A[Lr1], B);
                if (A[Lr1]?.length === 0) Q.ProvidedContexts = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `ProvidedContexts.${D}`;
                    Q[F] = G
                })
            }
            return Q
        }, "se_AssumeRoleRequest"),
        w4Q = D9((A, B) => {
            let Q = {};
            if (A[Hi] != null) Q[Hi] = A[Hi];
            if (A[zi] != null) Q[zi] = A[zi];
            if (A[xr1] != null) Q[xr1] = A[xr1];
            if (A[Mr1] != null) Q[Mr1] = A[Mr1];
            if (A[Ki] != null) {
                let Z = gGA(A[Ki], B);
                if (A[Ki]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Vi] != null) Q[Vi] = A[Vi];
            if (A[Xi] != null) Q[Xi] = A[Xi];
            return Q
        }, "se_AssumeRoleWithWebIdentityRequest"),
        gGA = D9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = $4Q(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_policyDescriptorListType"),
        $4Q = D9((A, B) => {
            let Q = {};
            if (A[vr1] != null) Q[vr1] = A[vr1];
            return Q
        }, "se_PolicyDescriptorType"),
        q4Q = D9((A, B) => {
            let Q = {};
            if (A[Nr1] != null) Q[Nr1] = A[Nr1];
            if (A[Ur1] != null) Q[Ur1] = A[Ur1];
            return Q
        }, "se_ProvidedContext"),
        N4Q = D9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = q4Q(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_ProvidedContextsListType"),
        L4Q = D9((A, B) => {
            let Q = {};
            if (A[qr1] != null) Q[qr1] = A[qr1];
            if (A[_r1] != null) Q[_r1] = A[_r1];
            return Q
        }, "se_Tag"),
        M4Q = D9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                Q[`member.${Z}`] = D, Z++
            }
            return Q
        }, "se_tagKeyListType"),
        R4Q = D9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = L4Q(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_tagListType"),
        uGA = D9((A, B) => {
            let Q = {};
            if (A[Hr1] != null) Q[Hr1] = H5.expectString(A[Hr1]);
            if (A[zr1] != null) Q[zr1] = H5.expectString(A[zr1]);
            return Q
        }, "de_AssumedRoleUser"),
        O4Q = D9((A, B) => {
            let Q = {};
            if (A[Ji] != null) Q[Ji] = mGA(A[Ji], B);
            if (A[Wi] != null) Q[Wi] = uGA(A[Wi], B);
            if (A[Ci] != null) Q[Ci] = H5.strictParseInt32(A[Ci]);
            if (A[fO] != null) Q[fO] = H5.expectString(A[fO]);
            return Q
        }, "de_AssumeRoleResponse"),
        T4Q = D9((A, B) => {
            let Q = {};
            if (A[Ji] != null) Q[Ji] = mGA(A[Ji], B);
            if (A[Tr1] != null) Q[Tr1] = H5.expectString(A[Tr1]);
            if (A[Wi] != null) Q[Wi] = uGA(A[Wi], B);
            if (A[Ci] != null) Q[Ci] = H5.strictParseInt32(A[Ci]);
            if (A[Rr1] != null) Q[Rr1] = H5.expectString(A[Rr1]);
            if (A[Er1] != null) Q[Er1] = H5.expectString(A[Er1]);
            if (A[fO] != null) Q[fO] = H5.expectString(A[fO]);
            return Q
        }, "de_AssumeRoleWithWebIdentityResponse"),
        mGA = D9((A, B) => {
            let Q = {};
            if (A[Cr1] != null) Q[Cr1] = H5.expectString(A[Cr1]);
            if (A[Or1] != null) Q[Or1] = H5.expectString(A[Or1]);
            if (A[Sr1] != null) Q[Sr1] = H5.expectString(A[Sr1]);
            if (A[wr1] != null) Q[wr1] = H5.expectNonNull(H5.parseRfc3339DateTimeWithOffset(A[wr1]));
            return Q
        }, "de_Credentials"),
        P4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_ExpiredTokenException"),
        S4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_IDPCommunicationErrorException"),
        j4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_IDPRejectedClaimException"),
        y4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_InvalidIdentityTokenException"),
        k4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_MalformedPolicyDocumentException"),
        _4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_PackedPolicyTooLargeException"),
        x4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_RegionDisabledException"),
        gO = D9((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        v4Q = H5.withBaseException(hO),
        dGA = D9(async (A, B, Q, Z, D) => {
            let {
                hostname: G,
                protocol: F = "https",
                port: I,
                path: Y
            } = await A.endpoint(), W = {
                protocol: F,
                hostname: G,
                port: I,
                method: "POST",
                path: Y.endsWith("/") ? Y.slice(0, -1) + Q : Y + Q,
                headers: B
            };
            if (Z !== void 0) W.hostname = Z;
            if (D !== void 0) W.body = D;
            return new F4Q.HttpRequest(W)
        }, "buildHttpRpcRequest"),
        cGA = {
            "content-type": "application/x-www-form-urlencoded"
        },
        lGA = "2011-06-15",
        pGA = "Action",
        Cr1 = "AccessKeyId",
        b4Q = "AssumeRole",
        Hr1 = "AssumedRoleId",
        Wi = "AssumedRoleUser",
        f4Q = "AssumeRoleWithWebIdentity",
        zr1 = "Arn",
        Er1 = "Audience",
        Ji = "Credentials",
        Ur1 = "ContextAssertion",
        Xi = "DurationSeconds",
        wr1 = "Expiration",
        $r1 = "ExternalId",
        qr1 = "Key",
        Vi = "Policy",
        Ki = "PolicyArns",
        Nr1 = "ProviderArn",
        Lr1 = "ProvidedContexts",
        Mr1 = "ProviderId",
        Ci = "PackedPolicySize",
        Rr1 = "Provider",
        Hi = "RoleArn",
        zi = "RoleSessionName",
        Or1 = "SecretAccessKey",
        Tr1 = "SubjectFromWebIdentityToken",
        fO = "SourceIdentity",
        Pr1 = "SerialNumber",
        Sr1 = "SessionToken",
        jr1 = "Tags",
        yr1 = "TokenCode",
        kr1 = "TransitiveTagKeys",
        iGA = "Version",
        _r1 = "Value",
        xr1 = "WebIdentityToken",
        vr1 = "arn",
        sD = "message",
        nGA = D9((A) => Object.entries(A).map(([B, Q]) => H5.extendedEncodeURIComponent(B) + "=" + H5.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString"),
        h4Q = D9((A, B) => {
            if (B.Error?.Code !== void 0) return B.Error.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadQueryErrorCode"),
        mr1 = class extends Z4Q.Command.classBuilder().ep(D4Q.commonParams).m(function(A, B, Q, Z) {
            return [Q4Q.getSerdePlugin(Q, this.serialize, this.deserialize), B4Q.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(void 0, PGA).ser(I4Q).de(W4Q).build() {
            static {
                D9(this, "AssumeRoleCommand")
            }
        },
        g4Q = P6(),
        u4Q = y3(),
        m4Q = C6(),
        d4Q = u91(),
        dr1 = class extends m4Q.Command.classBuilder().ep(d4Q.commonParams).m(function(A, B, Q, Z) {
            return [u4Q.getSerdePlugin(Q, this.serialize, this.deserialize), g4Q.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(vGA, bGA).ser(Y4Q).de(J4Q).build() {
            static {
                D9(this, "AssumeRoleWithWebIdentityCommand")
            }
        },
        c4Q = g91(),
        l4Q = {
            AssumeRoleCommand: mr1,
            AssumeRoleWithWebIdentityCommand: dr1
        },
        aGA = class extends c4Q.STSClient {
            static {
                D9(this, "STS")
            }
        };
    A4Q.createAggregatedClient(l4Q, aGA);
    var p4Q = u91(),
        fr1 = Ww(),
        OGA = "us-east-1",
        sGA = D9((A) => {
            if (typeof A?.Arn === "string") {
                let B = A.Arn.split(":");
                if (B.length > 4 && B[4] !== "") return B[4]
            }
            return
        }, "getAccountIdFromAssumedRoleUser"),
        rGA = D9(async (A, B, Q) => {
            let Z = typeof A === "function" ? await A() : A,
                D = typeof B === "function" ? await B() : B;
            return Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${D} (parent client)`, `${OGA} (STS default)`), Z ?? D ?? OGA
        }, "resolveRegion"),
        i4Q = D9((A, B) => {
            let Q, Z;
            return async (D, G) => {
                if (Z = D, !Q) {
                    let {
                        logger: J = A?.parentClientConfig?.logger,
                        region: X,
                        requestHandler: V = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: K
                    } = A, C = await rGA(X, A?.parentClientConfig?.region, K), H = !oGA(V);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        credentialDefaultProvider: D9(() => async () => Z, "credentialDefaultProvider"),
                        region: C,
                        requestHandler: H ? V : void 0,
                        logger: J
                    })
                }
                let {
                    Credentials: F,
                    AssumedRoleUser: I
                } = await Q.send(new mr1(G));
                if (!F || !F.AccessKeyId || !F.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRole call with role ${G.RoleArn}`);
                let Y = sGA(I),
                    W = {
                        accessKeyId: F.AccessKeyId,
                        secretAccessKey: F.SecretAccessKey,
                        sessionToken: F.SessionToken,
                        expiration: F.Expiration,
                        ...F.CredentialScope && {
                            credentialScope: F.CredentialScope
                        },
                        ...Y && {
                            accountId: Y
                        }
                    };
                return fr1.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, "getDefaultRoleAssumer"),
        n4Q = D9((A, B) => {
            let Q;
            return async (Z) => {
                if (!Q) {
                    let {
                        logger: Y = A?.parentClientConfig?.logger,
                        region: W,
                        requestHandler: J = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: X
                    } = A, V = await rGA(W, A?.parentClientConfig?.region, X), K = !oGA(J);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        region: V,
                        requestHandler: K ? J : void 0,
                        logger: Y
                    })
                }
                let {
                    Credentials: D,
                    AssumedRoleUser: G
                } = await Q.send(new dr1(Z));
                if (!D || !D.AccessKeyId || !D.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
                let F = sGA(G),
                    I = {
                        accessKeyId: D.AccessKeyId,
                        secretAccessKey: D.SecretAccessKey,
                        sessionToken: D.SessionToken,
                        expiration: D.Expiration,
                        ...D.CredentialScope && {
                            credentialScope: D.CredentialScope
                        },
                        ...F && {
                            accountId: F
                        }
                    };
                if (F) fr1.setCredentialFeature(I, "RESOLVED_ACCOUNT_ID", "T");
                return fr1.setCredentialFeature(I, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), I
            }
        }, "getDefaultRoleAssumerWithWebIdentity"),
        oGA = D9((A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, "isH2"),
        tGA = g91(),
        eGA = D9((A, B) => {
            if (!B) return A;
            else return class Q extends A {
                static {
                    D9(this, "CustomizableSTSClient")
                }
                constructor(Z) {
                    super(Z);
                    for (let D of B) this.middlewareStack.use(D)
                }
            }
        }, "getCustomizableStsClientCtor"),
        AFA = D9((A = {}, B) => i4Q(A, eGA(tGA.STSClient, B)), "getDefaultRoleAssumer"),
        BFA = D9((A = {}, B) => n4Q(A, eGA(tGA.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity"),
        a4Q = D9((A) => (B) => A({
            roleAssumer: AFA(B),
            roleAssumerWithWebIdentity: BFA(B),
            ...B
        }), "decorateDefaultCredentialProvider")
});
var nr1 = E((RA5, DFA) => {
    var {
        defineProperty: jH1,
        getOwnPropertyDescriptor: s4Q,
        getOwnPropertyNames: r4Q
    } = Object, o4Q = Object.prototype.hasOwnProperty, ir1 = (A, B) => jH1(A, "name", {
        value: B,
        configurable: !0
    }), t4Q = (A, B) => {
        for (var Q in B) jH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, e4Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of r4Q(B))
                if (!o4Q.call(A, D) && D !== Q) jH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = s4Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, A6Q = (A) => e4Q(jH1({}, "__esModule", {
        value: !0
    }), A), ZFA = {};
    t4Q(ZFA, {
        fromProcess: () => F6Q
    });
    DFA.exports = A6Q(ZFA);
    var QFA = G3(),
        pr1 = Z9(),
        B6Q = W1("child_process"),
        Q6Q = W1("util"),
        Z6Q = Ww(),
        D6Q = ir1((A, B, Q) => {
            if (B.Version !== 1) throw Error(`Profile ${A} credential_process did not return Version 1.`);
            if (B.AccessKeyId === void 0 || B.SecretAccessKey === void 0) throw Error(`Profile ${A} credential_process returned invalid credentials.`);
            if (B.Expiration) {
                let G = new Date;
                if (new Date(B.Expiration) < G) throw Error(`Profile ${A} credential_process returned expired credentials.`)
            }
            let Z = B.AccountId;
            if (!Z && Q?.[A]?.aws_account_id) Z = Q[A].aws_account_id;
            let D = {
                accessKeyId: B.AccessKeyId,
                secretAccessKey: B.SecretAccessKey,
                ...B.SessionToken && {
                    sessionToken: B.SessionToken
                },
                ...B.Expiration && {
                    expiration: new Date(B.Expiration)
                },
                ...B.CredentialScope && {
                    credentialScope: B.CredentialScope
                },
                ...Z && {
                    accountId: Z
                }
            };
            return Z6Q.setCredentialFeature(D, "CREDENTIALS_PROCESS", "w"), D
        }, "getValidatedProcessCredentials"),
        G6Q = ir1(async (A, B, Q) => {
            let Z = B[A];
            if (B[A]) {
                let D = Z.credential_process;
                if (D !== void 0) {
                    let G = Q6Q.promisify(B6Q.exec);
                    try {
                        let {
                            stdout: F
                        } = await G(D), I;
                        try {
                            I = JSON.parse(F.trim())
                        } catch {
                            throw Error(`Profile ${A} credential_process returned invalid JSON.`)
                        }
                        return D6Q(A, I, B)
                    } catch (F) {
                        throw new pr1.CredentialsProviderError(F.message, {
                            logger: Q
                        })
                    }
                } else throw new pr1.CredentialsProviderError(`Profile ${A} did not contain credential_process.`, {
                    logger: Q
                })
            } else throw new pr1.CredentialsProviderError(`Profile ${A} could not be found in shared credentials file.`, {
                logger: Q
            })
        }, "resolveProcessCredentials"),
        F6Q = ir1((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
            let Q = await QFA.parseKnownFiles(A);
            return G6Q(QFA.getProfileName({
                profile: A.profile ?? B?.profile
            }), Q, A.logger)
        }, "fromProcess")
});
var ar1 = E((ON) => {
    var I6Q = ON && ON.__createBinding || (Object.create ? function(A, B, Q, Z) {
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
        Y6Q = ON && ON.__setModuleDefault || (Object.create ? function(A, B) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: B
            })
        } : function(A, B) {
            A.default = B
        }),
        W6Q = ON && ON.__importStar || function() {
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
                        if (Z[D] !== "default") I6Q(Q, B, Z[D])
                }
                return Y6Q(Q, B), Q
            }
        }();
    Object.defineProperty(ON, "__esModule", {
        value: !0
    });
    ON.fromWebToken = void 0;
    var J6Q = (A) => async (B) => {
        A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromWebToken");
        let {
            roleArn: Q,
            roleSessionName: Z,
            webIdentityToken: D,
            providerId: G,
            policyArns: F,
            policy: I,
            durationSeconds: Y
        } = A, {
            roleAssumerWithWebIdentity: W
        } = A;
        if (!W) {
            let {
                getDefaultRoleAssumerWithWebIdentity: J
            } = await Promise.resolve().then(() => W6Q(lr1()));
            W = J({
                ...A.clientConfig,
                credentialProviderLogger: A.logger,
                parentClientConfig: {
                    ...B?.callerClientConfig,
                    ...A.parentClientConfig
                }
            }, A.clientPlugins)
        }
        return W({
            RoleArn: Q,
            RoleSessionName: Z ?? `aws-sdk-js-session-${Date.now()}`,
            WebIdentityToken: D,
            ProviderId: G,
            PolicyArns: F,
            Policy: I,
            DurationSeconds: Y
        })
    };
    ON.fromWebToken = J6Q
});
var YFA = E((FFA) => {
    Object.defineProperty(FFA, "__esModule", {
        value: !0
    });
    FFA.fromTokenFile = void 0;
    var X6Q = Ww(),
        V6Q = Z9(),
        K6Q = W1("fs"),
        C6Q = ar1(),
        GFA = "AWS_WEB_IDENTITY_TOKEN_FILE",
        H6Q = "AWS_ROLE_ARN",
        z6Q = "AWS_ROLE_SESSION_NAME",
        E6Q = (A = {}) => async () => {
            A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
            let B = A?.webIdentityTokenFile ?? process.env[GFA],
                Q = A?.roleArn ?? process.env[H6Q],
                Z = A?.roleSessionName ?? process.env[z6Q];
            if (!B || !Q) throw new V6Q.CredentialsProviderError("Web identity configuration not specified", {
                logger: A.logger
            });
            let D = await C6Q.fromWebToken({
                ...A,
                webIdentityToken: K6Q.readFileSync(B, {
                    encoding: "ascii"
                }),
                roleArn: Q,
                roleSessionName: Z
            })();
            if (B === process.env[GFA]) X6Q.setCredentialFeature(D, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
            return D
        };
    FFA.fromTokenFile = E6Q
});
var or1 = E((PA5, yH1) => {
    var {
        defineProperty: WFA,
        getOwnPropertyDescriptor: U6Q,
        getOwnPropertyNames: w6Q
    } = Object, $6Q = Object.prototype.hasOwnProperty, sr1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of w6Q(B))
                if (!$6Q.call(A, D) && D !== Q) WFA(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = U6Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, JFA = (A, B, Q) => (sr1(A, B, "default"), Q && sr1(Q, B, "default")), q6Q = (A) => sr1(WFA({}, "__esModule", {
        value: !0
    }), A), rr1 = {};
    yH1.exports = q6Q(rr1);
    JFA(rr1, YFA(), yH1.exports);
    JFA(rr1, ar1(), yH1.exports)
});
var UFA = E((SA5, EFA) => {
    var {
        create: N6Q,
        defineProperty: d91,
        getOwnPropertyDescriptor: L6Q,
        getOwnPropertyNames: M6Q,
        getPrototypeOf: R6Q
    } = Object, O6Q = Object.prototype.hasOwnProperty, lG = (A, B) => d91(A, "name", {
        value: B,
        configurable: !0
    }), T6Q = (A, B) => {
        for (var Q in B) d91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, CFA = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of M6Q(B))
                if (!O6Q.call(A, D) && D !== Q) d91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = L6Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, ky = (A, B, Q) => (Q = A != null ? N6Q(R6Q(A)) : {}, CFA(B || !A || !A.__esModule ? d91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), P6Q = (A) => CFA(d91({}, "__esModule", {
        value: !0
    }), A), HFA = {};
    T6Q(HFA, {
        fromIni: () => u6Q
    });
    EFA.exports = P6Q(HFA);
    var er1 = G3(),
        _y = Ww(),
        m91 = Z9(),
        S6Q = lG((A, B, Q) => {
            let Z = {
                EcsContainer: lG(async (D) => {
                    let {
                        fromHttp: G
                    } = await Promise.resolve().then(() => ky(xs1())), {
                        fromContainerMetadata: F
                    } = await Promise.resolve().then(() => ky(TF()));
                    return Q?.debug("@aws-sdk/credential-provider-ini - credential_source is EcsContainer"), async () => m91.chain(G(D ?? {}), F(D))().then(tr1)
                }, "EcsContainer"),
                Ec2InstanceMetadata: lG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Ec2InstanceMetadata");
                    let {
                        fromInstanceMetadata: G
                    } = await Promise.resolve().then(() => ky(TF()));
                    return async () => G(D)().then(tr1)
                }, "Ec2InstanceMetadata"),
                Environment: lG(async (D) => {
                    Q?.debug("@aws-sdk/credential-provider-ini - credential_source is Environment");
                    let {
                        fromEnv: G
                    } = await Promise.resolve().then(() => ky(Os1()));
                    return async () => G(D)().then(tr1)
                }, "Environment")
            };
            if (A in Z) return Z[A];
            else throw new m91.CredentialsProviderError(`Unsupported credential source in profile ${B}. Got ${A}, expected EcsContainer or Ec2InstanceMetadata or Environment.`, {
                logger: Q
            })
        }, "resolveCredentialSource"),
        tr1 = lG((A) => _y.setCredentialFeature(A, "CREDENTIALS_PROFILE_NAMED_PROVIDER", "p"), "setNamedProvider"),
        j6Q = lG((A, {
            profile: B = "default",
            logger: Q
        } = {}) => {
            return Boolean(A) && typeof A === "object" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1 && ["undefined", "string"].indexOf(typeof A.external_id) > -1 && ["undefined", "string"].indexOf(typeof A.mfa_serial) > -1 && (y6Q(A, {
                profile: B,
                logger: Q
            }) || k6Q(A, {
                profile: B,
                logger: Q
            }))
        }, "isAssumeRoleProfile"),
        y6Q = lG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.source_profile === "string" && typeof A.credential_source === "undefined";
            if (Z) Q?.debug?.(`    ${B} isAssumeRoleWithSourceProfile source_profile=${A.source_profile}`);
            return Z
        }, "isAssumeRoleWithSourceProfile"),
        k6Q = lG((A, {
            profile: B,
            logger: Q
        }) => {
            let Z = typeof A.credential_source === "string" && typeof A.source_profile === "undefined";
            if (Z) Q?.debug?.(`    ${B} isCredentialSourceProfile credential_source=${A.credential_source}`);
            return Z
        }, "isCredentialSourceProfile"),
        _6Q = lG(async (A, B, Q, Z = {}) => {
            Q.logger?.debug("@aws-sdk/credential-provider-ini - resolveAssumeRoleCredentials (STS)");
            let D = B[A],
                {
                    source_profile: G,
                    region: F
                } = D;
            if (!Q.roleAssumer) {
                let {
                    getDefaultRoleAssumer: Y
                } = await Promise.resolve().then(() => ky(lr1()));
                Q.roleAssumer = Y({
                    ...Q.clientConfig,
                    credentialProviderLogger: Q.logger,
                    parentClientConfig: {
                        ...Q?.parentClientConfig,
                        region: F ?? Q?.parentClientConfig?.region
                    }
                }, Q.clientPlugins)
            }
            if (G && G in Z) throw new m91.CredentialsProviderError(`Detected a cycle attempting to resolve credentials for profile ${er1.getProfileName(Q)}. Profiles visited: ` + Object.keys(Z).join(", "), {
                logger: Q.logger
            });
            Q.logger?.debug(`@aws-sdk/credential-provider-ini - finding credential resolver using ${G?`source_profile=[${G}]`:`profile=[${A}]`}`);
            let I = G ? zFA(G, B, Q, {
                ...Z,
                [G]: !0
            }, XFA(B[G] ?? {})) : (await S6Q(D.credential_source, A, Q.logger)(Q))();
            if (XFA(D)) return I.then((Y) => _y.setCredentialFeature(Y, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"));
            else {
                let Y = {
                        RoleArn: D.role_arn,
                        RoleSessionName: D.role_session_name || `aws-sdk-js-${Date.now()}`,
                        ExternalId: D.external_id,
                        DurationSeconds: parseInt(D.duration_seconds || "3600", 10)
                    },
                    {
                        mfa_serial: W
                    } = D;
                if (W) {
                    if (!Q.mfaCodeProvider) throw new m91.CredentialsProviderError(`Profile ${A} requires multi-factor authentication, but no MFA code callback was provided.`, {
                        logger: Q.logger,
                        tryNextLink: !1
                    });
                    Y.SerialNumber = W, Y.TokenCode = await Q.mfaCodeProvider(W)
                }
                let J = await I;
                return Q.roleAssumer(J, Y).then((X) => _y.setCredentialFeature(X, "CREDENTIALS_PROFILE_SOURCE_PROFILE", "o"))
            }
        }, "resolveAssumeRoleCredentials"),
        XFA = lG((A) => {
            return !A.role_arn && !!A.credential_source
        }, "isCredentialSourceWithoutRoleArn"),
        x6Q = lG((A) => Boolean(A) && typeof A === "object" && typeof A.credential_process === "string", "isProcessProfile"),
        v6Q = lG(async (A, B) => Promise.resolve().then(() => ky(nr1())).then(({
            fromProcess: Q
        }) => Q({
            ...A,
            profile: B
        })().then((Z) => _y.setCredentialFeature(Z, "CREDENTIALS_PROFILE_PROCESS", "v"))), "resolveProcessCredentials"),
        b6Q = lG(async (A, B, Q = {}) => {
            let {
                fromSSO: Z
            } = await Promise.resolve().then(() => ky(Dr1()));
            return Z({
                profile: A,
                logger: Q.logger,
                parentClientConfig: Q.parentClientConfig,
                clientConfig: Q.clientConfig
            })().then((D) => {
                if (B.sso_session) return _y.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO", "r");
                else return _y.setCredentialFeature(D, "CREDENTIALS_PROFILE_SSO_LEGACY", "t")
            })
        }, "resolveSsoCredentials"),
        f6Q = lG((A) => A && (typeof A.sso_start_url === "string" || typeof A.sso_account_id === "string" || typeof A.sso_session === "string" || typeof A.sso_region === "string" || typeof A.sso_role_name === "string"), "isSsoProfile"),
        VFA = lG((A) => Boolean(A) && typeof A === "object" && typeof A.aws_access_key_id === "string" && typeof A.aws_secret_access_key === "string" && ["undefined", "string"].indexOf(typeof A.aws_session_token) > -1 && ["undefined", "string"].indexOf(typeof A.aws_account_id) > -1, "isStaticCredsProfile"),
        KFA = lG(async (A, B) => {
            B?.logger?.debug("@aws-sdk/credential-provider-ini - resolveStaticCredentials");
            let Q = {
                accessKeyId: A.aws_access_key_id,
                secretAccessKey: A.aws_secret_access_key,
                sessionToken: A.aws_session_token,
                ...A.aws_credential_scope && {
                    credentialScope: A.aws_credential_scope
                },
                ...A.aws_account_id && {
                    accountId: A.aws_account_id
                }
            };
            return _y.setCredentialFeature(Q, "CREDENTIALS_PROFILE", "n")
        }, "resolveStaticCredentials"),
        h6Q = lG((A) => Boolean(A) && typeof A === "object" && typeof A.web_identity_token_file === "string" && typeof A.role_arn === "string" && ["undefined", "string"].indexOf(typeof A.role_session_name) > -1, "isWebIdentityProfile"),
        g6Q = lG(async (A, B) => Promise.resolve().then(() => ky(or1())).then(({
            fromTokenFile: Q
        }) => Q({
            webIdentityTokenFile: A.web_identity_token_file,
            roleArn: A.role_arn,
            roleSessionName: A.role_session_name,
            roleAssumerWithWebIdentity: B.roleAssumerWithWebIdentity,
            logger: B.logger,
            parentClientConfig: B.parentClientConfig
        })().then((Z) => _y.setCredentialFeature(Z, "CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN", "q"))), "resolveWebIdentityCredentials"),
        zFA = lG(async (A, B, Q, Z = {}, D = !1) => {
            let G = B[A];
            if (Object.keys(Z).length > 0 && VFA(G)) return KFA(G, Q);
            if (D || j6Q(G, {
                    profile: A,
                    logger: Q.logger
                })) return _6Q(A, B, Q, Z);
            if (VFA(G)) return KFA(G, Q);
            if (h6Q(G)) return g6Q(G, Q);
            if (x6Q(G)) return v6Q(Q, A);
            if (f6Q(G)) return await b6Q(A, G, Q);
            throw new m91.CredentialsProviderError(`Could not resolve credentials using profile: [${A}] in configuration/credentials file(s).`, {
                logger: Q.logger
            })
        }, "resolveProfileData"),
        u6Q = lG((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            let Q = {
                ...A,
                parentClientConfig: {
                    ...B,
                    ...A.parentClientConfig
                }
            };
            Q.logger?.debug("@aws-sdk/credential-provider-ini - fromIni");
            let Z = await er1.parseKnownFiles(Q);
            return zFA(er1.getProfileName({
                profile: A.profile ?? B?.profile
            }), Z, Q)
        }, "fromIni")
});
var OFA = E((jA5, RFA) => {
    var {
        create: m6Q,
        defineProperty: c91,
        getOwnPropertyDescriptor: d6Q,
        getOwnPropertyNames: c6Q,
        getPrototypeOf: l6Q
    } = Object, p6Q = Object.prototype.hasOwnProperty, kH1 = (A, B) => c91(A, "name", {
        value: B,
        configurable: !0
    }), i6Q = (A, B) => {
        for (var Q in B) c91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, qFA = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of c6Q(B))
                if (!p6Q.call(A, D) && D !== Q) c91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = d6Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ei = (A, B, Q) => (Q = A != null ? m6Q(l6Q(A)) : {}, qFA(B || !A || !A.__esModule ? c91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), n6Q = (A) => qFA(c91({}, "__esModule", {
        value: !0
    }), A), NFA = {};
    i6Q(NFA, {
        credentialsTreatedAsExpired: () => MFA,
        credentialsWillNeedRefresh: () => LFA,
        defaultProvider: () => r6Q
    });
    RFA.exports = n6Q(NFA);
    var Ao1 = Os1(),
        a6Q = G3(),
        jh = Z9(),
        wFA = "AWS_EC2_METADATA_DISABLED",
        s6Q = kH1(async (A) => {
            let {
                ENV_CMDS_FULL_URI: B,
                ENV_CMDS_RELATIVE_URI: Q,
                fromContainerMetadata: Z,
                fromInstanceMetadata: D
            } = await Promise.resolve().then(() => Ei(TF()));
            if (process.env[Q] || process.env[B]) {
                A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
                let {
                    fromHttp: G
                } = await Promise.resolve().then(() => Ei(xs1()));
                return jh.chain(G(A), Z(A))
            }
            if (process.env[wFA] && process.env[wFA] !== "false") return async () => {
                throw new jh.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
                    logger: A.logger
                })
            };
            return A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), D(A)
        }, "remoteProvider"),
        $FA = !1,
        r6Q = kH1((A = {}) => jh.memoize(jh.chain(async () => {
            if (A.profile ?? process.env[a6Q.ENV_PROFILE]) {
                if (process.env[Ao1.ENV_KEY] && process.env[Ao1.ENV_SECRET]) {
                    if (!$FA)(A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`), $FA = !0
                }
                throw new jh.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
                    logger: A.logger,
                    tryNextLink: !0
                })
            }
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), Ao1.fromEnv(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
            let {
                ssoStartUrl: B,
                ssoAccountId: Q,
                ssoRegion: Z,
                ssoRoleName: D,
                ssoSession: G
            } = A;
            if (!B && !Q && !Z && !D && !G) throw new jh.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
                logger: A.logger
            });
            let {
                fromSSO: F
            } = await Promise.resolve().then(() => Ei(Dr1()));
            return F(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
            let {
                fromIni: B
            } = await Promise.resolve().then(() => Ei(UFA()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
            let {
                fromProcess: B
            } = await Promise.resolve().then(() => Ei(nr1()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
            let {
                fromTokenFile: B
            } = await Promise.resolve().then(() => Ei(or1()));
            return B(A)()
        }, async () => {
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider"), (await s6Q(A))()
        }, async () => {
            throw new jh.CredentialsProviderError("Could not load credentials from any providers", {
                tryNextLink: !1,
                logger: A.logger
            })
        }), MFA, LFA), "defaultProvider"),
        LFA = kH1((A) => A?.expiration !== void 0, "credentialsWillNeedRefresh"),
        MFA = kH1((A) => A?.expiration !== void 0 && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired")
});
var dFA = E((uFA) => {
    Object.defineProperty(uFA, "__esModule", {
        value: !0
    });
    uFA.ruleSet = void 0;
    var fFA = "required",
        PN = "fn",
        SN = "argv",
        wi = "ref",
        TFA = !0,
        PFA = "isSet",
        p91 = "booleanEquals",
        Ui = "error",
        l91 = "endpoint",
        dJ = "tree",
        Bo1 = "PartitionResult",
        SFA = {
            [fFA]: !1,
            type: "String"
        },
        jFA = {
            [fFA]: !0,
            default: !1,
            type: "Boolean"
        },
        yFA = {
            [wi]: "Endpoint"
        },
        hFA = {
            [PN]: p91,
            [SN]: [{
                [wi]: "UseFIPS"
            }, !0]
        },
        gFA = {
            [PN]: p91,
            [SN]: [{
                [wi]: "UseDualStack"
            }, !0]
        },
        TN = {},
        kFA = {
            [PN]: "getAttr",
            [SN]: [{
                [wi]: Bo1
            }, "supportsFIPS"]
        },
        _FA = {
            [PN]: p91,
            [SN]: [!0, {
                [PN]: "getAttr",
                [SN]: [{
                    [wi]: Bo1
                }, "supportsDualStack"]
            }]
        },
        xFA = [hFA],
        vFA = [gFA],
        bFA = [{
            [wi]: "Region"
        }],
        o6Q = {
            version: "1.0",
            parameters: {
                Region: SFA,
                UseDualStack: jFA,
                UseFIPS: jFA,
                Endpoint: SFA
            },
            rules: [{
                conditions: [{
                    [PN]: PFA,
                    [SN]: [yFA]
                }],
                rules: [{
                    conditions: xFA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Ui
                }, {
                    rules: [{
                        conditions: vFA,
                        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                        type: Ui
                    }, {
                        endpoint: {
                            url: yFA,
                            properties: TN,
                            headers: TN
                        },
                        type: l91
                    }],
                    type: dJ
                }],
                type: dJ
            }, {
                rules: [{
                    conditions: [{
                        [PN]: PFA,
                        [SN]: bFA
                    }],
                    rules: [{
                        conditions: [{
                            [PN]: "aws.partition",
                            [SN]: bFA,
                            assign: Bo1
                        }],
                        rules: [{
                            conditions: [hFA, gFA],
                            rules: [{
                                conditions: [{
                                    [PN]: p91,
                                    [SN]: [TFA, kFA]
                                }, _FA],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: TN,
                                            headers: TN
                                        },
                                        type: l91
                                    }],
                                    type: dJ
                                }],
                                type: dJ
                            }, {
                                error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                                type: Ui
                            }],
                            type: dJ
                        }, {
                            conditions: xFA,
                            rules: [{
                                conditions: [{
                                    [PN]: p91,
                                    [SN]: [kFA, TFA]
                                }],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-fips.{Region}.{PartitionResult#dnsSuffix}",
                                            properties: TN,
                                            headers: TN
                                        },
                                        type: l91
                                    }],
                                    type: dJ
                                }],
                                type: dJ
                            }, {
                                error: "FIPS is enabled but this partition does not support FIPS",
                                type: Ui
                            }],
                            type: dJ
                        }, {
                            conditions: vFA,
                            rules: [{
                                conditions: [_FA],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: TN,
                                            headers: TN
                                        },
                                        type: l91
                                    }],
                                    type: dJ
                                }],
                                type: dJ
                            }, {
                                error: "DualStack is enabled but this partition does not support DualStack",
                                type: Ui
                            }],
                            type: dJ
                        }, {
                            rules: [{
                                endpoint: {
                                    url: "https://bedrock.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: TN,
                                    headers: TN
                                },
                                type: l91
                            }],
                            type: dJ
                        }],
                        type: dJ
                    }],
                    type: dJ
                }, {
                    error: "Invalid Configuration: Missing Region",
                    type: Ui
                }],
                type: dJ
            }]
        };
    uFA.ruleSet = o6Q
});
var pFA = E((cFA) => {
    Object.defineProperty(cFA, "__esModule", {
        value: !0
    });
    cFA.defaultEndpointResolver = void 0;
    var t6Q = cp(),
        Qo1 = O7(),
        e6Q = dFA(),
        A8Q = new Qo1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        B8Q = (A, B = {}) => {
            return A8Q.get(A, () => Qo1.resolveEndpoint(e6Q.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    cFA.defaultEndpointResolver = B8Q;
    Qo1.customEndpointFunctions.aws = t6Q.awsEndpointFunctions
});
var rFA = E((aFA) => {
    Object.defineProperty(aFA, "__esModule", {
        value: !0
    });
    aFA.getRuntimeConfig = void 0;
    var Q8Q = YI(),
        Z8Q = CB(),
        D8Q = C6(),
        G8Q = VD(),
        iFA = qy(),
        nFA = nB(),
        F8Q = Rs1(),
        I8Q = pFA(),
        Y8Q = (A) => {
            return {
                apiVersion: "2023-04-20",
                base64Decoder: A?.base64Decoder ?? iFA.fromBase64,
                base64Encoder: A?.base64Encoder ?? iFA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? I8Q.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? F8Q.defaultBedrockHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Q8Q.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#httpBearerAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#httpBearerAuth"),
                    signer: new Z8Q.HttpBearerAuthSigner
                }],
                logger: A?.logger ?? new D8Q.NoOpLogger,
                serviceId: A?.serviceId ?? "Bedrock",
                urlParser: A?.urlParser ?? G8Q.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? nFA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? nFA.toUtf8
            }
        };
    aFA.getRuntimeConfig = Y8Q
});
var ZIA = E((BIA) => {
    Object.defineProperty(BIA, "__esModule", {
        value: !0
    });
    BIA.getRuntimeConfig = void 0;
    var W8Q = Eh(),
        J8Q = W8Q.__importDefault(v5A()),
        Zo1 = YI(),
        X8Q = OFA(),
        oFA = Qr1(),
        tFA = S91(),
        _H1 = H4(),
        V8Q = CB(),
        K8Q = mG(),
        eFA = h4(),
        yh = FZ(),
        AIA = _3(),
        C8Q = dG(),
        H8Q = aD(),
        z8Q = rFA(),
        E8Q = C6(),
        U8Q = cG(),
        w8Q = C6(),
        $8Q = (A) => {
            w8Q.emitWarningIfUnsupportedVersion(process.version);
            let B = U8Q.resolveDefaultsModeConfig(A),
                Q = () => B().then(E8Q.loadConfigsForDefaultMode),
                Z = z8Q.getRuntimeConfig(A);
            Zo1.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger,
                signingName: "bedrock"
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? yh.loadConfig(Zo1.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? C8Q.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? X8Q.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? tFA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: J8Q.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Zo1.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#httpBearerAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#httpBearerAuth") || (async (F) => {
                        try {
                            return await oFA.fromEnvSigningName({
                                signingName: "bedrock"
                            })()
                        } catch (I) {
                            return await oFA.nodeProvider(F)(F)
                        }
                    }),
                    signer: new V8Q.HttpBearerAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? yh.loadConfig(eFA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? yh.loadConfig(_H1.NODE_REGION_CONFIG_OPTIONS, {
                    ..._H1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: AIA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? yh.loadConfig({
                    ...eFA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || H8Q.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? K8Q.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? AIA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? yh.loadConfig(_H1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? yh.loadConfig(_H1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? yh.loadConfig(tFA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    BIA.getRuntimeConfig = $8Q
});
var zJA = E((vA5, HJA) => {
    var {
        defineProperty: dH1,
        getOwnPropertyDescriptor: q8Q,
        getOwnPropertyNames: N8Q
    } = Object, L8Q = Object.prototype.hasOwnProperty, p = (A, B) => dH1(A, "name", {
        value: B,
        configurable: !0
    }), M8Q = (A, B) => {
        for (var Q in B) dH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, R8Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of N8Q(B))
                if (!L8Q.call(A, D) && D !== Q) dH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = q8Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, O8Q = (A) => R8Q(dH1({}, "__esModule", {
        value: !0
    }), A), PIA = {};
    M8Q(PIA, {
        AccessDeniedException: () => SIA,
        AgreementStatus: () => b8Q,
        ApplicationType: () => c8Q,
        AttributeType: () => a8Q,
        AuthorizationStatus: () => y5Q,
        AutomatedEvaluationConfigFilterSensitiveLog: () => aIA,
        AutomatedEvaluationCustomMetricConfigFilterSensitiveLog: () => iIA,
        AutomatedEvaluationCustomMetricSource: () => vH1,
        AutomatedEvaluationCustomMetricSourceFilterSensitiveLog: () => pIA,
        BatchDeleteEvaluationJobCommand: () => CWA,
        BatchDeleteEvaluationJobErrorFilterSensitiveLog: () => dIA,
        BatchDeleteEvaluationJobItemFilterSensitiveLog: () => cIA,
        BatchDeleteEvaluationJobRequestFilterSensitiveLog: () => mIA,
        BatchDeleteEvaluationJobResponseFilterSensitiveLog: () => lIA,
        Bedrock: () => CJA,
        BedrockClient: () => UV,
        BedrockServiceException: () => Ew,
        ByteContentDocFilterSensitiveLog: () => BYA,
        CommitmentDuration: () => P5Q,
        ConflictException: () => xIA,
        CreateCustomModelCommand: () => HWA,
        CreateEvaluationJobCommand: () => zWA,
        CreateEvaluationJobRequestFilterSensitiveLog: () => BWA,
        CreateFoundationModelAgreementCommand: () => EWA,
        CreateGuardrailCommand: () => UWA,
        CreateGuardrailRequestFilterSensitiveLog: () => wYA,
        CreateGuardrailVersionCommand: () => wWA,
        CreateGuardrailVersionRequestFilterSensitiveLog: () => $YA,
        CreateInferenceProfileCommand: () => $WA,
        CreateInferenceProfileRequestFilterSensitiveLog: () => bYA,
        CreateMarketplaceModelEndpointCommand: () => qWA,
        CreateModelCopyJobCommand: () => NWA,
        CreateModelCustomizationJobCommand: () => LWA,
        CreateModelCustomizationJobRequestFilterSensitiveLog: () => nYA,
        CreateModelImportJobCommand: () => MWA,
        CreateModelInvocationJobCommand: () => RWA,
        CreatePromptRouterCommand: () => OWA,
        CreatePromptRouterRequestFilterSensitiveLog: () => cYA,
        CreateProvisionedModelThroughputCommand: () => TWA,
        CustomMetricDefinitionFilterSensitiveLog: () => k5Q,
        CustomizationConfig: () => Fo1,
        CustomizationType: () => h8Q,
        DeleteCustomModelCommand: () => PWA,
        DeleteFoundationModelAgreementCommand: () => SWA,
        DeleteGuardrailCommand: () => jWA,
        DeleteImportedModelCommand: () => yWA,
        DeleteInferenceProfileCommand: () => kWA,
        DeleteMarketplaceModelEndpointCommand: () => _WA,
        DeleteModelInvocationLoggingConfigurationCommand: () => xWA,
        DeletePromptRouterCommand: () => vWA,
        DeleteProvisionedModelThroughputCommand: () => bWA,
        DeregisterMarketplaceModelEndpointCommand: () => fWA,
        EndpointConfig: () => Do1,
        EntitlementAvailability: () => x5Q,
        EvaluationBedrockModelFilterSensitiveLog: () => tIA,
        EvaluationConfig: () => bH1,
        EvaluationConfigFilterSensitiveLog: () => $o1,
        EvaluationDatasetFilterSensitiveLog: () => nIA,
        EvaluationDatasetLocation: () => Wo1,
        EvaluationDatasetMetricConfigFilterSensitiveLog: () => wo1,
        EvaluationInferenceConfig: () => uH1,
        EvaluationInferenceConfigFilterSensitiveLog: () => To1,
        EvaluationJobStatus: () => d8Q,
        EvaluationJobType: () => e8Q,
        EvaluationModelConfig: () => Xo1,
        EvaluationModelConfigFilterSensitiveLog: () => eIA,
        EvaluationPrecomputedRagSourceConfig: () => Ko1,
        EvaluationTaskType: () => l8Q,
        EvaluatorModelConfig: () => Jo1,
        ExternalSourceFilterSensitiveLog: () => QYA,
        ExternalSourceType: () => i8Q,
        ExternalSourcesGenerationConfigurationFilterSensitiveLog: () => AYA,
        ExternalSourcesRetrieveAndGenerateConfigurationFilterSensitiveLog: () => ZYA,
        FineTuningJobStatus: () => g5Q,
        FoundationModelLifecycleStatus: () => R5Q,
        GenerationConfigurationFilterSensitiveLog: () => DYA,
        GetCustomModelCommand: () => hWA,
        GetCustomModelResponseFilterSensitiveLog: () => uIA,
        GetEvaluationJobCommand: () => gWA,
        GetEvaluationJobRequestFilterSensitiveLog: () => JYA,
        GetEvaluationJobResponseFilterSensitiveLog: () => QWA,
        GetFoundationModelAvailabilityCommand: () => uWA,
        GetFoundationModelCommand: () => mWA,
        GetGuardrailCommand: () => dWA,
        GetGuardrailResponseFilterSensitiveLog: () => kYA,
        GetImportedModelCommand: () => cWA,
        GetInferenceProfileCommand: () => lWA,
        GetInferenceProfileResponseFilterSensitiveLog: () => fYA,
        GetMarketplaceModelEndpointCommand: () => pWA,
        GetModelCopyJobCommand: () => iWA,
        GetModelCustomizationJobCommand: () => nWA,
        GetModelCustomizationJobResponseFilterSensitiveLog: () => aYA,
        GetModelImportJobCommand: () => aWA,
        GetModelInvocationJobCommand: () => sWA,
        GetModelInvocationJobResponseFilterSensitiveLog: () => uYA,
        GetModelInvocationLoggingConfigurationCommand: () => rWA,
        GetPromptRouterCommand: () => oWA,
        GetPromptRouterResponseFilterSensitiveLog: () => lYA,
        GetProvisionedModelThroughputCommand: () => tWA,
        GetUseCaseForModelAccessCommand: () => eWA,
        GuardrailContentFilterAction: () => B5Q,
        GuardrailContentFilterConfigFilterSensitiveLog: () => VYA,
        GuardrailContentFilterFilterSensitiveLog: () => qYA,
        GuardrailContentFilterType: () => D5Q,
        GuardrailContentFiltersTierConfigFilterSensitiveLog: () => KYA,
        GuardrailContentFiltersTierFilterSensitiveLog: () => NYA,
        GuardrailContentFiltersTierName: () => G5Q,
        GuardrailContentPolicyConfigFilterSensitiveLog: () => No1,
        GuardrailContentPolicyFilterSensitiveLog: () => LYA,
        GuardrailContextualGroundingAction: () => F5Q,
        GuardrailContextualGroundingFilterConfigFilterSensitiveLog: () => CYA,
        GuardrailContextualGroundingFilterFilterSensitiveLog: () => MYA,
        GuardrailContextualGroundingFilterType: () => I5Q,
        GuardrailContextualGroundingPolicyConfigFilterSensitiveLog: () => Lo1,
        GuardrailContextualGroundingPolicyFilterSensitiveLog: () => RYA,
        GuardrailFilterStrength: () => Z5Q,
        GuardrailManagedWordsConfigFilterSensitiveLog: () => EYA,
        GuardrailManagedWordsFilterSensitiveLog: () => SYA,
        GuardrailManagedWordsType: () => C5Q,
        GuardrailModality: () => Q5Q,
        GuardrailPiiEntityType: () => W5Q,
        GuardrailSensitiveInformationAction: () => Y5Q,
        GuardrailStatus: () => H5Q,
        GuardrailSummaryFilterSensitiveLog: () => _YA,
        GuardrailTopicAction: () => X5Q,
        GuardrailTopicConfigFilterSensitiveLog: () => zYA,
        GuardrailTopicFilterSensitiveLog: () => TYA,
        GuardrailTopicPolicyConfigFilterSensitiveLog: () => Mo1,
        GuardrailTopicPolicyFilterSensitiveLog: () => PYA,
        GuardrailTopicType: () => V5Q,
        GuardrailTopicsTierConfigFilterSensitiveLog: () => HYA,
        GuardrailTopicsTierFilterSensitiveLog: () => OYA,
        GuardrailTopicsTierName: () => J5Q,
        GuardrailWordAction: () => K5Q,
        GuardrailWordConfigFilterSensitiveLog: () => UYA,
        GuardrailWordFilterSensitiveLog: () => jYA,
        GuardrailWordPolicyConfigFilterSensitiveLog: () => Ro1,
        GuardrailWordPolicyFilterSensitiveLog: () => yYA,
        HumanEvaluationConfigFilterSensitiveLog: () => oIA,
        HumanEvaluationCustomMetricFilterSensitiveLog: () => sIA,
        HumanWorkflowConfigFilterSensitiveLog: () => rIA,
        ImplicitFilterConfigurationFilterSensitiveLog: () => GYA,
        InferenceProfileModelSource: () => Co1,
        InferenceProfileStatus: () => z5Q,
        InferenceProfileSummaryFilterSensitiveLog: () => hYA,
        InferenceProfileType: () => E5Q,
        InferenceType: () => L5Q,
        InternalServerException: () => jIA,
        InvocationLogSource: () => Io1,
        InvocationLogsConfigFilterSensitiveLog: () => gIA,
        JobStatusDetails: () => h5Q,
        KnowledgeBaseConfig: () => hH1,
        KnowledgeBaseConfigFilterSensitiveLog: () => eYA,
        KnowledgeBaseRetrievalConfigurationFilterSensitiveLog: () => Oo1,
        KnowledgeBaseRetrieveAndGenerateConfigurationFilterSensitiveLog: () => rYA,
        KnowledgeBaseVectorSearchConfigurationFilterSensitiveLog: () => sYA,
        ListCustomModelsCommand: () => jo1,
        ListEvaluationJobsCommand: () => yo1,
        ListFoundationModelAgreementOffersCommand: () => AJA,
        ListFoundationModelsCommand: () => BJA,
        ListGuardrailsCommand: () => ko1,
        ListGuardrailsResponseFilterSensitiveLog: () => xYA,
        ListImportedModelsCommand: () => _o1,
        ListInferenceProfilesCommand: () => xo1,
        ListInferenceProfilesResponseFilterSensitiveLog: () => gYA,
        ListMarketplaceModelEndpointsCommand: () => vo1,
        ListModelCopyJobsCommand: () => bo1,
        ListModelCustomizationJobsCommand: () => fo1,
        ListModelImportJobsCommand: () => ho1,
        ListModelInvocationJobsCommand: () => go1,
        ListModelInvocationJobsResponseFilterSensitiveLog: () => dYA,
        ListPromptRoutersCommand: () => uo1,
        ListPromptRoutersResponseFilterSensitiveLog: () => iYA,
        ListProvisionedModelThroughputsCommand: () => mo1,
        ListTagsForResourceCommand: () => QJA,
        MetadataAttributeSchemaFilterSensitiveLog: () => _5Q,
        MetadataConfigurationForRerankingFilterSensitiveLog: () => IYA,
        ModelCopyJobStatus: () => U5Q,
        ModelCustomization: () => N5Q,
        ModelCustomizationJobStatus: () => f5Q,
        ModelDataSource: () => Go1,
        ModelImportJobStatus: () => w5Q,
        ModelInvocationJobInputDataConfig: () => Ho1,
        ModelInvocationJobOutputDataConfig: () => zo1,
        ModelInvocationJobStatus: () => q5Q,
        ModelInvocationJobSummaryFilterSensitiveLog: () => mYA,
        ModelModality: () => M5Q,
        ModelStatus: () => g8Q,
        OfferType: () => b5Q,
        PerformanceConfigLatency: () => p8Q,
        PromptRouterStatus: () => O5Q,
        PromptRouterSummaryFilterSensitiveLog: () => pYA,
        PromptRouterType: () => T5Q,
        PromptTemplateFilterSensitiveLog: () => qo1,
        ProvisionedModelStatus: () => S5Q,
        PutModelInvocationLoggingConfigurationCommand: () => ZJA,
        PutUseCaseForModelAccessCommand: () => DJA,
        QueryTransformationType: () => n8Q,
        RAGConfig: () => gH1,
        RAGConfigFilterSensitiveLog: () => AWA,
        RatingScaleItemValue: () => xH1,
        RegionAvailability: () => v5Q,
        RegisterMarketplaceModelEndpointCommand: () => GJA,
        RequestMetadataBaseFiltersFilterSensitiveLog: () => Eo1,
        RequestMetadataFilters: () => Yo1,
        RequestMetadataFiltersFilterSensitiveLog: () => hIA,
        RerankingMetadataSelectionMode: () => r8Q,
        RerankingMetadataSelectiveModeConfiguration: () => Vo1,
        RerankingMetadataSelectiveModeConfigurationFilterSensitiveLog: () => FYA,
        ResourceNotFoundException: () => yIA,
        RetrievalFilter: () => fH1,
        RetrievalFilterFilterSensitiveLog: () => u5Q,
        RetrieveAndGenerateConfigurationFilterSensitiveLog: () => tYA,
        RetrieveAndGenerateType: () => t8Q,
        RetrieveConfigFilterSensitiveLog: () => oYA,
        S3InputFormat: () => $5Q,
        SearchType: () => s8Q,
        ServiceQuotaExceededException: () => vIA,
        ServiceUnavailableException: () => bIA,
        SortByProvisionedModels: () => j5Q,
        SortJobsBy: () => A5Q,
        SortModelsBy: () => u8Q,
        SortOrder: () => m8Q,
        Status: () => f8Q,
        StopEvaluationJobCommand: () => FJA,
        StopEvaluationJobRequestFilterSensitiveLog: () => XYA,
        StopModelCustomizationJobCommand: () => IJA,
        StopModelInvocationJobCommand: () => YJA,
        TagResourceCommand: () => WJA,
        ThrottlingException: () => kIA,
        TooManyTagsException: () => fIA,
        TrainingDataConfigFilterSensitiveLog: () => cH1,
        UntagResourceCommand: () => JJA,
        UpdateGuardrailCommand: () => XJA,
        UpdateGuardrailRequestFilterSensitiveLog: () => vYA,
        UpdateMarketplaceModelEndpointCommand: () => VJA,
        UpdateProvisionedModelThroughputCommand: () => KJA,
        ValidationException: () => _IA,
        VectorSearchBedrockRerankingConfigurationFilterSensitiveLog: () => YYA,
        VectorSearchRerankingConfigurationFilterSensitiveLog: () => WYA,
        VectorSearchRerankingConfigurationType: () => o8Q,
        __Client: () => x.Client,
        paginateListCustomModels: () => XGQ,
        paginateListEvaluationJobs: () => VGQ,
        paginateListGuardrails: () => KGQ,
        paginateListImportedModels: () => CGQ,
        paginateListInferenceProfiles: () => HGQ,
        paginateListMarketplaceModelEndpoints: () => zGQ,
        paginateListModelCopyJobs: () => EGQ,
        paginateListModelCustomizationJobs: () => UGQ,
        paginateListModelImportJobs: () => wGQ,
        paginateListModelInvocationJobs: () => $GQ,
        paginateListPromptRouters: () => qGQ,
        paginateListProvisionedModelThroughputs: () => NGQ
    });
    HJA.exports = O8Q(PIA);
    var DIA = A91(),
        T8Q = B91(),
        P8Q = Q91(),
        GIA = sp(),
        S8Q = H4(),
        N2 = CB(),
        j8Q = hG(),
        wB = P6(),
        FIA = h4(),
        IIA = Rs1(),
        y8Q = p((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "bedrock"
            })
        }, "resolveClientEndpointParameters"),
        PB = {
            UseFIPS: {
                type: "builtInParams",
                name: "useFipsEndpoint"
            },
            Endpoint: {
                type: "builtInParams",
                name: "endpoint"
            },
            Region: {
                type: "builtInParams",
                name: "region"
            },
            UseDualStack: {
                type: "builtInParams",
                name: "useDualstackEndpoint"
            }
        },
        k8Q = ZIA(),
        YIA = k91(),
        WIA = VV(),
        x = C6(),
        _8Q = p((A) => {
            let {
                httpAuthSchemes: B,
                httpAuthSchemeProvider: Q,
                credentials: Z,
                token: D
            } = A;
            return {
                setHttpAuthScheme(G) {
                    let F = B.findIndex((I) => I.schemeId === G.schemeId);
                    if (F === -1) B.push(G);
                    else B.splice(F, 1, G)
                },
                httpAuthSchemes() {
                    return B
                },
                setHttpAuthSchemeProvider(G) {
                    Q = G
                },
                httpAuthSchemeProvider() {
                    return Q
                },
                setCredentials(G) {
                    Z = G
                },
                credentials() {
                    return Z
                },
                setToken(G) {
                    D = G
                },
                token() {
                    return D
                }
            }
        }, "getHttpAuthExtensionConfiguration"),
        x8Q = p((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials(),
                token: A.token()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        v8Q = p((A, B) => {
            let Q = Object.assign(YIA.getAwsRegionExtensionConfiguration(A), x.getDefaultExtensionConfiguration(A), WIA.getHttpHandlerExtensionConfiguration(A), _8Q(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, YIA.resolveAwsRegionExtensionConfiguration(Q), x.resolveDefaultRuntimeConfig(Q), WIA.resolveHttpHandlerRuntimeConfig(Q), x8Q(Q))
        }, "resolveRuntimeExtensions"),
        UV = class extends x.Client {
            static {
                p(this, "BedrockClient")
            }
            config;
            constructor(...[A]) {
                let B = k8Q.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = y8Q(B),
                    Z = GIA.resolveUserAgentConfig(Q),
                    D = FIA.resolveRetryConfig(Z),
                    G = S8Q.resolveRegionConfig(D),
                    F = DIA.resolveHostHeaderConfig(G),
                    I = wB.resolveEndpointConfig(F),
                    Y = IIA.resolveHttpAuthSchemeConfig(I),
                    W = v8Q(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(GIA.getUserAgentPlugin(this.config)), this.middlewareStack.use(FIA.getRetryPlugin(this.config)), this.middlewareStack.use(j8Q.getContentLengthPlugin(this.config)), this.middlewareStack.use(DIA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(T8Q.getLoggerPlugin(this.config)), this.middlewareStack.use(P8Q.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(N2.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: IIA.defaultBedrockHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: p(async (J) => new N2.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials,
                        "smithy.api#httpBearerAuth": J.token
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(N2.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        SB = y3(),
        Ew = class A extends x.ServiceException {
            static {
                p(this, "BedrockServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        SIA = class A extends Ew {
            static {
                p(this, "AccessDeniedException")
            }
            name = "AccessDeniedException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "AccessDeniedException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        b8Q = {
            AVAILABLE: "AVAILABLE",
            ERROR: "ERROR",
            NOT_AVAILABLE: "NOT_AVAILABLE",
            PENDING: "PENDING"
        },
        jIA = class A extends Ew {
            static {
                p(this, "InternalServerException")
            }
            name = "InternalServerException";
            $fault = "server";
            constructor(B) {
                super({
                    name: "InternalServerException",
                    $fault: "server",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        yIA = class A extends Ew {
            static {
                p(this, "ResourceNotFoundException")
            }
            name = "ResourceNotFoundException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ResourceNotFoundException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        kIA = class A extends Ew {
            static {
                p(this, "ThrottlingException")
            }
            name = "ThrottlingException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ThrottlingException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        _IA = class A extends Ew {
            static {
                p(this, "ValidationException")
            }
            name = "ValidationException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ValidationException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        xIA = class A extends Ew {
            static {
                p(this, "ConflictException")
            }
            name = "ConflictException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ConflictException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        Do1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.sageMaker !== void 0) return Q.sageMaker(B.sageMaker);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Do1 || (Do1 = {}));
    var f8Q = {
            INCOMPATIBLE_ENDPOINT: "INCOMPATIBLE_ENDPOINT",
            REGISTERED: "REGISTERED"
        },
        vIA = class A extends Ew {
            static {
                p(this, "ServiceQuotaExceededException")
            }
            name = "ServiceQuotaExceededException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ServiceQuotaExceededException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        bIA = class A extends Ew {
            static {
                p(this, "ServiceUnavailableException")
            }
            name = "ServiceUnavailableException";
            $fault = "server";
            constructor(B) {
                super({
                    name: "ServiceUnavailableException",
                    $fault: "server",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        Go1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3DataSource !== void 0) return Q.s3DataSource(B.s3DataSource);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Go1 || (Go1 = {}));
    var fIA = class A extends Ew {
            static {
                p(this, "TooManyTagsException")
            }
            name = "TooManyTagsException";
            $fault = "client";
            resourceName;
            constructor(B) {
                super({
                    name: "TooManyTagsException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.resourceName = B.resourceName
            }
        },
        Fo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.distillationConfig !== void 0) return Q.distillationConfig(B.distillationConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Fo1 || (Fo1 = {}));
    var h8Q = {
            CONTINUED_PRE_TRAINING: "CONTINUED_PRE_TRAINING",
            DISTILLATION: "DISTILLATION",
            FINE_TUNING: "FINE_TUNING",
            IMPORTED: "IMPORTED"
        },
        g8Q = {
            ACTIVE: "Active",
            CREATING: "Creating",
            FAILED: "Failed"
        },
        Io1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3Uri !== void 0) return Q.s3Uri(B.s3Uri);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Io1 || (Io1 = {}));
    var Yo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.equals !== void 0) return Q.equals(B.equals);
            if (B.notEquals !== void 0) return Q.notEquals(B.notEquals);
            if (B.andAll !== void 0) return Q.andAll(B.andAll);
            if (B.orAll !== void 0) return Q.orAll(B.orAll);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Yo1 || (Yo1 = {}));
    var u8Q = {
            CREATION_TIME: "CreationTime"
        },
        m8Q = {
            ASCENDING: "Ascending",
            DESCENDING: "Descending"
        },
        d8Q = {
            COMPLETED: "Completed",
            DELETING: "Deleting",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            STOPPED: "Stopped",
            STOPPING: "Stopping"
        },
        c8Q = {
            MODEL_EVALUATION: "ModelEvaluation",
            RAG_EVALUATION: "RagEvaluation"
        },
        xH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.stringValue !== void 0) return Q.stringValue(B.stringValue);
            if (B.floatValue !== void 0) return Q.floatValue(B.floatValue);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(xH1 || (xH1 = {}));
    var vH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.customMetricDefinition !== void 0) return Q.customMetricDefinition(B.customMetricDefinition);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(vH1 || (vH1 = {}));
    var Wo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3Uri !== void 0) return Q.s3Uri(B.s3Uri);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Wo1 || (Wo1 = {}));
    var l8Q = {
            CLASSIFICATION: "Classification",
            CUSTOM: "Custom",
            GENERATION: "Generation",
            QUESTION_AND_ANSWER: "QuestionAndAnswer",
            SUMMARIZATION: "Summarization"
        },
        Jo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.bedrockEvaluatorModels !== void 0) return Q.bedrockEvaluatorModels(B.bedrockEvaluatorModels);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Jo1 || (Jo1 = {}));
    var bH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.automated !== void 0) return Q.automated(B.automated);
            if (B.human !== void 0) return Q.human(B.human);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(bH1 || (bH1 = {}));
    var p8Q = {
            OPTIMIZED: "optimized",
            STANDARD: "standard"
        },
        Xo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.bedrockModel !== void 0) return Q.bedrockModel(B.bedrockModel);
            if (B.precomputedInferenceSource !== void 0) return Q.precomputedInferenceSource(B.precomputedInferenceSource);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Xo1 || (Xo1 = {}));
    var i8Q = {
            BYTE_CONTENT: "BYTE_CONTENT",
            S3: "S3"
        },
        n8Q = {
            QUERY_DECOMPOSITION: "QUERY_DECOMPOSITION"
        },
        a8Q = {
            BOOLEAN: "BOOLEAN",
            NUMBER: "NUMBER",
            STRING: "STRING",
            STRING_LIST: "STRING_LIST"
        },
        s8Q = {
            HYBRID: "HYBRID",
            SEMANTIC: "SEMANTIC"
        },
        r8Q = {
            ALL: "ALL",
            SELECTIVE: "SELECTIVE"
        },
        Vo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.fieldsToInclude !== void 0) return Q.fieldsToInclude(B.fieldsToInclude);
            if (B.fieldsToExclude !== void 0) return Q.fieldsToExclude(B.fieldsToExclude);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Vo1 || (Vo1 = {}));
    var o8Q = {
            BEDROCK_RERANKING_MODEL: "BEDROCK_RERANKING_MODEL"
        },
        t8Q = {
            EXTERNAL_SOURCES: "EXTERNAL_SOURCES",
            KNOWLEDGE_BASE: "KNOWLEDGE_BASE"
        },
        Ko1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.retrieveSourceConfig !== void 0) return Q.retrieveSourceConfig(B.retrieveSourceConfig);
            if (B.retrieveAndGenerateSourceConfig !== void 0) return Q.retrieveAndGenerateSourceConfig(B.retrieveAndGenerateSourceConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Ko1 || (Ko1 = {}));
    var e8Q = {
            AUTOMATED: "Automated",
            HUMAN: "Human"
        },
        A5Q = {
            CREATION_TIME: "CreationTime"
        },
        B5Q = {
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        Q5Q = {
            IMAGE: "IMAGE",
            TEXT: "TEXT"
        },
        Z5Q = {
            HIGH: "HIGH",
            LOW: "LOW",
            MEDIUM: "MEDIUM",
            NONE: "NONE"
        },
        D5Q = {
            HATE: "HATE",
            INSULTS: "INSULTS",
            MISCONDUCT: "MISCONDUCT",
            PROMPT_ATTACK: "PROMPT_ATTACK",
            SEXUAL: "SEXUAL",
            VIOLENCE: "VIOLENCE"
        },
        G5Q = {
            CLASSIC: "CLASSIC",
            STANDARD: "STANDARD"
        },
        F5Q = {
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        I5Q = {
            GROUNDING: "GROUNDING",
            RELEVANCE: "RELEVANCE"
        },
        Y5Q = {
            ANONYMIZE: "ANONYMIZE",
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        W5Q = {
            ADDRESS: "ADDRESS",
            AGE: "AGE",
            AWS_ACCESS_KEY: "AWS_ACCESS_KEY",
            AWS_SECRET_KEY: "AWS_SECRET_KEY",
            CA_HEALTH_NUMBER: "CA_HEALTH_NUMBER",
            CA_SOCIAL_INSURANCE_NUMBER: "CA_SOCIAL_INSURANCE_NUMBER",
            CREDIT_DEBIT_CARD_CVV: "CREDIT_DEBIT_CARD_CVV",
            CREDIT_DEBIT_CARD_EXPIRY: "CREDIT_DEBIT_CARD_EXPIRY",
            CREDIT_DEBIT_CARD_NUMBER: "CREDIT_DEBIT_CARD_NUMBER",
            DRIVER_ID: "DRIVER_ID",
            EMAIL: "EMAIL",
            INTERNATIONAL_BANK_ACCOUNT_NUMBER: "INTERNATIONAL_BANK_ACCOUNT_NUMBER",
            IP_ADDRESS: "IP_ADDRESS",
            LICENSE_PLATE: "LICENSE_PLATE",
            MAC_ADDRESS: "MAC_ADDRESS",
            NAME: "NAME",
            PASSWORD: "PASSWORD",
            PHONE: "PHONE",
            PIN: "PIN",
            SWIFT_CODE: "SWIFT_CODE",
            UK_NATIONAL_HEALTH_SERVICE_NUMBER: "UK_NATIONAL_HEALTH_SERVICE_NUMBER",
            UK_NATIONAL_INSURANCE_NUMBER: "UK_NATIONAL_INSURANCE_NUMBER",
            UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER: "UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER",
            URL: "URL",
            USERNAME: "USERNAME",
            US_BANK_ACCOUNT_NUMBER: "US_BANK_ACCOUNT_NUMBER",
            US_BANK_ROUTING_NUMBER: "US_BANK_ROUTING_NUMBER",
            US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER: "US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER",
            US_PASSPORT_NUMBER: "US_PASSPORT_NUMBER",
            US_SOCIAL_SECURITY_NUMBER: "US_SOCIAL_SECURITY_NUMBER",
            VEHICLE_IDENTIFICATION_NUMBER: "VEHICLE_IDENTIFICATION_NUMBER"
        },
        J5Q = {
            CLASSIC: "CLASSIC",
            STANDARD: "STANDARD"
        },
        X5Q = {
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        V5Q = {
            DENY: "DENY"
        },
        K5Q = {
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        C5Q = {
            PROFANITY: "PROFANITY"
        },
        H5Q = {
            CREATING: "CREATING",
            DELETING: "DELETING",
            FAILED: "FAILED",
            READY: "READY",
            UPDATING: "UPDATING",
            VERSIONING: "VERSIONING"
        },
        Co1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.copyFrom !== void 0) return Q.copyFrom(B.copyFrom);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Co1 || (Co1 = {}));
    var z5Q = {
            ACTIVE: "ACTIVE"
        },
        E5Q = {
            APPLICATION: "APPLICATION",
            SYSTEM_DEFINED: "SYSTEM_DEFINED"
        },
        U5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress"
        },
        w5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress"
        },
        $5Q = {
            JSONL: "JSONL"
        },
        Ho1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3InputDataConfig !== void 0) return Q.s3InputDataConfig(B.s3InputDataConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Ho1 || (Ho1 = {}));
    var zo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3OutputDataConfig !== void 0) return Q.s3OutputDataConfig(B.s3OutputDataConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(zo1 || (zo1 = {}));
    var q5Q = {
            COMPLETED: "Completed",
            EXPIRED: "Expired",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            PARTIALLY_COMPLETED: "PartiallyCompleted",
            SCHEDULED: "Scheduled",
            STOPPED: "Stopped",
            STOPPING: "Stopping",
            SUBMITTED: "Submitted",
            VALIDATING: "Validating"
        },
        N5Q = {
            CONTINUED_PRE_TRAINING: "CONTINUED_PRE_TRAINING",
            DISTILLATION: "DISTILLATION",
            FINE_TUNING: "FINE_TUNING"
        },
        L5Q = {
            ON_DEMAND: "ON_DEMAND",
            PROVISIONED: "PROVISIONED"
        },
        M5Q = {
            EMBEDDING: "EMBEDDING",
            IMAGE: "IMAGE",
            TEXT: "TEXT"
        },
        R5Q = {
            ACTIVE: "ACTIVE",
            LEGACY: "LEGACY"
        },
        O5Q = {
            AVAILABLE: "AVAILABLE"
        },
        T5Q = {
            CUSTOM: "custom",
            DEFAULT: "default"
        },
        P5Q = {
            ONE_MONTH: "OneMonth",
            SIX_MONTHS: "SixMonths"
        },
        S5Q = {
            CREATING: "Creating",
            FAILED: "Failed",
            IN_SERVICE: "InService",
            UPDATING: "Updating"
        },
        j5Q = {
            CREATION_TIME: "CreationTime"
        },
        y5Q = {
            AUTHORIZED: "AUTHORIZED",
            NOT_AUTHORIZED: "NOT_AUTHORIZED"
        },
        Eo1 = p((A) => ({
            ...A,
            ...A.equals && {
                equals: x.SENSITIVE_STRING
            },
            ...A.notEquals && {
                notEquals: x.SENSITIVE_STRING
            }
        }), "RequestMetadataBaseFiltersFilterSensitiveLog"),
        hIA = p((A) => {
            if (A.equals !== void 0) return {
                equals: x.SENSITIVE_STRING
            };
            if (A.notEquals !== void 0) return {
                notEquals: x.SENSITIVE_STRING
            };
            if (A.andAll !== void 0) return {
                andAll: A.andAll.map((B) => Eo1(B))
            };
            if (A.orAll !== void 0) return {
                orAll: A.orAll.map((B) => Eo1(B))
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "RequestMetadataFiltersFilterSensitiveLog"),
        gIA = p((A) => ({
            ...A,
            ...A.invocationLogSource && {
                invocationLogSource: A.invocationLogSource
            },
            ...A.requestMetadataFilters && {
                requestMetadataFilters: hIA(A.requestMetadataFilters)
            }
        }), "InvocationLogsConfigFilterSensitiveLog"),
        cH1 = p((A) => ({
            ...A,
            ...A.invocationLogsConfig && {
                invocationLogsConfig: gIA(A.invocationLogsConfig)
            }
        }), "TrainingDataConfigFilterSensitiveLog"),
        uIA = p((A) => ({
            ...A,
            ...A.trainingDataConfig && {
                trainingDataConfig: cH1(A.trainingDataConfig)
            },
            ...A.customizationConfig && {
                customizationConfig: A.customizationConfig
            }
        }), "GetCustomModelResponseFilterSensitiveLog"),
        mIA = p((A) => ({
            ...A,
            ...A.jobIdentifiers && {
                jobIdentifiers: x.SENSITIVE_STRING
            }
        }), "BatchDeleteEvaluationJobRequestFilterSensitiveLog"),
        dIA = p((A) => ({
            ...A,
            ...A.jobIdentifier && {
                jobIdentifier: x.SENSITIVE_STRING
            }
        }), "BatchDeleteEvaluationJobErrorFilterSensitiveLog"),
        cIA = p((A) => ({
            ...A,
            ...A.jobIdentifier && {
                jobIdentifier: x.SENSITIVE_STRING
            }
        }), "BatchDeleteEvaluationJobItemFilterSensitiveLog"),
        lIA = p((A) => ({
            ...A,
            ...A.errors && {
                errors: A.errors.map((B) => dIA(B))
            },
            ...A.evaluationJobs && {
                evaluationJobs: A.evaluationJobs.map((B) => cIA(B))
            }
        }), "BatchDeleteEvaluationJobResponseFilterSensitiveLog"),
        k5Q = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.ratingScale && {
                ratingScale: A.ratingScale.map((B) => B)
            }
        }), "CustomMetricDefinitionFilterSensitiveLog"),
        pIA = p((A) => {
            if (A.customMetricDefinition !== void 0) return {
                customMetricDefinition: x.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "AutomatedEvaluationCustomMetricSourceFilterSensitiveLog"),
        iIA = p((A) => ({
            ...A,
            ...A.customMetrics && {
                customMetrics: A.customMetrics.map((B) => pIA(B))
            }
        }), "AutomatedEvaluationCustomMetricConfigFilterSensitiveLog"),
        nIA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.datasetLocation && {
                datasetLocation: A.datasetLocation
            }
        }), "EvaluationDatasetFilterSensitiveLog"),
        wo1 = p((A) => ({
            ...A,
            ...A.dataset && {
                dataset: nIA(A.dataset)
            },
            ...A.metricNames && {
                metricNames: x.SENSITIVE_STRING
            }
        }), "EvaluationDatasetMetricConfigFilterSensitiveLog"),
        aIA = p((A) => ({
            ...A,
            ...A.datasetMetricConfigs && {
                datasetMetricConfigs: A.datasetMetricConfigs.map((B) => wo1(B))
            },
            ...A.evaluatorModelConfig && {
                evaluatorModelConfig: A.evaluatorModelConfig
            },
            ...A.customMetricConfig && {
                customMetricConfig: iIA(A.customMetricConfig)
            }
        }), "AutomatedEvaluationConfigFilterSensitiveLog"),
        sIA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "HumanEvaluationCustomMetricFilterSensitiveLog"),
        rIA = p((A) => ({
            ...A,
            ...A.instructions && {
                instructions: x.SENSITIVE_STRING
            }
        }), "HumanWorkflowConfigFilterSensitiveLog"),
        oIA = p((A) => ({
            ...A,
            ...A.humanWorkflowConfig && {
                humanWorkflowConfig: rIA(A.humanWorkflowConfig)
            },
            ...A.customMetrics && {
                customMetrics: A.customMetrics.map((B) => sIA(B))
            },
            ...A.datasetMetricConfigs && {
                datasetMetricConfigs: A.datasetMetricConfigs.map((B) => wo1(B))
            }
        }), "HumanEvaluationConfigFilterSensitiveLog"),
        $o1 = p((A) => {
            if (A.automated !== void 0) return {
                automated: aIA(A.automated)
            };
            if (A.human !== void 0) return {
                human: oIA(A.human)
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "EvaluationConfigFilterSensitiveLog"),
        tIA = p((A) => ({
            ...A,
            ...A.inferenceParams && {
                inferenceParams: x.SENSITIVE_STRING
            }
        }), "EvaluationBedrockModelFilterSensitiveLog"),
        eIA = p((A) => {
            if (A.bedrockModel !== void 0) return {
                bedrockModel: tIA(A.bedrockModel)
            };
            if (A.precomputedInferenceSource !== void 0) return {
                precomputedInferenceSource: A.precomputedInferenceSource
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "EvaluationModelConfigFilterSensitiveLog"),
        qo1 = p((A) => ({
            ...A,
            ...A.textPromptTemplate && {
                textPromptTemplate: x.SENSITIVE_STRING
            }
        }), "PromptTemplateFilterSensitiveLog"),
        AYA = p((A) => ({
            ...A,
            ...A.promptTemplate && {
                promptTemplate: qo1(A.promptTemplate)
            }
        }), "ExternalSourcesGenerationConfigurationFilterSensitiveLog"),
        BYA = p((A) => ({
            ...A,
            ...A.identifier && {
                identifier: x.SENSITIVE_STRING
            },
            ...A.data && {
                data: x.SENSITIVE_STRING
            }
        }), "ByteContentDocFilterSensitiveLog"),
        QYA = p((A) => ({
            ...A,
            ...A.byteContent && {
                byteContent: BYA(A.byteContent)
            }
        }), "ExternalSourceFilterSensitiveLog"),
        ZYA = p((A) => ({
            ...A,
            ...A.sources && {
                sources: A.sources.map((B) => QYA(B))
            },
            ...A.generationConfiguration && {
                generationConfiguration: AYA(A.generationConfiguration)
            }
        }), "ExternalSourcesRetrieveAndGenerateConfigurationFilterSensitiveLog"),
        DYA = p((A) => ({
            ...A,
            ...A.promptTemplate && {
                promptTemplate: qo1(A.promptTemplate)
            }
        }), "GenerationConfigurationFilterSensitiveLog"),
        _5Q = p((A) => ({
            ...A
        }), "MetadataAttributeSchemaFilterSensitiveLog"),
        GYA = p((A) => ({
            ...A,
            ...A.metadataAttributes && {
                metadataAttributes: x.SENSITIVE_STRING
            }
        }), "ImplicitFilterConfigurationFilterSensitiveLog"),
        FYA = p((A) => {
            if (A.fieldsToInclude !== void 0) return {
                fieldsToInclude: x.SENSITIVE_STRING
            };
            if (A.fieldsToExclude !== void 0) return {
                fieldsToExclude: x.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "RerankingMetadataSelectiveModeConfigurationFilterSensitiveLog"),
        IYA = p((A) => ({
            ...A,
            ...A.selectiveModeConfiguration && {
                selectiveModeConfiguration: FYA(A.selectiveModeConfiguration)
            }
        }), "MetadataConfigurationForRerankingFilterSensitiveLog"),
        YYA = p((A) => ({
            ...A,
            ...A.metadataConfiguration && {
                metadataConfiguration: IYA(A.metadataConfiguration)
            }
        }), "VectorSearchBedrockRerankingConfigurationFilterSensitiveLog"),
        WYA = p((A) => ({
            ...A,
            ...A.bedrockRerankingConfiguration && {
                bedrockRerankingConfiguration: YYA(A.bedrockRerankingConfiguration)
            }
        }), "VectorSearchRerankingConfigurationFilterSensitiveLog"),
        JYA = p((A) => ({
            ...A,
            ...A.jobIdentifier && {
                jobIdentifier: x.SENSITIVE_STRING
            }
        }), "GetEvaluationJobRequestFilterSensitiveLog"),
        XYA = p((A) => ({
            ...A,
            ...A.jobIdentifier && {
                jobIdentifier: x.SENSITIVE_STRING
            }
        }), "StopEvaluationJobRequestFilterSensitiveLog"),
        VYA = p((A) => ({
            ...A,
            ...A.inputModalities && {
                inputModalities: x.SENSITIVE_STRING
            },
            ...A.outputModalities && {
                outputModalities: x.SENSITIVE_STRING
            },
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailContentFilterConfigFilterSensitiveLog"),
        KYA = p((A) => ({
            ...A,
            ...A.tierName && {
                tierName: x.SENSITIVE_STRING
            }
        }), "GuardrailContentFiltersTierConfigFilterSensitiveLog"),
        No1 = p((A) => ({
            ...A,
            ...A.filtersConfig && {
                filtersConfig: A.filtersConfig.map((B) => VYA(B))
            },
            ...A.tierConfig && {
                tierConfig: KYA(A.tierConfig)
            }
        }), "GuardrailContentPolicyConfigFilterSensitiveLog"),
        CYA = p((A) => ({
            ...A,
            ...A.action && {
                action: x.SENSITIVE_STRING
            }
        }), "GuardrailContextualGroundingFilterConfigFilterSensitiveLog"),
        Lo1 = p((A) => ({
            ...A,
            ...A.filtersConfig && {
                filtersConfig: A.filtersConfig.map((B) => CYA(B))
            }
        }), "GuardrailContextualGroundingPolicyConfigFilterSensitiveLog"),
        HYA = p((A) => ({
            ...A,
            ...A.tierName && {
                tierName: x.SENSITIVE_STRING
            }
        }), "GuardrailTopicsTierConfigFilterSensitiveLog"),
        zYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.definition && {
                definition: x.SENSITIVE_STRING
            },
            ...A.examples && {
                examples: x.SENSITIVE_STRING
            },
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailTopicConfigFilterSensitiveLog"),
        Mo1 = p((A) => ({
            ...A,
            ...A.topicsConfig && {
                topicsConfig: A.topicsConfig.map((B) => zYA(B))
            },
            ...A.tierConfig && {
                tierConfig: HYA(A.tierConfig)
            }
        }), "GuardrailTopicPolicyConfigFilterSensitiveLog"),
        EYA = p((A) => ({
            ...A,
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailManagedWordsConfigFilterSensitiveLog"),
        UYA = p((A) => ({
            ...A,
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailWordConfigFilterSensitiveLog"),
        Ro1 = p((A) => ({
            ...A,
            ...A.wordsConfig && {
                wordsConfig: A.wordsConfig.map((B) => UYA(B))
            },
            ...A.managedWordListsConfig && {
                managedWordListsConfig: A.managedWordListsConfig.map((B) => EYA(B))
            }
        }), "GuardrailWordPolicyConfigFilterSensitiveLog"),
        wYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            },
            ...A.topicPolicyConfig && {
                topicPolicyConfig: Mo1(A.topicPolicyConfig)
            },
            ...A.contentPolicyConfig && {
                contentPolicyConfig: No1(A.contentPolicyConfig)
            },
            ...A.wordPolicyConfig && {
                wordPolicyConfig: Ro1(A.wordPolicyConfig)
            },
            ...A.contextualGroundingPolicyConfig && {
                contextualGroundingPolicyConfig: Lo1(A.contextualGroundingPolicyConfig)
            },
            ...A.blockedInputMessaging && {
                blockedInputMessaging: x.SENSITIVE_STRING
            },
            ...A.blockedOutputsMessaging && {
                blockedOutputsMessaging: x.SENSITIVE_STRING
            }
        }), "CreateGuardrailRequestFilterSensitiveLog"),
        $YA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "CreateGuardrailVersionRequestFilterSensitiveLog"),
        qYA = p((A) => ({
            ...A,
            ...A.inputModalities && {
                inputModalities: x.SENSITIVE_STRING
            },
            ...A.outputModalities && {
                outputModalities: x.SENSITIVE_STRING
            },
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailContentFilterFilterSensitiveLog"),
        NYA = p((A) => ({
            ...A,
            ...A.tierName && {
                tierName: x.SENSITIVE_STRING
            }
        }), "GuardrailContentFiltersTierFilterSensitiveLog"),
        LYA = p((A) => ({
            ...A,
            ...A.filters && {
                filters: A.filters.map((B) => qYA(B))
            },
            ...A.tier && {
                tier: NYA(A.tier)
            }
        }), "GuardrailContentPolicyFilterSensitiveLog"),
        MYA = p((A) => ({
            ...A,
            ...A.action && {
                action: x.SENSITIVE_STRING
            }
        }), "GuardrailContextualGroundingFilterFilterSensitiveLog"),
        RYA = p((A) => ({
            ...A,
            ...A.filters && {
                filters: A.filters.map((B) => MYA(B))
            }
        }), "GuardrailContextualGroundingPolicyFilterSensitiveLog"),
        OYA = p((A) => ({
            ...A,
            ...A.tierName && {
                tierName: x.SENSITIVE_STRING
            }
        }), "GuardrailTopicsTierFilterSensitiveLog"),
        TYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.definition && {
                definition: x.SENSITIVE_STRING
            },
            ...A.examples && {
                examples: x.SENSITIVE_STRING
            },
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailTopicFilterSensitiveLog"),
        PYA = p((A) => ({
            ...A,
            ...A.topics && {
                topics: A.topics.map((B) => TYA(B))
            },
            ...A.tier && {
                tier: OYA(A.tier)
            }
        }), "GuardrailTopicPolicyFilterSensitiveLog"),
        SYA = p((A) => ({
            ...A,
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailManagedWordsFilterSensitiveLog"),
        jYA = p((A) => ({
            ...A,
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailWordFilterSensitiveLog"),
        yYA = p((A) => ({
            ...A,
            ...A.words && {
                words: A.words.map((B) => jYA(B))
            },
            ...A.managedWordLists && {
                managedWordLists: A.managedWordLists.map((B) => SYA(B))
            }
        }), "GuardrailWordPolicyFilterSensitiveLog"),
        kYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            },
            ...A.topicPolicy && {
                topicPolicy: PYA(A.topicPolicy)
            },
            ...A.contentPolicy && {
                contentPolicy: LYA(A.contentPolicy)
            },
            ...A.wordPolicy && {
                wordPolicy: yYA(A.wordPolicy)
            },
            ...A.contextualGroundingPolicy && {
                contextualGroundingPolicy: RYA(A.contextualGroundingPolicy)
            },
            ...A.statusReasons && {
                statusReasons: x.SENSITIVE_STRING
            },
            ...A.failureRecommendations && {
                failureRecommendations: x.SENSITIVE_STRING
            },
            ...A.blockedInputMessaging && {
                blockedInputMessaging: x.SENSITIVE_STRING
            },
            ...A.blockedOutputsMessaging && {
                blockedOutputsMessaging: x.SENSITIVE_STRING
            }
        }), "GetGuardrailResponseFilterSensitiveLog"),
        _YA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "GuardrailSummaryFilterSensitiveLog"),
        xYA = p((A) => ({
            ...A,
            ...A.guardrails && {
                guardrails: A.guardrails.map((B) => _YA(B))
            }
        }), "ListGuardrailsResponseFilterSensitiveLog"),
        vYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            },
            ...A.topicPolicyConfig && {
                topicPolicyConfig: Mo1(A.topicPolicyConfig)
            },
            ...A.contentPolicyConfig && {
                contentPolicyConfig: No1(A.contentPolicyConfig)
            },
            ...A.wordPolicyConfig && {
                wordPolicyConfig: Ro1(A.wordPolicyConfig)
            },
            ...A.contextualGroundingPolicyConfig && {
                contextualGroundingPolicyConfig: Lo1(A.contextualGroundingPolicyConfig)
            },
            ...A.blockedInputMessaging && {
                blockedInputMessaging: x.SENSITIVE_STRING
            },
            ...A.blockedOutputsMessaging && {
                blockedOutputsMessaging: x.SENSITIVE_STRING
            }
        }), "UpdateGuardrailRequestFilterSensitiveLog"),
        bYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            },
            ...A.modelSource && {
                modelSource: A.modelSource
            }
        }), "CreateInferenceProfileRequestFilterSensitiveLog"),
        fYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "GetInferenceProfileResponseFilterSensitiveLog"),
        hYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "InferenceProfileSummaryFilterSensitiveLog"),
        gYA = p((A) => ({
            ...A,
            ...A.inferenceProfileSummaries && {
                inferenceProfileSummaries: A.inferenceProfileSummaries.map((B) => hYA(B))
            }
        }), "ListInferenceProfilesResponseFilterSensitiveLog"),
        uYA = p((A) => ({
            ...A,
            ...A.message && {
                message: x.SENSITIVE_STRING
            },
            ...A.inputDataConfig && {
                inputDataConfig: A.inputDataConfig
            },
            ...A.outputDataConfig && {
                outputDataConfig: A.outputDataConfig
            }
        }), "GetModelInvocationJobResponseFilterSensitiveLog"),
        mYA = p((A) => ({
            ...A,
            ...A.message && {
                message: x.SENSITIVE_STRING
            },
            ...A.inputDataConfig && {
                inputDataConfig: A.inputDataConfig
            },
            ...A.outputDataConfig && {
                outputDataConfig: A.outputDataConfig
            }
        }), "ModelInvocationJobSummaryFilterSensitiveLog"),
        dYA = p((A) => ({
            ...A,
            ...A.invocationJobSummaries && {
                invocationJobSummaries: A.invocationJobSummaries.map((B) => mYA(B))
            }
        }), "ListModelInvocationJobsResponseFilterSensitiveLog"),
        cYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "CreatePromptRouterRequestFilterSensitiveLog"),
        lYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "GetPromptRouterResponseFilterSensitiveLog"),
        pYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "PromptRouterSummaryFilterSensitiveLog"),
        iYA = p((A) => ({
            ...A,
            ...A.promptRouterSummaries && {
                promptRouterSummaries: A.promptRouterSummaries.map((B) => pYA(B))
            }
        }), "ListPromptRoutersResponseFilterSensitiveLog"),
        VB = YI(),
        Jz = T91(),
        x5Q = {
            AVAILABLE: "AVAILABLE",
            NOT_AVAILABLE: "NOT_AVAILABLE"
        },
        v5Q = {
            AVAILABLE: "AVAILABLE",
            NOT_AVAILABLE: "NOT_AVAILABLE"
        },
        b5Q = {
            ALL: "ALL",
            PUBLIC: "PUBLIC"
        },
        f5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            STOPPED: "Stopped",
            STOPPING: "Stopping"
        },
        h5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            NOT_STARTED: "NotStarted",
            STOPPED: "Stopped",
            STOPPING: "Stopping"
        },
        g5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            STOPPED: "Stopped",
            STOPPING: "Stopping"
        },
        fH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.equals !== void 0) return Q.equals(B.equals);
            if (B.notEquals !== void 0) return Q.notEquals(B.notEquals);
            if (B.greaterThan !== void 0) return Q.greaterThan(B.greaterThan);
            if (B.greaterThanOrEquals !== void 0) return Q.greaterThanOrEquals(B.greaterThanOrEquals);
            if (B.lessThan !== void 0) return Q.lessThan(B.lessThan);
            if (B.lessThanOrEquals !== void 0) return Q.lessThanOrEquals(B.lessThanOrEquals);
            if (B.in !== void 0) return Q.in(B.in);
            if (B.notIn !== void 0) return Q.notIn(B.notIn);
            if (B.startsWith !== void 0) return Q.startsWith(B.startsWith);
            if (B.listContains !== void 0) return Q.listContains(B.listContains);
            if (B.stringContains !== void 0) return Q.stringContains(B.stringContains);
            if (B.andAll !== void 0) return Q.andAll(B.andAll);
            if (B.orAll !== void 0) return Q.orAll(B.orAll);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(fH1 || (fH1 = {}));
    var hH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.retrieveConfig !== void 0) return Q.retrieveConfig(B.retrieveConfig);
            if (B.retrieveAndGenerateConfig !== void 0) return Q.retrieveAndGenerateConfig(B.retrieveAndGenerateConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(hH1 || (hH1 = {}));
    var gH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.knowledgeBaseConfig !== void 0) return Q.knowledgeBaseConfig(B.knowledgeBaseConfig);
            if (B.precomputedRagSourceConfig !== void 0) return Q.precomputedRagSourceConfig(B.precomputedRagSourceConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(gH1 || (gH1 = {}));
    var uH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.models !== void 0) return Q.models(B.models);
            if (B.ragConfigs !== void 0) return Q.ragConfigs(B.ragConfigs);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(uH1 || (uH1 = {}));
    var nYA = p((A) => ({
            ...A,
            ...A.trainingDataConfig && {
                trainingDataConfig: cH1(A.trainingDataConfig)
            },
            ...A.customizationConfig && {
                customizationConfig: A.customizationConfig
            }
        }), "CreateModelCustomizationJobRequestFilterSensitiveLog"),
        aYA = p((A) => ({
            ...A,
            ...A.trainingDataConfig && {
                trainingDataConfig: cH1(A.trainingDataConfig)
            },
            ...A.customizationConfig && {
                customizationConfig: A.customizationConfig
            }
        }), "GetModelCustomizationJobResponseFilterSensitiveLog"),
        u5Q = p((A) => {
            if (A.equals !== void 0) return {
                equals: A.equals
            };
            if (A.notEquals !== void 0) return {
                notEquals: A.notEquals
            };
            if (A.greaterThan !== void 0) return {
                greaterThan: A.greaterThan
            };
            if (A.greaterThanOrEquals !== void 0) return {
                greaterThanOrEquals: A.greaterThanOrEquals
            };
            if (A.lessThan !== void 0) return {
                lessThan: A.lessThan
            };
            if (A.lessThanOrEquals !== void 0) return {
                lessThanOrEquals: A.lessThanOrEquals
            };
            if (A.in !== void 0) return {
                in: A.in
            };
            if (A.notIn !== void 0) return {
                notIn: A.notIn
            };
            if (A.startsWith !== void 0) return {
                startsWith: A.startsWith
            };
            if (A.listContains !== void 0) return {
                listContains: A.listContains
            };
            if (A.stringContains !== void 0) return {
                stringContains: A.stringContains
            };
            if (A.andAll !== void 0) return {
                andAll: x.SENSITIVE_STRING
            };
            if (A.orAll !== void 0) return {
                orAll: x.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "RetrievalFilterFilterSensitiveLog"),
        sYA = p((A) => ({
            ...A,
            ...A.filter && {
                filter: x.SENSITIVE_STRING
            },
            ...A.implicitFilterConfiguration && {
                implicitFilterConfiguration: GYA(A.implicitFilterConfiguration)
            },
            ...A.rerankingConfiguration && {
                rerankingConfiguration: WYA(A.rerankingConfiguration)
            }
        }), "KnowledgeBaseVectorSearchConfigurationFilterSensitiveLog"),
        Oo1 = p((A) => ({
            ...A,
            ...A.vectorSearchConfiguration && {
                vectorSearchConfiguration: sYA(A.vectorSearchConfiguration)
            }
        }), "KnowledgeBaseRetrievalConfigurationFilterSensitiveLog"),
        rYA = p((A) => ({
            ...A,
            ...A.retrievalConfiguration && {
                retrievalConfiguration: Oo1(A.retrievalConfiguration)
            },
            ...A.generationConfiguration && {
                generationConfiguration: DYA(A.generationConfiguration)
            }
        }), "KnowledgeBaseRetrieveAndGenerateConfigurationFilterSensitiveLog"),
        oYA = p((A) => ({
            ...A,
            ...A.knowledgeBaseRetrievalConfiguration && {
                knowledgeBaseRetrievalConfiguration: Oo1(A.knowledgeBaseRetrievalConfiguration)
            }
        }), "RetrieveConfigFilterSensitiveLog"),
        tYA = p((A) => ({
            ...A,
            ...A.knowledgeBaseConfiguration && {
                knowledgeBaseConfiguration: rYA(A.knowledgeBaseConfiguration)
            },
            ...A.externalSourcesConfiguration && {
                externalSourcesConfiguration: ZYA(A.externalSourcesConfiguration)
            }
        }), "RetrieveAndGenerateConfigurationFilterSensitiveLog"),
        eYA = p((A) => {
            if (A.retrieveConfig !== void 0) return {
                retrieveConfig: oYA(A.retrieveConfig)
            };
            if (A.retrieveAndGenerateConfig !== void 0) return {
                retrieveAndGenerateConfig: tYA(A.retrieveAndGenerateConfig)
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "KnowledgeBaseConfigFilterSensitiveLog"),
        AWA = p((A) => {
            if (A.knowledgeBaseConfig !== void 0) return {
                knowledgeBaseConfig: eYA(A.knowledgeBaseConfig)
            };
            if (A.precomputedRagSourceConfig !== void 0) return {
                precomputedRagSourceConfig: A.precomputedRagSourceConfig
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "RAGConfigFilterSensitiveLog"),
        To1 = p((A) => {
            if (A.models !== void 0) return {
                models: A.models.map((B) => eIA(B))
            };
            if (A.ragConfigs !== void 0) return {
                ragConfigs: A.ragConfigs.map((B) => AWA(B))
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "EvaluationInferenceConfigFilterSensitiveLog"),
        BWA = p((A) => ({
            ...A,
            ...A.jobDescription && {
                jobDescription: x.SENSITIVE_STRING
            },
            ...A.evaluationConfig && {
                evaluationConfig: $o1(A.evaluationConfig)
            },
            ...A.inferenceConfig && {
                inferenceConfig: To1(A.inferenceConfig)
            }
        }), "CreateEvaluationJobRequestFilterSensitiveLog"),
        QWA = p((A) => ({
            ...A,
            ...A.jobDescription && {
                jobDescription: x.SENSITIVE_STRING
            },
            ...A.evaluationConfig && {
                evaluationConfig: $o1(A.evaluationConfig)
            },
            ...A.inferenceConfig && {
                inferenceConfig: To1(A.inferenceConfig)
            }
        }), "GetEvaluationJobResponseFilterSensitiveLog"),
        m5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/evaluation-jobs/batch-delete");
            let D;
            return D = JSON.stringify(x.take(A, {
                jobIdentifiers: p((G) => x._json(G), "jobIdentifiers")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_BatchDeleteEvaluationJobCommand"),
        d5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/custom-models/create-custom-model");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                modelKmsKeyArn: [],
                modelName: [],
                modelSourceConfig: p((G) => x._json(G), "modelSourceConfig"),
                modelTags: p((G) => x._json(G), "modelTags"),
                roleArn: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateCustomModelCommand"),
        c5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/evaluation-jobs");
            let D;
            return D = JSON.stringify(x.take(A, {
                applicationType: [],
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                customerEncryptionKeyId: [],
                evaluationConfig: p((G) => PZQ(G, B), "evaluationConfig"),
                inferenceConfig: p((G) => SZQ(G, B), "inferenceConfig"),
                jobDescription: [],
                jobName: [],
                jobTags: p((G) => x._json(G), "jobTags"),
                outputDataConfig: p((G) => x._json(G), "outputDataConfig"),
                roleArn: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateEvaluationJobCommand"),
        l5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/create-foundation-model-agreement");
            let D;
            return D = JSON.stringify(x.take(A, {
                modelId: [],
                offerToken: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateFoundationModelAgreementCommand"),
        p5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/guardrails");
            let D;
            return D = JSON.stringify(x.take(A, {
                blockedInputMessaging: [],
                blockedOutputsMessaging: [],
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                contentPolicyConfig: p((G) => x._json(G), "contentPolicyConfig"),
                contextualGroundingPolicyConfig: p((G) => ZWA(G, B), "contextualGroundingPolicyConfig"),
                crossRegionConfig: p((G) => x._json(G), "crossRegionConfig"),
                description: [],
                kmsKeyId: [],
                name: [],
                sensitiveInformationPolicyConfig: p((G) => x._json(G), "sensitiveInformationPolicyConfig"),
                tags: p((G) => x._json(G), "tags"),
                topicPolicyConfig: p((G) => x._json(G), "topicPolicyConfig"),
                wordPolicyConfig: p((G) => x._json(G), "wordPolicyConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateGuardrailCommand"),
        i5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/guardrails/{guardrailIdentifier}"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                description: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateGuardrailVersionCommand"),
        n5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/inference-profiles");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                description: [],
                inferenceProfileName: [],
                modelSource: p((G) => x._json(G), "modelSource"),
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateInferenceProfileCommand"),
        a5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/marketplace-model/endpoints");
            let D;
            return D = JSON.stringify(x.take(A, {
                acceptEula: [],
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                endpointConfig: p((G) => x._json(G), "endpointConfig"),
                endpointName: [],
                modelSourceIdentifier: [],
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateMarketplaceModelEndpointCommand"),
        s5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model-copy-jobs");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                modelKmsKeyId: [],
                sourceModelArn: [],
                targetModelName: [],
                targetModelTags: p((G) => x._json(G), "targetModelTags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateModelCopyJobCommand"),
        r5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model-customization-jobs");
            let D;
            return D = JSON.stringify(x.take(A, {
                baseModelIdentifier: [],
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                customModelKmsKeyId: [],
                customModelName: [],
                customModelTags: p((G) => x._json(G), "customModelTags"),
                customizationConfig: p((G) => x._json(G), "customizationConfig"),
                customizationType: [],
                hyperParameters: p((G) => x._json(G), "hyperParameters"),
                jobName: [],
                jobTags: p((G) => x._json(G), "jobTags"),
                outputDataConfig: p((G) => x._json(G), "outputDataConfig"),
                roleArn: [],
                trainingDataConfig: p((G) => x._json(G), "trainingDataConfig"),
                validationDataConfig: p((G) => x._json(G), "validationDataConfig"),
                vpcConfig: p((G) => x._json(G), "vpcConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateModelCustomizationJobCommand"),
        o5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model-import-jobs");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [],
                importedModelKmsKeyId: [],
                importedModelName: [],
                importedModelTags: p((G) => x._json(G), "importedModelTags"),
                jobName: [],
                jobTags: p((G) => x._json(G), "jobTags"),
                modelDataSource: p((G) => x._json(G), "modelDataSource"),
                roleArn: [],
                vpcConfig: p((G) => x._json(G), "vpcConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateModelImportJobCommand"),
        t5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model-invocation-job");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                inputDataConfig: p((G) => x._json(G), "inputDataConfig"),
                jobName: [],
                modelId: [],
                outputDataConfig: p((G) => x._json(G), "outputDataConfig"),
                roleArn: [],
                tags: p((G) => x._json(G), "tags"),
                timeoutDurationInHours: [],
                vpcConfig: p((G) => x._json(G), "vpcConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateModelInvocationJobCommand"),
        e5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/prompt-routers");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                description: [],
                fallbackModel: p((G) => x._json(G), "fallbackModel"),
                models: p((G) => x._json(G), "models"),
                promptRouterName: [],
                routingCriteria: p((G) => aZQ(G, B), "routingCriteria"),
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreatePromptRouterCommand"),
        A3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/provisioned-model-throughput");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                commitmentDuration: [],
                modelId: [],
                modelUnits: [],
                provisionedModelName: [],
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateProvisionedModelThroughputCommand"),
        B3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/custom-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteCustomModelCommand"),
        Q3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/delete-foundation-model-agreement");
            let D;
            return D = JSON.stringify(x.take(A, {
                modelId: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_DeleteFoundationModelAgreementCommand"),
        Z3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/guardrails/{guardrailIdentifier}"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1);
            let D = x.map({
                    [mH1]: [, A[mH1]]
                }),
                G;
            return Q.m("DELETE").h(Z).q(D).b(G), Q.build()
        }, "se_DeleteGuardrailCommand"),
        D3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/imported-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteImportedModelCommand"),
        G3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/inference-profiles/{inferenceProfileIdentifier}"), Q.p("inferenceProfileIdentifier", () => A.inferenceProfileIdentifier, "{inferenceProfileIdentifier}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteInferenceProfileCommand"),
        F3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/marketplace-model/endpoints/{endpointArn}"), Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteMarketplaceModelEndpointCommand"),
        I3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/logging/modelinvocations");
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteModelInvocationLoggingConfigurationCommand"),
        Y3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/prompt-routers/{promptRouterArn}"), Q.p("promptRouterArn", () => A.promptRouterArn, "{promptRouterArn}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeletePromptRouterCommand"),
        W3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/provisioned-model-throughput/{provisionedModelId}"), Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteProvisionedModelThroughputCommand"),
        J3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/marketplace-model/endpoints/{endpointArn}/registration"), Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeregisterMarketplaceModelEndpointCommand"),
        X3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/custom-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetCustomModelCommand"),
        V3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/evaluation-jobs/{jobIdentifier}"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetEvaluationJobCommand"),
        K3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/foundation-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetFoundationModelCommand"),
        C3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/foundation-model-availability/{modelId}"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetFoundationModelAvailabilityCommand"),
        H3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/guardrails/{guardrailIdentifier}"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1);
            let D = x.map({
                    [mH1]: [, A[mH1]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetGuardrailCommand"),
        z3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/imported-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetImportedModelCommand"),
        E3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/inference-profiles/{inferenceProfileIdentifier}"), Q.p("inferenceProfileIdentifier", () => A.inferenceProfileIdentifier, "{inferenceProfileIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetInferenceProfileCommand"),
        U3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/marketplace-model/endpoints/{endpointArn}"), Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetMarketplaceModelEndpointCommand"),
        w3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-copy-jobs/{jobArn}"), Q.p("jobArn", () => A.jobArn, "{jobArn}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelCopyJobCommand"),
        $3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-customization-jobs/{jobIdentifier}"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelCustomizationJobCommand"),
        q3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-import-jobs/{jobIdentifier}"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelImportJobCommand"),
        N3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-invocation-job/{jobIdentifier}"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelInvocationJobCommand"),
        L3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/logging/modelinvocations");
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelInvocationLoggingConfigurationCommand"),
        M3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/prompt-routers/{promptRouterArn}"), Q.p("promptRouterArn", () => A.promptRouterArn, "{promptRouterArn}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetPromptRouterCommand"),
        R3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/provisioned-model-throughput/{provisionedModelId}"), Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetProvisionedModelThroughputCommand"),
        O3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/use-case-for-model-access");
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetUseCaseForModelAccessCommand"),
        T3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/custom-models");
            let D = x.map({
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [EV]: [, A[EV]],
                    [HIA]: [, A[HIA]],
                    [UIA]: [, A[UIA]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]],
                    [$IA]: [() => A.isOwned !== void 0, () => A[$IA].toString()],
                    [NIA]: [, A[NIA]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListCustomModelsCommand"),
        P3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/evaluation-jobs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [VIA]: [, A[VIA]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListEvaluationJobsCommand"),
        S3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/list-foundation-model-agreement-offers/{modelId}"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D = x.map({
                    [LIA]: [, A[LIA]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListFoundationModelAgreementOffersCommand"),
        j3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/foundation-models");
            let D = x.map({
                    [EIA]: [, A[EIA]],
                    [KIA]: [, A[KIA]],
                    [zIA]: [, A[zIA]],
                    [CIA]: [, A[CIA]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListFoundationModelsCommand"),
        y3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/guardrails");
            let D = x.map({
                    [wIA]: [, A[wIA]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListGuardrailsCommand"),
        k3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/imported-models");
            let D = x.map({
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListImportedModelsCommand"),
        _3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/inference-profiles");
            let D = x.map({
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [Uo1]: [, A[YGQ]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListInferenceProfilesCommand"),
        x3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/marketplace-model/endpoints");
            let D = x.map({
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [FGQ]: [, A[GGQ]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListMarketplaceModelEndpointsCommand"),
        v3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-copy-jobs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [MIA]: [, A[MIA]],
                    [RIA]: [, A[RIA]],
                    [IGQ]: [, A[WGQ]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListModelCopyJobsCommand"),
        b3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-customization-jobs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListModelCustomizationJobsCommand"),
        f3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-import-jobs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListModelImportJobsCommand"),
        h3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-invocation-jobs");
            let D = x.map({
                    [OIA]: [() => A.submitTimeAfter !== void 0, () => x.serializeDateTime(A[OIA]).toString()],
                    [TIA]: [() => A.submitTimeBefore !== void 0, () => x.serializeDateTime(A[TIA]).toString()],
                    [Wz]: [, A[Wz]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListModelInvocationJobsCommand"),
        g3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/prompt-routers");
            let D = x.map({
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [Uo1]: [, A[Uo1]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListPromptRoutersCommand"),
        u3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/provisioned-model-throughputs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [qIA]: [, A[qIA]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListProvisionedModelThroughputsCommand"),
        m3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/listTagsForResource");
            let D;
            return D = JSON.stringify(x.take(A, {
                resourceARN: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_ListTagsForResourceCommand"),
        d3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/logging/modelinvocations");
            let D;
            return D = JSON.stringify(x.take(A, {
                loggingConfig: p((G) => x._json(G), "loggingConfig")
            })), Q.m("PUT").h(Z).b(D), Q.build()
        }, "se_PutModelInvocationLoggingConfigurationCommand"),
        c3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/use-case-for-model-access");
            let D;
            return D = JSON.stringify(x.take(A, {
                formData: p((G) => B.base64Encoder(G), "formData")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_PutUseCaseForModelAccessCommand"),
        l3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/marketplace-model/endpoints/{endpointIdentifier}/registration"), Q.p("endpointIdentifier", () => A.endpointIdentifier, "{endpointIdentifier}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                modelSourceIdentifier: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_RegisterMarketplaceModelEndpointCommand"),
        p3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/evaluation-job/{jobIdentifier}/stop"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_StopEvaluationJobCommand"),
        i3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-customization-jobs/{jobIdentifier}/stop"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_StopModelCustomizationJobCommand"),
        n3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-invocation-job/{jobIdentifier}/stop"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_StopModelInvocationJobCommand"),
        a3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/tagResource");
            let D;
            return D = JSON.stringify(x.take(A, {
                resourceARN: [],
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_TagResourceCommand"),
        s3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/untagResource");
            let D;
            return D = JSON.stringify(x.take(A, {
                resourceARN: [],
                tagKeys: p((G) => x._json(G), "tagKeys")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_UntagResourceCommand"),
        r3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/guardrails/{guardrailIdentifier}"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                blockedInputMessaging: [],
                blockedOutputsMessaging: [],
                contentPolicyConfig: p((G) => x._json(G), "contentPolicyConfig"),
                contextualGroundingPolicyConfig: p((G) => ZWA(G, B), "contextualGroundingPolicyConfig"),
                crossRegionConfig: p((G) => x._json(G), "crossRegionConfig"),
                description: [],
                kmsKeyId: [],
                name: [],
                sensitiveInformationPolicyConfig: p((G) => x._json(G), "sensitiveInformationPolicyConfig"),
                topicPolicyConfig: p((G) => x._json(G), "topicPolicyConfig"),
                wordPolicyConfig: p((G) => x._json(G), "wordPolicyConfig")
            })), Q.m("PUT").h(Z).b(D), Q.build()
        }, "se_UpdateGuardrailCommand"),
        o3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/marketplace-model/endpoints/{endpointArn}"), Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                endpointConfig: p((G) => x._json(G), "endpointConfig")
            })), Q.m("PATCH").h(Z).b(D), Q.build()
        }, "se_UpdateMarketplaceModelEndpointCommand"),
        t3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/provisioned-model-throughput/{provisionedModelId}"), Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                desiredModelId: [],
                desiredProvisionedModelName: []
            })), Q.m("PATCH").h(Z).b(D), Q.build()
        }, "se_UpdateProvisionedModelThroughputCommand"),
        e3Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    errors: x._json,
                    evaluationJobs: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_BatchDeleteEvaluationJobCommand"),
        A7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateCustomModelCommand"),
        B7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateEvaluationJobCommand"),
        Q7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelId: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateFoundationModelAgreementCommand"),
        Z7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    createdAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "createdAt"),
                    guardrailArn: x.expectString,
                    guardrailId: x.expectString,
                    version: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateGuardrailCommand"),
        D7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    guardrailId: x.expectString,
                    version: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateGuardrailVersionCommand"),
        G7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    inferenceProfileArn: x.expectString,
                    status: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateInferenceProfileCommand"),
        F7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoint: p((G) => lH1(G, B), "marketplaceModelEndpoint")
                });
            return Object.assign(Q, D), Q
        }, "de_CreateMarketplaceModelEndpointCommand"),
        I7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateModelCopyJobCommand"),
        Y7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateModelCustomizationJobCommand"),
        W7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateModelImportJobCommand"),
        J7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateModelInvocationJobCommand"),
        X7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    promptRouterArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreatePromptRouterCommand"),
        V7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    provisionedModelArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateProvisionedModelThroughputCommand"),
        K7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteCustomModelCommand"),
        C7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteFoundationModelAgreementCommand"),
        H7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteGuardrailCommand"),
        z7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteImportedModelCommand"),
        E7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteInferenceProfileCommand"),
        U7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteMarketplaceModelEndpointCommand"),
        w7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteModelInvocationLoggingConfigurationCommand"),
        $7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeletePromptRouterCommand"),
        q7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteProvisionedModelThroughputCommand"),
        N7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeregisterMarketplaceModelEndpointCommand"),
        L7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    baseModelArn: x.expectString,
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    customizationConfig: p((G) => x._json(VB.awsExpectUnion(G)), "customizationConfig"),
                    customizationType: x.expectString,
                    failureMessage: x.expectString,
                    hyperParameters: x._json,
                    jobArn: x.expectString,
                    jobName: x.expectString,
                    modelArn: x.expectString,
                    modelKmsKeyArn: x.expectString,
                    modelName: x.expectString,
                    modelStatus: x.expectString,
                    outputDataConfig: x._json,
                    trainingDataConfig: x._json,
                    trainingMetrics: p((G) => VWA(G, B), "trainingMetrics"),
                    validationDataConfig: x._json,
                    validationMetrics: p((G) => KWA(G, B), "validationMetrics")
                });
            return Object.assign(Q, D), Q
        }, "de_GetCustomModelCommand"),
        M7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    applicationType: x.expectString,
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    customerEncryptionKeyId: x.expectString,
                    evaluationConfig: p((G) => WDQ(VB.awsExpectUnion(G), B), "evaluationConfig"),
                    failureMessages: x._json,
                    inferenceConfig: p((G) => JDQ(VB.awsExpectUnion(G), B), "inferenceConfig"),
                    jobArn: x.expectString,
                    jobDescription: x.expectString,
                    jobName: x.expectString,
                    jobType: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    outputDataConfig: x._json,
                    roleArn: x.expectString,
                    status: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_GetEvaluationJobCommand"),
        R7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelDetails: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetFoundationModelCommand"),
        O7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    agreementAvailability: x._json,
                    authorizationStatus: x.expectString,
                    entitlementAvailability: x.expectString,
                    modelId: x.expectString,
                    regionAvailability: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_GetFoundationModelAvailabilityCommand"),
        T7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    blockedInputMessaging: x.expectString,
                    blockedOutputsMessaging: x.expectString,
                    contentPolicy: x._json,
                    contextualGroundingPolicy: p((G) => qDQ(G, B), "contextualGroundingPolicy"),
                    createdAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "createdAt"),
                    crossRegionDetails: x._json,
                    description: x.expectString,
                    failureRecommendations: x._json,
                    guardrailArn: x.expectString,
                    guardrailId: x.expectString,
                    kmsKeyArn: x.expectString,
                    name: x.expectString,
                    sensitiveInformationPolicy: x._json,
                    status: x.expectString,
                    statusReasons: x._json,
                    topicPolicy: x._json,
                    updatedAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "updatedAt"),
                    version: x.expectString,
                    wordPolicy: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetGuardrailCommand"),
        P7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    customModelUnits: x._json,
                    instructSupported: x.expectBoolean,
                    jobArn: x.expectString,
                    jobName: x.expectString,
                    modelArchitecture: x.expectString,
                    modelArn: x.expectString,
                    modelDataSource: p((G) => x._json(VB.awsExpectUnion(G)), "modelDataSource"),
                    modelKmsKeyArn: x.expectString,
                    modelName: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_GetImportedModelCommand"),
        S7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    createdAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "createdAt"),
                    description: x.expectString,
                    inferenceProfileArn: x.expectString,
                    inferenceProfileId: x.expectString,
                    inferenceProfileName: x.expectString,
                    models: x._json,
                    status: x.expectString,
                    type: x.expectString,
                    updatedAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "updatedAt")
                });
            return Object.assign(Q, D), Q
        }, "de_GetInferenceProfileCommand"),
        j7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoint: p((G) => lH1(G, B), "marketplaceModelEndpoint")
                });
            return Object.assign(Q, D), Q
        }, "de_GetMarketplaceModelEndpointCommand"),
        y7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    failureMessage: x.expectString,
                    jobArn: x.expectString,
                    sourceAccountId: x.expectString,
                    sourceModelArn: x.expectString,
                    sourceModelName: x.expectString,
                    status: x.expectString,
                    targetModelArn: x.expectString,
                    targetModelKmsKeyArn: x.expectString,
                    targetModelName: x.expectString,
                    targetModelTags: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelCopyJobCommand"),
        k7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    baseModelArn: x.expectString,
                    clientRequestToken: x.expectString,
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    customizationConfig: p((G) => x._json(VB.awsExpectUnion(G)), "customizationConfig"),
                    customizationType: x.expectString,
                    endTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "endTime"),
                    failureMessage: x.expectString,
                    hyperParameters: x._json,
                    jobArn: x.expectString,
                    jobName: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    outputDataConfig: x._json,
                    outputModelArn: x.expectString,
                    outputModelKmsKeyArn: x.expectString,
                    outputModelName: x.expectString,
                    roleArn: x.expectString,
                    status: x.expectString,
                    statusDetails: p((G) => XWA(G, B), "statusDetails"),
                    trainingDataConfig: x._json,
                    trainingMetrics: p((G) => VWA(G, B), "trainingMetrics"),
                    validationDataConfig: x._json,
                    validationMetrics: p((G) => KWA(G, B), "validationMetrics"),
                    vpcConfig: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelCustomizationJobCommand"),
        _7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    endTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "endTime"),
                    failureMessage: x.expectString,
                    importedModelArn: x.expectString,
                    importedModelKmsKeyArn: x.expectString,
                    importedModelName: x.expectString,
                    jobArn: x.expectString,
                    jobName: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    modelDataSource: p((G) => x._json(VB.awsExpectUnion(G)), "modelDataSource"),
                    roleArn: x.expectString,
                    status: x.expectString,
                    vpcConfig: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelImportJobCommand"),
        x7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    clientRequestToken: x.expectString,
                    endTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "endTime"),
                    inputDataConfig: p((G) => x._json(VB.awsExpectUnion(G)), "inputDataConfig"),
                    jobArn: x.expectString,
                    jobExpirationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "jobExpirationTime"),
                    jobName: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    message: x.expectString,
                    modelId: x.expectString,
                    outputDataConfig: p((G) => x._json(VB.awsExpectUnion(G)), "outputDataConfig"),
                    roleArn: x.expectString,
                    status: x.expectString,
                    submitTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "submitTime"),
                    timeoutDurationInHours: x.expectInt32,
                    vpcConfig: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelInvocationJobCommand"),
        v7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    loggingConfig: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelInvocationLoggingConfigurationCommand"),
        b7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    createdAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "createdAt"),
                    description: x.expectString,
                    fallbackModel: x._json,
                    models: x._json,
                    promptRouterArn: x.expectString,
                    promptRouterName: x.expectString,
                    routingCriteria: p((G) => JWA(G, B), "routingCriteria"),
                    status: x.expectString,
                    type: x.expectString,
                    updatedAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "updatedAt")
                });
            return Object.assign(Q, D), Q
        }, "de_GetPromptRouterCommand"),
        f7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    commitmentDuration: x.expectString,
                    commitmentExpirationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "commitmentExpirationTime"),
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    desiredModelArn: x.expectString,
                    desiredModelUnits: x.expectInt32,
                    failureMessage: x.expectString,
                    foundationModelArn: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    modelArn: x.expectString,
                    modelUnits: x.expectInt32,
                    provisionedModelArn: x.expectString,
                    provisionedModelName: x.expectString,
                    status: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_GetProvisionedModelThroughputCommand"),
        h7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    formData: B.base64Decoder
                });
            return Object.assign(Q, D), Q
        }, "de_GetUseCaseForModelAccessCommand"),
        g7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelSummaries: p((G) => IDQ(G, B), "modelSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListCustomModelsCommand"),
        u7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobSummaries: p((G) => XDQ(G, B), "jobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListEvaluationJobsCommand"),
        m7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelId: x.expectString,
                    offers: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListFoundationModelAgreementOffersCommand"),
        d7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelSummaries: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListFoundationModelsCommand"),
        c7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    guardrails: p((G) => NDQ(G, B), "guardrails"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListGuardrailsCommand"),
        l7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelSummaries: p((G) => RDQ(G, B), "modelSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListImportedModelsCommand"),
        p7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    inferenceProfileSummaries: p((G) => ODQ(G, B), "inferenceProfileSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListInferenceProfilesCommand"),
        i7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoints: p((G) => yDQ(G, B), "marketplaceModelEndpoints"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListMarketplaceModelEndpointsCommand"),
        n7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelCopyJobSummaries: p((G) => _DQ(G, B), "modelCopyJobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListModelCopyJobsCommand"),
        a7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelCustomizationJobSummaries: p((G) => vDQ(G, B), "modelCustomizationJobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListModelCustomizationJobsCommand"),
        s7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelImportJobSummaries: p((G) => fDQ(G, B), "modelImportJobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListModelImportJobsCommand"),
        r7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    invocationJobSummaries: p((G) => gDQ(G, B), "invocationJobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListModelInvocationJobsCommand"),
        o7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    nextToken: x.expectString,
                    promptRouterSummaries: p((G) => mDQ(G, B), "promptRouterSummaries")
                });
            return Object.assign(Q, D), Q
        }, "de_ListPromptRoutersCommand"),
        t7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    nextToken: x.expectString,
                    provisionedModelSummaries: p((G) => cDQ(G, B), "provisionedModelSummaries")
                });
            return Object.assign(Q, D), Q
        }, "de_ListProvisionedModelThroughputsCommand"),
        e7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    tags: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListTagsForResourceCommand"),
        AZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_PutModelInvocationLoggingConfigurationCommand"),
        BZQ = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_PutUseCaseForModelAccessCommand"),
        QZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoint: p((G) => lH1(G, B), "marketplaceModelEndpoint")
                });
            return Object.assign(Q, D), Q
        }, "de_RegisterMarketplaceModelEndpointCommand"),
        ZZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_StopEvaluationJobCommand"),
        DZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_StopModelCustomizationJobCommand"),
        GZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_StopModelInvocationJobCommand"),
        FZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_TagResourceCommand"),
        IZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_UntagResourceCommand"),
        YZQ = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    guardrailArn: x.expectString,
                    guardrailId: x.expectString,
                    updatedAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "updatedAt"),
                    version: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_UpdateGuardrailCommand"),
        WZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoint: p((G) => lH1(G, B), "marketplaceModelEndpoint")
                });
            return Object.assign(Q, D), Q
        }, "de_UpdateMarketplaceModelEndpointCommand"),
        JZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_UpdateProvisionedModelThroughputCommand"),
        jB = p(async (A, B) => {
            let Q = {
                    ...A,
                    body: await VB.parseJsonErrorBody(A.body, B)
                },
                Z = VB.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.bedrock#AccessDeniedException":
                    throw await VZQ(Q, B);
                case "ConflictException":
                case "com.amazonaws.bedrock#ConflictException":
                    throw await KZQ(Q, B);
                case "InternalServerException":
                case "com.amazonaws.bedrock#InternalServerException":
                    throw await CZQ(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.bedrock#ResourceNotFoundException":
                    throw await HZQ(Q, B);
                case "ThrottlingException":
                case "com.amazonaws.bedrock#ThrottlingException":
                    throw await UZQ(Q, B);
                case "ValidationException":
                case "com.amazonaws.bedrock#ValidationException":
                    throw await $ZQ(Q, B);
                case "ServiceQuotaExceededException":
                case "com.amazonaws.bedrock#ServiceQuotaExceededException":
                    throw await zZQ(Q, B);
                case "TooManyTagsException":
                case "com.amazonaws.bedrock#TooManyTagsException":
                    throw await wZQ(Q, B);
                case "ServiceUnavailableException":
                case "com.amazonaws.bedrock#ServiceUnavailableException":
                    throw await EZQ(Q, B);
                default:
                    let D = Q.body;
                    return XZQ({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        XZQ = x.withBaseException(Ew),
        VZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new SIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        KZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new xIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ConflictExceptionRes"),
        CZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new jIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        HZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new yIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        zZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new vIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ServiceQuotaExceededExceptionRes"),
        EZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new bIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ServiceUnavailableExceptionRes"),
        UZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new kIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ThrottlingExceptionRes"),
        wZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString,
                    resourceName: x.expectString
                });
            Object.assign(Q, D);
            let G = new fIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_TooManyTagsExceptionRes"),
        $ZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new _IA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ValidationExceptionRes"),
        Po1 = p((A, B) => {
            return Object.entries(A).reduce((Q, [Z, D]) => {
                if (D === null) return Q;
                return Q[Z] = qZQ(D, B), Q
            }, {})
        }, "se_AdditionalModelRequestFields"),
        qZQ = p((A, B) => {
            return A
        }, "se_AdditionalModelRequestFieldsValue"),
        NZQ = p((A, B) => {
            return x.take(A, {
                customMetricConfig: p((Q) => LZQ(Q, B), "customMetricConfig"),
                datasetMetricConfigs: x._json,
                evaluatorModelConfig: x._json
            })
        }, "se_AutomatedEvaluationConfig"),
        LZQ = p((A, B) => {
            return x.take(A, {
                customMetrics: p((Q) => MZQ(Q, B), "customMetrics"),
                evaluatorModelConfig: x._json
            })
        }, "se_AutomatedEvaluationCustomMetricConfig"),
        MZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return RZQ(Q, B)
            })
        }, "se_AutomatedEvaluationCustomMetrics"),
        RZQ = p((A, B) => {
            return vH1.visit(A, {
                customMetricDefinition: p((Q) => ({
                    customMetricDefinition: TZQ(Q, B)
                }), "customMetricDefinition"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_AutomatedEvaluationCustomMetricSource"),
        OZQ = p((A, B) => {
            return x.take(A, {
                contentType: [],
                data: B.base64Encoder,
                identifier: []
            })
        }, "se_ByteContentDoc"),
        TZQ = p((A, B) => {
            return x.take(A, {
                instructions: [],
                name: [],
                ratingScale: p((Q) => cZQ(Q, B), "ratingScale")
            })
        }, "se_CustomMetricDefinition"),
        PZQ = p((A, B) => {
            return bH1.visit(A, {
                automated: p((Q) => ({
                    automated: NZQ(Q, B)
                }), "automated"),
                human: p((Q) => ({
                    human: x._json(Q)
                }), "human"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_EvaluationConfig"),
        SZQ = p((A, B) => {
            return uH1.visit(A, {
                models: p((Q) => ({
                    models: x._json(Q)
                }), "models"),
                ragConfigs: p((Q) => ({
                    ragConfigs: dZQ(Q, B)
                }), "ragConfigs"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_EvaluationInferenceConfig"),
        jZQ = p((A, B) => {
            return x.take(A, {
                byteContent: p((Q) => OZQ(Q, B), "byteContent"),
                s3Location: x._json,
                sourceType: []
            })
        }, "se_ExternalSource"),
        yZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return jZQ(Q, B)
            })
        }, "se_ExternalSources"),
        kZQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => Po1(Q, B), "additionalModelRequestFields"),
                guardrailConfiguration: x._json,
                kbInferenceConfig: p((Q) => DWA(Q, B), "kbInferenceConfig"),
                promptTemplate: x._json
            })
        }, "se_ExternalSourcesGenerationConfiguration"),
        _ZQ = p((A, B) => {
            return x.take(A, {
                generationConfiguration: p((Q) => kZQ(Q, B), "generationConfiguration"),
                modelArn: [],
                sources: p((Q) => yZQ(Q, B), "sources")
            })
        }, "se_ExternalSourcesRetrieveAndGenerateConfiguration"),
        Hw = p((A, B) => {
            return x.take(A, {
                key: [],
                value: p((Q) => xZQ(Q, B), "value")
            })
        }, "se_FilterAttribute"),
        xZQ = p((A, B) => {
            return A
        }, "se_FilterValue"),
        vZQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => Po1(Q, B), "additionalModelRequestFields"),
                guardrailConfiguration: x._json,
                kbInferenceConfig: p((Q) => DWA(Q, B), "kbInferenceConfig"),
                promptTemplate: x._json
            })
        }, "se_GenerationConfiguration"),
        bZQ = p((A, B) => {
            return x.take(A, {
                action: [],
                enabled: [],
                threshold: x.serializeFloat,
                type: []
            })
        }, "se_GuardrailContextualGroundingFilterConfig"),
        fZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return bZQ(Q, B)
            })
        }, "se_GuardrailContextualGroundingFiltersConfig"),
        ZWA = p((A, B) => {
            return x.take(A, {
                filtersConfig: p((Q) => fZQ(Q, B), "filtersConfig")
            })
        }, "se_GuardrailContextualGroundingPolicyConfig"),
        DWA = p((A, B) => {
            return x.take(A, {
                textInferenceConfig: p((Q) => sZQ(Q, B), "textInferenceConfig")
            })
        }, "se_KbInferenceConfig"),
        hZQ = p((A, B) => {
            return hH1.visit(A, {
                retrieveAndGenerateConfig: p((Q) => ({
                    retrieveAndGenerateConfig: iZQ(Q, B)
                }), "retrieveAndGenerateConfig"),
                retrieveConfig: p((Q) => ({
                    retrieveConfig: nZQ(Q, B)
                }), "retrieveConfig"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_KnowledgeBaseConfig"),
        GWA = p((A, B) => {
            return x.take(A, {
                vectorSearchConfiguration: p((Q) => uZQ(Q, B), "vectorSearchConfiguration")
            })
        }, "se_KnowledgeBaseRetrievalConfiguration"),
        gZQ = p((A, B) => {
            return x.take(A, {
                generationConfiguration: p((Q) => vZQ(Q, B), "generationConfiguration"),
                knowledgeBaseId: [],
                modelArn: [],
                orchestrationConfiguration: x._json,
                retrievalConfiguration: p((Q) => GWA(Q, B), "retrievalConfiguration")
            })
        }, "se_KnowledgeBaseRetrieveAndGenerateConfiguration"),
        uZQ = p((A, B) => {
            return x.take(A, {
                filter: p((Q) => FWA(Q, B), "filter"),
                implicitFilterConfiguration: x._json,
                numberOfResults: [],
                overrideSearchType: [],
                rerankingConfiguration: p((Q) => tZQ(Q, B), "rerankingConfiguration")
            })
        }, "se_KnowledgeBaseVectorSearchConfiguration"),
        mZQ = p((A, B) => {
            return gH1.visit(A, {
                knowledgeBaseConfig: p((Q) => ({
                    knowledgeBaseConfig: hZQ(Q, B)
                }), "knowledgeBaseConfig"),
                precomputedRagSourceConfig: p((Q) => ({
                    precomputedRagSourceConfig: x._json(Q)
                }), "precomputedRagSourceConfig"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_RAGConfig"),
        dZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return mZQ(Q, B)
            })
        }, "se_RagConfigs"),
        cZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return lZQ(Q, B)
            })
        }, "se_RatingScale"),
        lZQ = p((A, B) => {
            return x.take(A, {
                definition: [],
                value: p((Q) => pZQ(Q, B), "value")
            })
        }, "se_RatingScaleItem"),
        pZQ = p((A, B) => {
            return xH1.visit(A, {
                floatValue: p((Q) => ({
                    floatValue: x.serializeFloat(Q)
                }), "floatValue"),
                stringValue: p((Q) => ({
                    stringValue: Q
                }), "stringValue"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_RatingScaleItemValue"),
        FWA = p((A, B) => {
            return fH1.visit(A, {
                andAll: p((Q) => ({
                    andAll: JIA(Q, B)
                }), "andAll"),
                equals: p((Q) => ({
                    equals: Hw(Q, B)
                }), "equals"),
                greaterThan: p((Q) => ({
                    greaterThan: Hw(Q, B)
                }), "greaterThan"),
                greaterThanOrEquals: p((Q) => ({
                    greaterThanOrEquals: Hw(Q, B)
                }), "greaterThanOrEquals"),
                in: p((Q) => ({
                    in: Hw(Q, B)
                }), "in"),
                lessThan: p((Q) => ({
                    lessThan: Hw(Q, B)
                }), "lessThan"),
                lessThanOrEquals: p((Q) => ({
                    lessThanOrEquals: Hw(Q, B)
                }), "lessThanOrEquals"),
                listContains: p((Q) => ({
                    listContains: Hw(Q, B)
                }), "listContains"),
                notEquals: p((Q) => ({
                    notEquals: Hw(Q, B)
                }), "notEquals"),
                notIn: p((Q) => ({
                    notIn: Hw(Q, B)
                }), "notIn"),
                orAll: p((Q) => ({
                    orAll: JIA(Q, B)
                }), "orAll"),
                startsWith: p((Q) => ({
                    startsWith: Hw(Q, B)
                }), "startsWith"),
                stringContains: p((Q) => ({
                    stringContains: Hw(Q, B)
                }), "stringContains"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_RetrievalFilter"),
        JIA = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return FWA(Q, B)
            })
        }, "se_RetrievalFilterList"),
        iZQ = p((A, B) => {
            return x.take(A, {
                externalSourcesConfiguration: p((Q) => _ZQ(Q, B), "externalSourcesConfiguration"),
                knowledgeBaseConfiguration: p((Q) => gZQ(Q, B), "knowledgeBaseConfiguration"),
                type: []
            })
        }, "se_RetrieveAndGenerateConfiguration"),
        nZQ = p((A, B) => {
            return x.take(A, {
                knowledgeBaseId: [],
                knowledgeBaseRetrievalConfiguration: p((Q) => GWA(Q, B), "knowledgeBaseRetrievalConfiguration")
            })
        }, "se_RetrieveConfig"),
        aZQ = p((A, B) => {
            return x.take(A, {
                responseQualityDifference: x.serializeFloat
            })
        }, "se_RoutingCriteria"),
        sZQ = p((A, B) => {
            return x.take(A, {
                maxTokens: [],
                stopSequences: x._json,
                temperature: x.serializeFloat,
                topP: x.serializeFloat
            })
        }, "se_TextInferenceConfig"),
        rZQ = p((A, B) => {
            return x.take(A, {
                metadataConfiguration: x._json,
                modelConfiguration: p((Q) => oZQ(Q, B), "modelConfiguration"),
                numberOfRerankedResults: []
            })
        }, "se_VectorSearchBedrockRerankingConfiguration"),
        oZQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => Po1(Q, B), "additionalModelRequestFields"),
                modelArn: []
            })
        }, "se_VectorSearchBedrockRerankingModelConfiguration"),
        tZQ = p((A, B) => {
            return x.take(A, {
                bedrockRerankingConfiguration: p((Q) => rZQ(Q, B), "bedrockRerankingConfiguration"),
                type: []
            })
        }, "se_VectorSearchRerankingConfiguration"),
        So1 = p((A, B) => {
            return Object.entries(A).reduce((Q, [Z, D]) => {
                if (D === null) return Q;
                return Q[Z] = eZQ(D, B), Q
            }, {})
        }, "de_AdditionalModelRequestFields"),
        eZQ = p((A, B) => {
            return A
        }, "de_AdditionalModelRequestFieldsValue"),
        ADQ = p((A, B) => {
            return x.take(A, {
                customMetricConfig: p((Q) => BDQ(Q, B), "customMetricConfig"),
                datasetMetricConfigs: x._json,
                evaluatorModelConfig: p((Q) => x._json(VB.awsExpectUnion(Q)), "evaluatorModelConfig")
            })
        }, "de_AutomatedEvaluationConfig"),
        BDQ = p((A, B) => {
            return x.take(A, {
                customMetrics: p((Q) => QDQ(Q, B), "customMetrics"),
                evaluatorModelConfig: x._json
            })
        }, "de_AutomatedEvaluationCustomMetricConfig"),
        QDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return ZDQ(VB.awsExpectUnion(Z), B)
            })
        }, "de_AutomatedEvaluationCustomMetrics"),
        ZDQ = p((A, B) => {
            if (A.customMetricDefinition != null) return {
                customMetricDefinition: GDQ(A.customMetricDefinition, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_AutomatedEvaluationCustomMetricSource"),
        DDQ = p((A, B) => {
            return x.take(A, {
                contentType: x.expectString,
                data: B.base64Decoder,
                identifier: x.expectString
            })
        }, "de_ByteContentDoc"),
        GDQ = p((A, B) => {
            return x.take(A, {
                instructions: x.expectString,
                name: x.expectString,
                ratingScale: p((Q) => nDQ(Q, B), "ratingScale")
            })
        }, "de_CustomMetricDefinition"),
        FDQ = p((A, B) => {
            return x.take(A, {
                baseModelArn: x.expectString,
                baseModelName: x.expectString,
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                customizationType: x.expectString,
                modelArn: x.expectString,
                modelName: x.expectString,
                modelStatus: x.expectString,
                ownerAccountId: x.expectString
            })
        }, "de_CustomModelSummary"),
        IDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return FDQ(Z, B)
            })
        }, "de_CustomModelSummaryList"),
        YDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString
            })
        }, "de_DataProcessingDetails"),
        WDQ = p((A, B) => {
            if (A.automated != null) return {
                automated: ADQ(A.automated, B)
            };
            if (A.human != null) return {
                human: x._json(A.human)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_EvaluationConfig"),
        JDQ = p((A, B) => {
            if (A.models != null) return {
                models: x._json(A.models)
            };
            if (A.ragConfigs != null) return {
                ragConfigs: iDQ(A.ragConfigs, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_EvaluationInferenceConfig"),
        XDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return VDQ(Z, B)
            })
        }, "de_EvaluationSummaries"),
        VDQ = p((A, B) => {
            return x.take(A, {
                applicationType: x.expectString,
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                customMetricsEvaluatorModelIdentifiers: x._json,
                evaluationTaskTypes: x._json,
                evaluatorModelIdentifiers: x._json,
                inferenceConfigSummary: x._json,
                jobArn: x.expectString,
                jobName: x.expectString,
                jobType: x.expectString,
                modelIdentifiers: x._json,
                ragIdentifiers: x._json,
                status: x.expectString
            })
        }, "de_EvaluationSummary"),
        KDQ = p((A, B) => {
            return x.take(A, {
                byteContent: p((Q) => DDQ(Q, B), "byteContent"),
                s3Location: x._json,
                sourceType: x.expectString
            })
        }, "de_ExternalSource"),
        CDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return KDQ(Z, B)
            })
        }, "de_ExternalSources"),
        HDQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => So1(Q, B), "additionalModelRequestFields"),
                guardrailConfiguration: x._json,
                kbInferenceConfig: p((Q) => IWA(Q, B), "kbInferenceConfig"),
                promptTemplate: x._json
            })
        }, "de_ExternalSourcesGenerationConfiguration"),
        zDQ = p((A, B) => {
            return x.take(A, {
                generationConfiguration: p((Q) => HDQ(Q, B), "generationConfiguration"),
                modelArn: x.expectString,
                sources: p((Q) => CDQ(Q, B), "sources")
            })
        }, "de_ExternalSourcesRetrieveAndGenerateConfiguration"),
        zw = p((A, B) => {
            return x.take(A, {
                key: x.expectString,
                value: p((Q) => EDQ(Q, B), "value")
            })
        }, "de_FilterAttribute"),
        EDQ = p((A, B) => {
            return A
        }, "de_FilterValue"),
        UDQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => So1(Q, B), "additionalModelRequestFields"),
                guardrailConfiguration: x._json,
                kbInferenceConfig: p((Q) => IWA(Q, B), "kbInferenceConfig"),
                promptTemplate: x._json
            })
        }, "de_GenerationConfiguration"),
        wDQ = p((A, B) => {
            return x.take(A, {
                action: x.expectString,
                enabled: x.expectBoolean,
                threshold: x.limitedParseDouble,
                type: x.expectString
            })
        }, "de_GuardrailContextualGroundingFilter"),
        $DQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return wDQ(Z, B)
            })
        }, "de_GuardrailContextualGroundingFilters"),
        qDQ = p((A, B) => {
            return x.take(A, {
                filters: p((Q) => $DQ(Q, B), "filters")
            })
        }, "de_GuardrailContextualGroundingPolicy"),
        NDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return LDQ(Z, B)
            })
        }, "de_GuardrailSummaries"),
        LDQ = p((A, B) => {
            return x.take(A, {
                arn: x.expectString,
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                crossRegionDetails: x._json,
                description: x.expectString,
                id: x.expectString,
                name: x.expectString,
                status: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt"),
                version: x.expectString
            })
        }, "de_GuardrailSummary"),
        MDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                instructSupported: x.expectBoolean,
                modelArchitecture: x.expectString,
                modelArn: x.expectString,
                modelName: x.expectString
            })
        }, "de_ImportedModelSummary"),
        RDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return MDQ(Z, B)
            })
        }, "de_ImportedModelSummaryList"),
        ODQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return TDQ(Z, B)
            })
        }, "de_InferenceProfileSummaries"),
        TDQ = p((A, B) => {
            return x.take(A, {
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                description: x.expectString,
                inferenceProfileArn: x.expectString,
                inferenceProfileId: x.expectString,
                inferenceProfileName: x.expectString,
                models: x._json,
                status: x.expectString,
                type: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
            })
        }, "de_InferenceProfileSummary"),
        IWA = p((A, B) => {
            return x.take(A, {
                textInferenceConfig: p((Q) => tDQ(Q, B), "textInferenceConfig")
            })
        }, "de_KbInferenceConfig"),
        PDQ = p((A, B) => {
            if (A.retrieveAndGenerateConfig != null) return {
                retrieveAndGenerateConfig: rDQ(A.retrieveAndGenerateConfig, B)
            };
            if (A.retrieveConfig != null) return {
                retrieveConfig: oDQ(A.retrieveConfig, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_KnowledgeBaseConfig"),
        YWA = p((A, B) => {
            return x.take(A, {
                vectorSearchConfiguration: p((Q) => jDQ(Q, B), "vectorSearchConfiguration")
            })
        }, "de_KnowledgeBaseRetrievalConfiguration"),
        SDQ = p((A, B) => {
            return x.take(A, {
                generationConfiguration: p((Q) => UDQ(Q, B), "generationConfiguration"),
                knowledgeBaseId: x.expectString,
                modelArn: x.expectString,
                orchestrationConfiguration: x._json,
                retrievalConfiguration: p((Q) => YWA(Q, B), "retrievalConfiguration")
            })
        }, "de_KnowledgeBaseRetrieveAndGenerateConfiguration"),
        jDQ = p((A, B) => {
            return x.take(A, {
                filter: p((Q) => WWA(VB.awsExpectUnion(Q), B), "filter"),
                implicitFilterConfiguration: x._json,
                numberOfResults: x.expectInt32,
                overrideSearchType: x.expectString,
                rerankingConfiguration: p((Q) => DGQ(Q, B), "rerankingConfiguration")
            })
        }, "de_KnowledgeBaseVectorSearchConfiguration"),
        lH1 = p((A, B) => {
            return x.take(A, {
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                endpointArn: x.expectString,
                endpointConfig: p((Q) => x._json(VB.awsExpectUnion(Q)), "endpointConfig"),
                endpointStatus: x.expectString,
                endpointStatusMessage: x.expectString,
                modelSourceIdentifier: x.expectString,
                status: x.expectString,
                statusMessage: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
            })
        }, "de_MarketplaceModelEndpoint"),
        yDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return kDQ(Z, B)
            })
        }, "de_MarketplaceModelEndpointSummaries"),
        kDQ = p((A, B) => {
            return x.take(A, {
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                endpointArn: x.expectString,
                modelSourceIdentifier: x.expectString,
                status: x.expectString,
                statusMessage: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
            })
        }, "de_MarketplaceModelEndpointSummary"),
        _DQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return xDQ(Z, B)
            })
        }, "de_ModelCopyJobSummaries"),
        xDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                failureMessage: x.expectString,
                jobArn: x.expectString,
                sourceAccountId: x.expectString,
                sourceModelArn: x.expectString,
                sourceModelName: x.expectString,
                status: x.expectString,
                targetModelArn: x.expectString,
                targetModelKmsKeyArn: x.expectString,
                targetModelName: x.expectString,
                targetModelTags: x._json
            })
        }, "de_ModelCopyJobSummary"),
        vDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return bDQ(Z, B)
            })
        }, "de_ModelCustomizationJobSummaries"),
        bDQ = p((A, B) => {
            return x.take(A, {
                baseModelArn: x.expectString,
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                customModelArn: x.expectString,
                customModelName: x.expectString,
                customizationType: x.expectString,
                endTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
                jobArn: x.expectString,
                jobName: x.expectString,
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString,
                statusDetails: p((Q) => XWA(Q, B), "statusDetails")
            })
        }, "de_ModelCustomizationJobSummary"),
        fDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return hDQ(Z, B)
            })
        }, "de_ModelImportJobSummaries"),
        hDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                endTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
                importedModelArn: x.expectString,
                importedModelName: x.expectString,
                jobArn: x.expectString,
                jobName: x.expectString,
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString
            })
        }, "de_ModelImportJobSummary"),
        gDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return uDQ(Z, B)
            })
        }, "de_ModelInvocationJobSummaries"),
        uDQ = p((A, B) => {
            return x.take(A, {
                clientRequestToken: x.expectString,
                endTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
                inputDataConfig: p((Q) => x._json(VB.awsExpectUnion(Q)), "inputDataConfig"),
                jobArn: x.expectString,
                jobExpirationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "jobExpirationTime"),
                jobName: x.expectString,
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                message: x.expectString,
                modelId: x.expectString,
                outputDataConfig: p((Q) => x._json(VB.awsExpectUnion(Q)), "outputDataConfig"),
                roleArn: x.expectString,
                status: x.expectString,
                submitTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "submitTime"),
                timeoutDurationInHours: x.expectInt32,
                vpcConfig: x._json
            })
        }, "de_ModelInvocationJobSummary"),
        mDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return dDQ(Z, B)
            })
        }, "de_PromptRouterSummaries"),
        dDQ = p((A, B) => {
            return x.take(A, {
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                description: x.expectString,
                fallbackModel: x._json,
                models: x._json,
                promptRouterArn: x.expectString,
                promptRouterName: x.expectString,
                routingCriteria: p((Q) => JWA(Q, B), "routingCriteria"),
                status: x.expectString,
                type: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
            })
        }, "de_PromptRouterSummary"),
        cDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return lDQ(Z, B)
            })
        }, "de_ProvisionedModelSummaries"),
        lDQ = p((A, B) => {
            return x.take(A, {
                commitmentDuration: x.expectString,
                commitmentExpirationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "commitmentExpirationTime"),
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                desiredModelArn: x.expectString,
                desiredModelUnits: x.expectInt32,
                foundationModelArn: x.expectString,
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                modelArn: x.expectString,
                modelUnits: x.expectInt32,
                provisionedModelArn: x.expectString,
                provisionedModelName: x.expectString,
                status: x.expectString
            })
        }, "de_ProvisionedModelSummary"),
        pDQ = p((A, B) => {
            if (A.knowledgeBaseConfig != null) return {
                knowledgeBaseConfig: PDQ(VB.awsExpectUnion(A.knowledgeBaseConfig), B)
            };
            if (A.precomputedRagSourceConfig != null) return {
                precomputedRagSourceConfig: x._json(VB.awsExpectUnion(A.precomputedRagSourceConfig))
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_RAGConfig"),
        iDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return pDQ(VB.awsExpectUnion(Z), B)
            })
        }, "de_RagConfigs"),
        nDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return aDQ(Z, B)
            })
        }, "de_RatingScale"),
        aDQ = p((A, B) => {
            return x.take(A, {
                definition: x.expectString,
                value: p((Q) => sDQ(VB.awsExpectUnion(Q), B), "value")
            })
        }, "de_RatingScaleItem"),
        sDQ = p((A, B) => {
            if (x.limitedParseFloat32(A.floatValue) !== void 0) return {
                floatValue: x.limitedParseFloat32(A.floatValue)
            };
            if (x.expectString(A.stringValue) !== void 0) return {
                stringValue: x.expectString(A.stringValue)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_RatingScaleItemValue"),
        WWA = p((A, B) => {
            if (A.andAll != null) return {
                andAll: XIA(A.andAll, B)
            };
            if (A.equals != null) return {
                equals: zw(A.equals, B)
            };
            if (A.greaterThan != null) return {
                greaterThan: zw(A.greaterThan, B)
            };
            if (A.greaterThanOrEquals != null) return {
                greaterThanOrEquals: zw(A.greaterThanOrEquals, B)
            };
            if (A.in != null) return {
                in: zw(A.in, B)
            };
            if (A.lessThan != null) return {
                lessThan: zw(A.lessThan, B)
            };
            if (A.lessThanOrEquals != null) return {
                lessThanOrEquals: zw(A.lessThanOrEquals, B)
            };
            if (A.listContains != null) return {
                listContains: zw(A.listContains, B)
            };
            if (A.notEquals != null) return {
                notEquals: zw(A.notEquals, B)
            };
            if (A.notIn != null) return {
                notIn: zw(A.notIn, B)
            };
            if (A.orAll != null) return {
                orAll: XIA(A.orAll, B)
            };
            if (A.startsWith != null) return {
                startsWith: zw(A.startsWith, B)
            };
            if (A.stringContains != null) return {
                stringContains: zw(A.stringContains, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_RetrievalFilter"),
        XIA = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return WWA(VB.awsExpectUnion(Z), B)
            })
        }, "de_RetrievalFilterList"),
        rDQ = p((A, B) => {
            return x.take(A, {
                externalSourcesConfiguration: p((Q) => zDQ(Q, B), "externalSourcesConfiguration"),
                knowledgeBaseConfiguration: p((Q) => SDQ(Q, B), "knowledgeBaseConfiguration"),
                type: x.expectString
            })
        }, "de_RetrieveAndGenerateConfiguration"),
        oDQ = p((A, B) => {
            return x.take(A, {
                knowledgeBaseId: x.expectString,
                knowledgeBaseRetrievalConfiguration: p((Q) => YWA(Q, B), "knowledgeBaseRetrievalConfiguration")
            })
        }, "de_RetrieveConfig"),
        JWA = p((A, B) => {
            return x.take(A, {
                responseQualityDifference: x.limitedParseDouble
            })
        }, "de_RoutingCriteria"),
        XWA = p((A, B) => {
            return x.take(A, {
                dataProcessingDetails: p((Q) => YDQ(Q, B), "dataProcessingDetails"),
                trainingDetails: p((Q) => eDQ(Q, B), "trainingDetails"),
                validationDetails: p((Q) => AGQ(Q, B), "validationDetails")
            })
        }, "de_StatusDetails"),
        tDQ = p((A, B) => {
            return x.take(A, {
                maxTokens: x.expectInt32,
                stopSequences: x._json,
                temperature: x.limitedParseFloat32,
                topP: x.limitedParseFloat32
            })
        }, "de_TextInferenceConfig"),
        eDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString
            })
        }, "de_TrainingDetails"),
        VWA = p((A, B) => {
            return x.take(A, {
                trainingLoss: x.limitedParseFloat32
            })
        }, "de_TrainingMetrics"),
        AGQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString
            })
        }, "de_ValidationDetails"),
        KWA = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return BGQ(Z, B)
            })
        }, "de_ValidationMetrics"),
        BGQ = p((A, B) => {
            return x.take(A, {
                validationLoss: x.limitedParseFloat32
            })
        }, "de_ValidatorMetric"),
        QGQ = p((A, B) => {
            return x.take(A, {
                metadataConfiguration: x._json,
                modelConfiguration: p((Q) => ZGQ(Q, B), "modelConfiguration"),
                numberOfRerankedResults: x.expectInt32
            })
        }, "de_VectorSearchBedrockRerankingConfiguration"),
        ZGQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => So1(Q, B), "additionalModelRequestFields"),
                modelArn: x.expectString
            })
        }, "de_VectorSearchBedrockRerankingModelConfiguration"),
        DGQ = p((A, B) => {
            return x.take(A, {
                bedrockRerankingConfiguration: p((Q) => QGQ(Q, B), "bedrockRerankingConfiguration"),
                type: x.expectString
            })
        }, "de_VectorSearchRerankingConfiguration"),
        p2 = p((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        VIA = "applicationTypeEquals",
        KIA = "byCustomizationType",
        CIA = "byInferenceType",
        HIA = "baseModelArnEquals",
        zIA = "byOutputModality",
        EIA = "byProvider",
        HV = "creationTimeAfter",
        zV = "creationTimeBefore",
        UIA = "foundationModelArnEquals",
        wIA = "guardrailIdentifier",
        mH1 = "guardrailVersion",
        $IA = "isOwned",
        qIA = "modelArnEquals",
        YZ = "maxResults",
        NIA = "modelStatus",
        GGQ = "modelSourceEquals",
        FGQ = "modelSourceIdentifier",
        EV = "nameContains",
        WZ = "nextToken",
        IGQ = "outputModelNameContains",
        LIA = "offerType",
        MIA = "sourceAccountEquals",
        uW = "sortBy",
        Wz = "statusEquals",
        RIA = "sourceModelArnEquals",
        mW = "sortOrder",
        OIA = "submitTimeAfter",
        TIA = "submitTimeBefore",
        Uo1 = "type",
        YGQ = "typeEquals",
        WGQ = "targetModelNameContains",
        CWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "BatchDeleteEvaluationJob", {}).n("BedrockClient", "BatchDeleteEvaluationJobCommand").f(mIA, lIA).ser(m5Q).de(e3Q).build() {
            static {
                p(this, "BatchDeleteEvaluationJobCommand")
            }
        },
        HWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateCustomModel", {}).n("BedrockClient", "CreateCustomModelCommand").f(void 0, void 0).ser(d5Q).de(A7Q).build() {
            static {
                p(this, "CreateCustomModelCommand")
            }
        },
        zWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateEvaluationJob", {}).n("BedrockClient", "CreateEvaluationJobCommand").f(BWA, void 0).ser(c5Q).de(B7Q).build() {
            static {
                p(this, "CreateEvaluationJobCommand")
            }
        },
        EWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateFoundationModelAgreement", {}).n("BedrockClient", "CreateFoundationModelAgreementCommand").f(void 0, void 0).ser(l5Q).de(Q7Q).build() {
            static {
                p(this, "CreateFoundationModelAgreementCommand")
            }
        },
        UWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateGuardrail", {}).n("BedrockClient", "CreateGuardrailCommand").f(wYA, void 0).ser(p5Q).de(Z7Q).build() {
            static {
                p(this, "CreateGuardrailCommand")
            }
        },
        wWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateGuardrailVersion", {}).n("BedrockClient", "CreateGuardrailVersionCommand").f($YA, void 0).ser(i5Q).de(D7Q).build() {
            static {
                p(this, "CreateGuardrailVersionCommand")
            }
        },
        $WA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateInferenceProfile", {}).n("BedrockClient", "CreateInferenceProfileCommand").f(bYA, void 0).ser(n5Q).de(G7Q).build() {
            static {
                p(this, "CreateInferenceProfileCommand")
            }
        },
        qWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateMarketplaceModelEndpoint", {}).n("BedrockClient", "CreateMarketplaceModelEndpointCommand").f(void 0, void 0).ser(a5Q).de(F7Q).build() {
            static {
                p(this, "CreateMarketplaceModelEndpointCommand")
            }
        },
        NWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateModelCopyJob", {}).n("BedrockClient", "CreateModelCopyJobCommand").f(void 0, void 0).ser(s5Q).de(I7Q).build() {
            static {
                p(this, "CreateModelCopyJobCommand")
            }
        },
        LWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateModelCustomizationJob", {}).n("BedrockClient", "CreateModelCustomizationJobCommand").f(nYA, void 0).ser(r5Q).de(Y7Q).build() {
            static {
                p(this, "CreateModelCustomizationJobCommand")
            }
        },
        MWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateModelImportJob", {}).n("BedrockClient", "CreateModelImportJobCommand").f(void 0, void 0).ser(o5Q).de(W7Q).build() {
            static {
                p(this, "CreateModelImportJobCommand")
            }
        },
        RWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateModelInvocationJob", {}).n("BedrockClient", "CreateModelInvocationJobCommand").f(void 0, void 0).ser(t5Q).de(J7Q).build() {
            static {
                p(this, "CreateModelInvocationJobCommand")
            }
        },
        OWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreatePromptRouter", {}).n("BedrockClient", "CreatePromptRouterCommand").f(cYA, void 0).ser(e5Q).de(X7Q).build() {
            static {
                p(this, "CreatePromptRouterCommand")
            }
        },
        TWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateProvisionedModelThroughput", {}).n("BedrockClient", "CreateProvisionedModelThroughputCommand").f(void 0, void 0).ser(A3Q).de(V7Q).build() {
            static {
                p(this, "CreateProvisionedModelThroughputCommand")
            }
        },
        PWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteCustomModel", {}).n("BedrockClient", "DeleteCustomModelCommand").f(void 0, void 0).ser(B3Q).de(K7Q).build() {
            static {
                p(this, "DeleteCustomModelCommand")
            }
        },
        SWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteFoundationModelAgreement", {}).n("BedrockClient", "DeleteFoundationModelAgreementCommand").f(void 0, void 0).ser(Q3Q).de(C7Q).build() {
            static {
                p(this, "DeleteFoundationModelAgreementCommand")
            }
        },
        jWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteGuardrail", {}).n("BedrockClient", "DeleteGuardrailCommand").f(void 0, void 0).ser(Z3Q).de(H7Q).build() {
            static {
                p(this, "DeleteGuardrailCommand")
            }
        },
        yWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteImportedModel", {}).n("BedrockClient", "DeleteImportedModelCommand").f(void 0, void 0).ser(D3Q).de(z7Q).build() {
            static {
                p(this, "DeleteImportedModelCommand")
            }
        },
        kWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteInferenceProfile", {}).n("BedrockClient", "DeleteInferenceProfileCommand").f(void 0, void 0).ser(G3Q).de(E7Q).build() {
            static {
                p(this, "DeleteInferenceProfileCommand")
            }
        },
        _WA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteMarketplaceModelEndpoint", {}).n("BedrockClient", "DeleteMarketplaceModelEndpointCommand").f(void 0, void 0).ser(F3Q).de(U7Q).build() {
            static {
                p(this, "DeleteMarketplaceModelEndpointCommand")
            }
        },
        xWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteModelInvocationLoggingConfiguration", {}).n("BedrockClient", "DeleteModelInvocationLoggingConfigurationCommand").f(void 0, void 0).ser(I3Q).de(w7Q).build() {
            static {
                p(this, "DeleteModelInvocationLoggingConfigurationCommand")
            }
        },
        vWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeletePromptRouter", {}).n("BedrockClient", "DeletePromptRouterCommand").f(void 0, void 0).ser(Y3Q).de($7Q).build() {
            static {
                p(this, "DeletePromptRouterCommand")
            }
        },
        bWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteProvisionedModelThroughput", {}).n("BedrockClient", "DeleteProvisionedModelThroughputCommand").f(void 0, void 0).ser(W3Q).de(q7Q).build() {
            static {
                p(this, "DeleteProvisionedModelThroughputCommand")
            }
        },
        fWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeregisterMarketplaceModelEndpoint", {}).n("BedrockClient", "DeregisterMarketplaceModelEndpointCommand").f(void 0, void 0).ser(J3Q).de(N7Q).build() {
            static {
                p(this, "DeregisterMarketplaceModelEndpointCommand")
            }
        },
        hWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetCustomModel", {}).n("BedrockClient", "GetCustomModelCommand").f(void 0, uIA).ser(X3Q).de(L7Q).build() {
            static {
                p(this, "GetCustomModelCommand")
            }
        },
        gWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetEvaluationJob", {}).n("BedrockClient", "GetEvaluationJobCommand").f(JYA, QWA).ser(V3Q).de(M7Q).build() {
            static {
                p(this, "GetEvaluationJobCommand")
            }
        },
        uWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetFoundationModelAvailability", {}).n("BedrockClient", "GetFoundationModelAvailabilityCommand").f(void 0, void 0).ser(C3Q).de(O7Q).build() {
            static {
                p(this, "GetFoundationModelAvailabilityCommand")
            }
        },
        mWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetFoundationModel", {}).n("BedrockClient", "GetFoundationModelCommand").f(void 0, void 0).ser(K3Q).de(R7Q).build() {
            static {
                p(this, "GetFoundationModelCommand")
            }
        },
        dWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetGuardrail", {}).n("BedrockClient", "GetGuardrailCommand").f(void 0, kYA).ser(H3Q).de(T7Q).build() {
            static {
                p(this, "GetGuardrailCommand")
            }
        },
        cWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetImportedModel", {}).n("BedrockClient", "GetImportedModelCommand").f(void 0, void 0).ser(z3Q).de(P7Q).build() {
            static {
                p(this, "GetImportedModelCommand")
            }
        },
        lWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetInferenceProfile", {}).n("BedrockClient", "GetInferenceProfileCommand").f(void 0, fYA).ser(E3Q).de(S7Q).build() {
            static {
                p(this, "GetInferenceProfileCommand")
            }
        },
        pWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetMarketplaceModelEndpoint", {}).n("BedrockClient", "GetMarketplaceModelEndpointCommand").f(void 0, void 0).ser(U3Q).de(j7Q).build() {
            static {
                p(this, "GetMarketplaceModelEndpointCommand")
            }
        },
        iWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelCopyJob", {}).n("BedrockClient", "GetModelCopyJobCommand").f(void 0, void 0).ser(w3Q).de(y7Q).build() {
            static {
                p(this, "GetModelCopyJobCommand")
            }
        },
        nWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelCustomizationJob", {}).n("BedrockClient", "GetModelCustomizationJobCommand").f(void 0, aYA).ser($3Q).de(k7Q).build() {
            static {
                p(this, "GetModelCustomizationJobCommand")
            }
        },
        aWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelImportJob", {}).n("BedrockClient", "GetModelImportJobCommand").f(void 0, void 0).ser(q3Q).de(_7Q).build() {
            static {
                p(this, "GetModelImportJobCommand")
            }
        },
        sWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelInvocationJob", {}).n("BedrockClient", "GetModelInvocationJobCommand").f(void 0, uYA).ser(N3Q).de(x7Q).build() {
            static {
                p(this, "GetModelInvocationJobCommand")
            }
        },
        rWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelInvocationLoggingConfiguration", {}).n("BedrockClient", "GetModelInvocationLoggingConfigurationCommand").f(void 0, void 0).ser(L3Q).de(v7Q).build() {
            static {
                p(this, "GetModelInvocationLoggingConfigurationCommand")
            }
        },
        oWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetPromptRouter", {}).n("BedrockClient", "GetPromptRouterCommand").f(void 0, lYA).ser(M3Q).de(b7Q).build() {
            static {
                p(this, "GetPromptRouterCommand")
            }
        },
        tWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetProvisionedModelThroughput", {}).n("BedrockClient", "GetProvisionedModelThroughputCommand").f(void 0, void 0).ser(R3Q).de(f7Q).build() {
            static {
                p(this, "GetProvisionedModelThroughputCommand")
            }
        },
        eWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetUseCaseForModelAccess", {}).n("BedrockClient", "GetUseCaseForModelAccessCommand").f(void 0, void 0).ser(O3Q).de(h7Q).build() {
            static {
                p(this, "GetUseCaseForModelAccessCommand")
            }
        },
        jo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListCustomModels", {}).n("BedrockClient", "ListCustomModelsCommand").f(void 0, void 0).ser(T3Q).de(g7Q).build() {
            static {
                p(this, "ListCustomModelsCommand")
            }
        },
        yo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListEvaluationJobs", {}).n("BedrockClient", "ListEvaluationJobsCommand").f(void 0, void 0).ser(P3Q).de(u7Q).build() {
            static {
                p(this, "ListEvaluationJobsCommand")
            }
        },
        AJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListFoundationModelAgreementOffers", {}).n("BedrockClient", "ListFoundationModelAgreementOffersCommand").f(void 0, void 0).ser(S3Q).de(m7Q).build() {
            static {
                p(this, "ListFoundationModelAgreementOffersCommand")
            }
        },
        BJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListFoundationModels", {}).n("BedrockClient", "ListFoundationModelsCommand").f(void 0, void 0).ser(j3Q).de(d7Q).build() {
            static {
                p(this, "ListFoundationModelsCommand")
            }
        },
        ko1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListGuardrails", {}).n("BedrockClient", "ListGuardrailsCommand").f(void 0, xYA).ser(y3Q).de(c7Q).build() {
            static {
                p(this, "ListGuardrailsCommand")
            }
        },
        _o1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListImportedModels", {}).n("BedrockClient", "ListImportedModelsCommand").f(void 0, void 0).ser(k3Q).de(l7Q).build() {
            static {
                p(this, "ListImportedModelsCommand")
            }
        },
        xo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListInferenceProfiles", {}).n("BedrockClient", "ListInferenceProfilesCommand").f(void 0, gYA).ser(_3Q).de(p7Q).build() {
            static {
                p(this, "ListInferenceProfilesCommand")
            }
        },
        vo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListMarketplaceModelEndpoints", {}).n("BedrockClient", "ListMarketplaceModelEndpointsCommand").f(void 0, void 0).ser(x3Q).de(i7Q).build() {
            static {
                p(this, "ListMarketplaceModelEndpointsCommand")
            }
        },
        bo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListModelCopyJobs", {}).n("BedrockClient", "ListModelCopyJobsCommand").f(void 0, void 0).ser(v3Q).de(n7Q).build() {
            static {
                p(this, "ListModelCopyJobsCommand")
            }
        },
        fo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListModelCustomizationJobs", {}).n("BedrockClient", "ListModelCustomizationJobsCommand").f(void 0, void 0).ser(b3Q).de(a7Q).build() {
            static {
                p(this, "ListModelCustomizationJobsCommand")
            }
        },
        ho1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListModelImportJobs", {}).n("BedrockClient", "ListModelImportJobsCommand").f(void 0, void 0).ser(f3Q).de(s7Q).build() {
            static {
                p(this, "ListModelImportJobsCommand")
            }
        },
        go1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListModelInvocationJobs", {}).n("BedrockClient", "ListModelInvocationJobsCommand").f(void 0, dYA).ser(h3Q).de(r7Q).build() {
            static {
                p(this, "ListModelInvocationJobsCommand")
            }
        },
        uo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListPromptRouters", {}).n("BedrockClient", "ListPromptRoutersCommand").f(void 0, iYA).ser(g3Q).de(o7Q).build() {
            static {
                p(this, "ListPromptRoutersCommand")
            }
        },
        mo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListProvisionedModelThroughputs", {}).n("BedrockClient", "ListProvisionedModelThroughputsCommand").f(void 0, void 0).ser(u3Q).de(t7Q).build() {
            static {
                p(this, "ListProvisionedModelThroughputsCommand")
            }
        },
        QJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListTagsForResource", {}).n("BedrockClient", "ListTagsForResourceCommand").f(void 0, void 0).ser(m3Q).de(e7Q).build() {
            static {
                p(this, "ListTagsForResourceCommand")
            }
        },
        ZJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "PutModelInvocationLoggingConfiguration", {}).n("BedrockClient", "PutModelInvocationLoggingConfigurationCommand").f(void 0, void 0).ser(d3Q).de(AZQ).build() {
            static {
                p(this, "PutModelInvocationLoggingConfigurationCommand")
            }
        },
        DJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "PutUseCaseForModelAccess", {}).n("BedrockClient", "PutUseCaseForModelAccessCommand").f(void 0, void 0).ser(c3Q).de(BZQ).build() {
            static {
                p(this, "PutUseCaseForModelAccessCommand")
            }
        },
        GJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "RegisterMarketplaceModelEndpoint", {}).n("BedrockClient", "RegisterMarketplaceModelEndpointCommand").f(void 0, void 0).ser(l3Q).de(QZQ).build() {
            static {
                p(this, "RegisterMarketplaceModelEndpointCommand")
            }
        },
        FJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "StopEvaluationJob", {}).n("BedrockClient", "StopEvaluationJobCommand").f(XYA, void 0).ser(p3Q).de(ZZQ).build() {
            static {
                p(this, "StopEvaluationJobCommand")
            }
        },
        IJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "StopModelCustomizationJob", {}).n("BedrockClient", "StopModelCustomizationJobCommand").f(void 0, void 0).ser(i3Q).de(DZQ).build() {
            static {
                p(this, "StopModelCustomizationJobCommand")
            }
        },
        YJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "StopModelInvocationJob", {}).n("BedrockClient", "StopModelInvocationJobCommand").f(void 0, void 0).ser(n3Q).de(GZQ).build() {
            static {
                p(this, "StopModelInvocationJobCommand")
            }
        },
        WJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "TagResource", {}).n("BedrockClient", "TagResourceCommand").f(void 0, void 0).ser(a3Q).de(FZQ).build() {
            static {
                p(this, "TagResourceCommand")
            }
        },
        JJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "UntagResource", {}).n("BedrockClient", "UntagResourceCommand").f(void 0, void 0).ser(s3Q).de(IZQ).build() {
            static {
                p(this, "UntagResourceCommand")
            }
        },
        XJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "UpdateGuardrail", {}).n("BedrockClient", "UpdateGuardrailCommand").f(vYA, void 0).ser(r3Q).de(YZQ).build() {
            static {
                p(this, "UpdateGuardrailCommand")
            }
        },
        VJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "UpdateMarketplaceModelEndpoint", {}).n("BedrockClient", "UpdateMarketplaceModelEndpointCommand").f(void 0, void 0).ser(o3Q).de(WZQ).build() {
            static {
                p(this, "UpdateMarketplaceModelEndpointCommand")
            }
        },
        KJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "UpdateProvisionedModelThroughput", {}).n("BedrockClient", "UpdateProvisionedModelThroughputCommand").f(void 0, void 0).ser(t3Q).de(JZQ).build() {
            static {
                p(this, "UpdateProvisionedModelThroughputCommand")
            }
        },
        JGQ = {
            BatchDeleteEvaluationJobCommand: CWA,
            CreateCustomModelCommand: HWA,
            CreateEvaluationJobCommand: zWA,
            CreateFoundationModelAgreementCommand: EWA,
            CreateGuardrailCommand: UWA,
            CreateGuardrailVersionCommand: wWA,
            CreateInferenceProfileCommand: $WA,
            CreateMarketplaceModelEndpointCommand: qWA,
            CreateModelCopyJobCommand: NWA,
            CreateModelCustomizationJobCommand: LWA,
            CreateModelImportJobCommand: MWA,
            CreateModelInvocationJobCommand: RWA,
            CreatePromptRouterCommand: OWA,
            CreateProvisionedModelThroughputCommand: TWA,
            DeleteCustomModelCommand: PWA,
            DeleteFoundationModelAgreementCommand: SWA,
            DeleteGuardrailCommand: jWA,
            DeleteImportedModelCommand: yWA,
            DeleteInferenceProfileCommand: kWA,
            DeleteMarketplaceModelEndpointCommand: _WA,
            DeleteModelInvocationLoggingConfigurationCommand: xWA,
            DeletePromptRouterCommand: vWA,
            DeleteProvisionedModelThroughputCommand: bWA,
            DeregisterMarketplaceModelEndpointCommand: fWA,
            GetCustomModelCommand: hWA,
            GetEvaluationJobCommand: gWA,
            GetFoundationModelCommand: mWA,
            GetFoundationModelAvailabilityCommand: uWA,
            GetGuardrailCommand: dWA,
            GetImportedModelCommand: cWA,
            GetInferenceProfileCommand: lWA,
            GetMarketplaceModelEndpointCommand: pWA,
            GetModelCopyJobCommand: iWA,
            GetModelCustomizationJobCommand: nWA,
            GetModelImportJobCommand: aWA,
            GetModelInvocationJobCommand: sWA,
            GetModelInvocationLoggingConfigurationCommand: rWA,
            GetPromptRouterCommand: oWA,
            GetProvisionedModelThroughputCommand: tWA,
            GetUseCaseForModelAccessCommand: eWA,
            ListCustomModelsCommand: jo1,
            ListEvaluationJobsCommand: yo1,
            ListFoundationModelAgreementOffersCommand: AJA,
            ListFoundationModelsCommand: BJA,
            ListGuardrailsCommand: ko1,
            ListImportedModelsCommand: _o1,
            ListInferenceProfilesCommand: xo1,
            ListMarketplaceModelEndpointsCommand: vo1,
            ListModelCopyJobsCommand: bo1,
            ListModelCustomizationJobsCommand: fo1,
            ListModelImportJobsCommand: ho1,
            ListModelInvocationJobsCommand: go1,
            ListPromptRoutersCommand: uo1,
            ListProvisionedModelThroughputsCommand: mo1,
            ListTagsForResourceCommand: QJA,
            PutModelInvocationLoggingConfigurationCommand: ZJA,
            PutUseCaseForModelAccessCommand: DJA,
            RegisterMarketplaceModelEndpointCommand: GJA,
            StopEvaluationJobCommand: FJA,
            StopModelCustomizationJobCommand: IJA,
            StopModelInvocationJobCommand: YJA,
            TagResourceCommand: WJA,
            UntagResourceCommand: JJA,
            UpdateGuardrailCommand: XJA,
            UpdateMarketplaceModelEndpointCommand: VJA,
            UpdateProvisionedModelThroughputCommand: KJA
        },
        CJA = class extends UV {
            static {
                p(this, "Bedrock")
            }
        };
    x.createAggregatedClient(JGQ, CJA);
    var XGQ = N2.createPaginator(UV, jo1, "nextToken", "nextToken", "maxResults"),
        VGQ = N2.createPaginator(UV, yo1, "nextToken", "nextToken", "maxResults"),
        KGQ = N2.createPaginator(UV, ko1, "nextToken", "nextToken", "maxResults"),
        CGQ = N2.createPaginator(UV, _o1, "nextToken", "nextToken", "maxResults"),
        HGQ = N2.createPaginator(UV, xo1, "nextToken", "nextToken", "maxResults"),
        zGQ = N2.createPaginator(UV, vo1, "nextToken", "nextToken", "maxResults"),
        EGQ = N2.createPaginator(UV, bo1, "nextToken", "nextToken", "maxResults"),
        UGQ = N2.createPaginator(UV, fo1, "nextToken", "nextToken", "maxResults"),
        wGQ = N2.createPaginator(UV, ho1, "nextToken", "nextToken", "maxResults"),
        $GQ = N2.createPaginator(UV, go1, "nextToken", "nextToken", "maxResults"),
        qGQ = N2.createPaginator(UV, uo1, "nextToken", "nextToken", "maxResults"),
        NGQ = N2.createPaginator(UV, mo1, "nextToken", "nextToken", "maxResults")
});