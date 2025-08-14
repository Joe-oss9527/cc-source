var y2A = E((ze8, j2A) => {
    var {
        defineProperty: AC1,
        getOwnPropertyDescriptor: vd9,
        getOwnPropertyNames: bd9
    } = Object, fd9 = Object.prototype.hasOwnProperty, BC1 = (A, B) => AC1(A, "name", {
        value: B,
        configurable: !0
    }), hd9 = (A, B) => {
        for (var Q in B) AC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, gd9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of bd9(B))
                if (!fd9.call(A, D) && D !== Q) AC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = vd9(B, D)) || Z.enumerable
                })
        }
        return A
    }, ud9 = (A) => gd9(AC1({}, "__esModule", {
        value: !0
    }), A), N2A = {};
    hd9(N2A, {
        AlgorithmId: () => O2A,
        EndpointURLScheme: () => R2A,
        FieldPosition: () => T2A,
        HttpApiKeyAuthLocation: () => M2A,
        HttpAuthLocation: () => L2A,
        IniSectionType: () => P2A,
        RequestHandlerProtocol: () => S2A,
        SMITHY_CONTEXT_KEY: () => pd9,
        getDefaultClientConfiguration: () => cd9,
        resolveDefaultRuntimeConfig: () => ld9
    });
    j2A.exports = ud9(N2A);
    var L2A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(L2A || {}),
        M2A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(M2A || {}),
        R2A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(R2A || {}),
        O2A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(O2A || {}),
        md9 = BC1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        dd9 = BC1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        cd9 = BC1((A) => {
            return md9(A)
        }, "getDefaultClientConfiguration"),
        ld9 = BC1((A) => {
            return dd9(A)
        }, "resolveDefaultRuntimeConfig"),
        T2A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(T2A || {}),
        pd9 = "__smithy_context",
        P2A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(P2A || {}),
        S2A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(S2A || {})
});
var O7 = E((Ee8, u2A) => {
    var {
        defineProperty: QC1,
        getOwnPropertyDescriptor: id9,
        getOwnPropertyNames: nd9
    } = Object, ad9 = Object.prototype.hasOwnProperty, m5 = (A, B) => QC1(A, "name", {
        value: B,
        configurable: !0
    }), sd9 = (A, B) => {
        for (var Q in B) QC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, rd9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nd9(B))
                if (!ad9.call(A, D) && D !== Q) QC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = id9(B, D)) || Z.enumerable
                })
        }
        return A
    }, od9 = (A) => rd9(QC1({}, "__esModule", {
        value: !0
    }), A), k2A = {};
    sd9(k2A, {
        EndpointCache: () => td9,
        EndpointError: () => CV,
        customEndpointFunctions: () => tn1,
        isIpAddress: () => _2A,
        isValidHostLabel: () => Aa1,
        resolveEndpoint: () => Ec9
    });
    u2A.exports = od9(k2A);
    var td9 = class {
            constructor({
                size: A,
                params: B
            }) {
                if (this.data = new Map, this.parameters = [], this.capacity = A ?? 50, B) this.parameters = B
            }
            static {
                m5(this, "EndpointCache")
            }
            get(A, B) {
                let Q = this.hash(A);
                if (Q === !1) return B();
                if (!this.data.has(Q)) {
                    if (this.data.size > this.capacity + 10) {
                        let Z = this.data.keys(),
                            D = 0;
                        while (!0) {
                            let {
                                value: G,
                                done: F
                            } = Z.next();
                            if (this.data.delete(G), F || ++D > 10) break
                        }
                    }
                    this.data.set(Q, B())
                }
                return this.data.get(Q)
            }
            size() {
                return this.data.size
            }
            hash(A) {
                let B = "",
                    {
                        parameters: Q
                    } = this;
                if (Q.length === 0) return !1;
                for (let Z of Q) {
                    let D = String(A[Z] ?? "");
                    if (D.includes("|;")) return !1;
                    B += D + "|;"
                }
                return B
            }
        },
        ed9 = new RegExp("^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$"),
        _2A = m5((A) => ed9.test(A) || A.startsWith("[") && A.endsWith("]"), "isIpAddress"),
        Ac9 = new RegExp("^(?!.*-$)(?!-)[a-zA-Z0-9-]{1,63}$"),
        Aa1 = m5((A, B = !1) => {
            if (!B) return Ac9.test(A);
            let Q = A.split(".");
            for (let Z of Q)
                if (!Aa1(Z)) return !1;
            return !0
        }, "isValidHostLabel"),
        tn1 = {},
        K91 = "endpoints";

    function jO(A) {
        if (typeof A !== "object" || A == null) return A;
        if ("ref" in A) return `$${jO(A.ref)}`;
        if ("fn" in A) return `${A.fn}(${(A.argv||[]).map(jO).join(", ")})`;
        return JSON.stringify(A, null, 2)
    }
    m5(jO, "toDebugString");
    var CV = class extends Error {
            static {
                m5(this, "EndpointError")
            }
            constructor(A) {
                super(A);
                this.name = "EndpointError"
            }
        },
        Bc9 = m5((A, B) => A === B, "booleanEquals"),
        Qc9 = m5((A) => {
            let B = A.split("."),
                Q = [];
            for (let Z of B) {
                let D = Z.indexOf("[");
                if (D !== -1) {
                    if (Z.indexOf("]") !== Z.length - 1) throw new CV(`Path: '${A}' does not end with ']'`);
                    let G = Z.slice(D + 1, -1);
                    if (Number.isNaN(parseInt(G))) throw new CV(`Invalid array index: '${G}' in path: '${A}'`);
                    if (D !== 0) Q.push(Z.slice(0, D));
                    Q.push(G)
                } else Q.push(Z)
            }
            return Q
        }, "getAttrPathList"),
        x2A = m5((A, B) => Qc9(B).reduce((Q, Z) => {
            if (typeof Q !== "object") throw new CV(`Index '${Z}' in '${B}' not found in '${JSON.stringify(A)}'`);
            else if (Array.isArray(Q)) return Q[parseInt(Z)];
            return Q[Z]
        }, A), "getAttr"),
        Zc9 = m5((A) => A != null, "isSet"),
        Dc9 = m5((A) => !A, "not"),
        en1 = y2A(),
        on1 = {
            [en1.EndpointURLScheme.HTTP]: 80,
            [en1.EndpointURLScheme.HTTPS]: 443
        },
        Gc9 = m5((A) => {
            let B = (() => {
                try {
                    if (A instanceof URL) return A;
                    if (typeof A === "object" && "hostname" in A) {
                        let {
                            hostname: V,
                            port: K,
                            protocol: C = "",
                            path: H = "",
                            query: z = {}
                        } = A, $ = new URL(`${C}//${V}${K?`:${K}`:""}${H}`);
                        return $.search = Object.entries(z).map(([L, N]) => `${L}=${N}`).join("&"), $
                    }
                    return new URL(A)
                } catch (V) {
                    return null
                }
            })();
            if (!B) return console.error(`Unable to parse ${JSON.stringify(A)} as a whatwg URL.`), null;
            let Q = B.href,
                {
                    host: Z,
                    hostname: D,
                    pathname: G,
                    protocol: F,
                    search: I
                } = B;
            if (I) return null;
            let Y = F.slice(0, -1);
            if (!Object.values(en1.EndpointURLScheme).includes(Y)) return null;
            let W = _2A(D),
                J = Q.includes(`${Z}:${on1[Y]}`) || typeof A === "string" && A.includes(`${Z}:${on1[Y]}`),
                X = `${Z}${J?`:${on1[Y]}`:""}`;
            return {
                scheme: Y,
                authority: X,
                path: G,
                normalizedPath: G.endsWith("/") ? G : `${G}/`,
                isIp: W
            }
        }, "parseURL"),
        Fc9 = m5((A, B) => A === B, "stringEquals"),
        Ic9 = m5((A, B, Q, Z) => {
            if (B >= Q || A.length < Q) return null;
            if (!Z) return A.substring(B, Q);
            return A.substring(A.length - Q, A.length - B)
        }, "substring"),
        Yc9 = m5((A) => encodeURIComponent(A).replace(/[!*'()]/g, (B) => `%${B.charCodeAt(0).toString(16).toUpperCase()}`), "uriEncode"),
        Wc9 = {
            booleanEquals: Bc9,
            getAttr: x2A,
            isSet: Zc9,
            isValidHostLabel: Aa1,
            not: Dc9,
            parseURL: Gc9,
            stringEquals: Fc9,
            substring: Ic9,
            uriEncode: Yc9
        },
        v2A = m5((A, B) => {
            let Q = [],
                Z = {
                    ...B.endpointParams,
                    ...B.referenceRecord
                },
                D = 0;
            while (D < A.length) {
                let G = A.indexOf("{", D);
                if (G === -1) {
                    Q.push(A.slice(D));
                    break
                }
                Q.push(A.slice(D, G));
                let F = A.indexOf("}", G);
                if (F === -1) {
                    Q.push(A.slice(G));
                    break
                }
                if (A[G + 1] === "{" && A[F + 1] === "}") Q.push(A.slice(G + 1, F)), D = F + 2;
                let I = A.substring(G + 1, F);
                if (I.includes("#")) {
                    let [Y, W] = I.split("#");
                    Q.push(x2A(Z[Y], W))
                } else Q.push(Z[I]);
                D = F + 1
            }
            return Q.join("")
        }, "evaluateTemplate"),
        Jc9 = m5(({
            ref: A
        }, B) => {
            return {
                ...B.endpointParams,
                ...B.referenceRecord
            } [A]
        }, "getReferenceValue"),
        ZC1 = m5((A, B, Q) => {
            if (typeof A === "string") return v2A(A, Q);
            else if (A.fn) return b2A(A, Q);
            else if (A.ref) return Jc9(A, Q);
            throw new CV(`'${B}': ${String(A)} is not a string, function or reference.`)
        }, "evaluateExpression"),
        b2A = m5(({
            fn: A,
            argv: B
        }, Q) => {
            let Z = B.map((G) => ["boolean", "number"].includes(typeof G) ? G : ZC1(G, "arg", Q)),
                D = A.split(".");
            if (D[0] in tn1 && D[1] != null) return tn1[D[0]][D[1]](...Z);
            return Wc9[A](...Z)
        }, "callFunction"),
        Xc9 = m5(({
            assign: A,
            ...B
        }, Q) => {
            if (A && A in Q.referenceRecord) throw new CV(`'${A}' is already defined in Reference Record.`);
            let Z = b2A(B, Q);
            return Q.logger?.debug?.(`${K91} evaluateCondition: ${jO(B)} = ${jO(Z)}`), {
                result: Z === "" ? !0 : !!Z,
                ...A != null && {
                    toAssign: {
                        name: A,
                        value: Z
                    }
                }
            }
        }, "evaluateCondition"),
        Ba1 = m5((A = [], B) => {
            let Q = {};
            for (let Z of A) {
                let {
                    result: D,
                    toAssign: G
                } = Xc9(Z, {
                    ...B,
                    referenceRecord: {
                        ...B.referenceRecord,
                        ...Q
                    }
                });
                if (!D) return {
                    result: D
                };
                if (G) Q[G.name] = G.value, B.logger?.debug?.(`${K91} assign: ${G.name} := ${jO(G.value)}`)
            }
            return {
                result: !0,
                referenceRecord: Q
            }
        }, "evaluateConditions"),
        Vc9 = m5((A, B) => Object.entries(A).reduce((Q, [Z, D]) => ({
            ...Q,
            [Z]: D.map((G) => {
                let F = ZC1(G, "Header value entry", B);
                if (typeof F !== "string") throw new CV(`Header '${Z}' value '${F}' is not a string`);
                return F
            })
        }), {}), "getEndpointHeaders"),
        f2A = m5((A, B) => {
            if (Array.isArray(A)) return A.map((Q) => f2A(Q, B));
            switch (typeof A) {
                case "string":
                    return v2A(A, B);
                case "object":
                    if (A === null) throw new CV(`Unexpected endpoint property: ${A}`);
                    return h2A(A, B);
                case "boolean":
                    return A;
                default:
                    throw new CV(`Unexpected endpoint property type: ${typeof A}`)
            }
        }, "getEndpointProperty"),
        h2A = m5((A, B) => Object.entries(A).reduce((Q, [Z, D]) => ({
            ...Q,
            [Z]: f2A(D, B)
        }), {}), "getEndpointProperties"),
        Kc9 = m5((A, B) => {
            let Q = ZC1(A, "Endpoint URL", B);
            if (typeof Q === "string") try {
                return new URL(Q)
            } catch (Z) {
                throw console.error(`Failed to construct URL with ${Q}`, Z), Z
            }
            throw new CV(`Endpoint URL must be a string, got ${typeof Q}`)
        }, "getEndpointUrl"),
        Cc9 = m5((A, B) => {
            let {
                conditions: Q,
                endpoint: Z
            } = A, {
                result: D,
                referenceRecord: G
            } = Ba1(Q, B);
            if (!D) return;
            let F = {
                    ...B,
                    referenceRecord: {
                        ...B.referenceRecord,
                        ...G
                    }
                },
                {
                    url: I,
                    properties: Y,
                    headers: W
                } = Z;
            return B.logger?.debug?.(`${K91} Resolving endpoint from template: ${jO(Z)}`), {
                ...W != null && {
                    headers: Vc9(W, F)
                },
                ...Y != null && {
                    properties: h2A(Y, F)
                },
                url: Kc9(I, F)
            }
        }, "evaluateEndpointRule"),
        Hc9 = m5((A, B) => {
            let {
                conditions: Q,
                error: Z
            } = A, {
                result: D,
                referenceRecord: G
            } = Ba1(Q, B);
            if (!D) return;
            throw new CV(ZC1(Z, "Error", {
                ...B,
                referenceRecord: {
                    ...B.referenceRecord,
                    ...G
                }
            }))
        }, "evaluateErrorRule"),
        zc9 = m5((A, B) => {
            let {
                conditions: Q,
                rules: Z
            } = A, {
                result: D,
                referenceRecord: G
            } = Ba1(Q, B);
            if (!D) return;
            return g2A(Z, {
                ...B,
                referenceRecord: {
                    ...B.referenceRecord,
                    ...G
                }
            })
        }, "evaluateTreeRule"),
        g2A = m5((A, B) => {
            for (let Q of A)
                if (Q.type === "endpoint") {
                    let Z = Cc9(Q, B);
                    if (Z) return Z
                } else if (Q.type === "error") Hc9(Q, B);
            else if (Q.type === "tree") {
                let Z = zc9(Q, B);
                if (Z) return Z
            } else throw new CV(`Unknown endpoint rule: ${Q}`);
            throw new CV("Rules evaluation failed")
        }, "evaluateRules"),
        Ec9 = m5((A, B) => {
            let {
                endpointParams: Q,
                logger: Z
            } = B, {
                parameters: D,
                rules: G
            } = A;
            B.logger?.debug?.(`${K91} Initial EndpointParams: ${jO(Q)}`);
            let F = Object.entries(D).filter(([, W]) => W.default != null).map(([W, J]) => [W, J.default]);
            if (F.length > 0)
                for (let [W, J] of F) Q[W] = Q[W] ?? J;
            let I = Object.entries(D).filter(([, W]) => W.required).map(([W]) => W);
            for (let W of I)
                if (Q[W] == null) throw new CV(`Missing required parameter: '${W}'`);
            let Y = g2A(G, {
                endpointParams: Q,
                logger: Z,
                referenceRecord: {}
            });
            return B.logger?.debug?.(`${K91} Resolved endpoint: ${jO(Y)}`), Y
        }, "resolveEndpoint")
});
var cp = E(($e8, r2A) => {
    var {
        defineProperty: DC1,
        getOwnPropertyDescriptor: Uc9,
        getOwnPropertyNames: wc9
    } = Object, $c9 = Object.prototype.hasOwnProperty, dp = (A, B) => DC1(A, "name", {
        value: B,
        configurable: !0
    }), qc9 = (A, B) => {
        for (var Q in B) DC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Nc9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of wc9(B))
                if (!$c9.call(A, D) && D !== Q) DC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Uc9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Lc9 = (A) => Nc9(DC1({}, "__esModule", {
        value: !0
    }), A), d2A = {};
    qc9(d2A, {
        ConditionObject: () => t3.ConditionObject,
        DeprecatedObject: () => t3.DeprecatedObject,
        EndpointError: () => t3.EndpointError,
        EndpointObject: () => t3.EndpointObject,
        EndpointObjectHeaders: () => t3.EndpointObjectHeaders,
        EndpointObjectProperties: () => t3.EndpointObjectProperties,
        EndpointParams: () => t3.EndpointParams,
        EndpointResolverOptions: () => t3.EndpointResolverOptions,
        EndpointRuleObject: () => t3.EndpointRuleObject,
        ErrorRuleObject: () => t3.ErrorRuleObject,
        EvaluateOptions: () => t3.EvaluateOptions,
        Expression: () => t3.Expression,
        FunctionArgv: () => t3.FunctionArgv,
        FunctionObject: () => t3.FunctionObject,
        FunctionReturn: () => t3.FunctionReturn,
        ParameterObject: () => t3.ParameterObject,
        ReferenceObject: () => t3.ReferenceObject,
        ReferenceRecord: () => t3.ReferenceRecord,
        RuleSetObject: () => t3.RuleSetObject,
        RuleSetRules: () => t3.RuleSetRules,
        TreeRuleObject: () => t3.TreeRuleObject,
        awsEndpointFunctions: () => s2A,
        getUserAgentPrefix: () => Tc9,
        isIpAddress: () => t3.isIpAddress,
        partition: () => n2A,
        resolveEndpoint: () => t3.resolveEndpoint,
        setPartitionInfo: () => a2A,
        useDefaultPartitionInfo: () => Oc9
    });
    r2A.exports = Lc9(d2A);
    var t3 = O7(),
        c2A = dp((A, B = !1) => {
            if (B) {
                for (let Q of A.split("."))
                    if (!c2A(Q)) return !1;
                return !0
            }
            if (!t3.isValidHostLabel(A)) return !1;
            if (A.length < 3 || A.length > 63) return !1;
            if (A !== A.toLowerCase()) return !1;
            if (t3.isIpAddress(A)) return !1;
            return !0
        }, "isVirtualHostableS3Bucket"),
        m2A = ":",
        Mc9 = "/",
        Rc9 = dp((A) => {
            let B = A.split(m2A);
            if (B.length < 6) return null;
            let [Q, Z, D, G, F, ...I] = B;
            if (Q !== "arn" || Z === "" || D === "" || I.join(m2A) === "") return null;
            let Y = I.map((W) => W.split(Mc9)).flat();
            return {
                partition: Z,
                service: D,
                region: G,
                accountId: F,
                resourceId: Y
            }
        }, "parseArn"),
        l2A = {
            partitions: [{
                id: "aws",
                outputs: {
                    dnsSuffix: "amazonaws.com",
                    dualStackDnsSuffix: "api.aws",
                    implicitGlobalRegion: "us-east-1",
                    name: "aws",
                    supportsDualStack: !0,
                    supportsFIPS: !0
                },
                regionRegex: "^(us|eu|ap|sa|ca|me|af|il|mx)\\-\\w+\\-\\d+$",
                regions: {
                    "af-south-1": {
                        description: "Africa (Cape Town)"
                    },
                    "ap-east-1": {
                        description: "Asia Pacific (Hong Kong)"
                    },
                    "ap-east-2": {
                        description: "Asia Pacific (Taipei)"
                    },
                    "ap-northeast-1": {
                        description: "Asia Pacific (Tokyo)"
                    },
                    "ap-northeast-2": {
                        description: "Asia Pacific (Seoul)"
                    },
                    "ap-northeast-3": {
                        description: "Asia Pacific (Osaka)"
                    },
                    "ap-south-1": {
                        description: "Asia Pacific (Mumbai)"
                    },
                    "ap-south-2": {
                        description: "Asia Pacific (Hyderabad)"
                    },
                    "ap-southeast-1": {
                        description: "Asia Pacific (Singapore)"
                    },
                    "ap-southeast-2": {
                        description: "Asia Pacific (Sydney)"
                    },
                    "ap-southeast-3": {
                        description: "Asia Pacific (Jakarta)"
                    },
                    "ap-southeast-4": {
                        description: "Asia Pacific (Melbourne)"
                    },
                    "ap-southeast-5": {
                        description: "Asia Pacific (Malaysia)"
                    },
                    "ap-southeast-7": {
                        description: "Asia Pacific (Thailand)"
                    },
                    "aws-global": {
                        description: "AWS Standard global region"
                    },
                    "ca-central-1": {
                        description: "Canada (Central)"
                    },
                    "ca-west-1": {
                        description: "Canada West (Calgary)"
                    },
                    "eu-central-1": {
                        description: "Europe (Frankfurt)"
                    },
                    "eu-central-2": {
                        description: "Europe (Zurich)"
                    },
                    "eu-north-1": {
                        description: "Europe (Stockholm)"
                    },
                    "eu-south-1": {
                        description: "Europe (Milan)"
                    },
                    "eu-south-2": {
                        description: "Europe (Spain)"
                    },
                    "eu-west-1": {
                        description: "Europe (Ireland)"
                    },
                    "eu-west-2": {
                        description: "Europe (London)"
                    },
                    "eu-west-3": {
                        description: "Europe (Paris)"
                    },
                    "il-central-1": {
                        description: "Israel (Tel Aviv)"
                    },
                    "me-central-1": {
                        description: "Middle East (UAE)"
                    },
                    "me-south-1": {
                        description: "Middle East (Bahrain)"
                    },
                    "mx-central-1": {
                        description: "Mexico (Central)"
                    },
                    "sa-east-1": {
                        description: "South America (Sao Paulo)"
                    },
                    "us-east-1": {
                        description: "US East (N. Virginia)"
                    },
                    "us-east-2": {
                        description: "US East (Ohio)"
                    },
                    "us-west-1": {
                        description: "US West (N. California)"
                    },
                    "us-west-2": {
                        description: "US West (Oregon)"
                    }
                }
            }, {
                id: "aws-cn",
                outputs: {
                    dnsSuffix: "amazonaws.com.cn",
                    dualStackDnsSuffix: "api.amazonwebservices.com.cn",
                    implicitGlobalRegion: "cn-northwest-1",
                    name: "aws-cn",
                    supportsDualStack: !0,
                    supportsFIPS: !0
                },
                regionRegex: "^cn\\-\\w+\\-\\d+$",
                regions: {
                    "aws-cn-global": {
                        description: "AWS China global region"
                    },
                    "cn-north-1": {
                        description: "China (Beijing)"
                    },
                    "cn-northwest-1": {
                        description: "China (Ningxia)"
                    }
                }
            }, {
                id: "aws-us-gov",
                outputs: {
                    dnsSuffix: "amazonaws.com",
                    dualStackDnsSuffix: "api.aws",
                    implicitGlobalRegion: "us-gov-west-1",
                    name: "aws-us-gov",
                    supportsDualStack: !0,
                    supportsFIPS: !0
                },
                regionRegex: "^us\\-gov\\-\\w+\\-\\d+$",
                regions: {
                    "aws-us-gov-global": {
                        description: "AWS GovCloud (US) global region"
                    },
                    "us-gov-east-1": {
                        description: "AWS GovCloud (US-East)"
                    },
                    "us-gov-west-1": {
                        description: "AWS GovCloud (US-West)"
                    }
                }
            }, {
                id: "aws-iso",
                outputs: {
                    dnsSuffix: "c2s.ic.gov",
                    dualStackDnsSuffix: "c2s.ic.gov",
                    implicitGlobalRegion: "us-iso-east-1",
                    name: "aws-iso",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^us\\-iso\\-\\w+\\-\\d+$",
                regions: {
                    "aws-iso-global": {
                        description: "AWS ISO (US) global region"
                    },
                    "us-iso-east-1": {
                        description: "US ISO East"
                    },
                    "us-iso-west-1": {
                        description: "US ISO WEST"
                    }
                }
            }, {
                id: "aws-iso-b",
                outputs: {
                    dnsSuffix: "sc2s.sgov.gov",
                    dualStackDnsSuffix: "sc2s.sgov.gov",
                    implicitGlobalRegion: "us-isob-east-1",
                    name: "aws-iso-b",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^us\\-isob\\-\\w+\\-\\d+$",
                regions: {
                    "aws-iso-b-global": {
                        description: "AWS ISOB (US) global region"
                    },
                    "us-isob-east-1": {
                        description: "US ISOB East (Ohio)"
                    }
                }
            }, {
                id: "aws-iso-e",
                outputs: {
                    dnsSuffix: "cloud.adc-e.uk",
                    dualStackDnsSuffix: "cloud.adc-e.uk",
                    implicitGlobalRegion: "eu-isoe-west-1",
                    name: "aws-iso-e",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^eu\\-isoe\\-\\w+\\-\\d+$",
                regions: {
                    "aws-iso-e-global": {
                        description: "AWS ISOE (Europe) global region"
                    },
                    "eu-isoe-west-1": {
                        description: "EU ISOE West"
                    }
                }
            }, {
                id: "aws-iso-f",
                outputs: {
                    dnsSuffix: "csp.hci.ic.gov",
                    dualStackDnsSuffix: "csp.hci.ic.gov",
                    implicitGlobalRegion: "us-isof-south-1",
                    name: "aws-iso-f",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^us\\-isof\\-\\w+\\-\\d+$",
                regions: {
                    "aws-iso-f-global": {
                        description: "AWS ISOF global region"
                    },
                    "us-isof-east-1": {
                        description: "US ISOF EAST"
                    },
                    "us-isof-south-1": {
                        description: "US ISOF SOUTH"
                    }
                }
            }, {
                id: "aws-eusc",
                outputs: {
                    dnsSuffix: "amazonaws.eu",
                    dualStackDnsSuffix: "amazonaws.eu",
                    implicitGlobalRegion: "eusc-de-east-1",
                    name: "aws-eusc",
                    supportsDualStack: !1,
                    supportsFIPS: !0
                },
                regionRegex: "^eusc\\-(de)\\-\\w+\\-\\d+$",
                regions: {
                    "eusc-de-east-1": {
                        description: "EU (Germany)"
                    }
                }
            }],
            version: "1.1"
        },
        p2A = l2A,
        i2A = "",
        n2A = dp((A) => {
            let {
                partitions: B
            } = p2A;
            for (let Z of B) {
                let {
                    regions: D,
                    outputs: G
                } = Z;
                for (let [F, I] of Object.entries(D))
                    if (F === A) return {
                        ...G,
                        ...I
                    }
            }
            for (let Z of B) {
                let {
                    regionRegex: D,
                    outputs: G
                } = Z;
                if (new RegExp(D).test(A)) return {
                    ...G
                }
            }
            let Q = B.find((Z) => Z.id === "aws");
            if (!Q) throw new Error("Provided region was not found in the partition array or regex, and default partition with id 'aws' doesn't exist.");
            return {
                ...Q.outputs
            }
        }, "partition"),
        a2A = dp((A, B = "") => {
            p2A = A, i2A = B
        }, "setPartitionInfo"),
        Oc9 = dp(() => {
            a2A(l2A, "")
        }, "useDefaultPartitionInfo"),
        Tc9 = dp(() => i2A, "getUserAgentPrefix"),
        s2A = {
            isVirtualHostableS3Bucket: c2A,
            parseArn: Rc9,
            partition: n2A
        };
    t3.customEndpointFunctions.aws = s2A
});
var Eh = E((qe8, IC1) => {
    var o2A, t2A, e2A, ABA, BBA, QBA, ZBA, DBA, GBA, FBA, IBA, YBA, WBA, GC1, Qa1, JBA, XBA, VBA, lp, KBA, CBA, HBA, zBA, EBA, UBA, wBA, $BA, qBA, FC1, NBA, LBA, MBA;
    (function(A) {
        var B = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
        if (typeof define === "function" && define.amd) define("tslib", ["exports"], function(Z) {
            A(Q(B, Q(Z)))
        });
        else if (typeof IC1 === "object" && typeof qe8 === "object") A(Q(B, Q(qe8)));
        else A(Q(B));

        function Q(Z, D) {
            if (Z !== B)
                if (typeof Object.create === "function") Object.defineProperty(Z, "__esModule", {
                    value: !0
                });
                else Z.__esModule = !0;
            return function(G, F) {
                return Z[G] = D ? D(G, F) : F
            }
        }
    })(function(A) {
        var B = Object.setPrototypeOf || {
            __proto__: []
        }
        instanceof Array && function(G, F) {
            G.__proto__ = F
        } || function(G, F) {
            for (var I in F)
                if (Object.prototype.hasOwnProperty.call(F, I)) G[I] = F[I]
        };
        o2A = function(G, F) {
            if (typeof F !== "function" && F !== null) throw new TypeError("Class extends value " + String(F) + " is not a constructor or null");
            B(G, F);

            function I() {
                this.constructor = G
            }
            G.prototype = F === null ? Object.create(F) : (I.prototype = F.prototype, new I)
        }, t2A = Object.assign || function(G) {
            for (var F, I = 1, Y = arguments.length; I < Y; I++) {
                F = arguments[I];
                for (var W in F)
                    if (Object.prototype.hasOwnProperty.call(F, W)) G[W] = F[W]
            }
            return G
        }, e2A = function(G, F) {
            var I = {};
            for (var Y in G)
                if (Object.prototype.hasOwnProperty.call(G, Y) && F.indexOf(Y) < 0) I[Y] = G[Y];
            if (G != null && typeof Object.getOwnPropertySymbols === "function") {
                for (var W = 0, Y = Object.getOwnPropertySymbols(G); W < Y.length; W++)
                    if (F.indexOf(Y[W]) < 0 && Object.prototype.propertyIsEnumerable.call(G, Y[W])) I[Y[W]] = G[Y[W]]
            }
            return I
        }, ABA = function(G, F, I, Y) {
            var W = arguments.length,
                J = W < 3 ? F : Y === null ? Y = Object.getOwnPropertyDescriptor(F, I) : Y,
                X;
            if (typeof Reflect === "object" && typeof Reflect.decorate === "function") J = Reflect.decorate(G, F, I, Y);
            else
                for (var V = G.length - 1; V >= 0; V--)
                    if (X = G[V]) J = (W < 3 ? X(J) : W > 3 ? X(F, I, J) : X(F, I)) || J;
            return W > 3 && J && Object.defineProperty(F, I, J), J
        }, BBA = function(G, F) {
            return function(I, Y) {
                F(I, Y, G)
            }
        }, QBA = function(G, F, I, Y, W, J) {
            function X(P) {
                if (P !== void 0 && typeof P !== "function") throw new TypeError("Function expected");
                return P
            }
            var V = Y.kind,
                K = V === "getter" ? "get" : V === "setter" ? "set" : "value",
                C = !F && G ? Y.static ? G : G.prototype : null,
                H = F || (C ? Object.getOwnPropertyDescriptor(C, Y.name) : {}),
                z, $ = !1;
            for (var L = I.length - 1; L >= 0; L--) {
                var N = {};
                for (var R in Y) N[R] = R === "access" ? {} : Y[R];
                for (var R in Y.access) N.access[R] = Y.access[R];
                N.addInitializer = function(P) {
                    if ($) throw new TypeError("Cannot add initializers after decoration has completed");
                    J.push(X(P || null))
                };
                var O = I[L](V === "accessor" ? {
                    get: H.get,
                    set: H.set
                } : H[K], N);
                if (V === "accessor") {
                    if (O === void 0) continue;
                    if (O === null || typeof O !== "object") throw new TypeError("Object expected");
                    if (z = X(O.get)) H.get = z;
                    if (z = X(O.set)) H.set = z;
                    if (z = X(O.init)) W.unshift(z)
                } else if (z = X(O))
                    if (V === "field") W.unshift(z);
                    else H[K] = z
            }
            if (C) Object.defineProperty(C, Y.name, H);
            $ = !0
        }, ZBA = function(G, F, I) {
            var Y = arguments.length > 2;
            for (var W = 0; W < F.length; W++) I = Y ? F[W].call(G, I) : F[W].call(G);
            return Y ? I : void 0
        }, DBA = function(G) {
            return typeof G === "symbol" ? G : "".concat(G)
        }, GBA = function(G, F, I) {
            if (typeof F === "symbol") F = F.description ? "[".concat(F.description, "]") : "";
            return Object.defineProperty(G, "name", {
                configurable: !0,
                value: I ? "".concat(I, " ", F) : F
            })
        }, FBA = function(G, F) {
            if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(G, F)
        }, IBA = function(G, F, I, Y) {
            function W(J) {
                return J instanceof I ? J : new I(function(X) {
                    X(J)
                })
            }
            return new(I || (I = Promise))(function(J, X) {
                function V(H) {
                    try {
                        C(Y.next(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function K(H) {
                    try {
                        C(Y.throw(H))
                    } catch (z) {
                        X(z)
                    }
                }

                function C(H) {
                    H.done ? J(H.value) : W(H.value).then(V, K)
                }
                C((Y = Y.apply(G, F || [])).next())
            })
        }, YBA = function(G, F) {
            var I = {
                    label: 0,
                    sent: function() {
                        if (J[0] & 1) throw J[1];
                        return J[1]
                    },
                    trys: [],
                    ops: []
                },
                Y, W, J, X = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
            return X.next = V(0), X.throw = V(1), X.return = V(2), typeof Symbol === "function" && (X[Symbol.iterator] = function() {
                return this
            }), X;

            function V(C) {
                return function(H) {
                    return K([C, H])
                }
            }

            function K(C) {
                if (Y) throw new TypeError("Generator is already executing.");
                while (X && (X = 0, C[0] && (I = 0)), I) try {
                    if (Y = 1, W && (J = C[0] & 2 ? W.return : C[0] ? W.throw || ((J = W.return) && J.call(W), 0) : W.next) && !(J = J.call(W, C[1])).done) return J;
                    if (W = 0, J) C = [C[0] & 2, J.value];
                    switch (C[0]) {
                        case 0:
                        case 1:
                            J = C;
                            break;
                        case 4:
                            return I.label++, {
                                value: C[1],
                                done: !1
                            };
                        case 5:
                            I.label++, W = C[1], C = [0];
                            continue;
                        case 7:
                            C = I.ops.pop(), I.trys.pop();
                            continue;
                        default:
                            if ((J = I.trys, !(J = J.length > 0 && J[J.length - 1])) && (C[0] === 6 || C[0] === 2)) {
                                I = 0;
                                continue
                            }
                            if (C[0] === 3 && (!J || C[1] > J[0] && C[1] < J[3])) {
                                I.label = C[1];
                                break
                            }
                            if (C[0] === 6 && I.label < J[1]) {
                                I.label = J[1], J = C;
                                break
                            }
                            if (J && I.label < J[2]) {
                                I.label = J[2], I.ops.push(C);
                                break
                            }
                            if (J[2]) I.ops.pop();
                            I.trys.pop();
                            continue
                    }
                    C = F.call(G, I)
                } catch (H) {
                    C = [6, H], W = 0
                } finally {
                    Y = J = 0
                }
                if (C[0] & 5) throw C[1];
                return {
                    value: C[0] ? C[1] : void 0,
                    done: !0
                }
            }
        }, WBA = function(G, F) {
            for (var I in G)
                if (I !== "default" && !Object.prototype.hasOwnProperty.call(F, I)) FC1(F, G, I)
        }, FC1 = Object.create ? function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            var W = Object.getOwnPropertyDescriptor(F, I);
            if (!W || ("get" in W ? !F.__esModule : W.writable || W.configurable)) W = {
                enumerable: !0,
                get: function() {
                    return F[I]
                }
            };
            Object.defineProperty(G, Y, W)
        } : function(G, F, I, Y) {
            if (Y === void 0) Y = I;
            G[Y] = F[I]
        }, GC1 = function(G) {
            var F = typeof Symbol === "function" && Symbol.iterator,
                I = F && G[F],
                Y = 0;
            if (I) return I.call(G);
            if (G && typeof G.length === "number") return {
                next: function() {
                    if (G && Y >= G.length) G = void 0;
                    return {
                        value: G && G[Y++],
                        done: !G
                    }
                }
            };
            throw new TypeError(F ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }, Qa1 = function(G, F) {
            var I = typeof Symbol === "function" && G[Symbol.iterator];
            if (!I) return G;
            var Y = I.call(G),
                W, J = [],
                X;
            try {
                while ((F === void 0 || F-- > 0) && !(W = Y.next()).done) J.push(W.value)
            } catch (V) {
                X = {
                    error: V
                }
            } finally {
                try {
                    if (W && !W.done && (I = Y.return)) I.call(Y)
                } finally {
                    if (X) throw X.error
                }
            }
            return J
        }, JBA = function() {
            for (var G = [], F = 0; F < arguments.length; F++) G = G.concat(Qa1(arguments[F]));
            return G
        }, XBA = function() {
            for (var G = 0, F = 0, I = arguments.length; F < I; F++) G += arguments[F].length;
            for (var Y = Array(G), W = 0, F = 0; F < I; F++)
                for (var J = arguments[F], X = 0, V = J.length; X < V; X++, W++) Y[W] = J[X];
            return Y
        }, VBA = function(G, F, I) {
            if (I || arguments.length === 2) {
                for (var Y = 0, W = F.length, J; Y < W; Y++)
                    if (J || !(Y in F)) {
                        if (!J) J = Array.prototype.slice.call(F, 0, Y);
                        J[Y] = F[Y]
                    }
            }
            return G.concat(J || Array.prototype.slice.call(F))
        }, lp = function(G) {
            return this instanceof lp ? (this.v = G, this) : new lp(G)
        }, KBA = function(G, F, I) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var Y = I.apply(G, F || []),
                W, J = [];
            return W = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), V("next"), V("throw"), V("return", X), W[Symbol.asyncIterator] = function() {
                return this
            }, W;

            function X(L) {
                return function(N) {
                    return Promise.resolve(N).then(L, z)
                }
            }

            function V(L, N) {
                if (Y[L]) {
                    if (W[L] = function(R) {
                            return new Promise(function(O, P) {
                                J.push([L, R, O, P]) > 1 || K(L, R)
                            })
                        }, N) W[L] = N(W[L])
                }
            }

            function K(L, N) {
                try {
                    C(Y[L](N))
                } catch (R) {
                    $(J[0][3], R)
                }
            }

            function C(L) {
                L.value instanceof lp ? Promise.resolve(L.value.v).then(H, z) : $(J[0][2], L)
            }

            function H(L) {
                K("next", L)
            }

            function z(L) {
                K("throw", L)
            }

            function $(L, N) {
                if (L(N), J.shift(), J.length) K(J[0][0], J[0][1])
            }
        }, CBA = function(G) {
            var F, I;
            return F = {}, Y("next"), Y("throw", function(W) {
                throw W
            }), Y("return"), F[Symbol.iterator] = function() {
                return this
            }, F;

            function Y(W, J) {
                F[W] = G[W] ? function(X) {
                    return (I = !I) ? {
                        value: lp(G[W](X)),
                        done: !1
                    } : J ? J(X) : X
                } : J
            }
        }, HBA = function(G) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var F = G[Symbol.asyncIterator],
                I;
            return F ? F.call(G) : (G = typeof GC1 === "function" ? GC1(G) : G[Symbol.iterator](), I = {}, Y("next"), Y("throw"), Y("return"), I[Symbol.asyncIterator] = function() {
                return this
            }, I);

            function Y(J) {
                I[J] = G[J] && function(X) {
                    return new Promise(function(V, K) {
                        X = G[J](X), W(V, K, X.done, X.value)
                    })
                }
            }

            function W(J, X, V, K) {
                Promise.resolve(K).then(function(C) {
                    J({
                        value: C,
                        done: V
                    })
                }, X)
            }
        }, zBA = function(G, F) {
            if (Object.defineProperty) Object.defineProperty(G, "raw", {
                value: F
            });
            else G.raw = F;
            return G
        };
        var Q = Object.create ? function(G, F) {
                Object.defineProperty(G, "default", {
                    enumerable: !0,
                    value: F
                })
            } : function(G, F) {
                G.default = F
            },
            Z = function(G) {
                return Z = Object.getOwnPropertyNames || function(F) {
                    var I = [];
                    for (var Y in F)
                        if (Object.prototype.hasOwnProperty.call(F, Y)) I[I.length] = Y;
                    return I
                }, Z(G)
            };
        EBA = function(G) {
            if (G && G.__esModule) return G;
            var F = {};
            if (G != null) {
                for (var I = Z(G), Y = 0; Y < I.length; Y++)
                    if (I[Y] !== "default") FC1(F, G, I[Y])
            }
            return Q(F, G), F
        }, UBA = function(G) {
            return G && G.__esModule ? G : {
                default: G
            }
        }, wBA = function(G, F, I, Y) {
            if (I === "a" && !Y) throw new TypeError("Private accessor was defined without a getter");
            if (typeof F === "function" ? G !== F || !Y : !F.has(G)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return I === "m" ? Y : I === "a" ? Y.call(G) : Y ? Y.value : F.get(G)
        }, $BA = function(G, F, I, Y, W) {
            if (Y === "m") throw new TypeError("Private method is not writable");
            if (Y === "a" && !W) throw new TypeError("Private accessor was defined without a setter");
            if (typeof F === "function" ? G !== F || !W : !F.has(G)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
            return Y === "a" ? W.call(G, I) : W ? W.value = I : F.set(G, I), I
        }, qBA = function(G, F) {
            if (F === null || typeof F !== "object" && typeof F !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
            return typeof G === "function" ? F === G : G.has(F)
        }, NBA = function(G, F, I) {
            if (F !== null && F !== void 0) {
                if (typeof F !== "object" && typeof F !== "function") throw new TypeError("Object expected.");
                var Y, W;
                if (I) {
                    if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
                    Y = F[Symbol.asyncDispose]
                }
                if (Y === void 0) {
                    if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
                    if (Y = F[Symbol.dispose], I) W = Y
                }
                if (typeof Y !== "function") throw new TypeError("Object not disposable.");
                if (W) Y = function() {
                    try {
                        W.call(this)
                    } catch (J) {
                        return Promise.reject(J)
                    }
                };
                G.stack.push({
                    value: F,
                    dispose: Y,
                    async: I
                })
            } else if (I) G.stack.push({
                async: !0
            });
            return F
        };
        var D = typeof SuppressedError === "function" ? SuppressedError : function(G, F, I) {
            var Y = new Error(I);
            return Y.name = "SuppressedError", Y.error = G, Y.suppressed = F, Y
        };
        LBA = function(G) {
            function F(J) {
                G.error = G.hasError ? new D(J, G.error, "An error was suppressed during disposal.") : J, G.hasError = !0
            }
            var I, Y = 0;

            function W() {
                while (I = G.stack.pop()) try {
                    if (!I.async && Y === 1) return Y = 0, G.stack.push(I), Promise.resolve().then(W);
                    if (I.dispose) {
                        var J = I.dispose.call(I.value);
                        if (I.async) return Y |= 2, Promise.resolve(J).then(W, function(X) {
                            return F(X), W()
                        })
                    } else Y |= 1
                } catch (X) {
                    F(X)
                }
                if (Y === 1) return G.hasError ? Promise.reject(G.error) : Promise.resolve();
                if (G.hasError) throw G.error
            }
            return W()
        }, MBA = function(G, F) {
            if (typeof G === "string" && /^\.\.?\//.test(G)) return G.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(I, Y, W, J, X) {
                return Y ? F ? ".jsx" : ".js" : W && (!J || !X) ? I : W + J + "." + X.toLowerCase() + "js"
            });
            return G
        }, A("__extends", o2A), A("__assign", t2A), A("__rest", e2A), A("__decorate", ABA), A("__param", BBA), A("__esDecorate", QBA), A("__runInitializers", ZBA), A("__propKey", DBA), A("__setFunctionName", GBA), A("__metadata", FBA), A("__awaiter", IBA), A("__generator", YBA), A("__exportStar", WBA), A("__createBinding", FC1), A("__values", GC1), A("__read", Qa1), A("__spread", JBA), A("__spreadArrays", XBA), A("__spreadArray", VBA), A("__await", lp), A("__asyncGenerator", KBA), A("__asyncDelegator", CBA), A("__asyncValues", HBA), A("__makeTemplateObject", zBA), A("__importStar", EBA), A("__importDefault", UBA), A("__classPrivateFieldGet", wBA), A("__classPrivateFieldSet", $BA), A("__classPrivateFieldIn", qBA), A("__addDisposableResource", NBA), A("__disposeResources", LBA), A("__rewriteRelativeImportExtension", MBA)
    })
});
var Ww = E((Ne8, SBA) => {
    var {
        defineProperty: YC1,
        getOwnPropertyDescriptor: Pc9,
        getOwnPropertyNames: Sc9
    } = Object, jc9 = Object.prototype.hasOwnProperty, WC1 = (A, B) => YC1(A, "name", {
        value: B,
        configurable: !0
    }), yc9 = (A, B) => {
        for (var Q in B) YC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, kc9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Sc9(B))
                if (!jc9.call(A, D) && D !== Q) YC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Pc9(B, D)) || Z.enumerable
                })
        }
        return A
    }, _c9 = (A) => kc9(YC1({}, "__esModule", {
        value: !0
    }), A), RBA = {};
    yc9(RBA, {
        emitWarningIfUnsupportedVersion: () => xc9,
        setCredentialFeature: () => OBA,
        setFeature: () => TBA,
        setTokenFeature: () => PBA,
        state: () => Za1
    });
    SBA.exports = _c9(RBA);
    var Za1 = {
            warningEmitted: !1
        },
        xc9 = WC1((A) => {
            if (A && !Za1.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) Za1.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        }, "emitWarningIfUnsupportedVersion");

    function OBA(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    WC1(OBA, "setCredentialFeature");

    function TBA(A, B, Q) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[B] = Q
    }
    WC1(TBA, "setFeature");

    function PBA(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    WC1(PBA, "setTokenFeature")
});
var Z9 = E((Le8, yBA) => {
    var {
        defineProperty: JC1,
        getOwnPropertyDescriptor: vc9,
        getOwnPropertyNames: bc9
    } = Object, fc9 = Object.prototype.hasOwnProperty, Uh = (A, B) => JC1(A, "name", {
        value: B,
        configurable: !0
    }), hc9 = (A, B) => {
        for (var Q in B) JC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, gc9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of bc9(B))
                if (!fc9.call(A, D) && D !== Q) JC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = vc9(B, D)) || Z.enumerable
                })
        }
        return A
    }, uc9 = (A) => gc9(JC1({}, "__esModule", {
        value: !0
    }), A), jBA = {};
    hc9(jBA, {
        CredentialsProviderError: () => mc9,
        ProviderError: () => XC1,
        TokenProviderError: () => dc9,
        chain: () => cc9,
        fromStatic: () => lc9,
        memoize: () => pc9
    });
    yBA.exports = uc9(jBA);
    var XC1 = class A extends Error {
            constructor(B, Q = !0) {
                let Z, D = !0;
                if (typeof Q === "boolean") Z = void 0, D = Q;
                else if (Q != null && typeof Q === "object") Z = Q.logger, D = Q.tryNextLink ?? !0;
                super(B);
                this.name = "ProviderError", this.tryNextLink = D, Object.setPrototypeOf(this, A.prototype), Z?.debug?.(`@smithy/property-provider ${D?"->":"(!)"} ${B}`)
            }
            static {
                Uh(this, "ProviderError")
            }
            static from(B, Q = !0) {
                return Object.assign(new this(B.message, Q), B)
            }
        },
        mc9 = class A extends XC1 {
            constructor(B, Q = !0) {
                super(B, Q);
                this.name = "CredentialsProviderError", Object.setPrototypeOf(this, A.prototype)
            }
            static {
                Uh(this, "CredentialsProviderError")
            }
        },
        dc9 = class A extends XC1 {
            constructor(B, Q = !0) {
                super(B, Q);
                this.name = "TokenProviderError", Object.setPrototypeOf(this, A.prototype)
            }
            static {
                Uh(this, "TokenProviderError")
            }
        },
        cc9 = Uh((...A) => async () => {
            if (A.length === 0) throw new XC1("No providers in chain");
            let B;
            for (let Q of A) try {
                return await Q()
            } catch (Z) {
                if (B = Z, Z?.tryNextLink) continue;
                throw Z
            }
            throw B
        }, "chain"),
        lc9 = Uh((A) => () => Promise.resolve(A), "fromStatic"),
        pc9 = Uh((A, B, Q) => {
            let Z, D, G, F = !1,
                I = Uh(async () => {
                    if (!D) D = A();
                    try {
                        Z = await D, G = !0, F = !1
                    } finally {
                        D = void 0
                    }
                    return Z
                }, "coalesceProvider");
            if (B === void 0) return async (Y) => {
                if (!G || Y?.forceRefresh) Z = await I();
                return Z
            };
            return async (Y) => {
                if (!G || Y?.forceRefresh) Z = await I();
                if (F) return Z;
                if (Q && !Q(Z)) return F = !0, Z;
                if (B(Z)) return await I(), Z;
                return Z
            }
        }, "memoize")
});
var xBA = E((Me8, _BA) => {
    var {
        defineProperty: VC1,
        getOwnPropertyDescriptor: ic9,
        getOwnPropertyNames: nc9
    } = Object, ac9 = Object.prototype.hasOwnProperty, sc9 = (A, B) => VC1(A, "name", {
        value: B,
        configurable: !0
    }), rc9 = (A, B) => {
        for (var Q in B) VC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, oc9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nc9(B))
                if (!ac9.call(A, D) && D !== Q) VC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ic9(B, D)) || Z.enumerable
                })
        }
        return A
    }, tc9 = (A) => oc9(VC1({}, "__esModule", {
        value: !0
    }), A), kBA = {};
    rc9(kBA, {
        isArrayBuffer: () => ec9
    });
    _BA.exports = tc9(kBA);
    var ec9 = sc9((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});
var hBA = E((Re8, fBA) => {
    var {
        defineProperty: KC1,
        getOwnPropertyDescriptor: Al9,
        getOwnPropertyNames: Bl9
    } = Object, Ql9 = Object.prototype.hasOwnProperty, Da1 = (A, B) => KC1(A, "name", {
        value: B,
        configurable: !0
    }), Zl9 = (A, B) => {
        for (var Q in B) KC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Dl9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Bl9(B))
                if (!Ql9.call(A, D) && D !== Q) KC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Al9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Gl9 = (A) => Dl9(KC1({}, "__esModule", {
        value: !0
    }), A), vBA = {};
    Zl9(vBA, {
        escapeUri: () => bBA,
        escapeUriPath: () => Il9
    });
    fBA.exports = Gl9(vBA);
    var bBA = Da1((A) => encodeURIComponent(A).replace(/[!'()*]/g, Fl9), "escapeUri"),
        Fl9 = Da1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        Il9 = Da1((A) => A.split("/").map(bBA).join("/"), "escapeUriPath")
});
var V9A = E((Oe8, X9A) => {
    var {
        defineProperty: $C1,
        getOwnPropertyDescriptor: Yl9,
        getOwnPropertyNames: Wl9
    } = Object, Jl9 = Object.prototype.hasOwnProperty, CY = (A, B) => $C1(A, "name", {
        value: B,
        configurable: !0
    }), Xl9 = (A, B) => {
        for (var Q in B) $C1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Vl9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wl9(B))
                if (!Jl9.call(A, D) && D !== Q) $C1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yl9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Kl9 = (A) => Vl9($C1({}, "__esModule", {
        value: !0
    }), A), cBA = {};
    Xl9(cBA, {
        ALGORITHM_IDENTIFIER: () => CC1,
        ALGORITHM_IDENTIFIER_V4A: () => El9,
        ALGORITHM_QUERY_PARAM: () => lBA,
        ALWAYS_UNSIGNABLE_HEADERS: () => tBA,
        AMZ_DATE_HEADER: () => Va1,
        AMZ_DATE_QUERY_PARAM: () => Ya1,
        AUTH_HEADER: () => Xa1,
        CREDENTIAL_QUERY_PARAM: () => pBA,
        DATE_HEADER: () => aBA,
        EVENT_ALGORITHM_IDENTIFIER: () => B9A,
        EXPIRES_QUERY_PARAM: () => nBA,
        GENERATED_HEADERS: () => sBA,
        HOST_HEADER: () => Hl9,
        KEY_TYPE_IDENTIFIER: () => Ka1,
        MAX_CACHE_SIZE: () => Z9A,
        MAX_PRESIGNED_TTL: () => D9A,
        PROXY_HEADER_PATTERN: () => eBA,
        REGION_SET_PARAM: () => Cl9,
        SEC_HEADER_PATTERN: () => A9A,
        SHA256_HEADER: () => wC1,
        SIGNATURE_HEADER: () => rBA,
        SIGNATURE_QUERY_PARAM: () => Wa1,
        SIGNED_HEADERS_QUERY_PARAM: () => iBA,
        SignatureV4: () => Pl9,
        SignatureV4Base: () => J9A,
        TOKEN_HEADER: () => oBA,
        TOKEN_QUERY_PARAM: () => Ja1,
        UNSIGNABLE_PATTERNS: () => zl9,
        UNSIGNED_PAYLOAD: () => Q9A,
        clearCredentialCache: () => wl9,
        createScope: () => zC1,
        getCanonicalHeaders: () => Ga1,
        getCanonicalQuery: () => W9A,
        getPayloadHash: () => EC1,
        getSigningKey: () => G9A,
        hasHeader: () => F9A,
        moveHeadersToQuery: () => Y9A,
        prepareRequest: () => Ia1,
        signatureV4aContainer: () => Sl9
    });
    X9A.exports = Kl9(cBA);
    var gBA = nB(),
        lBA = "X-Amz-Algorithm",
        pBA = "X-Amz-Credential",
        Ya1 = "X-Amz-Date",
        iBA = "X-Amz-SignedHeaders",
        nBA = "X-Amz-Expires",
        Wa1 = "X-Amz-Signature",
        Ja1 = "X-Amz-Security-Token",
        Cl9 = "X-Amz-Region-Set",
        Xa1 = "authorization",
        Va1 = Ya1.toLowerCase(),
        aBA = "date",
        sBA = [Xa1, Va1, aBA],
        rBA = Wa1.toLowerCase(),
        wC1 = "x-amz-content-sha256",
        oBA = Ja1.toLowerCase(),
        Hl9 = "host",
        tBA = {
            authorization: !0,
            "cache-control": !0,
            connection: !0,
            expect: !0,
            from: !0,
            "keep-alive": !0,
            "max-forwards": !0,
            pragma: !0,
            referer: !0,
            te: !0,
            trailer: !0,
            "transfer-encoding": !0,
            upgrade: !0,
            "user-agent": !0,
            "x-amzn-trace-id": !0
        },
        eBA = /^proxy-/,
        A9A = /^sec-/,
        zl9 = [/^proxy-/i, /^sec-/i],
        CC1 = "AWS4-HMAC-SHA256",
        El9 = "AWS4-ECDSA-P256-SHA256",
        B9A = "AWS4-HMAC-SHA256-PAYLOAD",
        Q9A = "UNSIGNED-PAYLOAD",
        Z9A = 50,
        Ka1 = "aws4_request",
        D9A = 604800,
        $y = Ey(),
        Ul9 = nB(),
        pp = {},
        HC1 = [],
        zC1 = CY((A, B, Q) => `${A}/${B}/${Q}/${Ka1}`, "createScope"),
        G9A = CY(async (A, B, Q, Z, D) => {
            let G = await uBA(A, B.secretAccessKey, B.accessKeyId),
                F = `${Q}:${Z}:${D}:${$y.toHex(G)}:${B.sessionToken}`;
            if (F in pp) return pp[F];
            HC1.push(F);
            while (HC1.length > Z9A) delete pp[HC1.shift()];
            let I = `AWS4${B.secretAccessKey}`;
            for (let Y of [Q, Z, D, Ka1]) I = await uBA(A, I, Y);
            return pp[F] = I
        }, "getSigningKey"),
        wl9 = CY(() => {
            HC1.length = 0, Object.keys(pp).forEach((A) => {
                delete pp[A]
            })
        }, "clearCredentialCache"),
        uBA = CY((A, B, Q) => {
            let Z = new A(B);
            return Z.update(Ul9.toUint8Array(Q)), Z.digest()
        }, "hmac"),
        Ga1 = CY(({
            headers: A
        }, B, Q) => {
            let Z = {};
            for (let D of Object.keys(A).sort()) {
                if (A[D] == null) continue;
                let G = D.toLowerCase();
                if (G in tBA || B?.has(G) || eBA.test(G) || A9A.test(G)) {
                    if (!Q || Q && !Q.has(G)) continue
                }
                Z[G] = A[D].trim().replace(/\s+/g, " ")
            }
            return Z
        }, "getCanonicalHeaders"),
        $l9 = xBA(),
        ql9 = nB(),
        EC1 = CY(async ({
            headers: A,
            body: B
        }, Q) => {
            for (let Z of Object.keys(A))
                if (Z.toLowerCase() === wC1) return A[Z];
            if (B == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
            else if (typeof B === "string" || ArrayBuffer.isView(B) || $l9.isArrayBuffer(B)) {
                let Z = new Q;
                return Z.update(ql9.toUint8Array(B)), $y.toHex(await Z.digest())
            }
            return Q9A
        }, "getPayloadHash"),
        mBA = nB(),
        Nl9 = class {
            static {
                CY(this, "HeaderFormatter")
            }
            format(A) {
                let B = [];
                for (let D of Object.keys(A)) {
                    let G = mBA.fromUtf8(D);
                    B.push(Uint8Array.from([G.byteLength]), G, this.formatHeaderValue(A[D]))
                }
                let Q = new Uint8Array(B.reduce((D, G) => D + G.byteLength, 0)),
                    Z = 0;
                for (let D of B) Q.set(D, Z), Z += D.byteLength;
                return Q
            }
            formatHeaderValue(A) {
                switch (A.type) {
                    case "boolean":
                        return Uint8Array.from([A.value ? 0 : 1]);
                    case "byte":
                        return Uint8Array.from([2, A.value]);
                    case "short":
                        let B = new DataView(new ArrayBuffer(3));
                        return B.setUint8(0, 3), B.setInt16(1, A.value, !1), new Uint8Array(B.buffer);
                    case "integer":
                        let Q = new DataView(new ArrayBuffer(5));
                        return Q.setUint8(0, 4), Q.setInt32(1, A.value, !1), new Uint8Array(Q.buffer);
                    case "long":
                        let Z = new Uint8Array(9);
                        return Z[0] = 5, Z.set(A.value.bytes, 1), Z;
                    case "binary":
                        let D = new DataView(new ArrayBuffer(3 + A.value.byteLength));
                        D.setUint8(0, 6), D.setUint16(1, A.value.byteLength, !1);
                        let G = new Uint8Array(D.buffer);
                        return G.set(A.value, 3), G;
                    case "string":
                        let F = mBA.fromUtf8(A.value),
                            I = new DataView(new ArrayBuffer(3 + F.byteLength));
                        I.setUint8(0, 7), I.setUint16(1, F.byteLength, !1);
                        let Y = new Uint8Array(I.buffer);
                        return Y.set(F, 3), Y;
                    case "timestamp":
                        let W = new Uint8Array(9);
                        return W[0] = 8, W.set(Ml9.fromNumber(A.value.valueOf()).bytes, 1), W;
                    case "uuid":
                        if (!Ll9.test(A.value)) throw new Error(`Invalid UUID received: ${A.value}`);
                        let J = new Uint8Array(17);
                        return J[0] = 9, J.set($y.fromHex(A.value.replace(/\-/g, "")), 1), J
                }
            }
        },
        Ll9 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        Ml9 = class A {
            constructor(B) {
                if (this.bytes = B, B.byteLength !== 8) throw new Error("Int64 buffers must be exactly 8 bytes")
            }
            static {
                CY(this, "Int64")
            }
            static fromNumber(B) {
                if (B > 9223372036854776000 || B < -9223372036854776000) throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
                let Q = new Uint8Array(8);
                for (let Z = 7, D = Math.abs(Math.round(B)); Z > -1 && D > 0; Z--, D /= 256) Q[Z] = D;
                if (B < 0) Fa1(Q);
                return new A(Q)
            }
            valueOf() {
                let B = this.bytes.slice(0),
                    Q = B[0] & 128;
                if (Q) Fa1(B);
                return parseInt($y.toHex(B), 16) * (Q ? -1 : 1)
            }
            toString() {
                return String(this.valueOf())
            }
        };

    function Fa1(A) {
        for (let B = 0; B < 8; B++) A[B] ^= 255;
        for (let B = 7; B > -1; B--)
            if (A[B]++, A[B] !== 0) break
    }
    CY(Fa1, "negate");
    var F9A = CY((A, B) => {
            A = A.toLowerCase();
            for (let Q of Object.keys(B))
                if (A === Q.toLowerCase()) return !0;
            return !1
        }, "hasHeader"),
        I9A = VV(),
        Y9A = CY((A, B = {}) => {
            let {
                headers: Q,
                query: Z = {}
            } = I9A.HttpRequest.clone(A);
            for (let D of Object.keys(Q)) {
                let G = D.toLowerCase();
                if (G.slice(0, 6) === "x-amz-" && !B.unhoistableHeaders?.has(G) || B.hoistableHeaders?.has(G)) Z[D] = Q[D], delete Q[D]
            }
            return {
                ...A,
                headers: Q,
                query: Z
            }
        }, "moveHeadersToQuery"),
        Ia1 = CY((A) => {
            A = I9A.HttpRequest.clone(A);
            for (let B of Object.keys(A.headers))
                if (sBA.indexOf(B.toLowerCase()) > -1) delete A.headers[B];
            return A
        }, "prepareRequest"),
        dBA = C5(),
        Rl9 = nB(),
        UC1 = hBA(),
        W9A = CY(({
            query: A = {}
        }) => {
            let B = [],
                Q = {};
            for (let Z of Object.keys(A)) {
                if (Z.toLowerCase() === rBA) continue;
                let D = UC1.escapeUri(Z);
                B.push(D);
                let G = A[Z];
                if (typeof G === "string") Q[D] = `${D}=${UC1.escapeUri(G)}`;
                else if (Array.isArray(G)) Q[D] = G.slice(0).reduce((F, I) => F.concat([`${D}=${UC1.escapeUri(I)}`]), []).sort().join("&")
            }
            return B.sort().map((Z) => Q[Z]).filter((Z) => Z).join("&")
        }, "getCanonicalQuery"),
        Ol9 = CY((A) => Tl9(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601"),
        Tl9 = CY((A) => {
            if (typeof A === "number") return new Date(A * 1000);
            if (typeof A === "string") {
                if (Number(A)) return new Date(Number(A) * 1000);
                return new Date(A)
            }
            return A
        }, "toDate"),
        J9A = class {
            static {
                CY(this, "SignatureV4Base")
            }
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                this.service = Z, this.sha256 = D, this.uriEscapePath = G, this.applyChecksum = typeof A === "boolean" ? A : !0, this.regionProvider = dBA.normalizeProvider(Q), this.credentialProvider = dBA.normalizeProvider(B)
            }
            createCanonicalRequest(A, B, Q) {
                let Z = Object.keys(B).sort();
                return `${A.method}
${this.getCanonicalPath(A)}
${W9A(A)}
${Z.map((D)=>`${D}:${B[D]}`).join(`
`)}

${Z.join(";")}
${Q}`
            }
            async createStringToSign(A, B, Q, Z) {
                let D = new this.sha256;
                D.update(Rl9.toUint8Array(Q));
                let G = await D.digest();
                return `${Z}
${A}
${B}
${$y.toHex(G)}`
            }
            getCanonicalPath({
                path: A
            }) {
                if (this.uriEscapePath) {
                    let B = [];
                    for (let D of A.split("/")) {
                        if (D?.length === 0) continue;
                        if (D === ".") continue;
                        if (D === "..") B.pop();
                        else B.push(D)
                    }
                    let Q = `${A?.startsWith("/")?"/":""}${B.join("/")}${B.length>0&&A?.endsWith("/")?"/":""}`;
                    return UC1.escapeUri(Q).replace(/%2F/g, "/")
                }
                return A
            }
            validateResolvedCredentials(A) {
                if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") throw new Error("Resolved credential object is not valid")
            }
            formatDate(A) {
                let B = Ol9(A).replace(/[\-:]/g, "");
                return {
                    longDate: B,
                    shortDate: B.slice(0, 8)
                }
            }
            getCanonicalHeaderList(A) {
                return Object.keys(A).sort().join(";")
            }
        },
        Pl9 = class extends J9A {
            constructor({
                applyChecksum: A,
                credentials: B,
                region: Q,
                service: Z,
                sha256: D,
                uriEscapePath: G = !0
            }) {
                super({
                    applyChecksum: A,
                    credentials: B,
                    region: Q,
                    service: Z,
                    sha256: D,
                    uriEscapePath: G
                });
                this.headerFormatter = new Nl9
            }
            static {
                CY(this, "SignatureV4")
            }
            async presign(A, B = {}) {
                let {
                    signingDate: Q = new Date,
                    expiresIn: Z = 3600,
                    unsignableHeaders: D,
                    unhoistableHeaders: G,
                    signableHeaders: F,
                    hoistableHeaders: I,
                    signingRegion: Y,
                    signingService: W
                } = B, J = await this.credentialProvider();
                this.validateResolvedCredentials(J);
                let X = Y ?? await this.regionProvider(),
                    {
                        longDate: V,
                        shortDate: K
                    } = this.formatDate(Q);
                if (Z > D9A) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
                let C = zC1(K, X, W ?? this.service),
                    H = Y9A(Ia1(A), {
                        unhoistableHeaders: G,
                        hoistableHeaders: I
                    });
                if (J.sessionToken) H.query[Ja1] = J.sessionToken;
                H.query[lBA] = CC1, H.query[pBA] = `${J.accessKeyId}/${C}`, H.query[Ya1] = V, H.query[nBA] = Z.toString(10);
                let z = Ga1(H, D, F);
                return H.query[iBA] = this.getCanonicalHeaderList(z), H.query[Wa1] = await this.getSignature(V, C, this.getSigningKey(J, X, K, W), this.createCanonicalRequest(H, z, await EC1(A, this.sha256))), H
            }
            async sign(A, B) {
                if (typeof A === "string") return this.signString(A, B);
                else if (A.headers && A.payload) return this.signEvent(A, B);
                else if (A.message) return this.signMessage(A, B);
                else return this.signRequest(A, B)
            }
            async signEvent({
                headers: A,
                payload: B
            }, {
                signingDate: Q = new Date,
                priorSignature: Z,
                signingRegion: D,
                signingService: G
            }) {
                let F = D ?? await this.regionProvider(),
                    {
                        shortDate: I,
                        longDate: Y
                    } = this.formatDate(Q),
                    W = zC1(I, F, G ?? this.service),
                    J = await EC1({
                        headers: {},
                        body: B
                    }, this.sha256),
                    X = new this.sha256;
                X.update(A);
                let V = $y.toHex(await X.digest()),
                    K = [B9A, Y, W, Z, V, J].join(`
`);
                return this.signString(K, {
                    signingDate: Q,
                    signingRegion: F,
                    signingService: G
                })
            }
            async signMessage(A, {
                signingDate: B = new Date,
                signingRegion: Q,
                signingService: Z
            }) {
                return this.signEvent({
                    headers: this.headerFormatter.format(A.message.headers),
                    payload: A.message.body
                }, {
                    signingDate: B,
                    signingRegion: Q,
                    signingService: Z,
                    priorSignature: A.priorSignature
                }).then((G) => {
                    return {
                        message: A.message,
                        signature: G
                    }
                })
            }
            async signString(A, {
                signingDate: B = new Date,
                signingRegion: Q,
                signingService: Z
            } = {}) {
                let D = await this.credentialProvider();
                this.validateResolvedCredentials(D);
                let G = Q ?? await this.regionProvider(),
                    {
                        shortDate: F
                    } = this.formatDate(B),
                    I = new this.sha256(await this.getSigningKey(D, G, F, Z));
                return I.update(gBA.toUint8Array(A)), $y.toHex(await I.digest())
            }
            async signRequest(A, {
                signingDate: B = new Date,
                signableHeaders: Q,
                unsignableHeaders: Z,
                signingRegion: D,
                signingService: G
            } = {}) {
                let F = await this.credentialProvider();
                this.validateResolvedCredentials(F);
                let I = D ?? await this.regionProvider(),
                    Y = Ia1(A),
                    {
                        longDate: W,
                        shortDate: J
                    } = this.formatDate(B),
                    X = zC1(J, I, G ?? this.service);
                if (Y.headers[Va1] = W, F.sessionToken) Y.headers[oBA] = F.sessionToken;
                let V = await EC1(Y, this.sha256);
                if (!F9A(wC1, Y.headers) && this.applyChecksum) Y.headers[wC1] = V;
                let K = Ga1(Y, Z, Q),
                    C = await this.getSignature(W, X, this.getSigningKey(F, I, J, G), this.createCanonicalRequest(Y, K, V));
                return Y.headers[Xa1] = `${CC1} Credential=${F.accessKeyId}/${X}, SignedHeaders=${this.getCanonicalHeaderList(K)}, Signature=${C}`, Y
            }
            async getSignature(A, B, Q, Z) {
                let D = await this.createStringToSign(A, B, Z, CC1),
                    G = new this.sha256(await Q);
                return G.update(gBA.toUint8Array(D)), $y.toHex(await G.digest())
            }
            getSigningKey(A, B, Q, Z) {
                return G9A(this.sha256, A, Q, B, Z || this.service)
            }
        },
        Sl9 = {
            SignatureV4a: null
        }
});
var Ea1 = E((je8, R9A) => {
    var {
        defineProperty: qC1,
        getOwnPropertyDescriptor: jl9,
        getOwnPropertyNames: yl9
    } = Object, kl9 = Object.prototype.hasOwnProperty, iD = (A, B) => qC1(A, "name", {
        value: B,
        configurable: !0
    }), _l9 = (A, B) => {
        for (var Q in B) qC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xl9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yl9(B))
                if (!kl9.call(A, D) && D !== Q) qC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jl9(B, D)) || Z.enumerable
                })
        }
        return A
    }, vl9 = (A) => xl9(qC1({}, "__esModule", {
        value: !0
    }), A), $9A = {};
    _l9($9A, {
        AWSSDKSigV4Signer: () => gl9,
        AwsSdkSigV4ASigner: () => ml9,
        AwsSdkSigV4Signer: () => za1,
        NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => dl9,
        NODE_SIGV4A_CONFIG_OPTIONS: () => pl9,
        getBearerTokenEnvKey: () => q9A,
        resolveAWSSDKSigV4Config: () => nl9,
        resolveAwsSdkSigV4AConfig: () => ll9,
        resolveAwsSdkSigV4Config: () => N9A,
        validateSigningProperties: () => Ha1
    });
    R9A.exports = vl9($9A);
    var bl9 = VV(),
        fl9 = VV(),
        K9A = iD((A) => fl9.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0, "getDateHeader"),
        Ca1 = iD((A) => new Date(Date.now() + A), "getSkewCorrectedDate"),
        hl9 = iD((A, B) => Math.abs(Ca1(B).getTime() - A) >= 300000, "isClockSkewed"),
        C9A = iD((A, B) => {
            let Q = Date.parse(A);
            if (hl9(Q, B)) return Q - Date.now();
            return B
        }, "getUpdatedSystemClockOffset"),
        C91 = iD((A, B) => {
            if (!B) throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return B
        }, "throwSigningPropertyError"),
        Ha1 = iD(async (A) => {
            let B = C91("context", A.context),
                Q = C91("config", A.config),
                Z = B.endpointV2?.properties?.authSchemes?.[0],
                G = await C91("signer", Q.signer)(Z),
                F = A?.signingRegion,
                I = A?.signingRegionSet,
                Y = A?.signingName;
            return {
                config: Q,
                signer: G,
                signingRegion: F,
                signingRegionSet: I,
                signingName: Y
            }
        }, "validateSigningProperties"),
        za1 = class {
            static {
                iD(this, "AwsSdkSigV4Signer")
            }
            async sign(A, B, Q) {
                if (!bl9.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let Z = await Ha1(Q),
                    {
                        config: D,
                        signer: G
                    } = Z,
                    {
                        signingRegion: F,
                        signingName: I
                    } = Z,
                    Y = Q.context;
                if (Y?.authSchemes?.length ?? 0 > 1) {
                    let [J, X] = Y.authSchemes;
                    if (J?.name === "sigv4a" && X?.name === "sigv4") F = X?.signingRegion ?? F, I = X?.signingName ?? I
                }
                return await G.sign(A, {
                    signingDate: Ca1(D.systemClockOffset),
                    signingRegion: F,
                    signingService: I
                })
            }
            errorHandler(A) {
                return (B) => {
                    let Q = B.ServerTime ?? K9A(B.$response);
                    if (Q) {
                        let Z = C91("config", A.config),
                            D = Z.systemClockOffset;
                        if (Z.systemClockOffset = C9A(Q, Z.systemClockOffset), Z.systemClockOffset !== D && B.$metadata) B.$metadata.clockSkewCorrected = !0
                    }
                    throw B
                }
            }
            successHandler(A, B) {
                let Q = K9A(A);
                if (Q) {
                    let Z = C91("config", B.config);
                    Z.systemClockOffset = C9A(Q, Z.systemClockOffset)
                }
            }
        },
        gl9 = za1,
        ul9 = VV(),
        ml9 = class extends za1 {
            static {
                iD(this, "AwsSdkSigV4ASigner")
            }
            async sign(A, B, Q) {
                if (!ul9.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let {
                    config: Z,
                    signer: D,
                    signingRegion: G,
                    signingRegionSet: F,
                    signingName: I
                } = await Ha1(Q), W = (await Z.sigv4aSigningRegionSet?.() ?? F ?? [G]).join(",");
                return await D.sign(A, {
                    signingDate: Ca1(Z.systemClockOffset),
                    signingRegion: W,
                    signingService: I
                })
            }
        },
        H9A = iD((A) => typeof A === "string" && A.length > 0 ? A.split(",").map((B) => B.trim()) : [], "getArrayForCommaSeparatedString"),
        q9A = iD((A) => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g,"_").toUpperCase()}`, "getBearerTokenEnvKey"),
        z9A = "AWS_AUTH_SCHEME_PREFERENCE",
        E9A = "auth_scheme_preference",
        dl9 = {
            environmentVariableSelector: iD((A, B) => {
                if (B?.signingName) {
                    if (q9A(B.signingName) in A) return ["httpBearerAuth"]
                }
                if (!(z9A in A)) return;
                return H9A(A[z9A])
            }, "environmentVariableSelector"),
            configFileSelector: iD((A) => {
                if (!(E9A in A)) return;
                return H9A(A[E9A])
            }, "configFileSelector"),
            default: []
        },
        cl9 = CB(),
        U9A = Z9(),
        ll9 = iD((A) => {
            return A.sigv4aSigningRegionSet = cl9.normalizeProvider(A.sigv4aSigningRegionSet), A
        }, "resolveAwsSdkSigV4AConfig"),
        pl9 = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((B) => B.trim());
                throw new U9A.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((B) => B.trim());
                throw new U9A.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        il9 = Ww(),
        wh = CB(),
        w9A = V9A(),
        N9A = iD((A) => {
            let B = A.credentials,
                Q = !!A.credentials,
                Z = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== B && W !== Z) Q = !0;
                    B = W;
                    let J = L9A(A, {
                            credentials: B,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        X = M9A(A, J);
                    if (Q && !X.attributed) Z = iD(async (V) => X(V).then((K) => il9.setCredentialFeature(K, "CREDENTIALS_CODE", "e")), "resolvedCredentials"), Z.memoized = X.memoized, Z.configBound = X.configBound, Z.attributed = !0;
                    else Z = X
                },
                get() {
                    return Z
                },
                enumerable: !0,
                configurable: !0
            }), A.credentials = B;
            let {
                signingEscapePath: D = !0,
                systemClockOffset: G = A.systemClockOffset || 0,
                sha256: F
            } = A, I;
            if (A.signer) I = wh.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) I = iD(() => wh.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
                useFipsEndpoint: await A.useFipsEndpoint(),
                useDualstackEndpoint: await A.useDualstackEndpoint()
            }) || {}, W]).then(([W, J]) => {
                let {
                    signingRegion: X,
                    signingService: V
                } = W;
                A.signingRegion = A.signingRegion || X || J, A.signingName = A.signingName || V || A.serviceId;
                let K = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: F,
                    uriEscapePath: D
                };
                return new(A.signerConstructor || w9A.SignatureV4)(K)
            }), "signer");
            else I = iD(async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await wh.normalizeProvider(A.region)(),
                    properties: {}
                }, W);
                let {
                    signingRegion: J,
                    signingName: X
                } = W;
                A.signingRegion = A.signingRegion || J, A.signingName = A.signingName || X || A.serviceId;
                let V = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: F,
                    uriEscapePath: D
                };
                return new(A.signerConstructor || w9A.SignatureV4)(V)
            }, "signer");
            return Object.assign(A, {
                systemClockOffset: G,
                signingEscapePath: D,
                signer: I
            })
        }, "resolveAwsSdkSigV4Config"),
        nl9 = N9A;

    function L9A(A, {
        credentials: B,
        credentialDefaultProvider: Q
    }) {
        let Z;
        if (B)
            if (!B?.memoized) Z = wh.memoizeIdentityProvider(B, wh.isIdentityExpired, wh.doesIdentityRequireRefresh);
            else Z = B;
        else if (Q) Z = wh.normalizeProvider(Q(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else Z = iD(async () => {
            throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        }, "credentialsProvider");
        return Z.memoized = !0, Z
    }
    iD(L9A, "normalizeCredentialProvider");

    function M9A(A, B) {
        if (B.configBound) return B;
        let Q = iD(async (Z) => B({
            ...Z,
            callerClientConfig: A
        }), "fn");
        return Q.memoized = B.memoized, Q.configBound = !0, Q
    }
    iD(M9A, "bindCallerConfig")
});
var HY = E((_e8, P9A) => {
    var {
        defineProperty: NC1,
        getOwnPropertyDescriptor: al9,
        getOwnPropertyNames: sl9
    } = Object, rl9 = Object.prototype.hasOwnProperty, ol9 = (A, B) => NC1(A, "name", {
        value: B,
        configurable: !0
    }), tl9 = (A, B) => {
        for (var Q in B) NC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, el9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of sl9(B))
                if (!rl9.call(A, D) && D !== Q) NC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = al9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ap9 = (A) => el9(NC1({}, "__esModule", {
        value: !0
    }), A), T9A = {};
    tl9(T9A, {
        calculateBodyLength: () => Bp9
    });
    P9A.exports = Ap9(T9A);
    var O9A = typeof TextEncoder == "function" ? new TextEncoder : null,
        Bp9 = ol9((A) => {
            if (typeof A === "string") {
                if (O9A) return O9A.encode(A).byteLength;
                let B = A.length;
                for (let Q = B - 1; Q >= 0; Q--) {
                    let Z = A.charCodeAt(Q);
                    if (Z > 127 && Z <= 2047) B++;
                    else if (Z > 2047 && Z <= 65535) B += 2;
                    if (Z >= 56320 && Z <= 57343) Q--
                }
                return B
            } else if (typeof A.byteLength === "number") return A.byteLength;
            else if (typeof A.size === "number") return A.size;
            throw new Error(`Body Length computation failed for ${A}`)
        }, "calculateBodyLength")
});
var y9A = E((S9A) => {
    Object.defineProperty(S9A, "__esModule", {
        value: !0
    });
    S9A.fromBase64 = void 0;
    var Qp9 = DZ(),
        Zp9 = /^[A-Za-z0-9+/]*={0,2}$/,
        Dp9 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!Zp9.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = Qp9.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    S9A.fromBase64 = Dp9
});
var x9A = E((k9A) => {
    Object.defineProperty(k9A, "__esModule", {
        value: !0
    });
    k9A.toBase64 = void 0;
    var Gp9 = DZ(),
        Fp9 = nB(),
        Ip9 = (A) => {
            let B;
            if (typeof A === "string") B = Fp9.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return Gp9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    k9A.toBase64 = Ip9
});
var qy = E((be8, LC1) => {
    var {
        defineProperty: v9A,
        getOwnPropertyDescriptor: Yp9,
        getOwnPropertyNames: Wp9
    } = Object, Jp9 = Object.prototype.hasOwnProperty, Ua1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wp9(B))
                if (!Jp9.call(A, D) && D !== Q) v9A(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yp9(B, D)) || Z.enumerable
                })
        }
        return A
    }, b9A = (A, B, Q) => (Ua1(A, B, "default"), Q && Ua1(Q, B, "default")), Xp9 = (A) => Ua1(v9A({}, "__esModule", {
        value: !0
    }), A), wa1 = {};
    LC1.exports = Xp9(wa1);
    b9A(wa1, y9A(), LC1.exports);
    b9A(wa1, x9A(), LC1.exports)
});
var Jw = E((fe8, u9A) => {
    var {
        defineProperty: MC1,
        getOwnPropertyDescriptor: Vp9,
        getOwnPropertyNames: Kp9
    } = Object, Cp9 = Object.prototype.hasOwnProperty, eH = (A, B) => MC1(A, "name", {
        value: B,
        configurable: !0
    }), Hp9 = (A, B) => {
        for (var Q in B) MC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, zp9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Kp9(B))
                if (!Cp9.call(A, D) && D !== Q) MC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Vp9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ep9 = (A) => zp9(MC1({}, "__esModule", {
        value: !0
    }), A), g9A = {};
    Hp9(g9A, {
        constructStack: () => $a1
    });
    u9A.exports = Ep9(g9A);
    var $h = eH((A, B) => {
            let Q = [];
            if (A) Q.push(A);
            if (B)
                for (let Z of B) Q.push(Z);
            return Q
        }, "getAllAliases"),
        Ny = eH((A, B) => {
            return `${A||"anonymous"}${B&&B.length>0?` (a.k.a. ${B.join(",")})`:""}`
        }, "getMiddlewareNameWithAliases"),
        $a1 = eH(() => {
            let A = [],
                B = [],
                Q = !1,
                Z = new Set,
                D = eH((X) => X.sort((V, K) => f9A[K.step] - f9A[V.step] || h9A[K.priority || "normal"] - h9A[V.priority || "normal"]), "sort"),
                G = eH((X) => {
                    let V = !1,
                        K = eH((C) => {
                            let H = $h(C.name, C.aliases);
                            if (H.includes(X)) {
                                V = !0;
                                for (let z of H) Z.delete(z);
                                return !1
                            }
                            return !0
                        }, "filterCb");
                    return A = A.filter(K), B = B.filter(K), V
                }, "removeByName"),
                F = eH((X) => {
                    let V = !1,
                        K = eH((C) => {
                            if (C.middleware === X) {
                                V = !0;
                                for (let H of $h(C.name, C.aliases)) Z.delete(H);
                                return !1
                            }
                            return !0
                        }, "filterCb");
                    return A = A.filter(K), B = B.filter(K), V
                }, "removeByReference"),
                I = eH((X) => {
                    return A.forEach((V) => {
                        X.add(V.middleware, {
                            ...V
                        })
                    }), B.forEach((V) => {
                        X.addRelativeTo(V.middleware, {
                            ...V
                        })
                    }), X.identifyOnResolve?.(J.identifyOnResolve()), X
                }, "cloneTo"),
                Y = eH((X) => {
                    let V = [];
                    return X.before.forEach((K) => {
                        if (K.before.length === 0 && K.after.length === 0) V.push(K);
                        else V.push(...Y(K))
                    }), V.push(X), X.after.reverse().forEach((K) => {
                        if (K.before.length === 0 && K.after.length === 0) V.push(K);
                        else V.push(...Y(K))
                    }), V
                }, "expandRelativeMiddlewareList"),
                W = eH((X = !1) => {
                    let V = [],
                        K = [],
                        C = {};
                    return A.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of $h($.name, $.aliases)) C[L] = $;
                        V.push($)
                    }), B.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of $h($.name, $.aliases)) C[L] = $;
                        K.push($)
                    }), K.forEach((z) => {
                        if (z.toMiddleware) {
                            let $ = C[z.toMiddleware];
                            if ($ === void 0) {
                                if (X) return;
                                throw new Error(`${z.toMiddleware} is not found when adding ${Ny(z.name,z.aliases)} middleware ${z.relation} ${z.toMiddleware}`)
                            }
                            if (z.relation === "after") $.after.push(z);
                            if (z.relation === "before") $.before.push(z)
                        }
                    }), D(V).map(Y).reduce((z, $) => {
                        return z.push(...$), z
                    }, [])
                }, "getMiddlewareList"),
                J = {
                    add: (X, V = {}) => {
                        let {
                            name: K,
                            override: C,
                            aliases: H
                        } = V, z = {
                            step: "initialize",
                            priority: "normal",
                            middleware: X,
                            ...V
                        }, $ = $h(K, H);
                        if ($.length > 0) {
                            if ($.some((L) => Z.has(L))) {
                                if (!C) throw new Error(`Duplicate middleware name '${Ny(K,H)}'`);
                                for (let L of $) {
                                    let N = A.findIndex((O) => O.name === L || O.aliases?.some((P) => P === L));
                                    if (N === -1) continue;
                                    let R = A[N];
                                    if (R.step !== z.step || z.priority !== R.priority) throw new Error(`"${Ny(R.name,R.aliases)}" middleware with ${R.priority} priority in ${R.step} step cannot be overridden by "${Ny(K,H)}" middleware with ${z.priority} priority in ${z.step} step.`);
                                    A.splice(N, 1)
                                }
                            }
                            for (let L of $) Z.add(L)
                        }
                        A.push(z)
                    },
                    addRelativeTo: (X, V) => {
                        let {
                            name: K,
                            override: C,
                            aliases: H
                        } = V, z = {
                            middleware: X,
                            ...V
                        }, $ = $h(K, H);
                        if ($.length > 0) {
                            if ($.some((L) => Z.has(L))) {
                                if (!C) throw new Error(`Duplicate middleware name '${Ny(K,H)}'`);
                                for (let L of $) {
                                    let N = B.findIndex((O) => O.name === L || O.aliases?.some((P) => P === L));
                                    if (N === -1) continue;
                                    let R = B[N];
                                    if (R.toMiddleware !== z.toMiddleware || R.relation !== z.relation) throw new Error(`"${Ny(R.name,R.aliases)}" middleware ${R.relation} "${R.toMiddleware}" middleware cannot be overridden by "${Ny(K,H)}" middleware ${z.relation} "${z.toMiddleware}" middleware.`);
                                    B.splice(N, 1)
                                }
                            }
                            for (let L of $) Z.add(L)
                        }
                        B.push(z)
                    },
                    clone: () => I($a1()),
                    use: (X) => {
                        X.applyToStack(J)
                    },
                    remove: (X) => {
                        if (typeof X === "string") return G(X);
                        else return F(X)
                    },
                    removeByTag: (X) => {
                        let V = !1,
                            K = eH((C) => {
                                let {
                                    tags: H,
                                    name: z,
                                    aliases: $
                                } = C;
                                if (H && H.includes(X)) {
                                    let L = $h(z, $);
                                    for (let N of L) Z.delete(N);
                                    return V = !0, !1
                                }
                                return !0
                            }, "filterCb");
                        return A = A.filter(K), B = B.filter(K), V
                    },
                    concat: (X) => {
                        let V = I($a1());
                        return V.use(X), V.identifyOnResolve(Q || V.identifyOnResolve() || (X.identifyOnResolve?.() ?? !1)), V
                    },
                    applyToStack: I,
                    identify: () => {
                        return W(!0).map((X) => {
                            let V = X.step ?? X.relation + " " + X.toMiddleware;
                            return Ny(X.name, X.aliases) + " - " + V
                        })
                    },
                    identifyOnResolve(X) {
                        if (typeof X === "boolean") Q = X;
                        return Q
                    },
                    resolve: (X, V) => {
                        for (let K of W().map((C) => C.middleware).reverse()) X = K(X, V);
                        if (Q) console.log(J.identify());
                        return X
                    }
                };
            return J
        }, "constructStack"),
        f9A = {
            initialize: 5,
            serialize: 4,
            build: 3,
            finalizeRequest: 2,
            deserialize: 1
        },
        h9A = {
            high: 3,
            normal: 2,
            low: 1
        }
});
var C6 = E((he8, Ta1) => {
    var {
        defineProperty: RC1,
        getOwnPropertyDescriptor: Up9,
        getOwnPropertyNames: wp9
    } = Object, $p9 = Object.prototype.hasOwnProperty, w8 = (A, B) => RC1(A, "name", {
        value: B,
        configurable: !0
    }), qp9 = (A, B) => {
        for (var Q in B) RC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Na1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of wp9(B))
                if (!$p9.call(A, D) && D !== Q) RC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Up9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Np9 = (A, B, Q) => (Na1(A, B, "default"), Q && Na1(Q, B, "default")), Lp9 = (A) => Na1(RC1({}, "__esModule", {
        value: !0
    }), A), Ra1 = {};
    qp9(Ra1, {
        Client: () => Mp9,
        Command: () => c9A,
        NoOpLogger: () => mp9,
        SENSITIVE_STRING: () => Op9,
        ServiceException: () => Pp9,
        _json: () => Ma1,
        collectBody: () => qa1.collectBody,
        convertMap: () => dp9,
        createAggregatedClient: () => Tp9,
        decorateServiceException: () => l9A,
        emitWarningIfUnsupportedVersion: () => kp9,
        extendedEncodeURIComponent: () => qa1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => gp9,
        getDefaultClientConfiguration: () => fp9,
        getDefaultExtensionConfiguration: () => i9A,
        getValueFromTextNode: () => n9A,
        isSerializableHeaderValue: () => up9,
        loadConfigsForDefaultMode: () => yp9,
        map: () => Oa1,
        resolveDefaultRuntimeConfig: () => hp9,
        resolvedPath: () => qa1.resolvedPath,
        serializeDateTime: () => ap9,
        serializeFloat: () => np9,
        take: () => cp9,
        throwDefaultError: () => p9A,
        withBaseException: () => Sp9
    });
    Ta1.exports = Lp9(Ra1);
    var d9A = Jw(),
        Mp9 = class {
            constructor(A) {
                this.config = A, this.middlewareStack = d9A.constructStack()
            }
            static {
                w8(this, "Client")
            }
            send(A, B, Q) {
                let Z = typeof B !== "function" ? B : void 0,
                    D = typeof B === "function" ? B : Q,
                    G = Z === void 0 && this.config.cacheMiddleware === !0,
                    F;
                if (G) {
                    if (!this.handlers) this.handlers = new WeakMap;
                    let I = this.handlers;
                    if (I.has(A.constructor)) F = I.get(A.constructor);
                    else F = A.resolveMiddleware(this.middlewareStack, this.config, Z), I.set(A.constructor, F)
                } else delete this.handlers, F = A.resolveMiddleware(this.middlewareStack, this.config, Z);
                if (D) F(A).then((I) => D(null, I.output), (I) => D(I)).catch(() => {});
                else return F(A).then((I) => I.output)
            }
            destroy() {
                this.config?.requestHandler?.destroy?.(), delete this.handlers
            }
        },
        qa1 = T6(),
        La1 = Zn1(),
        c9A = class {
            constructor() {
                this.middlewareStack = d9A.constructStack()
            }
            static {
                w8(this, "Command")
            }
            static classBuilder() {
                return new Rp9
            }
            resolveMiddlewareWithContext(A, B, Q, {
                middlewareFn: Z,
                clientName: D,
                commandName: G,
                inputFilterSensitiveLog: F,
                outputFilterSensitiveLog: I,
                smithyContext: Y,
                additionalContext: W,
                CommandCtor: J
            }) {
                for (let H of Z.bind(this)(J, A, B, Q)) this.middlewareStack.use(H);
                let X = A.concat(this.middlewareStack),
                    {
                        logger: V
                    } = B,
                    K = {
                        logger: V,
                        clientName: D,
                        commandName: G,
                        inputFilterSensitiveLog: F,
                        outputFilterSensitiveLog: I,
                        [La1.SMITHY_CONTEXT_KEY]: {
                            commandInstance: this,
                            ...Y
                        },
                        ...W
                    },
                    {
                        requestHandler: C
                    } = B;
                return X.resolve((H) => C.handle(H.request, Q || {}), K)
            }
        },
        Rp9 = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                w8(this, "ClassBuilder")
            }
            init(A) {
                this._init = A
            }
            ep(A) {
                return this._ep = A, this
            }
            m(A) {
                return this._middlewareFn = A, this
            }
            s(A, B, Q = {}) {
                return this._smithyContext = {
                    service: A,
                    operation: B,
                    ...Q
                }, this
            }
            c(A = {}) {
                return this._additionalContext = A, this
            }
            n(A, B) {
                return this._clientName = A, this._commandName = B, this
            }
            f(A = (Q) => Q, B = (Q) => Q) {
                return this._inputFilterSensitiveLog = A, this._outputFilterSensitiveLog = B, this
            }
            ser(A) {
                return this._serializer = A, this
            }
            de(A) {
                return this._deserializer = A, this
            }
            sc(A) {
                return this._operationSchema = A, this._smithyContext.operationSchema = A, this
            }
            build() {
                let A = this,
                    B;
                return B = class extends c9A {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this), this.schema = A._operationSchema
                    }
                    static {
                        w8(this, "CommandRef")
                    }
                    static getEndpointParameterInstructions() {
                        return A._ep
                    }
                    resolveMiddleware(Q, Z, D) {
                        return this.resolveMiddlewareWithContext(Q, Z, D, {
                            CommandCtor: B,
                            middlewareFn: A._middlewareFn,
                            clientName: A._clientName,
                            commandName: A._commandName,
                            inputFilterSensitiveLog: A._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: A._outputFilterSensitiveLog,
                            smithyContext: A._smithyContext,
                            additionalContext: A._additionalContext
                        })
                    }
                }
            }
        },
        Op9 = "***SensitiveInformation***",
        Tp9 = w8((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = w8(async function(F, I, Y) {
                        let W = new Z(F);
                        if (typeof I === "function") this.send(W, I);
                        else if (typeof Y === "function") {
                            if (typeof I !== "object") throw new Error(`Expected http options but got ${typeof I}`);
                            this.send(W, I || {}, Y)
                        } else return this.send(W, I)
                    }, "methodImpl"),
                    G = (Q[0].toLowerCase() + Q.slice(1)).replace(/Command$/, "");
                B.prototype[G] = D
            }
        }, "createAggregatedClient"),
        Pp9 = class A extends Error {
            static {
                w8(this, "ServiceException")
            }
            constructor(B) {
                super(B.message);
                Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = B.name, this.$fault = B.$fault, this.$metadata = B.$metadata
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
            }
            static[Symbol.hasInstance](B) {
                if (!B) return !1;
                let Q = B;
                if (this === A) return A.isInstance(B);
                if (A.isInstance(B)) {
                    if (Q.name && this.name) return this.prototype.isPrototypeOf(B) || Q.name === this.name;
                    return this.prototype.isPrototypeOf(B)
                }
                return !1
            }
        },
        l9A = w8((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        p9A = w8(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = jp9(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw l9A(F, B)
        }, "throwDefaultError"),
        Sp9 = w8((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                p9A({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        jp9 = w8((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        yp9 = w8((A) => {
            switch (A) {
                case "standard":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "in-region":
                    return {
                        retryMode: "standard", connectionTimeout: 1100
                    };
                case "cross-region":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "mobile":
                    return {
                        retryMode: "standard", connectionTimeout: 30000
                    };
                default:
                    return {}
            }
        }, "loadConfigsForDefaultMode"),
        m9A = !1,
        kp9 = w8((A) => {
            if (A && !m9A && parseInt(A.substring(1, A.indexOf("."))) < 16) m9A = !0
        }, "emitWarningIfUnsupportedVersion"),
        _p9 = w8((A) => {
            let B = [];
            for (let Q in La1.AlgorithmId) {
                let Z = La1.AlgorithmId[Q];
                if (A[Z] === void 0) continue;
                B.push({
                    algorithmId: () => Z,
                    checksumConstructor: () => A[Z]
                })
            }
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        xp9 = w8((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        vp9 = w8((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        bp9 = w8((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        i9A = w8((A) => {
            return Object.assign(_p9(A), vp9(A))
        }, "getDefaultExtensionConfiguration"),
        fp9 = i9A,
        hp9 = w8((A) => {
            return Object.assign(xp9(A), bp9(A))
        }, "resolveDefaultRuntimeConfig"),
        gp9 = w8((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        n9A = w8((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = n9A(A[Q]);
            return A
        }, "getValueFromTextNode"),
        up9 = w8((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        mp9 = class {
            static {
                w8(this, "NoOpLogger")
            }
            trace() {}
            debug() {}
            info() {}
            warn() {}
            error() {}
        };

    function Oa1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, lp9(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            a9A(Z, null, G, F)
        }
        return Z
    }
    w8(Oa1, "map");
    var dp9 = w8((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        cp9 = w8((A, B) => {
            let Q = {};
            for (let Z in B) a9A(Q, A, B, Z);
            return Q
        }, "take"),
        lp9 = w8((A, B, Q) => {
            return Oa1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        a9A = w8((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = pp9, Y = ip9, W = Z] = F;
                if (typeof I === "function" && I(B[W]) || typeof I !== "function" && !!I) A[Z] = Y(B[W]);
                return
            }
            let [D, G] = Q[Z];
            if (typeof G === "function") {
                let F, I = D === void 0 && (F = G()) != null,
                    Y = typeof D === "function" && !!D(void 0) || typeof D !== "function" && !!D;
                if (I) A[Z] = F;
                else if (Y) A[Z] = G()
            } else {
                let F = D === void 0 && G != null,
                    I = typeof D === "function" && !!D(G) || typeof D !== "function" && !!D;
                if (F || I) A[Z] = G
            }
        }, "applyInstruction"),
        pp9 = w8((A) => A != null, "nonNullish"),
        ip9 = w8((A) => A, "pass"),
        np9 = w8((A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        }, "serializeFloat"),
        ap9 = w8((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        Ma1 = w8((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(Ma1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = Ma1(A[Q])
                }
                return B
            }
            return A
        }, "_json");
    Np9(Ra1, K6(), Ta1.exports)
});
var OC1 = E((ep9) => {
    var sp9 = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040",
        s9A = "[:A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][" + sp9 + "]*",
        rp9 = new RegExp("^" + s9A + "$"),
        op9 = function(A, B) {
            let Q = [],
                Z = B.exec(A);
            while (Z) {
                let D = [];
                D.startIndex = B.lastIndex - Z[0].length;
                let G = Z.length;
                for (let F = 0; F < G; F++) D.push(Z[F]);
                Q.push(D), Z = B.exec(A)
            }
            return Q
        },
        tp9 = function(A) {
            let B = rp9.exec(A);
            return !(B === null || typeof B === "undefined")
        };
    ep9.isExist = function(A) {
        return typeof A !== "undefined"
    };
    ep9.isEmptyObject = function(A) {
        return Object.keys(A).length === 0
    };
    ep9.merge = function(A, B, Q) {
        if (B) {
            let Z = Object.keys(B),
                D = Z.length;
            for (let G = 0; G < D; G++)
                if (Q === "strict") A[Z[G]] = [B[Z[G]]];
                else A[Z[G]] = B[Z[G]]
        }
    };
    ep9.getValue = function(A) {
        if (ep9.isExist(A)) return A;
        else return ""
    };
    ep9.isName = tp9;
    ep9.getAllMatches = op9;
    ep9.nameRegexp = s9A
});
var Sa1 = E((Hi9) => {
    var Pa1 = OC1(),
        Fi9 = {
            allowBooleanAttributes: !1,
            unpairedTags: []
        };
    Hi9.validate = function(A, B) {
        B = Object.assign({}, Fi9, B);
        let Q = [],
            Z = !1,
            D = !1;
        if (A[0] === "\uFEFF") A = A.substr(1);
        for (let G = 0; G < A.length; G++)
            if (A[G] === "<" && A[G + 1] === "?") {
                if (G += 2, G = t9A(A, G), G.err) return G
            } else if (A[G] === "<") {
            let F = G;
            if (G++, A[G] === "!") {
                G = e9A(A, G);
                continue
            } else {
                let I = !1;
                if (A[G] === "/") I = !0, G++;
                let Y = "";
                for (; G < A.length && A[G] !== ">" && A[G] !== " " && A[G] !== "\t" && A[G] !== `
` && A[G] !== "\r"; G++) Y += A[G];
                if (Y = Y.trim(), Y[Y.length - 1] === "/") Y = Y.substring(0, Y.length - 1), G--;
                if (!Ci9(Y)) {
                    let X;
                    if (Y.trim().length === 0) X = "Invalid space after '<'.";
                    else X = "Tag '" + Y + "' is an invalid name.";
                    return nD("InvalidTag", X, mJ(A, G))
                }
                let W = Wi9(A, G);
                if (W === !1) return nD("InvalidAttr", "Attributes for '" + Y + "' have open quote.", mJ(A, G));
                let J = W.value;
                if (G = W.index, J[J.length - 1] === "/") {
                    let X = G - J.length;
                    J = J.substring(0, J.length - 1);
                    let V = AQA(J, B);
                    if (V === !0) Z = !0;
                    else return nD(V.err.code, V.err.msg, mJ(A, X + V.err.line))
                } else if (I)
                    if (!W.tagClosed) return nD("InvalidTag", "Closing tag '" + Y + "' doesn't have proper closing.", mJ(A, G));
                    else if (J.trim().length > 0) return nD("InvalidTag", "Closing tag '" + Y + "' can't have attributes or invalid starting.", mJ(A, F));
                else if (Q.length === 0) return nD("InvalidTag", "Closing tag '" + Y + "' has not been opened.", mJ(A, F));
                else {
                    let X = Q.pop();
                    if (Y !== X.tagName) {
                        let V = mJ(A, X.tagStartPos);
                        return nD("InvalidTag", "Expected closing tag '" + X.tagName + "' (opened in line " + V.line + ", col " + V.col + ") instead of closing tag '" + Y + "'.", mJ(A, F))
                    }
                    if (Q.length == 0) D = !0
                } else {
                    let X = AQA(J, B);
                    if (X !== !0) return nD(X.err.code, X.err.msg, mJ(A, G - J.length + X.err.line));
                    if (D === !0) return nD("InvalidXml", "Multiple possible root nodes found.", mJ(A, G));
                    else if (B.unpairedTags.indexOf(Y) !== -1);
                    else Q.push({
                        tagName: Y,
                        tagStartPos: F
                    });
                    Z = !0
                }
                for (G++; G < A.length; G++)
                    if (A[G] === "<")
                        if (A[G + 1] === "!") {
                            G++, G = e9A(A, G);
                            continue
                        } else if (A[G + 1] === "?") {
                    if (G = t9A(A, ++G), G.err) return G
                } else break;
                else if (A[G] === "&") {
                    let X = Vi9(A, G);
                    if (X == -1) return nD("InvalidChar", "char '&' is not expected.", mJ(A, G));
                    G = X
                } else if (D === !0 && !o9A(A[G])) return nD("InvalidXml", "Extra text at the end", mJ(A, G));
                if (A[G] === "<") G--
            }
        } else {
            if (o9A(A[G])) continue;
            return nD("InvalidChar", "char '" + A[G] + "' is not expected.", mJ(A, G))
        }
        if (!Z) return nD("InvalidXml", "Start tag expected.", 1);
        else if (Q.length == 1) return nD("InvalidTag", "Unclosed tag '" + Q[0].tagName + "'.", mJ(A, Q[0].tagStartPos));
        else if (Q.length > 0) return nD("InvalidXml", "Invalid '" + JSON.stringify(Q.map((G) => G.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", {
            line: 1,
            col: 1
        });
        return !0
    };

    function o9A(A) {
        return A === " " || A === "\t" || A === `
` || A === "\r"
    }

    function t9A(A, B) {
        let Q = B;
        for (; B < A.length; B++)
            if (A[B] == "?" || A[B] == " ") {
                let Z = A.substr(Q, B - Q);
                if (B > 5 && Z === "xml") return nD("InvalidXml", "XML declaration allowed only at the start of the document.", mJ(A, B));
                else if (A[B] == "?" && A[B + 1] == ">") {
                    B++;
                    break
                } else continue
            } return B
    }

    function e9A(A, B) {
        if (A.length > B + 5 && A[B + 1] === "-" && A[B + 2] === "-") {
            for (B += 3; B < A.length; B++)
                if (A[B] === "-" && A[B + 1] === "-" && A[B + 2] === ">") {
                    B += 2;
                    break
                }
        } else if (A.length > B + 8 && A[B + 1] === "D" && A[B + 2] === "O" && A[B + 3] === "C" && A[B + 4] === "T" && A[B + 5] === "Y" && A[B + 6] === "P" && A[B + 7] === "E") {
            let Q = 1;
            for (B += 8; B < A.length; B++)
                if (A[B] === "<") Q++;
                else if (A[B] === ">") {
                if (Q--, Q === 0) break
            }
        } else if (A.length > B + 9 && A[B + 1] === "[" && A[B + 2] === "C" && A[B + 3] === "D" && A[B + 4] === "A" && A[B + 5] === "T" && A[B + 6] === "A" && A[B + 7] === "[") {
            for (B += 8; B < A.length; B++)
                if (A[B] === "]" && A[B + 1] === "]" && A[B + 2] === ">") {
                    B += 2;
                    break
                }
        }
        return B
    }
    var Ii9 = '"',
        Yi9 = "'";

    function Wi9(A, B) {
        let Q = "",
            Z = "",
            D = !1;
        for (; B < A.length; B++) {
            if (A[B] === Ii9 || A[B] === Yi9)
                if (Z === "") Z = A[B];
                else if (Z !== A[B]);
            else Z = "";
            else if (A[B] === ">") {
                if (Z === "") {
                    D = !0;
                    break
                }
            }
            Q += A[B]
        }
        if (Z !== "") return !1;
        return {
            value: Q,
            index: B,
            tagClosed: D
        }
    }
    var Ji9 = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");

    function AQA(A, B) {
        let Q = Pa1.getAllMatches(A, Ji9),
            Z = {};
        for (let D = 0; D < Q.length; D++) {
            if (Q[D][1].length === 0) return nD("InvalidAttr", "Attribute '" + Q[D][2] + "' has no space in starting.", H91(Q[D]));
            else if (Q[D][3] !== void 0 && Q[D][4] === void 0) return nD("InvalidAttr", "Attribute '" + Q[D][2] + "' is without value.", H91(Q[D]));
            else if (Q[D][3] === void 0 && !B.allowBooleanAttributes) return nD("InvalidAttr", "boolean attribute '" + Q[D][2] + "' is not allowed.", H91(Q[D]));
            let G = Q[D][2];
            if (!Ki9(G)) return nD("InvalidAttr", "Attribute '" + G + "' is an invalid name.", H91(Q[D]));
            if (!Z.hasOwnProperty(G)) Z[G] = 1;
            else return nD("InvalidAttr", "Attribute '" + G + "' is repeated.", H91(Q[D]))
        }
        return !0
    }

    function Xi9(A, B) {
        let Q = /\d/;
        if (A[B] === "x") B++, Q = /[\da-fA-F]/;
        for (; B < A.length; B++) {
            if (A[B] === ";") return B;
            if (!A[B].match(Q)) break
        }
        return -1
    }

    function Vi9(A, B) {
        if (B++, A[B] === ";") return -1;
        if (A[B] === "#") return B++, Xi9(A, B);
        let Q = 0;
        for (; B < A.length; B++, Q++) {
            if (A[B].match(/\w/) && Q < 20) continue;
            if (A[B] === ";") break;
            return -1
        }
        return B
    }

    function nD(A, B, Q) {
        return {
            err: {
                code: A,
                msg: B,
                line: Q.line || Q,
                col: Q.col
            }
        }
    }

    function Ki9(A) {
        return Pa1.isName(A)
    }

    function Ci9(A) {
        return Pa1.isName(A)
    }

    function mJ(A, B) {
        let Q = A.substring(0, B).split(/\r?\n/);
        return {
            line: Q.length,
            col: Q[Q.length - 1].length + 1
        }
    }

    function H91(A) {
        return A.startIndex + A[1].length
    }
});
var QQA = E((Ui9) => {
    var BQA = {
            preserveOrder: !1,
            attributeNamePrefix: "@_",
            attributesGroupName: !1,
            textNodeName: "#text",
            ignoreAttributes: !0,
            removeNSPrefix: !1,
            allowBooleanAttributes: !1,
            parseTagValue: !0,
            parseAttributeValue: !1,
            trimValues: !0,
            cdataPropName: !1,
            numberParseOptions: {
                hex: !0,
                leadingZeros: !0,
                eNotation: !0
            },
            tagValueProcessor: function(A, B) {
                return B
            },
            attributeValueProcessor: function(A, B) {
                return B
            },
            stopNodes: [],
            alwaysCreateTextNode: !1,
            isArray: () => !1,
            commentPropName: !1,
            unpairedTags: [],
            processEntities: !0,
            htmlEntities: !1,
            ignoreDeclaration: !1,
            ignorePiTags: !1,
            transformTagName: !1,
            transformAttributeName: !1,
            updateTag: function(A, B, Q) {
                return A
            }
        },
        Ei9 = function(A) {
            return Object.assign({}, BQA, A)
        };
    Ui9.buildOptions = Ei9;
    Ui9.defaultOptions = BQA
});
var GQA = E((ne8, DQA) => {
    class ZQA {
        constructor(A) {
            this.tagname = A, this.child = [], this[":@"] = {}
        }
        add(A, B) {
            if (A === "__proto__") A = "#__proto__";
            this.child.push({
                [A]: B
            })
        }
        addChild(A) {
            if (A.tagname === "__proto__") A.tagname = "#__proto__";
            if (A[":@"] && Object.keys(A[":@"]).length > 0) this.child.push({
                [A.tagname]: A.child,
                [":@"]: A[":@"]
            });
            else this.child.push({
                [A.tagname]: A.child
            })
        }
    }
    DQA.exports = ZQA
});
var IQA = E((ae8, FQA) => {
    var qi9 = OC1();

    function Ni9(A, B) {
        let Q = {};
        if (A[B + 3] === "O" && A[B + 4] === "C" && A[B + 5] === "T" && A[B + 6] === "Y" && A[B + 7] === "P" && A[B + 8] === "E") {
            B = B + 9;
            let Z = 1,
                D = !1,
                G = !1,
                F = "";
            for (; B < A.length; B++)
                if (A[B] === "<" && !G) {
                    if (D && Ri9(A, B)) {
                        if (B += 7, [entityName, val, B] = Li9(A, B + 1), val.indexOf("&") === -1) Q[Si9(entityName)] = {
                            regx: RegExp(`&${entityName};`, "g"),
                            val
                        }
                    } else if (D && Oi9(A, B)) B += 8;
                    else if (D && Ti9(A, B)) B += 8;
                    else if (D && Pi9(A, B)) B += 9;
                    else if (Mi9) G = !0;
                    else throw new Error("Invalid DOCTYPE");
                    Z++, F = ""
                } else if (A[B] === ">") {
                if (G) {
                    if (A[B - 1] === "-" && A[B - 2] === "-") G = !1, Z--
                } else Z--;
                if (Z === 0) break
            } else if (A[B] === "[") D = !0;
            else F += A[B];
            if (Z !== 0) throw new Error("Unclosed DOCTYPE")
        } else throw new Error("Invalid Tag instead of DOCTYPE");
        return {
            entities: Q,
            i: B
        }
    }

    function Li9(A, B) {
        let Q = "";
        for (; B < A.length && (A[B] !== "'" && A[B] !== '"'); B++) Q += A[B];
        if (Q = Q.trim(), Q.indexOf(" ") !== -1) throw new Error("External entites are not supported");
        let Z = A[B++],
            D = "";
        for (; B < A.length && A[B] !== Z; B++) D += A[B];
        return [Q, D, B]
    }

    function Mi9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "-" && A[B + 3] === "-") return !0;
        return !1
    }

    function Ri9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "E" && A[B + 3] === "N" && A[B + 4] === "T" && A[B + 5] === "I" && A[B + 6] === "T" && A[B + 7] === "Y") return !0;
        return !1
    }

    function Oi9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "E" && A[B + 3] === "L" && A[B + 4] === "E" && A[B + 5] === "M" && A[B + 6] === "E" && A[B + 7] === "N" && A[B + 8] === "T") return !0;
        return !1
    }

    function Ti9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "A" && A[B + 3] === "T" && A[B + 4] === "T" && A[B + 5] === "L" && A[B + 6] === "I" && A[B + 7] === "S" && A[B + 8] === "T") return !0;
        return !1
    }

    function Pi9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "N" && A[B + 3] === "O" && A[B + 4] === "T" && A[B + 5] === "A" && A[B + 6] === "T" && A[B + 7] === "I" && A[B + 8] === "O" && A[B + 9] === "N") return !0;
        return !1
    }

    function Si9(A) {
        if (qi9.isName(A)) return A;
        else throw new Error(`Invalid entity name ${A}`)
    }
    FQA.exports = Ni9
});
var WQA = E((se8, YQA) => {
    var ji9 = /^[-+]?0x[a-fA-F0-9]+$/,
        yi9 = /^([\-\+])?(0*)(\.[0-9]+([eE]\-?[0-9]+)?|[0-9]+(\.[0-9]+([eE]\-?[0-9]+)?)?)$/;
    if (!Number.parseInt && window.parseInt) Number.parseInt = window.parseInt;
    if (!Number.parseFloat && window.parseFloat) Number.parseFloat = window.parseFloat;
    var ki9 = {
        hex: !0,
        leadingZeros: !0,
        decimalPoint: ".",
        eNotation: !0
    };

    function _i9(A, B = {}) {
        if (B = Object.assign({}, ki9, B), !A || typeof A !== "string") return A;
        let Q = A.trim();
        if (B.skipLike !== void 0 && B.skipLike.test(Q)) return A;
        else if (B.hex && ji9.test(Q)) return Number.parseInt(Q, 16);
        else {
            let Z = yi9.exec(Q);
            if (Z) {
                let D = Z[1],
                    G = Z[2],
                    F = xi9(Z[3]),
                    I = Z[4] || Z[6];
                if (!B.leadingZeros && G.length > 0 && D && Q[2] !== ".") return A;
                else if (!B.leadingZeros && G.length > 0 && !D && Q[1] !== ".") return A;
                else {
                    let Y = Number(Q),
                        W = "" + Y;
                    if (W.search(/[eE]/) !== -1)
                        if (B.eNotation) return Y;
                        else return A;
                    else if (I)
                        if (B.eNotation) return Y;
                        else return A;
                    else if (Q.indexOf(".") !== -1)
                        if (W === "0" && F === "") return Y;
                        else if (W === F) return Y;
                    else if (D && W === "-" + F) return Y;
                    else return A;
                    if (G)
                        if (F === W) return Y;
                        else if (D + F === W) return Y;
                    else return A;
                    if (Q === W) return Y;
                    else if (Q === D + W) return Y;
                    return A
                }
            } else return A
        }
    }

    function xi9(A) {
        if (A && A.indexOf(".") !== -1) {
            if (A = A.replace(/0+$/, ""), A === ".") A = "0";
            else if (A[0] === ".") A = "0" + A;
            else if (A[A.length - 1] === ".") A = A.substr(0, A.length - 1);
            return A
        }
        return A
    }
    YQA.exports = _i9
});
var KQA = E((re8, VQA) => {
    var JQA = OC1(),
        z91 = GQA(),
        vi9 = IQA(),
        bi9 = WQA();
    class XQA {
        constructor(A) {
            this.options = A, this.currentNode = null, this.tagsNodeStack = [], this.docTypeEntities = {}, this.lastEntities = {
                apos: {
                    regex: /&(apos|#39|#x27);/g,
                    val: "'"
                },
                gt: {
                    regex: /&(gt|#62|#x3E);/g,
                    val: ">"
                },
                lt: {
                    regex: /&(lt|#60|#x3C);/g,
                    val: "<"
                },
                quot: {
                    regex: /&(quot|#34|#x22);/g,
                    val: '"'
                }
            }, this.ampEntity = {
                regex: /&(amp|#38|#x26);/g,
                val: "&"
            }, this.htmlEntities = {
                space: {
                    regex: /&(nbsp|#160);/g,
                    val: " "
                },
                cent: {
                    regex: /&(cent|#162);/g,
                    val: "¢"
                },
                pound: {
                    regex: /&(pound|#163);/g,
                    val: "£"
                },
                yen: {
                    regex: /&(yen|#165);/g,
                    val: "¥"
                },
                euro: {
                    regex: /&(euro|#8364);/g,
                    val: "€"
                },
                copyright: {
                    regex: /&(copy|#169);/g,
                    val: "©"
                },
                reg: {
                    regex: /&(reg|#174);/g,
                    val: "®"
                },
                inr: {
                    regex: /&(inr|#8377);/g,
                    val: "₹"
                },
                num_dec: {
                    regex: /&#([0-9]{1,7});/g,
                    val: (B, Q) => String.fromCharCode(Number.parseInt(Q, 10))
                },
                num_hex: {
                    regex: /&#x([0-9a-fA-F]{1,6});/g,
                    val: (B, Q) => String.fromCharCode(Number.parseInt(Q, 16))
                }
            }, this.addExternalEntities = fi9, this.parseXml = di9, this.parseTextData = hi9, this.resolveNameSpace = gi9, this.buildAttributesMap = mi9, this.isItStopNode = ii9, this.replaceEntitiesValue = li9, this.readStopNodeData = ai9, this.saveTextToParentTag = pi9, this.addChild = ci9
        }
    }

    function fi9(A) {
        let B = Object.keys(A);
        for (let Q = 0; Q < B.length; Q++) {
            let Z = B[Q];
            this.lastEntities[Z] = {
                regex: new RegExp("&" + Z + ";", "g"),
                val: A[Z]
            }
        }
    }

    function hi9(A, B, Q, Z, D, G, F) {
        if (A !== void 0) {
            if (this.options.trimValues && !Z) A = A.trim();
            if (A.length > 0) {
                if (!F) A = this.replaceEntitiesValue(A);
                let I = this.options.tagValueProcessor(B, A, Q, D, G);
                if (I === null || I === void 0) return A;
                else if (typeof I !== typeof A || I !== A) return I;
                else if (this.options.trimValues) return ya1(A, this.options.parseTagValue, this.options.numberParseOptions);
                else if (A.trim() === A) return ya1(A, this.options.parseTagValue, this.options.numberParseOptions);
                else return A
            }
        }
    }

    function gi9(A) {
        if (this.options.removeNSPrefix) {
            let B = A.split(":"),
                Q = A.charAt(0) === "/" ? "/" : "";
            if (B[0] === "xmlns") return "";
            if (B.length === 2) A = Q + B[1]
        }
        return A
    }
    var ui9 = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");

    function mi9(A, B, Q) {
        if (!this.options.ignoreAttributes && typeof A === "string") {
            let Z = JQA.getAllMatches(A, ui9),
                D = Z.length,
                G = {};
            for (let F = 0; F < D; F++) {
                let I = this.resolveNameSpace(Z[F][1]),
                    Y = Z[F][4],
                    W = this.options.attributeNamePrefix + I;
                if (I.length) {
                    if (this.options.transformAttributeName) W = this.options.transformAttributeName(W);
                    if (W === "__proto__") W = "#__proto__";
                    if (Y !== void 0) {
                        if (this.options.trimValues) Y = Y.trim();
                        Y = this.replaceEntitiesValue(Y);
                        let J = this.options.attributeValueProcessor(I, Y, B);
                        if (J === null || J === void 0) G[W] = Y;
                        else if (typeof J !== typeof Y || J !== Y) G[W] = J;
                        else G[W] = ya1(Y, this.options.parseAttributeValue, this.options.numberParseOptions)
                    } else if (this.options.allowBooleanAttributes) G[W] = !0
                }
            }
            if (!Object.keys(G).length) return;
            if (this.options.attributesGroupName) {
                let F = {};
                return F[this.options.attributesGroupName] = G, F
            }
            return G
        }
    }
    var di9 = function(A) {
        A = A.replace(/\r\n?/g, `
`);
        let B = new z91("!xml"),
            Q = B,
            Z = "",
            D = "";
        for (let G = 0; G < A.length; G++)
            if (A[G] === "<")
                if (A[G + 1] === "/") {
                    let I = qh(A, ">", G, "Closing Tag is not closed."),
                        Y = A.substring(G + 2, I).trim();
                    if (this.options.removeNSPrefix) {
                        let X = Y.indexOf(":");
                        if (X !== -1) Y = Y.substr(X + 1)
                    }
                    if (this.options.transformTagName) Y = this.options.transformTagName(Y);
                    if (Q) Z = this.saveTextToParentTag(Z, Q, D);
                    let W = D.substring(D.lastIndexOf(".") + 1);
                    if (Y && this.options.unpairedTags.indexOf(Y) !== -1) throw new Error(`Unpaired tag can not be used as closing tag: </${Y}>`);
                    let J = 0;
                    if (W && this.options.unpairedTags.indexOf(W) !== -1) J = D.lastIndexOf(".", D.lastIndexOf(".") - 1), this.tagsNodeStack.pop();
                    else J = D.lastIndexOf(".");
                    D = D.substring(0, J), Q = this.tagsNodeStack.pop(), Z = "", G = I
                } else if (A[G + 1] === "?") {
            let I = ja1(A, G, !1, "?>");
            if (!I) throw new Error("Pi Tag is not closed.");
            if (Z = this.saveTextToParentTag(Z, Q, D), this.options.ignoreDeclaration && I.tagName === "?xml" || this.options.ignorePiTags);
            else {
                let Y = new z91(I.tagName);
                if (Y.add(this.options.textNodeName, ""), I.tagName !== I.tagExp && I.attrExpPresent) Y[":@"] = this.buildAttributesMap(I.tagExp, D, I.tagName);
                this.addChild(Q, Y, D)
            }
            G = I.closeIndex + 1
        } else if (A.substr(G + 1, 3) === "!--") {
            let I = qh(A, "-->", G + 4, "Comment is not closed.");
            if (this.options.commentPropName) {
                let Y = A.substring(G + 4, I - 2);
                Z = this.saveTextToParentTag(Z, Q, D), Q.add(this.options.commentPropName, [{
                    [this.options.textNodeName]: Y
                }])
            }
            G = I
        } else if (A.substr(G + 1, 2) === "!D") {
            let I = vi9(A, G);
            this.docTypeEntities = I.entities, G = I.i
        } else if (A.substr(G + 1, 2) === "![") {
            let I = qh(A, "]]>", G, "CDATA is not closed.") - 2,
                Y = A.substring(G + 9, I);
            Z = this.saveTextToParentTag(Z, Q, D);
            let W = this.parseTextData(Y, Q.tagname, D, !0, !1, !0, !0);
            if (W == null) W = "";
            if (this.options.cdataPropName) Q.add(this.options.cdataPropName, [{
                [this.options.textNodeName]: Y
            }]);
            else Q.add(this.options.textNodeName, W);
            G = I + 2
        } else {
            let I = ja1(A, G, this.options.removeNSPrefix),
                Y = I.tagName,
                W = I.rawTagName,
                J = I.tagExp,
                X = I.attrExpPresent,
                V = I.closeIndex;
            if (this.options.transformTagName) Y = this.options.transformTagName(Y);
            if (Q && Z) {
                if (Q.tagname !== "!xml") Z = this.saveTextToParentTag(Z, Q, D, !1)
            }
            let K = Q;
            if (K && this.options.unpairedTags.indexOf(K.tagname) !== -1) Q = this.tagsNodeStack.pop(), D = D.substring(0, D.lastIndexOf("."));
            if (Y !== B.tagname) D += D ? "." + Y : Y;
            if (this.isItStopNode(this.options.stopNodes, D, Y)) {
                let C = "";
                if (J.length > 0 && J.lastIndexOf("/") === J.length - 1) {
                    if (Y[Y.length - 1] === "/") Y = Y.substr(0, Y.length - 1), D = D.substr(0, D.length - 1), J = Y;
                    else J = J.substr(0, J.length - 1);
                    G = I.closeIndex
                } else if (this.options.unpairedTags.indexOf(Y) !== -1) G = I.closeIndex;
                else {
                    let z = this.readStopNodeData(A, W, V + 1);
                    if (!z) throw new Error(`Unexpected end of ${W}`);
                    G = z.i, C = z.tagContent
                }
                let H = new z91(Y);
                if (Y !== J && X) H[":@"] = this.buildAttributesMap(J, D, Y);
                if (C) C = this.parseTextData(C, Y, D, !0, X, !0, !0);
                D = D.substr(0, D.lastIndexOf(".")), H.add(this.options.textNodeName, C), this.addChild(Q, H, D)
            } else {
                if (J.length > 0 && J.lastIndexOf("/") === J.length - 1) {
                    if (Y[Y.length - 1] === "/") Y = Y.substr(0, Y.length - 1), D = D.substr(0, D.length - 1), J = Y;
                    else J = J.substr(0, J.length - 1);
                    if (this.options.transformTagName) Y = this.options.transformTagName(Y);
                    let C = new z91(Y);
                    if (Y !== J && X) C[":@"] = this.buildAttributesMap(J, D, Y);
                    this.addChild(Q, C, D), D = D.substr(0, D.lastIndexOf("."))
                } else {
                    let C = new z91(Y);
                    if (this.tagsNodeStack.push(Q), Y !== J && X) C[":@"] = this.buildAttributesMap(J, D, Y);
                    this.addChild(Q, C, D), Q = C
                }
                Z = "", G = V
            }
        } else Z += A[G];
        return B.child
    };

    function ci9(A, B, Q) {
        let Z = this.options.updateTag(B.tagname, Q, B[":@"]);
        if (Z === !1);
        else if (typeof Z === "string") B.tagname = Z, A.addChild(B);
        else A.addChild(B)
    }
    var li9 = function(A) {
        if (this.options.processEntities) {
            for (let B in this.docTypeEntities) {
                let Q = this.docTypeEntities[B];
                A = A.replace(Q.regx, Q.val)
            }
            for (let B in this.lastEntities) {
                let Q = this.lastEntities[B];
                A = A.replace(Q.regex, Q.val)
            }
            if (this.options.htmlEntities)
                for (let B in this.htmlEntities) {
                    let Q = this.htmlEntities[B];
                    A = A.replace(Q.regex, Q.val)
                }
            A = A.replace(this.ampEntity.regex, this.ampEntity.val)
        }
        return A
    };

    function pi9(A, B, Q, Z) {
        if (A) {
            if (Z === void 0) Z = Object.keys(B.child).length === 0;
            if (A = this.parseTextData(A, B.tagname, Q, !1, B[":@"] ? Object.keys(B[":@"]).length !== 0 : !1, Z), A !== void 0 && A !== "") B.add(this.options.textNodeName, A);
            A = ""
        }
        return A
    }

    function ii9(A, B, Q) {
        let Z = "*." + Q;
        for (let D in A) {
            let G = A[D];
            if (Z === G || B === G) return !0
        }
        return !1
    }

    function ni9(A, B, Q = ">") {
        let Z, D = "";
        for (let G = B; G < A.length; G++) {
            let F = A[G];
            if (Z) {
                if (F === Z) Z = ""
            } else if (F === '"' || F === "'") Z = F;
            else if (F === Q[0])
                if (Q[1]) {
                    if (A[G + 1] === Q[1]) return {
                        data: D,
                        index: G
                    }
                } else return {
                    data: D,
                    index: G
                };
            else if (F === "\t") F = " ";
            D += F
        }
    }

    function qh(A, B, Q, Z) {
        let D = A.indexOf(B, Q);
        if (D === -1) throw new Error(Z);
        else return D + B.length - 1
    }

    function ja1(A, B, Q, Z = ">") {
        let D = ni9(A, B + 1, Z);
        if (!D) return;
        let {
            data: G,
            index: F
        } = D, I = G.search(/\s/), Y = G, W = !0;
        if (I !== -1) Y = G.substring(0, I), G = G.substring(I + 1).trimStart();
        let J = Y;
        if (Q) {
            let X = Y.indexOf(":");
            if (X !== -1) Y = Y.substr(X + 1), W = Y !== D.data.substr(X + 1)
        }
        return {
            tagName: Y,
            tagExp: G,
            closeIndex: F,
            attrExpPresent: W,
            rawTagName: J
        }
    }

    function ai9(A, B, Q) {
        let Z = Q,
            D = 1;
        for (; Q < A.length; Q++)
            if (A[Q] === "<")
                if (A[Q + 1] === "/") {
                    let G = qh(A, ">", Q, `${B} is not closed`);
                    if (A.substring(Q + 2, G).trim() === B) {
                        if (D--, D === 0) return {
                            tagContent: A.substring(Z, Q),
                            i: G
                        }
                    }
                    Q = G
                } else if (A[Q + 1] === "?") Q = qh(A, "?>", Q + 1, "StopNode is not closed.");
        else if (A.substr(Q + 1, 3) === "!--") Q = qh(A, "-->", Q + 3, "StopNode is not closed.");
        else if (A.substr(Q + 1, 2) === "![") Q = qh(A, "]]>", Q, "StopNode is not closed.") - 2;
        else {
            let G = ja1(A, Q, ">");
            if (G) {
                if ((G && G.tagName) === B && G.tagExp[G.tagExp.length - 1] !== "/") D++;
                Q = G.closeIndex
            }
        }
    }

    function ya1(A, B, Q) {
        if (B && typeof A === "string") {
            let Z = A.trim();
            if (Z === "true") return !0;
            else if (Z === "false") return !1;
            else return bi9(A, Q)
        } else if (JQA.isExist(A)) return A;
        else return ""
    }
    VQA.exports = XQA
});
var HQA = E((ei9) => {
    function si9(A, B) {
        return CQA(A, B)
    }

    function CQA(A, B, Q) {
        let Z, D = {};
        for (let G = 0; G < A.length; G++) {
            let F = A[G],
                I = ri9(F),
                Y = "";
            if (Q === void 0) Y = I;
            else Y = Q + "." + I;
            if (I === B.textNodeName)
                if (Z === void 0) Z = F[I];
                else Z += "" + F[I];
            else if (I === void 0) continue;
            else if (F[I]) {
                let W = CQA(F[I], B, Y),
                    J = ti9(W, B);
                if (F[":@"]) oi9(W, F[":@"], Y, B);
                else if (Object.keys(W).length === 1 && W[B.textNodeName] !== void 0 && !B.alwaysCreateTextNode) W = W[B.textNodeName];
                else if (Object.keys(W).length === 0)
                    if (B.alwaysCreateTextNode) W[B.textNodeName] = "";
                    else W = "";
                if (D[I] !== void 0 && D.hasOwnProperty(I)) {
                    if (!Array.isArray(D[I])) D[I] = [D[I]];
                    D[I].push(W)
                } else if (B.isArray(I, Y, J)) D[I] = [W];
                else D[I] = W
            }
        }
        if (typeof Z === "string") {
            if (Z.length > 0) D[B.textNodeName] = Z
        } else if (Z !== void 0) D[B.textNodeName] = Z;
        return D
    }

    function ri9(A) {
        let B = Object.keys(A);
        for (let Q = 0; Q < B.length; Q++) {
            let Z = B[Q];
            if (Z !== ":@") return Z
        }
    }

    function oi9(A, B, Q, Z) {
        if (B) {
            let D = Object.keys(B),
                G = D.length;
            for (let F = 0; F < G; F++) {
                let I = D[F];
                if (Z.isArray(I, Q + "." + I, !0, !0)) A[I] = [B[I]];
                else A[I] = B[I]
            }
        }
    }

    function ti9(A, B) {
        let {
            textNodeName: Q
        } = B, Z = Object.keys(A).length;
        if (Z === 0) return !0;
        if (Z === 1 && (A[Q] || typeof A[Q] === "boolean" || A[Q] === 0)) return !0;
        return !1
    }
    ei9.prettify = si9
});
var UQA = E((te8, EQA) => {
    var {
        buildOptions: Bn9
    } = QQA(), Qn9 = KQA(), {
        prettify: Zn9
    } = HQA(), Dn9 = Sa1();
    class zQA {
        constructor(A) {
            this.externalEntities = {}, this.options = Bn9(A)
        }
        parse(A, B) {
            if (typeof A === "string");
            else if (A.toString) A = A.toString();
            else throw new Error("XML data is accepted in String or Bytes[] form.");
            if (B) {
                if (B === !0) B = {};
                let D = Dn9.validate(A, B);
                if (D !== !0) throw Error(`${D.err.msg}:${D.err.line}:${D.err.col}`)
            }
            let Q = new Qn9(this.options);
            Q.addExternalEntities(this.externalEntities);
            let Z = Q.parseXml(A);
            if (this.options.preserveOrder || Z === void 0) return Z;
            else return Zn9(Z, this.options)
        }
        addEntity(A, B) {
            if (B.indexOf("&") !== -1) throw new Error("Entity value can't have '&'");
            else if (A.indexOf("&") !== -1 || A.indexOf(";") !== -1) throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
            else if (B === "&") throw new Error("An entity with value '&' is not permitted");
            else this.externalEntities[A] = B
        }
    }
    EQA.exports = zQA
});
var LQA = E((ee8, NQA) => {
    function Gn9(A, B) {
        let Q = "";
        if (B.format && B.indentBy.length > 0) Q = `
`;
        return $QA(A, B, "", Q)
    }

    function $QA(A, B, Q, Z) {
        let D = "",
            G = !1;
        for (let F = 0; F < A.length; F++) {
            let I = A[F],
                Y = Fn9(I);
            if (Y === void 0) continue;
            let W = "";
            if (Q.length === 0) W = Y;
            else W = `${Q}.${Y}`;
            if (Y === B.textNodeName) {
                let C = I[Y];
                if (!In9(W, B)) C = B.tagValueProcessor(Y, C), C = qQA(C, B);
                if (G) D += Z;
                D += C, G = !1;
                continue
            } else if (Y === B.cdataPropName) {
                if (G) D += Z;
                D += `<![CDATA[${I[Y][0][B.textNodeName]}]]>`, G = !1;
                continue
            } else if (Y === B.commentPropName) {
                D += Z + `<!--${I[Y][0][B.textNodeName]}-->`, G = !0;
                continue
            } else if (Y[0] === "?") {
                let C = wQA(I[":@"], B),
                    H = Y === "?xml" ? "" : Z,
                    z = I[Y][0][B.textNodeName];
                z = z.length !== 0 ? " " + z : "", D += H + `<${Y}${z}${C}?>`, G = !0;
                continue
            }
            let J = Z;
            if (J !== "") J += B.indentBy;
            let X = wQA(I[":@"], B),
                V = Z + `<${Y}${X}`,
                K = $QA(I[Y], B, W, J);
            if (B.unpairedTags.indexOf(Y) !== -1)
                if (B.suppressUnpairedNode) D += V + ">";
                else D += V + "/>";
            else if ((!K || K.length === 0) && B.suppressEmptyNode) D += V + "/>";
            else if (K && K.endsWith(">")) D += V + `>${K}${Z}</${Y}>`;
            else {
                if (D += V + ">", K && Z !== "" && (K.includes("/>") || K.includes("</"))) D += Z + B.indentBy + K + Z;
                else D += K;
                D += `</${Y}>`
            }
            G = !0
        }
        return D
    }

    function Fn9(A) {
        let B = Object.keys(A);
        for (let Q = 0; Q < B.length; Q++) {
            let Z = B[Q];
            if (!A.hasOwnProperty(Z)) continue;
            if (Z !== ":@") return Z
        }
    }

    function wQA(A, B) {
        let Q = "";
        if (A && !B.ignoreAttributes)
            for (let Z in A) {
                if (!A.hasOwnProperty(Z)) continue;
                let D = B.attributeValueProcessor(Z, A[Z]);
                if (D = qQA(D, B), D === !0 && B.suppressBooleanAttributes) Q += ` ${Z.substr(B.attributeNamePrefix.length)}`;
                else Q += ` ${Z.substr(B.attributeNamePrefix.length)}="${D}"`
            }
        return Q
    }

    function In9(A, B) {
        A = A.substr(0, A.length - B.textNodeName.length - 1);
        let Q = A.substr(A.lastIndexOf(".") + 1);
        for (let Z in B.stopNodes)
            if (B.stopNodes[Z] === A || B.stopNodes[Z] === "*." + Q) return !0;
        return !1
    }

    function qQA(A, B) {
        if (A && A.length > 0 && B.processEntities)
            for (let Q = 0; Q < B.entities.length; Q++) {
                let Z = B.entities[Q];
                A = A.replace(Z.regex, Z.val)
            }
        return A
    }
    NQA.exports = Gn9
});
var RQA = E((A15, MQA) => {
    var Yn9 = LQA(),
        Wn9 = {
            attributeNamePrefix: "@_",
            attributesGroupName: !1,
            textNodeName: "#text",
            ignoreAttributes: !0,
            cdataPropName: !1,
            format: !1,
            indentBy: "  ",
            suppressEmptyNode: !1,
            suppressUnpairedNode: !0,
            suppressBooleanAttributes: !0,
            tagValueProcessor: function(A, B) {
                return B
            },
            attributeValueProcessor: function(A, B) {
                return B
            },
            preserveOrder: !1,
            commentPropName: !1,
            unpairedTags: [],
            entities: [{
                regex: new RegExp("&", "g"),
                val: "&amp;"
            }, {
                regex: new RegExp(">", "g"),
                val: "&gt;"
            }, {
                regex: new RegExp("<", "g"),
                val: "&lt;"
            }, {
                regex: new RegExp("'", "g"),
                val: "&apos;"
            }, {
                regex: new RegExp('"', "g"),
                val: "&quot;"
            }],
            processEntities: !0,
            stopNodes: [],
            oneListGroup: !1
        };

    function Ly(A) {
        if (this.options = Object.assign({}, Wn9, A), this.options.ignoreAttributes || this.options.attributesGroupName) this.isAttribute = function() {
            return !1
        };
        else this.attrPrefixLen = this.options.attributeNamePrefix.length, this.isAttribute = Vn9;
        if (this.processTextOrObjNode = Jn9, this.options.format) this.indentate = Xn9, this.tagEndChar = `>
`, this.newLine = `
`;
        else this.indentate = function() {
            return ""
        }, this.tagEndChar = ">", this.newLine = ""
    }
    Ly.prototype.build = function(A) {
        if (this.options.preserveOrder) return Yn9(A, this.options);
        else {
            if (Array.isArray(A) && this.options.arrayNodeName && this.options.arrayNodeName.length > 1) A = {
                [this.options.arrayNodeName]: A
            };
            return this.j2x(A, 0).val
        }
    };
    Ly.prototype.j2x = function(A, B) {
        let Q = "",
            Z = "";
        for (let D in A) {
            if (!Object.prototype.hasOwnProperty.call(A, D)) continue;
            if (typeof A[D] === "undefined") {
                if (this.isAttribute(D)) Z += ""
            } else if (A[D] === null)
                if (this.isAttribute(D)) Z += "";
                else if (D[0] === "?") Z += this.indentate(B) + "<" + D + "?" + this.tagEndChar;
            else Z += this.indentate(B) + "<" + D + "/" + this.tagEndChar;
            else if (A[D] instanceof Date) Z += this.buildTextValNode(A[D], D, "", B);
            else if (typeof A[D] !== "object") {
                let G = this.isAttribute(D);
                if (G) Q += this.buildAttrPairStr(G, "" + A[D]);
                else if (D === this.options.textNodeName) {
                    let F = this.options.tagValueProcessor(D, "" + A[D]);
                    Z += this.replaceEntitiesValue(F)
                } else Z += this.buildTextValNode(A[D], D, "", B)
            } else if (Array.isArray(A[D])) {
                let G = A[D].length,
                    F = "",
                    I = "";
                for (let Y = 0; Y < G; Y++) {
                    let W = A[D][Y];
                    if (typeof W === "undefined");
                    else if (W === null)
                        if (D[0] === "?") Z += this.indentate(B) + "<" + D + "?" + this.tagEndChar;
                        else Z += this.indentate(B) + "<" + D + "/" + this.tagEndChar;
                    else if (typeof W === "object")
                        if (this.options.oneListGroup) {
                            let J = this.j2x(W, B + 1);
                            if (F += J.val, this.options.attributesGroupName && W.hasOwnProperty(this.options.attributesGroupName)) I += J.attrStr
                        } else F += this.processTextOrObjNode(W, D, B);
                    else if (this.options.oneListGroup) {
                        let J = this.options.tagValueProcessor(D, W);
                        J = this.replaceEntitiesValue(J), F += J
                    } else F += this.buildTextValNode(W, D, "", B)
                }
                if (this.options.oneListGroup) F = this.buildObjectNode(F, D, I, B);
                Z += F
            } else if (this.options.attributesGroupName && D === this.options.attributesGroupName) {
                let G = Object.keys(A[D]),
                    F = G.length;
                for (let I = 0; I < F; I++) Q += this.buildAttrPairStr(G[I], "" + A[D][G[I]])
            } else Z += this.processTextOrObjNode(A[D], D, B)
        }
        return {
            attrStr: Q,
            val: Z
        }
    };
    Ly.prototype.buildAttrPairStr = function(A, B) {
        if (B = this.options.attributeValueProcessor(A, "" + B), B = this.replaceEntitiesValue(B), this.options.suppressBooleanAttributes && B === "true") return " " + A;
        else return " " + A + '="' + B + '"'
    };

    function Jn9(A, B, Q) {
        let Z = this.j2x(A, Q + 1);
        if (A[this.options.textNodeName] !== void 0 && Object.keys(A).length === 1) return this.buildTextValNode(A[this.options.textNodeName], B, Z.attrStr, Q);
        else return this.buildObjectNode(Z.val, B, Z.attrStr, Q)
    }
    Ly.prototype.buildObjectNode = function(A, B, Q, Z) {
        if (A === "")
            if (B[0] === "?") return this.indentate(Z) + "<" + B + Q + "?" + this.tagEndChar;
            else return this.indentate(Z) + "<" + B + Q + this.closeTag(B) + this.tagEndChar;
        else {
            let D = "</" + B + this.tagEndChar,
                G = "";
            if (B[0] === "?") G = "?", D = "";
            if ((Q || Q === "") && A.indexOf("<") === -1) return this.indentate(Z) + "<" + B + Q + G + ">" + A + D;
            else if (this.options.commentPropName !== !1 && B === this.options.commentPropName && G.length === 0) return this.indentate(Z) + `<!--${A}-->` + this.newLine;
            else return this.indentate(Z) + "<" + B + Q + G + this.tagEndChar + A + this.indentate(Z) + D
        }
    };
    Ly.prototype.closeTag = function(A) {
        let B = "";
        if (this.options.unpairedTags.indexOf(A) !== -1) {
            if (!this.options.suppressUnpairedNode) B = "/"
        } else if (this.options.suppressEmptyNode) B = "/";
        else B = `></${A}`;
        return B
    };
    Ly.prototype.buildTextValNode = function(A, B, Q, Z) {
        if (this.options.cdataPropName !== !1 && B === this.options.cdataPropName) return this.indentate(Z) + `<![CDATA[${A}]]>` + this.newLine;
        else if (this.options.commentPropName !== !1 && B === this.options.commentPropName) return this.indentate(Z) + `<!--${A}-->` + this.newLine;
        else if (B[0] === "?") return this.indentate(Z) + "<" + B + Q + "?" + this.tagEndChar;
        else {
            let D = this.options.tagValueProcessor(B, A);
            if (D = this.replaceEntitiesValue(D), D === "") return this.indentate(Z) + "<" + B + Q + this.closeTag(B) + this.tagEndChar;
            else return this.indentate(Z) + "<" + B + Q + ">" + D + "</" + B + this.tagEndChar
        }
    };
    Ly.prototype.replaceEntitiesValue = function(A) {
        if (A && A.length > 0 && this.options.processEntities)
            for (let B = 0; B < this.options.entities.length; B++) {
                let Q = this.options.entities[B];
                A = A.replace(Q.regex, Q.val)
            }
        return A
    };

    function Xn9(A) {
        return this.options.indentBy.repeat(A)
    }

    function Vn9(A) {
        if (A.startsWith(this.options.attributeNamePrefix) && A !== this.options.textNodeName) return A.substr(this.attrPrefixLen);
        else return !1
    }
    MQA.exports = Ly
});
var $N = E((B15, OQA) => {
    var Kn9 = Sa1(),
        Cn9 = UQA(),
        Hn9 = RQA();
    OQA.exports = {
        XMLParser: Cn9,
        XMLValidator: Kn9,
        XMLBuilder: Hn9
    }
});
var E91 = E((Q15, yQA) => {
    var {
        defineProperty: TC1,
        getOwnPropertyDescriptor: zn9,
        getOwnPropertyNames: En9
    } = Object, Un9 = Object.prototype.hasOwnProperty, PC1 = (A, B) => TC1(A, "name", {
        value: B,
        configurable: !0
    }), wn9 = (A, B) => {
        for (var Q in B) TC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, $n9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of En9(B))
                if (!Un9.call(A, D) && D !== Q) TC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = zn9(B, D)) || Z.enumerable
                })
        }
        return A
    }, qn9 = (A) => $n9(TC1({}, "__esModule", {
        value: !0
    }), A), TQA = {};
    wn9(TQA, {
        XmlNode: () => Nn9,
        XmlText: () => jQA
    });
    yQA.exports = qn9(TQA);

    function PQA(A) {
        return A.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
    }
    PC1(PQA, "escapeAttribute");

    function SQA(A) {
        return A.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#x0D;").replace(/\n/g, "&#x0A;").replace(/\u0085/g, "&#x85;").replace(/\u2028/, "&#x2028;")
    }
    PC1(SQA, "escapeElement");
    var jQA = class {
            constructor(A) {
                this.value = A
            }
            static {
                PC1(this, "XmlText")
            }
            toString() {
                return SQA("" + this.value)
            }
        },
        Nn9 = class A {
            constructor(B, Q = []) {
                this.name = B, this.children = Q
            }
            static {
                PC1(this, "XmlNode")
            }
            attributes = {};
            static of (B, Q, Z) {
                let D = new A(B);
                if (Q !== void 0) D.addChildNode(new jQA(Q));
                if (Z !== void 0) D.withName(Z);
                return D
            }
            withName(B) {
                return this.name = B, this
            }
            addAttribute(B, Q) {
                return this.attributes[B] = Q, this
            }
            addChildNode(B) {
                return this.children.push(B), this
            }
            removeAttribute(B) {
                return delete this.attributes[B], this
            }
            n(B) {
                return this.name = B, this
            }
            c(B) {
                return this.children.push(B), this
            }
            a(B, Q) {
                if (Q != null) this.attributes[B] = Q;
                return this
            }
            cc(B, Q, Z = Q) {
                if (B[Q] != null) {
                    let D = A.of(Q, B[Q]).withName(Z);
                    this.c(D)
                }
            }
            l(B, Q, Z, D) {
                if (B[Q] != null) D().map((F) => {
                    F.withName(Z), this.c(F)
                })
            }
            lc(B, Q, Z, D) {
                if (B[Q] != null) {
                    let G = D(),
                        F = new A(Z);
                    G.map((I) => {
                        F.c(I)
                    }), this.c(F)
                }
            }
            toString() {
                let B = Boolean(this.children.length),
                    Q = `<${this.name}`,
                    Z = this.attributes;
                for (let D of Object.keys(Z)) {
                    let G = Z[D];
                    if (G != null) Q += ` ${D}="${PQA(""+G)}"`
                }
                return Q += !B ? "/>" : `>${this.children.map((D)=>D.toString()).join("")}</${this.name}>`
            }
        }
});
var nQA = E((D15, iQA) => {
    var {
        defineProperty: jC1,
        getOwnPropertyDescriptor: Ln9,
        getOwnPropertyNames: Mn9
    } = Object, Rn9 = Object.prototype.hasOwnProperty, Q8 = (A, B) => jC1(A, "name", {
        value: B,
        configurable: !0
    }), On9 = (A, B) => {
        for (var Q in B) jC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Tn9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Mn9(B))
                if (!Rn9.call(A, D) && D !== Q) jC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ln9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Pn9 = (A) => Tn9(jC1({}, "__esModule", {
        value: !0
    }), A), bQA = {};
    On9(bQA, {
        AwsEc2QueryProtocol: () => Za9,
        AwsJson1_0Protocol: () => dn9,
        AwsJson1_1Protocol: () => cn9,
        AwsJsonRpcProtocol: () => ga1,
        AwsQueryProtocol: () => mQA,
        AwsRestJsonProtocol: () => pn9,
        AwsRestXmlProtocol: () => Wa9,
        JsonCodec: () => ha1,
        JsonShapeDeserializer: () => gQA,
        JsonShapeSerializer: () => uQA,
        XmlCodec: () => pQA,
        XmlShapeDeserializer: () => ua1,
        XmlShapeSerializer: () => lQA,
        _toBool: () => jn9,
        _toNum: () => yn9,
        _toStr: () => Sn9,
        awsExpectUnion: () => nn9,
        loadRestJsonErrorCode: () => fa1,
        loadRestXmlErrorCode: () => cQA,
        parseJsonBody: () => ba1,
        parseJsonErrorBody: () => fn9,
        parseXmlBody: () => dQA,
        parseXmlErrorBody: () => Ia9
    });
    iQA.exports = Pn9(bQA);
    var Sn9 = Q8((A) => {
            if (A == null) return A;
            if (typeof A === "number" || typeof A === "bigint") {
                let B = new Error(`Received number ${A} where a string was expected.`);
                return B.name = "Warning", console.warn(B), String(A)
            }
            if (typeof A === "boolean") {
                let B = new Error(`Received boolean ${A} where a string was expected.`);
                return B.name = "Warning", console.warn(B), String(A)
            }
            return A
        }, "_toStr"),
        jn9 = Q8((A) => {
            if (A == null) return A;
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (A !== "" && B !== "false" && B !== "true") {
                    let Q = new Error(`Received string "${A}" where a boolean was expected.`);
                    Q.name = "Warning", console.warn(Q)
                }
                return A !== "" && B !== "false"
            }
            return A
        }, "_toBool"),
        yn9 = Q8((A) => {
            if (A == null) return A;
            if (typeof A === "string") {
                let B = Number(A);
                if (B.toString() !== A) {
                    let Q = new Error(`Received string "${A}" where a number was expected.`);
                    return Q.name = "Warning", console.warn(Q), A
                }
                return B
            }
            return A
        }, "_toNum"),
        kn9 = T6(),
        ip = bQ(),
        _n9 = HY(),
        Lh = class {
            static {
                Q8(this, "SerdeContextConfig")
            }
            serdeContext;
            setSerdeContext(A) {
                this.serdeContext = A
            }
        },
        U91 = bQ(),
        np = K6(),
        xn9 = qy(),
        vn9 = K6();

    function fQA(A, B, Q) {
        if (Q?.source) {
            let Z = Q.source;
            if (typeof B === "number") {
                if (B > Number.MAX_SAFE_INTEGER || B < Number.MIN_SAFE_INTEGER || Z !== String(B))
                    if (Z.includes(".")) return new vn9.NumericValue(Z, "bigDecimal");
                    else return BigInt(Z)
            }
        }
        return B
    }
    Q8(fQA, "jsonReviver");
    var bn9 = C6(),
        hQA = Q8((A, B) => bn9.collectBody(A, B).then((Q) => B.utf8Encoder(Q)), "collectBodyString"),
        ba1 = Q8((A, B) => hQA(A, B).then((Q) => {
            if (Q.length) try {
                return JSON.parse(Q)
            } catch (Z) {
                if (Z?.name === "SyntaxError") Object.defineProperty(Z, "$responseBodyText", {
                    value: Q
                });
                throw Z
            }
            return {}
        }), "parseJsonBody"),
        fn9 = Q8(async (A, B) => {
            let Q = await ba1(A, B);
            return Q.message = Q.message ?? Q.Message, Q
        }, "parseJsonErrorBody"),
        fa1 = Q8((A, B) => {
            let Q = Q8((G, F) => Object.keys(G).find((I) => I.toLowerCase() === F.toLowerCase()), "findKey"),
                Z = Q8((G) => {
                    let F = G;
                    if (typeof F === "number") F = F.toString();
                    if (F.indexOf(",") >= 0) F = F.split(",")[0];
                    if (F.indexOf(":") >= 0) F = F.split(":")[0];
                    if (F.indexOf("#") >= 0) F = F.split("#")[1];
                    return F
                }, "sanitizeErrorCode"),
                D = Q(A.headers, "x-amzn-errortype");
            if (D !== void 0) return Z(A.headers[D]);
            if (B && typeof B === "object") {
                let G = Q(B, "code");
                if (G && B[G] !== void 0) return Z(B[G]);
                if (B.__type !== void 0) return Z(B.__type)
            }
        }, "loadRestJsonErrorCode"),
        gQA = class extends Lh {
            constructor(A) {
                super();
                this.settings = A
            }
            static {
                Q8(this, "JsonShapeDeserializer")
            }
            async read(A, B) {
                return this._read(A, typeof B === "string" ? JSON.parse(B, fQA) : await ba1(B, this.serdeContext))
            }
            readObject(A, B) {
                return this._read(A, B)
            }
            _read(A, B) {
                let Q = B !== null && typeof B === "object",
                    Z = U91.NormalizedSchema.of(A);
                if (Z.isListSchema() && Array.isArray(B)) {
                    let G = Z.getValueSchema(),
                        F = [],
                        I = !!Z.getMergedTraits().sparse;
                    for (let Y of B)
                        if (I || Y != null) F.push(this._read(G, Y));
                    return F
                } else if (Z.isMapSchema() && Q) {
                    let G = Z.getValueSchema(),
                        F = {},
                        I = !!Z.getMergedTraits().sparse;
                    for (let [Y, W] of Object.entries(B))
                        if (I || W != null) F[Y] = this._read(G, W);
                    return F
                } else if (Z.isStructSchema() && Q) {
                    let G = {};
                    for (let [F, I] of Z.structIterator()) {
                        let Y = this.settings.jsonName ? I.getMergedTraits().jsonName ?? F : F,
                            W = this._read(I, B[Y]);
                        if (W != null) G[F] = W
                    }
                    return G
                }
                if (Z.isBlobSchema() && typeof B === "string") return xn9.fromBase64(B);
                let D = Z.getMergedTraits().mediaType;
                if (Z.isStringSchema() && typeof B === "string" && D) {
                    if (D === "application/json" || D.endsWith("+json")) return np.LazyJsonString.from(B)
                }
                if (Z.isTimestampSchema()) {
                    let G = this.settings.timestampFormat;
                    switch (G.useTrait ? Z.getSchema() === U91.SCHEMA.TIMESTAMP_DEFAULT ? G.default : Z.getSchema() ?? G.default : G.default) {
                        case U91.SCHEMA.TIMESTAMP_DATE_TIME:
                            return np.parseRfc3339DateTimeWithOffset(B);
                        case U91.SCHEMA.TIMESTAMP_HTTP_DATE:
                            return np.parseRfc7231DateTime(B);
                        case U91.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                            return np.parseEpochTimestamp(B);
                        default:
                            return console.warn("Missing timestamp format, parsing value with Date constructor:", B), new Date(B)
                    }
                }
                if (Z.isBigIntegerSchema() && (typeof B === "number" || typeof B === "string")) return BigInt(B);
                if (Z.isBigDecimalSchema() && B != null) {
                    if (B instanceof np.NumericValue) return B;
                    return new np.NumericValue(String(B), "bigDecimal")
                }
                if (Z.isNumericSchema() && typeof B === "string") switch (B) {
                    case "Infinity":
                        return 1 / 0;
                    case "-Infinity":
                        return -1 / 0;
                    case "NaN":
                        return NaN
                }
                return B
            }
        },
        ap = bQ(),
        hn9 = K6(),
        gn9 = K6(),
        un9 = K6(),
        kQA = String.fromCharCode(925),
        mn9 = class {
            static {
                Q8(this, "JsonReplacer")
            }
            values = new Map;
            counter = 0;
            stage = 0;
            createReplacer() {
                if (this.stage === 1) throw new Error("@aws-sdk/core/protocols - JsonReplacer already created.");
                if (this.stage === 2) throw new Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
                return this.stage = 1, (A, B) => {
                    if (B instanceof un9.NumericValue) {
                        let Q = `${kQA+NaN+this.counter++}_` + B.string;
                        return this.values.set(`"${Q}"`, B.string), Q
                    }
                    if (typeof B === "bigint") {
                        let Q = B.toString(),
                            Z = `${kQA+"b"+this.counter++}_` + Q;
                        return this.values.set(`"${Z}"`, Q), Z
                    }
                    return B
                }
            }
            replaceInJson(A) {
                if (this.stage === 0) throw new Error("@aws-sdk/core/protocols - JsonReplacer not created yet.");
                if (this.stage === 2) throw new Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
                if (this.stage = 2, this.counter === 0) return A;
                for (let [B, Q] of this.values) A = A.replace(B, Q);
                return A
            }
        },
        uQA = class extends Lh {
            constructor(A) {
                super();
                this.settings = A
            }
            static {
                Q8(this, "JsonShapeSerializer")
            }
            buffer;
            rootSchema;
            write(A, B) {
                this.rootSchema = ap.NormalizedSchema.of(A), this.buffer = this._write(this.rootSchema, B)
            }
            flush() {
                if (this.rootSchema?.isStructSchema() || this.rootSchema?.isDocumentSchema()) {
                    let A = new mn9;
                    return A.replaceInJson(JSON.stringify(this.buffer, A.createReplacer(), 0))
                }
                return this.buffer
            }
            _write(A, B, Q) {
                let Z = B !== null && typeof B === "object",
                    D = ap.NormalizedSchema.of(A);
                if (D.isListSchema() && Array.isArray(B)) {
                    let F = D.getValueSchema(),
                        I = [],
                        Y = !!D.getMergedTraits().sparse;
                    for (let W of B)
                        if (Y || W != null) I.push(this._write(F, W));
                    return I
                } else if (D.isMapSchema() && Z) {
                    let F = D.getValueSchema(),
                        I = {},
                        Y = !!D.getMergedTraits().sparse;
                    for (let [W, J] of Object.entries(B))
                        if (Y || J != null) I[W] = this._write(F, J);
                    return I
                } else if (D.isStructSchema() && Z) {
                    let F = {};
                    for (let [I, Y] of D.structIterator()) {
                        let W = this.settings.jsonName ? Y.getMergedTraits().jsonName ?? I : I,
                            J = this._write(Y, B[I], D);
                        if (J !== void 0) F[W] = J
                    }
                    return F
                }
                if (B === null && Q?.isStructSchema()) return;
                if (D.isBlobSchema() && (B instanceof Uint8Array || typeof B === "string")) {
                    if (D === this.rootSchema) return B;
                    if (!this.serdeContext?.base64Encoder) throw new Error("Missing base64Encoder in serdeContext");
                    return this.serdeContext?.base64Encoder(B)
                }
                if (D.isTimestampSchema() && B instanceof Date) {
                    let F = this.settings.timestampFormat;
                    switch (F.useTrait ? D.getSchema() === ap.SCHEMA.TIMESTAMP_DEFAULT ? F.default : D.getSchema() ?? F.default : F.default) {
                        case ap.SCHEMA.TIMESTAMP_DATE_TIME:
                            return B.toISOString().replace(".000Z", "Z");
                        case ap.SCHEMA.TIMESTAMP_HTTP_DATE:
                            return hn9.dateToUtcString(B);
                        case ap.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                            return B.getTime() / 1000;
                        default:
                            return console.warn("Missing timestamp format, using epoch seconds", B), B.getTime() / 1000
                    }
                }
                if (D.isNumericSchema() && typeof B === "number") {
                    if (Math.abs(B) === 1 / 0 || isNaN(B)) return String(B)
                }
                let G = D.getMergedTraits().mediaType;
                if (D.isStringSchema() && typeof B === "string" && G) {
                    if (G === "application/json" || G.endsWith("+json")) return gn9.LazyJsonString.from(B)
                }
                return B
            }
        },
        ha1 = class extends Lh {
            constructor(A) {
                super();
                this.settings = A
            }
            static {
                Q8(this, "JsonCodec")
            }
            createSerializer() {
                let A = new uQA(this.settings);
                return A.setSerdeContext(this.serdeContext), A
            }
            createDeserializer() {
                let A = new gQA(this.settings);
                return A.setSerdeContext(this.serdeContext), A
            }
        },
        ga1 = class extends kn9.RpcProtocol {
            static {
                Q8(this, "AwsJsonRpcProtocol")
            }
            serializer;
            deserializer;
            codec;
            constructor({
                defaultNamespace: A
            }) {
                super({
                    defaultNamespace: A
                });
                this.codec = new ha1({
                    timestampFormat: {
                        useTrait: !0,
                        default: ip.SCHEMA.TIMESTAMP_EPOCH_SECONDS
                    },
                    jsonName: !1
                }), this.serializer = this.codec.createSerializer(), this.deserializer = this.codec.createDeserializer()
            }
            async serializeRequest(A, B, Q) {
                let Z = await super.serializeRequest(A, B, Q);
                if (!Z.path.endsWith("/")) Z.path += "/";
                if (Object.assign(Z.headers, {
                        "content-type": `application/x-amz-json-${this.getJsonRpcVersion()}`,
                        "x-amz-target": (this.getJsonRpcVersion() === "1.0" ? "JsonRpc10." : "JsonProtocol.") + ip.NormalizedSchema.of(A).getName()
                    }), ip.deref(A.input) === "unit" || !Z.body) Z.body = "{}";
                try {
                    Z.headers["content-length"] = String(_n9.calculateBodyLength(Z.body))
                } catch (D) {}
                return Z
            }
            getPayloadCodec() {
                return this.codec
            }
            async handleError(A, B, Q, Z, D) {
                let G = fa1(Q, Z) ?? "Unknown",
                    F = this.options.defaultNamespace,
                    I = G;
                if (G.includes("#"))[F, I] = G.split("#");
                let Y = ip.TypeRegistry.for(F),
                    W;
                try {
                    W = Y.getSchema(G)
                } catch (C) {
                    let H = ip.TypeRegistry.for("smithy.ts.sdk.synthetic." + F).getBaseException();
                    if (H) {
                        let z = H.ctor;
                        throw Object.assign(new z(I), Z)
                    }
                    throw new Error(I)
                }
                let J = ip.NormalizedSchema.of(W),
                    X = Z.message ?? Z.Message ?? "Unknown",
                    V = new W.ctor(X);
                await this.deserializeHttpMessage(W, B, Q, Z);
                let K = {};
                for (let [C, H] of J.structIterator()) {
                    let z = H.getMergedTraits().jsonName ?? C;
                    K[C] = this.codec.createDeserializer().readObject(H, Z[z])
                }
                throw Object.assign(V, {
                    $metadata: D,
                    $response: Q,
                    $fault: J.getMergedTraits().error,
                    message: X,
                    ...K
                }), V
            }
        },
        dn9 = class extends ga1 {
            static {
                Q8(this, "AwsJson1_0Protocol")
            }
            constructor({
                defaultNamespace: A
            }) {
                super({
                    defaultNamespace: A
                })
            }
            getShapeId() {
                return "aws.protocols#awsJson1_0"
            }
            getJsonRpcVersion() {
                return "1.0"
            }
        },
        cn9 = class extends ga1 {
            static {
                Q8(this, "AwsJson1_1Protocol")
            }
            constructor({
                defaultNamespace: A
            }) {
                super({
                    defaultNamespace: A
                })
            }
            getShapeId() {
                return "aws.protocols#awsJson1_1"
            }
            getJsonRpcVersion() {
                return "1.1"
            }
        },
        ka1 = T6(),
        w91 = bQ(),
        ln9 = HY(),
        pn9 = class extends ka1.HttpBindingProtocol {
            static {
                Q8(this, "AwsRestJsonProtocol")
            }
            serializer;
            deserializer;
            codec;
            constructor({
                defaultNamespace: A
            }) {
                super({
                    defaultNamespace: A
                });
                let B = {
                    timestampFormat: {
                        useTrait: !0,
                        default: w91.SCHEMA.TIMESTAMP_EPOCH_SECONDS
                    },
                    httpBindings: !0,
                    jsonName: !0
                };
                this.codec = new ha1(B), this.serializer = new ka1.HttpInterceptingShapeSerializer(this.codec.createSerializer(), B), this.deserializer = new ka1.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), B)
            }
            getShapeId() {
                return "aws.protocols#restJson1"
            }
            getPayloadCodec() {
                return this.codec
            }
            setSerdeContext(A) {
                this.codec.setSerdeContext(A), super.setSerdeContext(A)
            }
            async serializeRequest(A, B, Q) {
                let Z = await super.serializeRequest(A, B, Q),
                    D = w91.NormalizedSchema.of(A.input),
                    G = D.getMemberSchemas();
                if (!Z.headers["content-type"]) {
                    let F = Object.values(G).find((I) => {
                        return !!I.getMergedTraits().httpPayload
                    });
                    if (F) {
                        let I = F.getMergedTraits().mediaType;
                        if (I) Z.headers["content-type"] = I;
                        else if (F.isStringSchema()) Z.headers["content-type"] = "text/plain";
                        else if (F.isBlobSchema()) Z.headers["content-type"] = "application/octet-stream";
                        else Z.headers["content-type"] = "application/json"
                    } else if (!D.isUnitSchema()) {
                        if (Object.values(G).find((Y) => {
                                let {
                                    httpQuery: W,
                                    httpQueryParams: J,
                                    httpHeader: X,
                                    httpLabel: V,
                                    httpPrefixHeaders: K
                                } = Y.getMergedTraits();
                                return !W && !J && !X && !V && K === void 0
                            })) Z.headers["content-type"] = "application/json"
                    }
                }
                if (Z.headers["content-type"] && !Z.body) Z.body = "{}";
                if (Z.body) try {
                    Z.headers["content-length"] = String(ln9.calculateBodyLength(Z.body))
                } catch (F) {}
                return Z
            }
            async handleError(A, B, Q, Z, D) {
                let G = fa1(Q, Z) ?? "Unknown",
                    F = this.options.defaultNamespace,
                    I = G;
                if (G.includes("#"))[F, I] = G.split("#");
                let Y = w91.TypeRegistry.for(F),
                    W;
                try {
                    W = Y.getSchema(G)
                } catch (C) {
                    let H = w91.TypeRegistry.for("smithy.ts.sdk.synthetic." + F).getBaseException();
                    if (H) {
                        let z = H.ctor;
                        throw Object.assign(new z(I), Z)
                    }
                    throw new Error(I)
                }
                let J = w91.NormalizedSchema.of(W),
                    X = Z.message ?? Z.Message ?? "Unknown",
                    V = new W.ctor(X);
                await this.deserializeHttpMessage(W, B, Q, Z);
                let K = {};
                for (let [C, H] of J.structIterator()) {
                    let z = H.getMergedTraits().jsonName ?? C;
                    K[C] = this.codec.createDeserializer().readObject(H, Z[z])
                }
                throw Object.assign(V, {
                    $metadata: D,
                    $response: Q,
                    $fault: J.getMergedTraits().error,
                    message: X,
                    ...K
                }), V
            }
        },
        in9 = C6(),
        nn9 = Q8((A) => {
            if (A == null) return;
            if (typeof A === "object" && "__type" in A) delete A.__type;
            return in9.expectUnion(A)
        }, "awsExpectUnion"),
        _a1 = T6(),
        My = bQ(),
        an9 = HY(),
        sn9 = T6(),
        _QA = bQ(),
        rn9 = C6(),
        on9 = nB(),
        tn9 = $N(),
        ua1 = class extends Lh {
            constructor(A) {
                super();
                this.settings = A, this.stringDeserializer = new sn9.FromStringShapeDeserializer(A)
            }
            static {
                Q8(this, "XmlShapeDeserializer")
            }
            stringDeserializer;
            setSerdeContext(A) {
                this.serdeContext = A, this.stringDeserializer.setSerdeContext(A)
            }
            read(A, B, Q) {
                let Z = _QA.NormalizedSchema.of(A),
                    D = Z.getMemberSchemas();
                if (Z.isStructSchema() && Z.isMemberSchema() && !!Object.values(D).find((Y) => {
                        return !!Y.getMemberTraits().eventPayload
                    })) {
                    let Y = {},
                        W = Object.keys(D)[0];
                    if (D[W].isBlobSchema()) Y[W] = B;
                    else Y[W] = this.read(D[W], B);
                    return Y
                }
                let F = (this.serdeContext?.utf8Encoder ?? on9.toUtf8)(B),
                    I = this.parseXml(F);
                return this.readSchema(A, Q ? I[Q] : I)
            }
            readSchema(A, B) {
                let Q = _QA.NormalizedSchema.of(A),
                    Z = Q.getMergedTraits(),
                    D = Q.getSchema();
                if (Q.isListSchema() && !Array.isArray(B)) return this.readSchema(D, [B]);
                if (B == null) return B;
                if (typeof B === "object") {
                    let G = !!Z.sparse,
                        F = !!Z.xmlFlattened;
                    if (Q.isListSchema()) {
                        let Y = Q.getValueSchema(),
                            W = [],
                            J = Y.getMergedTraits().xmlName ?? "member",
                            X = F ? B : (B[0] ?? B)[J],
                            V = Array.isArray(X) ? X : [X];
                        for (let K of V)
                            if (K != null || G) W.push(this.readSchema(Y, K));
                        return W
                    }
                    let I = {};
                    if (Q.isMapSchema()) {
                        let Y = Q.getKeySchema(),
                            W = Q.getValueSchema(),
                            J;
                        if (F) J = Array.isArray(B) ? B : [B];
                        else J = Array.isArray(B.entry) ? B.entry : [B.entry];
                        let X = Y.getMergedTraits().xmlName ?? "key",
                            V = W.getMergedTraits().xmlName ?? "value";
                        for (let K of J) {
                            let C = K[X],
                                H = K[V];
                            if (H != null || G) I[C] = this.readSchema(W, H)
                        }
                        return I
                    }
                    if (Q.isStructSchema()) {
                        for (let [Y, W] of Q.structIterator()) {
                            let J = W.getMergedTraits(),
                                X = !J.httpPayload ? W.getMemberTraits().xmlName ?? Y : J.xmlName ?? W.getName();
                            if (B[X] != null) I[Y] = this.readSchema(W, B[X])
                        }
                        return I
                    }
                    if (Q.isDocumentSchema()) return B;
                    throw new Error(`@aws-sdk/core/protocols - xml deserializer unhandled schema type for ${Q.getName(!0)}`)
                } else {
                    if (Q.isListSchema()) return [];
                    else if (Q.isMapSchema() || Q.isStructSchema()) return {};
                    return this.stringDeserializer.read(Q, B)
                }
            }
            parseXml(A) {
                if (A.length) {
                    let B = new tn9.XMLParser({
                        attributeNamePrefix: "",
                        htmlEntities: !0,
                        ignoreAttributes: !1,
                        ignoreDeclaration: !0,
                        parseTagValue: !1,
                        trimValues: !1,
                        tagValueProcessor: Q8((F, I) => I.trim() === "" && I.includes(`
`) ? "" : void 0, "tagValueProcessor")
                    });
                    B.addEntity("#xD", "\r"), B.addEntity("#10", `
`);
                    let Q;
                    try {
                        Q = B.parse(A, !0)
                    } catch (F) {
                        if (F && typeof F === "object") Object.defineProperty(F, "$responseBodyText", {
                            value: A
                        });
                        throw F
                    }
                    let Z = "#text",
                        D = Object.keys(Q)[0],
                        G = Q[D];
                    if (G[Z]) G[D] = G[Z], delete G[Z];
                    return rn9.getValueFromTextNode(G)
                }
                return {}
            }
        },
        xa1 = T6(),
        SC1 = bQ(),
        en9 = K6(),
        Aa9 = C6(),
        Ba9 = qy(),
        Qa9 = class extends Lh {
            constructor(A) {
                super();
                this.settings = A
            }
            static {
                Q8(this, "QueryShapeSerializer")
            }
            buffer;
            write(A, B, Q = "") {
                if (this.buffer === void 0) this.buffer = "";
                let Z = SC1.NormalizedSchema.of(A);
                if (Q && !Q.endsWith(".")) Q += ".";
                if (Z.isBlobSchema()) {
                    if (typeof B === "string" || B instanceof Uint8Array) this.writeKey(Q), this.writeValue((this.serdeContext?.base64Encoder ?? Ba9.toBase64)(B))
                } else if (Z.isBooleanSchema() || Z.isNumericSchema() || Z.isStringSchema()) {
                    if (B != null) this.writeKey(Q), this.writeValue(String(B))
                } else if (Z.isBigIntegerSchema()) {
                    if (B != null) this.writeKey(Q), this.writeValue(String(B))
                } else if (Z.isBigDecimalSchema()) {
                    if (B != null) this.writeKey(Q), this.writeValue(B instanceof en9.NumericValue ? B.string : String(B))
                } else if (Z.isTimestampSchema()) {
                    if (B instanceof Date) switch (this.writeKey(Q), xa1.determineTimestampFormat(Z, this.settings)) {
                        case SC1.SCHEMA.TIMESTAMP_DATE_TIME:
                            this.writeValue(B.toISOString().replace(".000Z", "Z"));
                            break;
                        case SC1.SCHEMA.TIMESTAMP_HTTP_DATE:
                            this.writeValue(Aa9.dateToUtcString(B));
                            break;
                        case SC1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                            this.writeValue(String(B.getTime() / 1000));
                            break
                    }
                } else if (Z.isDocumentSchema()) throw new Error(`@aws-sdk/core/protocols - QuerySerializer unsupported document type ${Z.getName(!0)}`);
                else if (Z.isListSchema()) {
                    if (Array.isArray(B))
                        if (B.length === 0) {
                            if (this.settings.serializeEmptyLists) this.writeKey(Q), this.writeValue("")
                        } else {
                            let D = Z.getValueSchema(),
                                G = this.settings.flattenLists || Z.getMergedTraits().xmlFlattened,
                                F = 1;
                            for (let I of B) {
                                if (I == null) continue;
                                let Y = this.getKey("member", D.getMergedTraits().xmlName),
                                    W = G ? `${Q}${F}` : `${Q}${Y}.${F}`;
                                this.write(D, I, W), ++F
                            }
                        }
                } else if (Z.isMapSchema()) {
                    if (B && typeof B === "object") {
                        let D = Z.getKeySchema(),
                            G = Z.getValueSchema(),
                            F = Z.getMergedTraits().xmlFlattened,
                            I = 1;
                        for (let [Y, W] of Object.entries(B)) {
                            if (W == null) continue;
                            let J = this.getKey("key", D.getMergedTraits().xmlName),
                                X = F ? `${Q}${I}.${J}` : `${Q}entry.${I}.${J}`,
                                V = this.getKey("value", G.getMergedTraits().xmlName),
                                K = F ? `${Q}${I}.${V}` : `${Q}entry.${I}.${V}`;
                            this.write(D, Y, X), this.write(G, W, K), ++I
                        }
                    }
                } else if (Z.isStructSchema()) {
                    if (B && typeof B === "object")
                        for (let [D, G] of Z.structIterator()) {
                            if (B[D] == null) continue;
                            let F = this.getKey(D, G.getMergedTraits().xmlName),
                                I = `${Q}${F}`;
                            this.write(G, B[D], I)
                        }
                } else if (Z.isUnitSchema());
                else throw new Error(`@aws-sdk/core/protocols - QuerySerializer unrecognized schema type ${Z.getName(!0)}`)
            }
            flush() {
                if (this.buffer === void 0) throw new Error("@aws-sdk/core/protocols - QuerySerializer cannot flush with nothing written to buffer.");
                let A = this.buffer;
                return delete this.buffer, A
            }
            getKey(A, B) {
                let Q = B ?? A;
                if (this.settings.capitalizeKeys) return Q[0].toUpperCase() + Q.slice(1);
                return Q
            }
            writeKey(A) {
                if (A.endsWith(".")) A = A.slice(0, A.length - 1);
                this.buffer += `&${xa1.extendedEncodeURIComponent(A)}=`
            }
            writeValue(A) {
                this.buffer += xa1.extendedEncodeURIComponent(A)
            }
        },
        mQA = class extends _a1.RpcProtocol {
            constructor(A) {
                super({
                    defaultNamespace: A.defaultNamespace
                });
                this.options = A;
                let B = {
                    timestampFormat: {
                        useTrait: !0,
                        default: My.SCHEMA.TIMESTAMP_DATE_TIME
                    },
                    httpBindings: !1,
                    xmlNamespace: A.xmlNamespace,
                    serviceNamespace: A.defaultNamespace,
                    serializeEmptyLists: !0
                };
                this.serializer = new Qa9(B), this.deserializer = new ua1(B)
            }
            static {
                Q8(this, "AwsQueryProtocol")
            }
            serializer;
            deserializer;
            getShapeId() {
                return "aws.protocols#awsQuery"
            }
            setSerdeContext(A) {
                this.serializer.setSerdeContext(A), this.deserializer.setSerdeContext(A)
            }
            getPayloadCodec() {
                throw new Error("AWSQuery protocol has no payload codec.")
            }
            async serializeRequest(A, B, Q) {
                let Z = await super.serializeRequest(A, B, Q);
                if (!Z.path.endsWith("/")) Z.path += "/";
                if (Object.assign(Z.headers, {
                        "content-type": "application/x-www-form-urlencoded"
                    }), My.deref(A.input) === "unit" || !Z.body) Z.body = "";
                if (Z.body = `Action=${A.name.split("#")[1]}&Version=${this.options.version}` + Z.body, Z.body.endsWith("&")) Z.body = Z.body.slice(-1);
                try {
                    Z.headers["content-length"] = String(an9.calculateBodyLength(Z.body))
                } catch (D) {}
                return Z
            }
            async deserializeResponse(A, B, Q) {
                let Z = this.deserializer,
                    D = My.NormalizedSchema.of(A.output),
                    G = {};
                if (Q.statusCode >= 300) {
                    let W = await _a1.collectBody(Q.body, B);
                    if (W.byteLength > 0) Object.assign(G, await Z.read(My.SCHEMA.DOCUMENT, W));
                    await this.handleError(A, B, Q, G, this.deserializeMetadata(Q))
                }
                for (let W in Q.headers) {
                    let J = Q.headers[W];
                    delete Q.headers[W], Q.headers[W.toLowerCase()] = J
                }
                let F = D.isStructSchema() && this.useNestedResult() ? A.name.split("#")[1] + "Result" : void 0,
                    I = await _a1.collectBody(Q.body, B);
                if (I.byteLength > 0) Object.assign(G, await Z.read(D, I, F));
                return {
                    $metadata: this.deserializeMetadata(Q),
                    ...G
                }
            }
            useNestedResult() {
                return !0
            }
            async handleError(A, B, Q, Z, D) {
                let G = this.loadQueryErrorCode(Q, Z) ?? "Unknown",
                    F = this.options.defaultNamespace,
                    I = G;
                if (G.includes("#"))[F, I] = G.split("#");
                let Y = this.loadQueryError(Z),
                    W = My.TypeRegistry.for(F),
                    J;
                try {
                    if (J = W.find((H) => My.NormalizedSchema.of(H).getMergedTraits().awsQueryError?.[0] === I), !J) J = W.getSchema(G)
                } catch (H) {
                    let z = My.TypeRegistry.for("smithy.ts.sdk.synthetic." + F).getBaseException();
                    if (z) {
                        let $ = z.ctor;
                        throw Object.assign(new $(I), Y)
                    }
                    throw new Error(I)
                }
                let X = My.NormalizedSchema.of(J),
                    V = this.loadQueryErrorMessage(Z),
                    K = new J.ctor(V),
                    C = {};
                for (let [H, z] of X.structIterator()) {
                    let $ = z.getMergedTraits().xmlName ?? H,
                        L = Y[$] ?? Z[$];
                    C[H] = this.deserializer.readSchema(z, L)
                }
                throw Object.assign(K, {
                    $metadata: D,
                    $response: Q,
                    $fault: X.getMergedTraits().error,
                    message: V,
                    ...C
                }), K
            }
            loadQueryErrorCode(A, B) {
                let Q = (B.Errors?.[0]?.Error ?? B.Errors?.Error ?? B.Error)?.Code;
                if (Q !== void 0) return Q;
                if (A.statusCode == 404) return "NotFound"
            }
            loadQueryError(A) {
                return A.Errors?.[0]?.Error ?? A.Errors?.Error ?? A.Error
            }
            loadQueryErrorMessage(A) {
                let B = this.loadQueryError(A);
                return B?.message ?? B?.Message ?? A.message ?? A.Message ?? "Unknown"
            }
        },
        Za9 = class extends mQA {
            constructor(A) {
                super(A);
                this.options = A;
                let B = {
                    capitalizeKeys: !0,
                    flattenLists: !0,
                    serializeEmptyLists: !1
                };
                Object.assign(this.serializer.settings, B)
            }
            static {
                Q8(this, "AwsEc2QueryProtocol")
            }
            useNestedResult() {
                return !1
            }
        },
        va1 = T6(),
        $91 = bQ(),
        Da9 = HY(),
        Ga9 = C6(),
        Fa9 = $N(),
        dQA = Q8((A, B) => hQA(A, B).then((Q) => {
            if (Q.length) {
                let Z = new Fa9.XMLParser({
                    attributeNamePrefix: "",
                    htmlEntities: !0,
                    ignoreAttributes: !1,
                    ignoreDeclaration: !0,
                    parseTagValue: !1,
                    trimValues: !1,
                    tagValueProcessor: Q8((Y, W) => W.trim() === "" && W.includes(`
`) ? "" : void 0, "tagValueProcessor")
                });
                Z.addEntity("#xD", "\r"), Z.addEntity("#10", `
`);
                let D;
                try {
                    D = Z.parse(Q, !0)
                } catch (Y) {
                    if (Y && typeof Y === "object") Object.defineProperty(Y, "$responseBodyText", {
                        value: Q
                    });
                    throw Y
                }
                let G = "#text",
                    F = Object.keys(D)[0],
                    I = D[F];
                if (I[G]) I[F] = I[G], delete I[G];
                return Ga9.getValueFromTextNode(I)
            }
            return {}
        }), "parseXmlBody"),
        Ia9 = Q8(async (A, B) => {
            let Q = await dQA(A, B);
            if (Q.Error) Q.Error.message = Q.Error.message ?? Q.Error.Message;
            return Q
        }, "parseXmlErrorBody"),
        cQA = Q8((A, B) => {
            if (B?.Error?.Code !== void 0) return B.Error.Code;
            if (B?.Code !== void 0) return B.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadRestXmlErrorCode"),
        qN = E91(),
        Nh = bQ(),
        Ya9 = K6(),
        xQA = C6(),
        vQA = qy(),
        lQA = class extends Lh {
            constructor(A) {
                super();
                this.settings = A
            }
            static {
                Q8(this, "XmlShapeSerializer")
            }
            stringBuffer;
            byteBuffer;
            buffer;
            write(A, B) {
                let Q = Nh.NormalizedSchema.of(A);
                if (Q.isStringSchema() && typeof B === "string") this.stringBuffer = B;
                else if (Q.isBlobSchema()) this.byteBuffer = "byteLength" in B ? B : (this.serdeContext?.base64Decoder ?? vQA.fromBase64)(B);
                else {
                    this.buffer = this.writeStruct(Q, B, void 0);
                    let Z = Q.getMergedTraits();
                    if (Z.httpPayload && !Z.xmlName) this.buffer.withName(Q.getName())
                }
            }
            flush() {
                if (this.byteBuffer !== void 0) {
                    let B = this.byteBuffer;
                    return delete this.byteBuffer, B
                }
                if (this.stringBuffer !== void 0) {
                    let B = this.stringBuffer;
                    return delete this.stringBuffer, B
                }
                let A = this.buffer;
                if (this.settings.xmlNamespace) {
                    if (!A?.attributes?.xmlns) A.addAttribute("xmlns", this.settings.xmlNamespace)
                }
                return delete this.buffer, A.toString()
            }
            writeStruct(A, B, Q) {
                let Z = A.getMergedTraits(),
                    D = A.isMemberSchema() && !Z.httpPayload ? A.getMemberTraits().xmlName ?? A.getMemberName() : Z.xmlName ?? A.getName();
                if (!D || !A.isStructSchema()) throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write struct with empty name or non-struct, schema=${A.getName(!0)}.`);
                let G = qN.XmlNode.of(D),
                    [F, I] = this.getXmlnsAttribute(A, Q);
                if (I) G.addAttribute(F, I);
                for (let [Y, W] of A.structIterator()) {
                    let J = B[Y];
                    if (J != null) {
                        if (W.getMergedTraits().xmlAttribute) {
                            G.addAttribute(W.getMergedTraits().xmlName ?? Y, this.writeSimple(W, J));
                            continue
                        }
                        if (W.isListSchema()) this.writeList(W, J, G, I);
                        else if (W.isMapSchema()) this.writeMap(W, J, G, I);
                        else if (W.isStructSchema()) G.addChildNode(this.writeStruct(W, J, I));
                        else {
                            let X = qN.XmlNode.of(W.getMergedTraits().xmlName ?? W.getMemberName());
                            this.writeSimpleInto(W, J, X, I), G.addChildNode(X)
                        }
                    }
                }
                return G
            }
            writeList(A, B, Q, Z) {
                if (!A.isMemberSchema()) throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member list: ${A.getName(!0)}`);
                let D = A.getMergedTraits(),
                    G = A.getValueSchema(),
                    F = G.getMergedTraits(),
                    I = !!F.sparse,
                    Y = !!D.xmlFlattened,
                    [W, J] = this.getXmlnsAttribute(A, Z),
                    X = Q8((V, K) => {
                        if (G.isListSchema()) this.writeList(G, Array.isArray(K) ? K : [K], V, J);
                        else if (G.isMapSchema()) this.writeMap(G, K, V, J);
                        else if (G.isStructSchema()) {
                            let C = this.writeStruct(G, K, J);
                            V.addChildNode(C.withName(Y ? D.xmlName ?? A.getMemberName() : F.xmlName ?? "member"))
                        } else {
                            let C = qN.XmlNode.of(Y ? D.xmlName ?? A.getMemberName() : F.xmlName ?? "member");
                            this.writeSimpleInto(G, K, C, J), V.addChildNode(C)
                        }
                    }, "writeItem");
                if (Y) {
                    for (let V of B)
                        if (I || V != null) X(Q, V)
                } else {
                    let V = qN.XmlNode.of(D.xmlName ?? A.getMemberName());
                    if (J) V.addAttribute(W, J);
                    for (let K of B)
                        if (I || K != null) X(V, K);
                    Q.addChildNode(V)
                }
            }
            writeMap(A, B, Q, Z, D = !1) {
                if (!A.isMemberSchema()) throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member map: ${A.getName(!0)}`);
                let G = A.getMergedTraits(),
                    F = A.getKeySchema(),
                    Y = F.getMergedTraits().xmlName ?? "key",
                    W = A.getValueSchema(),
                    J = W.getMergedTraits(),
                    X = J.xmlName ?? "value",
                    V = !!J.sparse,
                    K = !!G.xmlFlattened,
                    [C, H] = this.getXmlnsAttribute(A, Z),
                    z = Q8(($, L, N) => {
                        let R = qN.XmlNode.of(Y, L),
                            [O, P] = this.getXmlnsAttribute(F, H);
                        if (P) R.addAttribute(O, P);
                        $.addChildNode(R);
                        let j = qN.XmlNode.of(X);
                        if (W.isListSchema()) this.writeList(W, N, j, H);
                        else if (W.isMapSchema()) this.writeMap(W, N, j, H, !0);
                        else if (W.isStructSchema()) j = this.writeStruct(W, N, H);
                        else this.writeSimpleInto(W, N, j, H);
                        $.addChildNode(j)
                    }, "addKeyValue");
                if (K) {
                    for (let [$, L] of Object.entries(B))
                        if (V || L != null) {
                            let N = qN.XmlNode.of(G.xmlName ?? A.getMemberName());
                            z(N, $, L), Q.addChildNode(N)
                        }
                } else {
                    let $;
                    if (!D) {
                        if ($ = qN.XmlNode.of(G.xmlName ?? A.getMemberName()), H) $.addAttribute(C, H);
                        Q.addChildNode($)
                    }
                    for (let [L, N] of Object.entries(B))
                        if (V || N != null) {
                            let R = qN.XmlNode.of("entry");
                            z(R, L, N), (D ? Q : $).addChildNode(R)
                        }
                }
            }
            writeSimple(A, B) {
                if (B === null) throw new Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
                let Q = Nh.NormalizedSchema.of(A),
                    Z = null;
                if (B && typeof B === "object")
                    if (Q.isBlobSchema()) Z = (this.serdeContext?.base64Encoder ?? vQA.toBase64)(B);
                    else if (Q.isTimestampSchema() && B instanceof Date) {
                    let D = this.settings.timestampFormat;
                    switch (D.useTrait ? Q.getSchema() === Nh.SCHEMA.TIMESTAMP_DEFAULT ? D.default : Q.getSchema() ?? D.default : D.default) {
                        case Nh.SCHEMA.TIMESTAMP_DATE_TIME:
                            Z = B.toISOString().replace(".000Z", "Z");
                            break;
                        case Nh.SCHEMA.TIMESTAMP_HTTP_DATE:
                            Z = xQA.dateToUtcString(B);
                            break;
                        case Nh.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                            Z = String(B.getTime() / 1000);
                            break;
                        default:
                            console.warn("Missing timestamp format, using http date", B), Z = xQA.dateToUtcString(B);
                            break
                    }
                } else if (Q.isBigDecimalSchema() && B) {
                    if (B instanceof Ya9.NumericValue) return B.string;
                    return String(B)
                } else if (Q.isMapSchema() || Q.isListSchema()) throw new Error("@aws-sdk/core/protocols - xml serializer, cannot call _write() on List/Map schema, call writeList or writeMap() instead.");
                else throw new Error(`@aws-sdk/core/protocols - xml serializer, unhandled schema type for object value and schema: ${Q.getName(!0)}`);
                if (Q.isStringSchema() || Q.isBooleanSchema() || Q.isNumericSchema() || Q.isBigIntegerSchema() || Q.isBigDecimalSchema()) Z = String(B);
                if (Z === null) throw new Error(`Unhandled schema-value pair ${Q.getName(!0)}=${B}`);
                return Z
            }
            writeSimpleInto(A, B, Q, Z) {
                let D = this.writeSimple(A, B),
                    G = Nh.NormalizedSchema.of(A),
                    F = new qN.XmlText(D),
                    [I, Y] = this.getXmlnsAttribute(G, Z);
                if (Y) Q.addAttribute(I, Y);
                Q.addChildNode(F)
            }
            getXmlnsAttribute(A, B) {
                let Q = A.getMergedTraits(),
                    [Z, D] = Q.xmlNamespace ?? [];
                if (D && D !== B) return [Z ? `xmlns:${Z}` : "xmlns", D];
                return [void 0, void 0]
            }
        },
        pQA = class extends Lh {
            constructor(A) {
                super();
                this.settings = A
            }
            static {
                Q8(this, "XmlCodec")
            }
            createSerializer() {
                let A = new lQA(this.settings);
                return A.setSerdeContext(this.serdeContext), A
            }
            createDeserializer() {
                let A = new ua1(this.settings);
                return A.setSerdeContext(this.serdeContext), A
            }
        },
        Wa9 = class extends va1.HttpBindingProtocol {
            static {
                Q8(this, "AwsRestXmlProtocol")
            }
            codec;
            serializer;
            deserializer;
            constructor(A) {
                super(A);
                let B = {
                    timestampFormat: {
                        useTrait: !0,
                        default: $91.SCHEMA.TIMESTAMP_DATE_TIME
                    },
                    httpBindings: !0,
                    xmlNamespace: A.xmlNamespace,
                    serviceNamespace: A.defaultNamespace
                };
                this.codec = new pQA(B), this.serializer = new va1.HttpInterceptingShapeSerializer(this.codec.createSerializer(), B), this.deserializer = new va1.HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), B)
            }
            getPayloadCodec() {
                return this.codec
            }
            getShapeId() {
                return "aws.protocols#restXml"
            }
            async serializeRequest(A, B, Q) {
                let Z = await super.serializeRequest(A, B, Q),
                    D = $91.NormalizedSchema.of(A.input),
                    G = D.getMemberSchemas();
                if (Z.path = String(Z.path).split("/").filter((F) => {
                        return F !== "{Bucket}"
                    }).join("/") || "/", !Z.headers["content-type"]) {
                    let F = Object.values(G).find((I) => {
                        return !!I.getMergedTraits().httpPayload
                    });
                    if (F) {
                        let I = F.getMergedTraits().mediaType;
                        if (I) Z.headers["content-type"] = I;
                        else if (F.isStringSchema()) Z.headers["content-type"] = "text/plain";
                        else if (F.isBlobSchema()) Z.headers["content-type"] = "application/octet-stream";
                        else Z.headers["content-type"] = "application/xml"
                    } else if (!D.isUnitSchema()) {
                        if (Object.values(G).find((Y) => {
                                let {
                                    httpQuery: W,
                                    httpQueryParams: J,
                                    httpHeader: X,
                                    httpLabel: V,
                                    httpPrefixHeaders: K
                                } = Y.getMergedTraits();
                                return !W && !J && !X && !V && K === void 0
                            })) Z.headers["content-type"] = "application/xml"
                    }
                }
                if (Z.headers["content-type"] === "application/xml") {
                    if (typeof Z.body === "string") Z.body = '<?xml version="1.0" encoding="UTF-8"?>' + Z.body
                }
                if (Z.body) try {
                    Z.headers["content-length"] = String(Da9.calculateBodyLength(Z.body))
                } catch (F) {}
                return Z
            }
            async deserializeResponse(A, B, Q) {
                return super.deserializeResponse(A, B, Q)
            }
            async handleError(A, B, Q, Z, D) {
                let G = cQA(Q, Z) ?? "Unknown",
                    F = this.options.defaultNamespace,
                    I = G;
                if (G.includes("#"))[F, I] = G.split("#");
                let Y = $91.TypeRegistry.for(F),
                    W;
                try {
                    W = Y.getSchema(G)
                } catch (C) {
                    let H = $91.TypeRegistry.for("smithy.ts.sdk.synthetic." + F).getBaseException();
                    if (H) {
                        let z = H.ctor;
                        throw Object.assign(new z(I), Z)
                    }
                    throw new Error(I)
                }
                let J = $91.NormalizedSchema.of(W),
                    X = Z.Error?.message ?? Z.Error?.Message ?? Z.message ?? Z.Message ?? "Unknown",
                    V = new W.ctor(X);
                await this.deserializeHttpMessage(W, B, Q, Z);
                let K = {};
                for (let [C, H] of J.structIterator()) {
                    let z = H.getMergedTraits().xmlName ?? C,
                        $ = Z.Error?.[z] ?? Z[z];
                    K[C] = this.codec.createDeserializer().readSchema(H, $)
                }
                throw Object.assign(V, {
                    $metadata: D,
                    $response: Q,
                    $fault: J.getMergedTraits().error,
                    message: X,
                    ...K
                }), V
            }
        }
});
var YI = E((q91) => {
    Object.defineProperty(q91, "__esModule", {
        value: !0
    });
    var ma1 = Eh();
    ma1.__exportStar(Ww(), q91);
    ma1.__exportStar(Ea1(), q91);
    ma1.__exportStar(nQA(), q91)
});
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
var J4A = E((L15, W4A) => {
    var {
        defineProperty: _C1,
        getOwnPropertyDescriptor: Ma9,
        getOwnPropertyNames: Ra9
    } = Object, Oa9 = Object.prototype.hasOwnProperty, F4A = (A, B) => _C1(A, "name", {
        value: B,
        configurable: !0
    }), Ta9 = (A, B) => {
        for (var Q in B) _C1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Pa9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ra9(B))
                if (!Oa9.call(A, D) && D !== Q) _C1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ma9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Sa9 = (A) => Pa9(_C1({}, "__esModule", {
        value: !0
    }), A), I4A = {};
    Ta9(I4A, {
        SelectorType: () => Y4A,
        booleanSelector: () => ja9,
        numberSelector: () => ya9
    });
    W4A.exports = Sa9(I4A);
    var ja9 = F4A((A, B, Q) => {
            if (!(B in A)) return;
            if (A[B] === "true") return !0;
            if (A[B] === "false") return !1;
            throw new Error(`Cannot load ${Q} "${B}". Expected "true" or "false", got ${A[B]}.`)
        }, "booleanSelector"),
        ya9 = F4A((A, B, Q) => {
            if (!(B in A)) return;
            let Z = parseInt(A[B], 10);
            if (Number.isNaN(Z)) throw new TypeError(`Cannot load ${Q} '${B}'. Expected number, got '${A[B]}'.`);
            return Z
        }, "numberSelector"),
        Y4A = ((A) => {
            return A.ENV = "env", A.CONFIG = "shared config entry", A
        })(Y4A || {})
});
var H4 = E((M15, q4A) => {
    var {
        defineProperty: vC1,
        getOwnPropertyDescriptor: ka9,
        getOwnPropertyNames: _a9
    } = Object, xa9 = Object.prototype.hasOwnProperty, Xw = (A, B) => vC1(A, "name", {
        value: B,
        configurable: !0
    }), va9 = (A, B) => {
        for (var Q in B) vC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ba9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of _a9(B))
                if (!xa9.call(A, D) && D !== Q) vC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ka9(B, D)) || Z.enumerable
                })
        }
        return A
    }, fa9 = (A) => ba9(vC1({}, "__esModule", {
        value: !0
    }), A), K4A = {};
    va9(K4A, {
        CONFIG_USE_DUALSTACK_ENDPOINT: () => H4A,
        CONFIG_USE_FIPS_ENDPOINT: () => E4A,
        DEFAULT_USE_DUALSTACK_ENDPOINT: () => ha9,
        DEFAULT_USE_FIPS_ENDPOINT: () => ua9,
        ENV_USE_DUALSTACK_ENDPOINT: () => C4A,
        ENV_USE_FIPS_ENDPOINT: () => z4A,
        NODE_REGION_CONFIG_FILE_OPTIONS: () => ia9,
        NODE_REGION_CONFIG_OPTIONS: () => pa9,
        NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS: () => ga9,
        NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS: () => ma9,
        REGION_ENV_NAME: () => U4A,
        REGION_INI_NAME: () => w4A,
        getRegionInfo: () => oa9,
        resolveCustomEndpointsConfig: () => da9,
        resolveEndpointsConfig: () => la9,
        resolveRegionConfig: () => na9
    });
    q4A.exports = fa9(K4A);
    var Ry = J4A(),
        C4A = "AWS_USE_DUALSTACK_ENDPOINT",
        H4A = "use_dualstack_endpoint",
        ha9 = !1,
        ga9 = {
            environmentVariableSelector: (A) => Ry.booleanSelector(A, C4A, Ry.SelectorType.ENV),
            configFileSelector: (A) => Ry.booleanSelector(A, H4A, Ry.SelectorType.CONFIG),
            default: !1
        },
        z4A = "AWS_USE_FIPS_ENDPOINT",
        E4A = "use_fips_endpoint",
        ua9 = !1,
        ma9 = {
            environmentVariableSelector: (A) => Ry.booleanSelector(A, z4A, Ry.SelectorType.ENV),
            configFileSelector: (A) => Ry.booleanSelector(A, E4A, Ry.SelectorType.CONFIG),
            default: !1
        },
        xC1 = C5(),
        da9 = Xw((A) => {
            let {
                tls: B,
                endpoint: Q,
                urlParser: Z,
                useDualstackEndpoint: D
            } = A;
            return Object.assign(A, {
                tls: B ?? !0,
                endpoint: xC1.normalizeProvider(typeof Q === "string" ? Z(Q) : Q),
                isCustomEndpoint: !0,
                useDualstackEndpoint: xC1.normalizeProvider(D ?? !1)
            })
        }, "resolveCustomEndpointsConfig"),
        ca9 = Xw(async (A) => {
            let {
                tls: B = !0
            } = A, Q = await A.region();
            if (!new RegExp(/^([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9])$/).test(Q)) throw new Error("Invalid region in client config");
            let D = await A.useDualstackEndpoint(),
                G = await A.useFipsEndpoint(),
                {
                    hostname: F
                } = await A.regionInfoProvider(Q, {
                    useDualstackEndpoint: D,
                    useFipsEndpoint: G
                }) ?? {};
            if (!F) throw new Error("Cannot resolve hostname from client config");
            return A.urlParser(`${B?"https:":"http:"}//${F}`)
        }, "getEndpointFromRegion"),
        la9 = Xw((A) => {
            let B = xC1.normalizeProvider(A.useDualstackEndpoint ?? !1),
                {
                    endpoint: Q,
                    useFipsEndpoint: Z,
                    urlParser: D,
                    tls: G
                } = A;
            return Object.assign(A, {
                tls: G ?? !0,
                endpoint: Q ? xC1.normalizeProvider(typeof Q === "string" ? D(Q) : Q) : () => ca9({
                    ...A,
                    useDualstackEndpoint: B,
                    useFipsEndpoint: Z
                }),
                isCustomEndpoint: !!Q,
                useDualstackEndpoint: B
            })
        }, "resolveEndpointsConfig"),
        U4A = "AWS_REGION",
        w4A = "region",
        pa9 = {
            environmentVariableSelector: (A) => A[U4A],
            configFileSelector: (A) => A[w4A],
            default: () => {
                throw new Error("Region is missing")
            }
        },
        ia9 = {
            preferredFile: "credentials"
        },
        $4A = Xw((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        X4A = Xw((A) => $4A(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        na9 = Xw((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: async () => {
                    if (typeof B === "string") return X4A(B);
                    let Z = await B();
                    return X4A(Z)
                },
                useFipsEndpoint: async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if ($4A(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }
            })
        }, "resolveRegionConfig"),
        V4A = Xw((A = [], {
            useFipsEndpoint: B,
            useDualstackEndpoint: Q
        }) => A.find(({
            tags: Z
        }) => B === Z.includes("fips") && Q === Z.includes("dualstack"))?.hostname, "getHostnameFromVariants"),
        aa9 = Xw((A, {
            regionHostname: B,
            partitionHostname: Q
        }) => B ? B : Q ? Q.replace("{region}", A) : void 0, "getResolvedHostname"),
        sa9 = Xw((A, {
            partitionHash: B
        }) => Object.keys(B || {}).find((Q) => B[Q].regions.includes(A)) ?? "aws", "getResolvedPartition"),
        ra9 = Xw((A, {
            signingRegion: B,
            regionRegex: Q,
            useFipsEndpoint: Z
        }) => {
            if (B) return B;
            else if (Z) {
                let D = Q.replace("\\\\", "\\").replace(/^\^/g, "\\.").replace(/\$$/g, "\\."),
                    G = A.match(D);
                if (G) return G[0].slice(1, -1)
            }
        }, "getResolvedSigningRegion"),
        oa9 = Xw((A, {
            useFipsEndpoint: B = !1,
            useDualstackEndpoint: Q = !1,
            signingService: Z,
            regionHash: D,
            partitionHash: G
        }) => {
            let F = sa9(A, {
                    partitionHash: G
                }),
                I = A in D ? A : G[F]?.endpoint ?? A,
                Y = {
                    useFipsEndpoint: B,
                    useDualstackEndpoint: Q
                },
                W = V4A(D[I]?.variants, Y),
                J = V4A(G[F]?.variants, Y),
                X = aa9(I, {
                    regionHostname: W,
                    partitionHostname: J
                });
            if (X === void 0) throw new Error(`Endpoint resolution failed for: ${{resolvedRegion:I,useFipsEndpoint:B,useDualstackEndpoint:Q}}`);
            let V = ra9(X, {
                signingRegion: D[I]?.signingRegion,
                regionRegex: G[F].regionRegex,
                useFipsEndpoint: B
            });
            return {
                partition: F,
                signingService: Z,
                hostname: X,
                ...V && {
                    signingRegion: V
                },
                ...D[I]?.signingService && {
                    signingService: D[I].signingService
                }
            }
        }, "getRegionInfo")
});
var y4A = E((R15, j4A) => {
    var {
        defineProperty: bC1,
        getOwnPropertyDescriptor: ta9,
        getOwnPropertyNames: ea9
    } = Object, As9 = Object.prototype.hasOwnProperty, fC1 = (A, B) => bC1(A, "name", {
        value: B,
        configurable: !0
    }), Bs9 = (A, B) => {
        for (var Q in B) bC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Qs9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ea9(B))
                if (!As9.call(A, D) && D !== Q) bC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ta9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Zs9 = (A) => Qs9(bC1({}, "__esModule", {
        value: !0
    }), A), N4A = {};
    Bs9(N4A, {
        AlgorithmId: () => O4A,
        EndpointURLScheme: () => R4A,
        FieldPosition: () => T4A,
        HttpApiKeyAuthLocation: () => M4A,
        HttpAuthLocation: () => L4A,
        IniSectionType: () => P4A,
        RequestHandlerProtocol: () => S4A,
        SMITHY_CONTEXT_KEY: () => Ys9,
        getDefaultClientConfiguration: () => Fs9,
        resolveDefaultRuntimeConfig: () => Is9
    });
    j4A.exports = Zs9(N4A);
    var L4A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(L4A || {}),
        M4A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(M4A || {}),
        R4A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(R4A || {}),
        O4A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(O4A || {}),
        Ds9 = fC1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        Gs9 = fC1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Fs9 = fC1((A) => {
            return Ds9(A)
        }, "getDefaultClientConfiguration"),
        Is9 = fC1((A) => {
            return Gs9(A)
        }, "resolveDefaultRuntimeConfig"),
        T4A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(T4A || {}),
        Ys9 = "__smithy_context",
        P4A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(P4A || {}),
        S4A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(S4A || {})
});
var f4A = E((O15, b4A) => {
    var {
        defineProperty: hC1,
        getOwnPropertyDescriptor: Ws9,
        getOwnPropertyNames: Js9
    } = Object, Xs9 = Object.prototype.hasOwnProperty, Oy = (A, B) => hC1(A, "name", {
        value: B,
        configurable: !0
    }), Vs9 = (A, B) => {
        for (var Q in B) hC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ks9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Js9(B))
                if (!Xs9.call(A, D) && D !== Q) hC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ws9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Cs9 = (A) => Ks9(hC1({}, "__esModule", {
        value: !0
    }), A), k4A = {};
    Vs9(k4A, {
        Field: () => Es9,
        Fields: () => Us9,
        HttpRequest: () => ws9,
        HttpResponse: () => $s9,
        IHttpRequest: () => _4A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Hs9,
        isValidHostname: () => v4A,
        resolveHttpHandlerRuntimeConfig: () => zs9
    });
    b4A.exports = Cs9(k4A);
    var Hs9 = Oy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        zs9 = Oy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        _4A = y4A(),
        Es9 = class {
            static {
                Oy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = _4A.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        Us9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Oy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        ws9 = class A {
            static {
                Oy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = x4A(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function x4A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Oy(x4A, "cloneQuery");
    var $s9 = class {
        static {
            Oy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function v4A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Oy(v4A, "isValidHostname")
});
var hG = E((j15, d4A) => {
    var {
        defineProperty: gC1,
        getOwnPropertyDescriptor: qs9,
        getOwnPropertyNames: Ns9
    } = Object, Ls9 = Object.prototype.hasOwnProperty, g4A = (A, B) => gC1(A, "name", {
        value: B,
        configurable: !0
    }), Ms9 = (A, B) => {
        for (var Q in B) gC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Rs9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ns9(B))
                if (!Ls9.call(A, D) && D !== Q) gC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = qs9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Os9 = (A) => Rs9(gC1({}, "__esModule", {
        value: !0
    }), A), u4A = {};
    Ms9(u4A, {
        contentLengthMiddleware: () => la1,
        contentLengthMiddlewareOptions: () => m4A,
        getContentLengthPlugin: () => Ps9
    });
    d4A.exports = Os9(u4A);
    var Ts9 = f4A(),
        h4A = "content-length";

    function la1(A) {
        return (B) => async (Q) => {
            let Z = Q.request;
            if (Ts9.HttpRequest.isInstance(Z)) {
                let {
                    body: D,
                    headers: G
                } = Z;
                if (D && Object.keys(G).map((F) => F.toLowerCase()).indexOf(h4A) === -1) try {
                    let F = A(D);
                    Z.headers = {
                        ...Z.headers,
                        [h4A]: String(F)
                    }
                } catch (F) {}
            }
            return B({
                ...Q,
                request: Z
            })
        }
    }
    g4A(la1, "contentLengthMiddleware");
    var m4A = {
            step: "build",
            tags: ["SET_CONTENT_LENGTH", "CONTENT_LENGTH"],
            name: "contentLengthMiddleware",
            override: !0
        },
        Ps9 = g4A((A) => ({
            applyToStack: (B) => {
                B.add(la1(A.bodyLengthChecker), m4A)
            }
        }), "getContentLengthPlugin")
});
var rp = E((c4A) => {
    Object.defineProperty(c4A, "__esModule", {
        value: !0
    });
    c4A.getHomeDir = void 0;
    var Ss9 = W1("os"),
        js9 = W1("path"),
        pa1 = {},
        ys9 = () => {
            if (process && process.geteuid) return `${process.geteuid()}`;
            return "DEFAULT"
        },
        ks9 = () => {
            let {
                HOME: A,
                USERPROFILE: B,
                HOMEPATH: Q,
                HOMEDRIVE: Z = `C:${js9.sep}`
            } = process.env;
            if (A) return A;
            if (B) return B;
            if (Q) return `${Z}${Q}`;
            let D = ys9();
            if (!pa1[D]) pa1[D] = Ss9.homedir();
            return pa1[D]
        };
    c4A.getHomeDir = ks9
});
var ia1 = E((p4A) => {
    Object.defineProperty(p4A, "__esModule", {
        value: !0
    });
    p4A.getSSOTokenFilepath = void 0;
    var _s9 = W1("crypto"),
        xs9 = W1("path"),
        vs9 = rp(),
        bs9 = (A) => {
            let Q = _s9.createHash("sha1").update(A).digest("hex");
            return xs9.join(vs9.getHomeDir(), ".aws", "sso", "cache", `${Q}.json`)
        };
    p4A.getSSOTokenFilepath = bs9
});
var s4A = E((n4A) => {
    Object.defineProperty(n4A, "__esModule", {
        value: !0
    });
    n4A.getSSOTokenFromFile = void 0;
    var fs9 = W1("fs"),
        hs9 = ia1(),
        {
            readFile: gs9
        } = fs9.promises,
        us9 = async (A) => {
            let B = hs9.getSSOTokenFilepath(A),
                Q = await gs9(B, "utf8");
            return JSON.parse(Q)
        };
    n4A.getSSOTokenFromFile = us9
});
var G6A = E((x15, D6A) => {
    var {
        defineProperty: uC1,
        getOwnPropertyDescriptor: ms9,
        getOwnPropertyNames: ds9
    } = Object, cs9 = Object.prototype.hasOwnProperty, mC1 = (A, B) => uC1(A, "name", {
        value: B,
        configurable: !0
    }), ls9 = (A, B) => {
        for (var Q in B) uC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ps9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ds9(B))
                if (!cs9.call(A, D) && D !== Q) uC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ms9(B, D)) || Z.enumerable
                })
        }
        return A
    }, is9 = (A) => ps9(uC1({}, "__esModule", {
        value: !0
    }), A), r4A = {};
    ls9(r4A, {
        AlgorithmId: () => A6A,
        EndpointURLScheme: () => e4A,
        FieldPosition: () => B6A,
        HttpApiKeyAuthLocation: () => t4A,
        HttpAuthLocation: () => o4A,
        IniSectionType: () => Q6A,
        RequestHandlerProtocol: () => Z6A,
        SMITHY_CONTEXT_KEY: () => os9,
        getDefaultClientConfiguration: () => ss9,
        resolveDefaultRuntimeConfig: () => rs9
    });
    D6A.exports = is9(r4A);
    var o4A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(o4A || {}),
        t4A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(t4A || {}),
        e4A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(e4A || {}),
        A6A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(A6A || {}),
        ns9 = mC1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        as9 = mC1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        ss9 = mC1((A) => {
            return ns9(A)
        }, "getDefaultClientConfiguration"),
        rs9 = mC1((A) => {
            return as9(A)
        }, "resolveDefaultRuntimeConfig"),
        B6A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(B6A || {}),
        os9 = "__smithy_context",
        Q6A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(Q6A || {}),
        Z6A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(Z6A || {})
});
var aa1 = E((F6A) => {
    Object.defineProperty(F6A, "__esModule", {
        value: !0
    });
    F6A.slurpFile = void 0;
    var ts9 = W1("fs"),
        {
            readFile: es9
        } = ts9.promises,
        na1 = {},
        Ar9 = (A, B) => {
            if (!na1[A] || (B === null || B === void 0 ? void 0 : B.ignoreCache)) na1[A] = es9(A, "utf8");
            return na1[A]
        };
    F6A.slurpFile = Ar9
});
var G3 = E((b15, L91) => {
    var {
        defineProperty: lC1,
        getOwnPropertyDescriptor: Br9,
        getOwnPropertyNames: Qr9
    } = Object, Zr9 = Object.prototype.hasOwnProperty, Az = (A, B) => lC1(A, "name", {
        value: B,
        configurable: !0
    }), Dr9 = (A, B) => {
        for (var Q in B) lC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sa1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Qr9(B))
                if (!Zr9.call(A, D) && D !== Q) lC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Br9(B, D)) || Z.enumerable
                })
        }
        return A
    }, oa1 = (A, B, Q) => (sa1(A, B, "default"), Q && sa1(Q, B, "default")), Gr9 = (A) => sa1(lC1({}, "__esModule", {
        value: !0
    }), A), N91 = {};
    Dr9(N91, {
        CONFIG_PREFIX_SEPARATOR: () => Mh,
        DEFAULT_PROFILE: () => X6A,
        ENV_PROFILE: () => J6A,
        getProfileName: () => Fr9,
        loadSharedConfigFiles: () => K6A,
        loadSsoSessionData: () => wr9,
        parseKnownFiles: () => qr9
    });
    L91.exports = Gr9(N91);
    oa1(N91, rp(), L91.exports);
    var J6A = "AWS_PROFILE",
        X6A = "default",
        Fr9 = Az((A) => A.profile || process.env[J6A] || X6A, "getProfileName");
    oa1(N91, ia1(), L91.exports);
    oa1(N91, s4A(), L91.exports);
    var dC1 = G6A(),
        Ir9 = Az((A) => Object.entries(A).filter(([B]) => {
            let Q = B.indexOf(Mh);
            if (Q === -1) return !1;
            return Object.values(dC1.IniSectionType).includes(B.substring(0, Q))
        }).reduce((B, [Q, Z]) => {
            let D = Q.indexOf(Mh),
                G = Q.substring(0, D) === dC1.IniSectionType.PROFILE ? Q.substring(D + 1) : Q;
            return B[G] = Z, B
        }, {
            ...A.default && {
                default: A.default
            }
        }), "getConfigData"),
        cC1 = W1("path"),
        Yr9 = rp(),
        Wr9 = "AWS_CONFIG_FILE",
        V6A = Az(() => process.env[Wr9] || cC1.join(Yr9.getHomeDir(), ".aws", "config"), "getConfigFilepath"),
        Jr9 = rp(),
        Xr9 = "AWS_SHARED_CREDENTIALS_FILE",
        Vr9 = Az(() => process.env[Xr9] || cC1.join(Jr9.getHomeDir(), ".aws", "credentials"), "getCredentialsFilepath"),
        Kr9 = rp(),
        Cr9 = /^([\w-]+)\s(["'])?([\w-@\+\.%:/]+)\2$/,
        Hr9 = ["__proto__", "profile __proto__"],
        ra1 = Az((A) => {
            let B = {},
                Q, Z;
            for (let D of A.split(/\r?\n/)) {
                let G = D.split(/(^|\s)[;#]/)[0].trim();
                if (G[0] === "[" && G[G.length - 1] === "]") {
                    Q = void 0, Z = void 0;
                    let I = G.substring(1, G.length - 1),
                        Y = Cr9.exec(I);
                    if (Y) {
                        let [, W, , J] = Y;
                        if (Object.values(dC1.IniSectionType).includes(W)) Q = [W, J].join(Mh)
                    } else Q = I;
                    if (Hr9.includes(I)) throw new Error(`Found invalid profile name "${I}"`)
                } else if (Q) {
                    let I = G.indexOf("=");
                    if (![0, -1].includes(I)) {
                        let [Y, W] = [G.substring(0, I).trim(), G.substring(I + 1).trim()];
                        if (W === "") Z = Y;
                        else {
                            if (Z && D.trimStart() === D) Z = void 0;
                            B[Q] = B[Q] || {};
                            let J = Z ? [Z, Y].join(Mh) : Y;
                            B[Q][J] = W
                        }
                    }
                }
            }
            return B
        }, "parseIni"),
        Y6A = aa1(),
        W6A = Az(() => ({}), "swallowError"),
        Mh = ".",
        K6A = Az(async (A = {}) => {
            let {
                filepath: B = Vr9(),
                configFilepath: Q = V6A()
            } = A, Z = Kr9.getHomeDir(), D = "~/", G = B;
            if (B.startsWith("~/")) G = cC1.join(Z, B.slice(2));
            let F = Q;
            if (Q.startsWith("~/")) F = cC1.join(Z, Q.slice(2));
            let I = await Promise.all([Y6A.slurpFile(F, {
                ignoreCache: A.ignoreCache
            }).then(ra1).then(Ir9).catch(W6A), Y6A.slurpFile(G, {
                ignoreCache: A.ignoreCache
            }).then(ra1).catch(W6A)]);
            return {
                configFile: I[0],
                credentialsFile: I[1]
            }
        }, "loadSharedConfigFiles"),
        zr9 = Az((A) => Object.entries(A).filter(([B]) => B.startsWith(dC1.IniSectionType.SSO_SESSION + Mh)).reduce((B, [Q, Z]) => ({
            ...B,
            [Q.substring(Q.indexOf(Mh) + 1)]: Z
        }), {}), "getSsoSessionData"),
        Er9 = aa1(),
        Ur9 = Az(() => ({}), "swallowError"),
        wr9 = Az(async (A = {}) => Er9.slurpFile(A.configFilepath ?? V6A()).then(ra1).then(zr9).catch(Ur9), "loadSsoSessionData"),
        $r9 = Az((...A) => {
            let B = {};
            for (let Q of A)
                for (let [Z, D] of Object.entries(Q))
                    if (B[Z] !== void 0) Object.assign(B[Z], D);
                    else B[Z] = D;
            return B
        }, "mergeConfigFiles"),
        qr9 = Az(async (A) => {
            let B = await K6A(A);
            return $r9(B.configFile, B.credentialsFile)
        }, "parseKnownFiles")
});
var FZ = E((f15, z6A) => {
    var {
        defineProperty: pC1,
        getOwnPropertyDescriptor: Nr9,
        getOwnPropertyNames: Lr9
    } = Object, Mr9 = Object.prototype.hasOwnProperty, op = (A, B) => pC1(A, "name", {
        value: B,
        configurable: !0
    }), Rr9 = (A, B) => {
        for (var Q in B) pC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Or9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Lr9(B))
                if (!Mr9.call(A, D) && D !== Q) pC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Nr9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Tr9 = (A) => Or9(pC1({}, "__esModule", {
        value: !0
    }), A), H6A = {};
    Rr9(H6A, {
        loadConfig: () => kr9
    });
    z6A.exports = Tr9(H6A);
    var M91 = Z9();

    function ta1(A) {
        try {
            let B = new Set(Array.from(A.match(/([A-Z_]){3,}/g) ?? []));
            return B.delete("CONFIG"), B.delete("CONFIG_PREFIX_SEPARATOR"), B.delete("ENV"), [...B].join(", ")
        } catch (B) {
            return A
        }
    }
    op(ta1, "getSelectorName");
    var Pr9 = op((A, B) => async () => {
            try {
                let Q = A(process.env, B);
                if (Q === void 0) throw new Error;
                return Q
            } catch (Q) {
                throw new M91.CredentialsProviderError(Q.message || `Not found in ENV: ${ta1(A.toString())}`, {
                    logger: B?.logger
                })
            }
        }, "fromEnv"),
        C6A = G3(),
        Sr9 = op((A, {
            preferredFile: B = "config",
            ...Q
        } = {}) => async () => {
            let Z = C6A.getProfileName(Q),
                {
                    configFile: D,
                    credentialsFile: G
                } = await C6A.loadSharedConfigFiles(Q),
                F = G[Z] || {},
                I = D[Z] || {},
                Y = B === "config" ? {
                    ...F,
                    ...I
                } : {
                    ...I,
                    ...F
                };
            try {
                let J = A(Y, B === "config" ? D : G);
                if (J === void 0) throw new Error;
                return J
            } catch (W) {
                throw new M91.CredentialsProviderError(W.message || `Not found in config files w/ profile [${Z}]: ${ta1(A.toString())}`, {
                    logger: Q.logger
                })
            }
        }, "fromSharedConfigFiles"),
        jr9 = op((A) => typeof A === "function", "isFunction"),
        yr9 = op((A) => jr9(A) ? async () => await A(): M91.fromStatic(A), "fromStatic"),
        kr9 = op(({
            environmentVariableSelector: A,
            configFileSelector: B,
            default: Q
        }, Z = {}) => {
            let {
                signingName: D,
                logger: G
            } = Z, F = {
                signingName: D,
                logger: G
            };
            return M91.memoize(M91.chain(Pr9(A, F), Sr9(B, Z), yr9(Q)))
        }, "loadConfig")
});
var N6A = E(($6A) => {
    Object.defineProperty($6A, "__esModule", {
        value: !0
    });
    $6A.getEndpointUrlConfig = void 0;
    var E6A = G3(),
        U6A = "AWS_ENDPOINT_URL",
        w6A = "endpoint_url",
        _r9 = (A) => ({
            environmentVariableSelector: (B) => {
                let Q = A.split(" ").map((G) => G.toUpperCase()),
                    Z = B[[U6A, ...Q].join("_")];
                if (Z) return Z;
                let D = B[U6A];
                if (D) return D;
                return
            },
            configFileSelector: (B, Q) => {
                if (Q && B.services) {
                    let D = Q[["services", B.services].join(E6A.CONFIG_PREFIX_SEPARATOR)];
                    if (D) {
                        let G = A.split(" ").map((I) => I.toLowerCase()),
                            F = D[[G.join("_"), w6A].join(E6A.CONFIG_PREFIX_SEPARATOR)];
                        if (F) return F
                    }
                }
                let Z = B[w6A];
                if (Z) return Z;
                return
            },
            default: void 0
        });
    $6A.getEndpointUrlConfig = _r9
});
var ea1 = E((L6A) => {
    Object.defineProperty(L6A, "__esModule", {
        value: !0
    });
    L6A.getEndpointFromConfig = void 0;
    var xr9 = FZ(),
        vr9 = N6A(),
        br9 = async (A) => xr9.loadConfig(vr9.getEndpointUrlConfig(A !== null && A !== void 0 ? A : ""))();
    L6A.getEndpointFromConfig = br9
});
var P6A = E((u15, T6A) => {
    var {
        defineProperty: iC1,
        getOwnPropertyDescriptor: fr9,
        getOwnPropertyNames: hr9
    } = Object, gr9 = Object.prototype.hasOwnProperty, ur9 = (A, B) => iC1(A, "name", {
        value: B,
        configurable: !0
    }), mr9 = (A, B) => {
        for (var Q in B) iC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, dr9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of hr9(B))
                if (!gr9.call(A, D) && D !== Q) iC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = fr9(B, D)) || Z.enumerable
                })
        }
        return A
    }, cr9 = (A) => dr9(iC1({}, "__esModule", {
        value: !0
    }), A), R6A = {};
    mr9(R6A, {
        parseQueryString: () => O6A
    });
    T6A.exports = cr9(R6A);

    function O6A(A) {
        let B = {};
        if (A = A.replace(/^\?/, ""), A)
            for (let Q of A.split("&")) {
                let [Z, D = null] = Q.split("=");
                if (Z = decodeURIComponent(Z), D) D = decodeURIComponent(D);
                if (!(Z in B)) B[Z] = D;
                else if (Array.isArray(B[Z])) B[Z].push(D);
                else B[Z] = [B[Z], D]
            }
        return B
    }
    ur9(O6A, "parseQueryString")
});
var VD = E((m15, y6A) => {
    var {
        defineProperty: nC1,
        getOwnPropertyDescriptor: lr9,
        getOwnPropertyNames: pr9
    } = Object, ir9 = Object.prototype.hasOwnProperty, nr9 = (A, B) => nC1(A, "name", {
        value: B,
        configurable: !0
    }), ar9 = (A, B) => {
        for (var Q in B) nC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sr9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of pr9(B))
                if (!ir9.call(A, D) && D !== Q) nC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = lr9(B, D)) || Z.enumerable
                })
        }
        return A
    }, rr9 = (A) => sr9(nC1({}, "__esModule", {
        value: !0
    }), A), S6A = {};
    ar9(S6A, {
        parseUrl: () => j6A
    });
    y6A.exports = rr9(S6A);
    var or9 = P6A(),
        j6A = nr9((A) => {
            if (typeof A === "string") return j6A(new URL(A));
            let {
                hostname: B,
                pathname: Q,
                port: Z,
                protocol: D,
                search: G
            } = A, F;
            if (G) F = or9.parseQueryString(G);
            return {
                hostname: B,
                port: Z ? parseInt(Z) : void 0,
                protocol: D,
                path: Q,
                query: F
            }
        }, "parseUrl")
});
var P6 = E((d15, h6A) => {
    var {
        defineProperty: sC1,
        getOwnPropertyDescriptor: tr9,
        getOwnPropertyNames: er9
    } = Object, Ao9 = Object.prototype.hasOwnProperty, Bz = (A, B) => sC1(A, "name", {
        value: B,
        configurable: !0
    }), Bo9 = (A, B) => {
        for (var Q in B) sC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Qo9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of er9(B))
                if (!Ao9.call(A, D) && D !== Q) sC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = tr9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Zo9 = (A) => Qo9(sC1({}, "__esModule", {
        value: !0
    }), A), _6A = {};
    Bo9(_6A, {
        endpointMiddleware: () => b6A,
        endpointMiddlewareOptions: () => f6A,
        getEndpointFromInstructions: () => x6A,
        getEndpointPlugin: () => Co9,
        resolveEndpointConfig: () => zo9,
        resolveEndpointRequiredConfig: () => Eo9,
        resolveParams: () => v6A,
        toEndpointV1: () => As1
    });
    h6A.exports = Zo9(_6A);
    var Do9 = Bz(async (A) => {
            let B = A?.Bucket || "";
            if (typeof A.Bucket === "string") A.Bucket = B.replace(/#/g, encodeURIComponent("#")).replace(/\?/g, encodeURIComponent("?"));
            if (Wo9(B)) {
                if (A.ForcePathStyle === !0) throw new Error("Path-style addressing cannot be used with ARN buckets")
            } else if (!Yo9(B) || B.indexOf(".") !== -1 && !String(A.Endpoint).startsWith("http:") || B.toLowerCase() !== B || B.length < 3) A.ForcePathStyle = !0;
            if (A.DisableMultiRegionAccessPoints) A.disableMultiRegionAccessPoints = !0, A.DisableMRAP = !0;
            return A
        }, "resolveParamsForS3"),
        Go9 = /^[a-z0-9][a-z0-9\.\-]{1,61}[a-z0-9]$/,
        Fo9 = /(\d+\.){3}\d+/,
        Io9 = /\.\./,
        Yo9 = Bz((A) => Go9.test(A) && !Fo9.test(A) && !Io9.test(A), "isDnsCompatibleBucketName"),
        Wo9 = Bz((A) => {
            let [B, Q, Z, , , D] = A.split(":"), G = B === "arn" && A.split(":").length >= 6, F = Boolean(G && Q && Z && D);
            if (G && !F) throw new Error(`Invalid ARN: ${A} was an invalid ARN.`);
            return F
        }, "isArnBucketName"),
        Jo9 = Bz((A, B, Q) => {
            let Z = Bz(async () => {
                let D = Q[A] ?? Q[B];
                if (typeof D === "function") return D();
                return D
            }, "configProvider");
            if (A === "credentialScope" || B === "CredentialScope") return async () => {
                let D = typeof Q.credentials === "function" ? await Q.credentials() : Q.credentials;
                return D?.credentialScope ?? D?.CredentialScope
            };
            if (A === "accountId" || B === "AccountId") return async () => {
                let D = typeof Q.credentials === "function" ? await Q.credentials() : Q.credentials;
                return D?.accountId ?? D?.AccountId
            };
            if (A === "endpoint" || B === "endpoint") return async () => {
                let D = await Z();
                if (D && typeof D === "object") {
                    if ("url" in D) return D.url.href;
                    if ("hostname" in D) {
                        let {
                            protocol: G,
                            hostname: F,
                            port: I,
                            path: Y
                        } = D;
                        return `${G}//${F}${I?":"+I:""}${Y}`
                    }
                }
                return D
            };
            return Z
        }, "createConfigValueProvider"),
        Xo9 = ea1(),
        k6A = VD(),
        As1 = Bz((A) => {
            if (typeof A === "object") {
                if ("url" in A) return k6A.parseUrl(A.url);
                return A
            }
            return k6A.parseUrl(A)
        }, "toEndpointV1"),
        x6A = Bz(async (A, B, Q, Z) => {
            if (!Q.endpoint) {
                let F;
                if (Q.serviceConfiguredEndpoint) F = await Q.serviceConfiguredEndpoint();
                else F = await Xo9.getEndpointFromConfig(Q.serviceId);
                if (F) Q.endpoint = () => Promise.resolve(As1(F))
            }
            let D = await v6A(A, B, Q);
            if (typeof Q.endpointProvider !== "function") throw new Error("config.endpointProvider is not set.");
            return Q.endpointProvider(D, Z)
        }, "getEndpointFromInstructions"),
        v6A = Bz(async (A, B, Q) => {
            let Z = {},
                D = B?.getEndpointParameterInstructions?.() || {};
            for (let [G, F] of Object.entries(D)) switch (F.type) {
                case "staticContextParams":
                    Z[G] = F.value;
                    break;
                case "contextParams":
                    Z[G] = A[F.name];
                    break;
                case "clientContextParams":
                case "builtInParams":
                    Z[G] = await Jo9(F.name, G, Q)();
                    break;
                case "operationContextParams":
                    Z[G] = F.get(A);
                    break;
                default:
                    throw new Error("Unrecognized endpoint parameter instruction: " + JSON.stringify(F))
            }
            if (Object.keys(D).length === 0) Object.assign(Z, Q);
            if (String(Q.serviceId).toLowerCase() === "s3") await Do9(Z);
            return Z
        }, "resolveParams"),
        Vo9 = CB(),
        aC1 = C5(),
        b6A = Bz(({
            config: A,
            instructions: B
        }) => {
            return (Q, Z) => async (D) => {
                if (A.endpoint) Vo9.setFeature(Z, "ENDPOINT_OVERRIDE", "N");
                let G = await x6A(D.input, {
                    getEndpointParameterInstructions() {
                        return B
                    }
                }, {
                    ...A
                }, Z);
                Z.endpointV2 = G, Z.authSchemes = G.properties?.authSchemes;
                let F = Z.authSchemes?.[0];
                if (F) {
                    Z.signing_region = F.signingRegion, Z.signing_service = F.signingName;
                    let Y = aC1.getSmithyContext(Z)?.selectedHttpAuthScheme?.httpAuthOption;
                    if (Y) Y.signingProperties = Object.assign(Y.signingProperties || {}, {
                        signing_region: F.signingRegion,
                        signingRegion: F.signingRegion,
                        signing_service: F.signingName,
                        signingName: F.signingName,
                        signingRegionSet: F.signingRegionSet
                    }, F.properties)
                }
                return Q({
                    ...D
                })
            }
        }, "endpointMiddleware"),
        Ko9 = y3(),
        f6A = {
            step: "serialize",
            tags: ["ENDPOINT_PARAMETERS", "ENDPOINT_V2", "ENDPOINT"],
            name: "endpointV2Middleware",
            override: !0,
            relation: "before",
            toMiddleware: Ko9.serializerMiddlewareOption.name
        },
        Co9 = Bz((A, B) => ({
            applyToStack: (Q) => {
                Q.addRelativeTo(b6A({
                    config: A,
                    instructions: B
                }), f6A)
            }
        }), "getEndpointPlugin"),
        Ho9 = ea1(),
        zo9 = Bz((A) => {
            let B = A.tls ?? !0,
                {
                    endpoint: Q,
                    useDualstackEndpoint: Z,
                    useFipsEndpoint: D
                } = A,
                G = Q != null ? async () => As1(await aC1.normalizeProvider(Q)()): void 0, I = Object.assign(A, {
                    endpoint: G,
                    tls: B,
                    isCustomEndpoint: !!Q,
                    useDualstackEndpoint: aC1.normalizeProvider(Z ?? !1),
                    useFipsEndpoint: aC1.normalizeProvider(D ?? !1)
                }), Y = void 0;
            return I.serviceConfiguredEndpoint = async () => {
                if (A.serviceId && !Y) Y = Ho9.getEndpointFromConfig(A.serviceId);
                return Y
            }, I
        }, "resolveEndpointConfig"),
        Eo9 = Bz((A) => {
            let {
                endpoint: B
            } = A;
            if (B === void 0) A.endpoint = async () => {
                throw new Error("@smithy/middleware-endpoint: (default endpointRuleSet) endpoint is not set - you must configure an endpoint.")
            };
            return A
        }, "resolveEndpointRequiredConfig")
});
var Bs1 = E((c15, n6A) => {
    var {
        defineProperty: rC1,
        getOwnPropertyDescriptor: Uo9,
        getOwnPropertyNames: wo9
    } = Object, $o9 = Object.prototype.hasOwnProperty, oC1 = (A, B) => rC1(A, "name", {
        value: B,
        configurable: !0
    }), qo9 = (A, B) => {
        for (var Q in B) rC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, No9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of wo9(B))
                if (!$o9.call(A, D) && D !== Q) rC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Uo9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Lo9 = (A) => No9(rC1({}, "__esModule", {
        value: !0
    }), A), g6A = {};
    qo9(g6A, {
        AlgorithmId: () => c6A,
        EndpointURLScheme: () => d6A,
        FieldPosition: () => l6A,
        HttpApiKeyAuthLocation: () => m6A,
        HttpAuthLocation: () => u6A,
        IniSectionType: () => p6A,
        RequestHandlerProtocol: () => i6A,
        SMITHY_CONTEXT_KEY: () => Po9,
        getDefaultClientConfiguration: () => Oo9,
        resolveDefaultRuntimeConfig: () => To9
    });
    n6A.exports = Lo9(g6A);
    var u6A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(u6A || {}),
        m6A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(m6A || {}),
        d6A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(d6A || {}),
        c6A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(c6A || {}),
        Mo9 = oC1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        Ro9 = oC1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Oo9 = oC1((A) => {
            return Mo9(A)
        }, "getDefaultClientConfiguration"),
        To9 = oC1((A) => {
            return Ro9(A)
        }, "resolveDefaultRuntimeConfig"),
        l6A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(l6A || {}),
        Po9 = "__smithy_context",
        p6A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(p6A || {}),
        i6A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(i6A || {})
});
var e6A = E((l15, t6A) => {
    var {
        defineProperty: tC1,
        getOwnPropertyDescriptor: So9,
        getOwnPropertyNames: jo9
    } = Object, yo9 = Object.prototype.hasOwnProperty, Ty = (A, B) => tC1(A, "name", {
        value: B,
        configurable: !0
    }), ko9 = (A, B) => {
        for (var Q in B) tC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, _o9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of jo9(B))
                if (!yo9.call(A, D) && D !== Q) tC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = So9(B, D)) || Z.enumerable
                })
        }
        return A
    }, xo9 = (A) => _o9(tC1({}, "__esModule", {
        value: !0
    }), A), a6A = {};
    ko9(a6A, {
        Field: () => fo9,
        Fields: () => ho9,
        HttpRequest: () => go9,
        HttpResponse: () => uo9,
        IHttpRequest: () => s6A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => vo9,
        isValidHostname: () => o6A,
        resolveHttpHandlerRuntimeConfig: () => bo9
    });
    t6A.exports = xo9(a6A);
    var vo9 = Ty((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        bo9 = Ty((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        s6A = Bs1(),
        fo9 = class {
            static {
                Ty(this, "Field")
            }
            constructor({
                name: A,
                kind: B = s6A.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        ho9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Ty(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        go9 = class A {
            static {
                Ty(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = r6A(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function r6A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Ty(r6A, "cloneQuery");
    var uo9 = class {
        static {
            Ty(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function o6A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Ty(o6A, "isValidHostname")
});
var Qs1 = E((A8A) => {
    Object.defineProperty(A8A, "__esModule", {
        value: !0
    });
    A8A.default = co9;
    var mo9 = do9(W1("crypto"));

    function do9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var AH1 = new Uint8Array(256),
        eC1 = AH1.length;

    function co9() {
        if (eC1 > AH1.length - 16) mo9.default.randomFillSync(AH1), eC1 = 0;
        return AH1.slice(eC1, eC1 += 16)
    }
});
var Z8A = E((B8A) => {
    Object.defineProperty(B8A, "__esModule", {
        value: !0
    });
    B8A.default = void 0;
    var po9 = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
    B8A.default = po9
});
var R91 = E((D8A) => {
    Object.defineProperty(D8A, "__esModule", {
        value: !0
    });
    D8A.default = void 0;
    var io9 = no9(Z8A());

    function no9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function ao9(A) {
        return typeof A === "string" && io9.default.test(A)
    }
    var so9 = ao9;
    D8A.default = so9
});
var O91 = E((I8A) => {
    Object.defineProperty(I8A, "__esModule", {
        value: !0
    });
    I8A.default = void 0;
    I8A.unsafeStringify = F8A;
    var ro9 = oo9(R91());

    function oo9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var zY = [];
    for (let A = 0; A < 256; ++A) zY.push((A + 256).toString(16).slice(1));

    function F8A(A, B = 0) {
        return zY[A[B + 0]] + zY[A[B + 1]] + zY[A[B + 2]] + zY[A[B + 3]] + "-" + zY[A[B + 4]] + zY[A[B + 5]] + "-" + zY[A[B + 6]] + zY[A[B + 7]] + "-" + zY[A[B + 8]] + zY[A[B + 9]] + "-" + zY[A[B + 10]] + zY[A[B + 11]] + zY[A[B + 12]] + zY[A[B + 13]] + zY[A[B + 14]] + zY[A[B + 15]]
    }

    function to9(A, B = 0) {
        let Q = F8A(A, B);
        if (!ro9.default(Q)) throw TypeError("Stringified UUID is invalid");
        return Q
    }
    var eo9 = to9;
    I8A.default = eo9
});
var V8A = E((J8A) => {
    Object.defineProperty(J8A, "__esModule", {
        value: !0
    });
    J8A.default = void 0;
    var Bt9 = Zt9(Qs1()),
        Qt9 = O91();

    function Zt9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var W8A, Zs1, Ds1 = 0,
        Gs1 = 0;

    function Dt9(A, B, Q) {
        let Z = B && Q || 0,
            D = B || new Array(16);
        A = A || {};
        let G = A.node || W8A,
            F = A.clockseq !== void 0 ? A.clockseq : Zs1;
        if (G == null || F == null) {
            let V = A.random || (A.rng || Bt9.default)();
            if (G == null) G = W8A = [V[0] | 1, V[1], V[2], V[3], V[4], V[5]];
            if (F == null) F = Zs1 = (V[6] << 8 | V[7]) & 16383
        }
        let I = A.msecs !== void 0 ? A.msecs : Date.now(),
            Y = A.nsecs !== void 0 ? A.nsecs : Gs1 + 1,
            W = I - Ds1 + (Y - Gs1) / 1e4;
        if (W < 0 && A.clockseq === void 0) F = F + 1 & 16383;
        if ((W < 0 || I > Ds1) && A.nsecs === void 0) Y = 0;
        if (Y >= 1e4) throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
        Ds1 = I, Gs1 = Y, Zs1 = F, I += 12219292800000;
        let J = ((I & 268435455) * 1e4 + Y) % 4294967296;
        D[Z++] = J >>> 24 & 255, D[Z++] = J >>> 16 & 255, D[Z++] = J >>> 8 & 255, D[Z++] = J & 255;
        let X = I / 4294967296 * 1e4 & 268435455;
        D[Z++] = X >>> 8 & 255, D[Z++] = X & 255, D[Z++] = X >>> 24 & 15 | 16, D[Z++] = X >>> 16 & 255, D[Z++] = F >>> 8 | 128, D[Z++] = F & 255;
        for (let V = 0; V < 6; ++V) D[Z + V] = G[V];
        return B || Qt9.unsafeStringify(D)
    }
    var Gt9 = Dt9;
    J8A.default = Gt9
});
var Fs1 = E((K8A) => {
    Object.defineProperty(K8A, "__esModule", {
        value: !0
    });
    K8A.default = void 0;
    var Ft9 = It9(R91());

    function It9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function Yt9(A) {
        if (!Ft9.default(A)) throw TypeError("Invalid UUID");
        let B, Q = new Uint8Array(16);
        return Q[0] = (B = parseInt(A.slice(0, 8), 16)) >>> 24, Q[1] = B >>> 16 & 255, Q[2] = B >>> 8 & 255, Q[3] = B & 255, Q[4] = (B = parseInt(A.slice(9, 13), 16)) >>> 8, Q[5] = B & 255, Q[6] = (B = parseInt(A.slice(14, 18), 16)) >>> 8, Q[7] = B & 255, Q[8] = (B = parseInt(A.slice(19, 23), 16)) >>> 8, Q[9] = B & 255, Q[10] = (B = parseInt(A.slice(24, 36), 16)) / 1099511627776 & 255, Q[11] = B / 4294967296 & 255, Q[12] = B >>> 24 & 255, Q[13] = B >>> 16 & 255, Q[14] = B >>> 8 & 255, Q[15] = B & 255, Q
    }
    var Wt9 = Yt9;
    K8A.default = Wt9
});
var Is1 = E((E8A) => {
    Object.defineProperty(E8A, "__esModule", {
        value: !0
    });
    E8A.URL = E8A.DNS = void 0;
    E8A.default = Ct9;
    var Jt9 = O91(),
        Xt9 = Vt9(Fs1());

    function Vt9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function Kt9(A) {
        A = unescape(encodeURIComponent(A));
        let B = [];
        for (let Q = 0; Q < A.length; ++Q) B.push(A.charCodeAt(Q));
        return B
    }
    var H8A = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
    E8A.DNS = H8A;
    var z8A = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
    E8A.URL = z8A;

    function Ct9(A, B, Q) {
        function Z(D, G, F, I) {
            var Y;
            if (typeof D === "string") D = Kt9(D);
            if (typeof G === "string") G = Xt9.default(G);
            if (((Y = G) === null || Y === void 0 ? void 0 : Y.length) !== 16) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
            let W = new Uint8Array(16 + D.length);
            if (W.set(G), W.set(D, G.length), W = Q(W), W[6] = W[6] & 15 | B, W[8] = W[8] & 63 | 128, F) {
                I = I || 0;
                for (let J = 0; J < 16; ++J) F[I + J] = W[J];
                return F
            }
            return Jt9.unsafeStringify(W)
        }
        try {
            Z.name = A
        } catch (D) {}
        return Z.DNS = H8A, Z.URL = z8A, Z
    }
});
var q8A = E((w8A) => {
    Object.defineProperty(w8A, "__esModule", {
        value: !0
    });
    w8A.default = void 0;
    var Et9 = Ut9(W1("crypto"));

    function Ut9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function wt9(A) {
        if (Array.isArray(A)) A = Buffer.from(A);
        else if (typeof A === "string") A = Buffer.from(A, "utf8");
        return Et9.default.createHash("md5").update(A).digest()
    }
    var $t9 = wt9;
    w8A.default = $t9
});
var R8A = E((L8A) => {
    Object.defineProperty(L8A, "__esModule", {
        value: !0
    });
    L8A.default = void 0;
    var qt9 = N8A(Is1()),
        Nt9 = N8A(q8A());

    function N8A(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var Lt9 = qt9.default("v3", 48, Nt9.default),
        Mt9 = Lt9;
    L8A.default = Mt9
});
var P8A = E((O8A) => {
    Object.defineProperty(O8A, "__esModule", {
        value: !0
    });
    O8A.default = void 0;
    var Rt9 = Ot9(W1("crypto"));

    function Ot9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var Tt9 = {
        randomUUID: Rt9.default.randomUUID
    };
    O8A.default = Tt9
});
var _8A = E((y8A) => {
    Object.defineProperty(y8A, "__esModule", {
        value: !0
    });
    y8A.default = void 0;
    var S8A = j8A(P8A()),
        Pt9 = j8A(Qs1()),
        St9 = O91();

    function j8A(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function jt9(A, B, Q) {
        if (S8A.default.randomUUID && !B && !A) return S8A.default.randomUUID();
        A = A || {};
        let Z = A.random || (A.rng || Pt9.default)();
        if (Z[6] = Z[6] & 15 | 64, Z[8] = Z[8] & 63 | 128, B) {
            Q = Q || 0;
            for (let D = 0; D < 16; ++D) B[Q + D] = Z[D];
            return B
        }
        return St9.unsafeStringify(Z)
    }
    var yt9 = jt9;
    y8A.default = yt9
});
var b8A = E((x8A) => {
    Object.defineProperty(x8A, "__esModule", {
        value: !0
    });
    x8A.default = void 0;
    var kt9 = _t9(W1("crypto"));

    function _t9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function xt9(A) {
        if (Array.isArray(A)) A = Buffer.from(A);
        else if (typeof A === "string") A = Buffer.from(A, "utf8");
        return kt9.default.createHash("sha1").update(A).digest()
    }
    var vt9 = xt9;
    x8A.default = vt9
});
var u8A = E((h8A) => {
    Object.defineProperty(h8A, "__esModule", {
        value: !0
    });
    h8A.default = void 0;
    var bt9 = f8A(Is1()),
        ft9 = f8A(b8A());

    function f8A(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var ht9 = bt9.default("v5", 80, ft9.default),
        gt9 = ht9;
    h8A.default = gt9
});
var c8A = E((m8A) => {
    Object.defineProperty(m8A, "__esModule", {
        value: !0
    });
    m8A.default = void 0;
    var ut9 = "00000000-0000-0000-0000-000000000000";
    m8A.default = ut9
});
var i8A = E((l8A) => {
    Object.defineProperty(l8A, "__esModule", {
        value: !0
    });
    l8A.default = void 0;
    var mt9 = dt9(R91());

    function dt9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function ct9(A) {
        if (!mt9.default(A)) throw TypeError("Invalid UUID");
        return parseInt(A.slice(14, 15), 16)
    }
    var lt9 = ct9;
    l8A.default = lt9
});
var T91 = E((Vw) => {
    Object.defineProperty(Vw, "__esModule", {
        value: !0
    });
    Object.defineProperty(Vw, "NIL", {
        enumerable: !0,
        get: function() {
            return st9.default
        }
    });
    Object.defineProperty(Vw, "parse", {
        enumerable: !0,
        get: function() {
            return et9.default
        }
    });
    Object.defineProperty(Vw, "stringify", {
        enumerable: !0,
        get: function() {
            return tt9.default
        }
    });
    Object.defineProperty(Vw, "v1", {
        enumerable: !0,
        get: function() {
            return pt9.default
        }
    });
    Object.defineProperty(Vw, "v3", {
        enumerable: !0,
        get: function() {
            return it9.default
        }
    });
    Object.defineProperty(Vw, "v4", {
        enumerable: !0,
        get: function() {
            return nt9.default
        }
    });
    Object.defineProperty(Vw, "v5", {
        enumerable: !0,
        get: function() {
            return at9.default
        }
    });
    Object.defineProperty(Vw, "validate", {
        enumerable: !0,
        get: function() {
            return ot9.default
        }
    });
    Object.defineProperty(Vw, "version", {
        enumerable: !0,
        get: function() {
            return rt9.default
        }
    });
    var pt9 = kO(V8A()),
        it9 = kO(R8A()),
        nt9 = kO(_8A()),
        at9 = kO(u8A()),
        st9 = kO(c8A()),
        rt9 = kO(i8A()),
        ot9 = kO(R91()),
        tt9 = kO(O91()),
        et9 = kO(Fs1());

    function kO(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
});
var Ws1 = E((J05, r8A) => {
    var {
        defineProperty: BH1,
        getOwnPropertyDescriptor: Ae9,
        getOwnPropertyNames: Be9
    } = Object, Qe9 = Object.prototype.hasOwnProperty, Rh = (A, B) => BH1(A, "name", {
        value: B,
        configurable: !0
    }), Ze9 = (A, B) => {
        for (var Q in B) BH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, De9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Be9(B))
                if (!Qe9.call(A, D) && D !== Q) BH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ae9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ge9 = (A) => De9(BH1({}, "__esModule", {
        value: !0
    }), A), n8A = {};
    Ze9(n8A, {
        isBrowserNetworkError: () => s8A,
        isClockSkewCorrectedError: () => a8A,
        isClockSkewError: () => Ke9,
        isRetryableByTrait: () => Ve9,
        isServerError: () => He9,
        isThrottlingError: () => Ce9,
        isTransientError: () => Ys1
    });
    r8A.exports = Ge9(n8A);
    var Fe9 = ["AuthFailure", "InvalidSignatureException", "RequestExpired", "RequestInTheFuture", "RequestTimeTooSkewed", "SignatureDoesNotMatch"],
        Ie9 = ["BandwidthLimitExceeded", "EC2ThrottledException", "LimitExceededException", "PriorRequestNotComplete", "ProvisionedThroughputExceededException", "RequestLimitExceeded", "RequestThrottled", "RequestThrottledException", "SlowDown", "ThrottledException", "Throttling", "ThrottlingException", "TooManyRequestsException", "TransactionInProgressException"],
        Ye9 = ["TimeoutError", "RequestTimeout", "RequestTimeoutException"],
        We9 = [500, 502, 503, 504],
        Je9 = ["ECONNRESET", "ECONNREFUSED", "EPIPE", "ETIMEDOUT"],
        Xe9 = ["EHOSTUNREACH", "ENETUNREACH", "ENOTFOUND"],
        Ve9 = Rh((A) => A.$retryable !== void 0, "isRetryableByTrait"),
        Ke9 = Rh((A) => Fe9.includes(A.name), "isClockSkewError"),
        a8A = Rh((A) => A.$metadata?.clockSkewCorrected, "isClockSkewCorrectedError"),
        s8A = Rh((A) => {
            let B = new Set(["Failed to fetch", "NetworkError when attempting to fetch resource", "The Internet connection appears to be offline", "Load failed", "Network request failed"]);
            if (!(A && A instanceof TypeError)) return !1;
            return B.has(A.message)
        }, "isBrowserNetworkError"),
        Ce9 = Rh((A) => A.$metadata?.httpStatusCode === 429 || Ie9.includes(A.name) || A.$retryable?.throttling == !0, "isThrottlingError"),
        Ys1 = Rh((A, B = 0) => a8A(A) || Ye9.includes(A.name) || Je9.includes(A?.code || "") || Xe9.includes(A?.code || "") || We9.includes(A.$metadata?.httpStatusCode || 0) || s8A(A) || A.cause !== void 0 && B <= 10 && Ys1(A.cause, B + 1), "isTransientError"),
        He9 = Rh((A) => {
            if (A.$metadata?.httpStatusCode !== void 0) {
                let B = A.$metadata.httpStatusCode;
                if (500 <= B && B <= 599 && !Ys1(A)) return !0;
                return !1
            }
            return !1
        }, "isServerError")
});
var aD = E((X05, G5A) => {
    var {
        defineProperty: QH1,
        getOwnPropertyDescriptor: ze9,
        getOwnPropertyNames: Ee9
    } = Object, Ue9 = Object.prototype.hasOwnProperty, Kw = (A, B) => QH1(A, "name", {
        value: B,
        configurable: !0
    }), we9 = (A, B) => {
        for (var Q in B) QH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, $e9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ee9(B))
                if (!Ue9.call(A, D) && D !== Q) QH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ze9(B, D)) || Z.enumerable
                })
        }
        return A
    }, qe9 = (A) => $e9(QH1({}, "__esModule", {
        value: !0
    }), A), t8A = {};
    we9(t8A, {
        AdaptiveRetryStrategy: () => Te9,
        ConfiguredRetryStrategy: () => Pe9,
        DEFAULT_MAX_ATTEMPTS: () => Js1,
        DEFAULT_RETRY_DELAY_BASE: () => P91,
        DEFAULT_RETRY_MODE: () => Ne9,
        DefaultRateLimiter: () => A5A,
        INITIAL_RETRY_TOKENS: () => Xs1,
        INVOCATION_ID_HEADER: () => Me9,
        MAXIMUM_RETRY_DELAY: () => Vs1,
        NO_RETRY_INCREMENT: () => D5A,
        REQUEST_HEADER: () => Re9,
        RETRY_COST: () => Q5A,
        RETRY_MODES: () => e8A,
        StandardRetryStrategy: () => Ks1,
        THROTTLING_RETRY_DELAY_BASE: () => B5A,
        TIMEOUT_RETRY_COST: () => Z5A
    });
    G5A.exports = qe9(t8A);
    var e8A = ((A) => {
            return A.STANDARD = "standard", A.ADAPTIVE = "adaptive", A
        })(e8A || {}),
        Js1 = 3,
        Ne9 = "standard",
        Le9 = Ws1(),
        A5A = class A {
            constructor(B) {
                this.currentCapacity = 0, this.enabled = !1, this.lastMaxRate = 0, this.measuredTxRate = 0, this.requestCount = 0, this.lastTimestamp = 0, this.timeWindow = 0, this.beta = B?.beta ?? 0.7, this.minCapacity = B?.minCapacity ?? 1, this.minFillRate = B?.minFillRate ?? 0.5, this.scaleConstant = B?.scaleConstant ?? 0.4, this.smooth = B?.smooth ?? 0.8;
                let Q = this.getCurrentTimeInSeconds();
                this.lastThrottleTime = Q, this.lastTxRateBucket = Math.floor(this.getCurrentTimeInSeconds()), this.fillRate = this.minFillRate, this.maxCapacity = this.minCapacity
            }
            static {
                Kw(this, "DefaultRateLimiter")
            }
            static {
                this.setTimeoutFn = setTimeout
            }
            getCurrentTimeInSeconds() {
                return Date.now() / 1000
            }
            async getSendToken() {
                return this.acquireTokenBucket(1)
            }
            async acquireTokenBucket(B) {
                if (!this.enabled) return;
                if (this.refillTokenBucket(), B > this.currentCapacity) {
                    let Q = (B - this.currentCapacity) / this.fillRate * 1000;
                    await new Promise((Z) => A.setTimeoutFn(Z, Q))
                }
                this.currentCapacity = this.currentCapacity - B
            }
            refillTokenBucket() {
                let B = this.getCurrentTimeInSeconds();
                if (!this.lastTimestamp) {
                    this.lastTimestamp = B;
                    return
                }
                let Q = (B - this.lastTimestamp) * this.fillRate;
                this.currentCapacity = Math.min(this.maxCapacity, this.currentCapacity + Q), this.lastTimestamp = B
            }
            updateClientSendingRate(B) {
                let Q;
                if (this.updateMeasuredRate(), Le9.isThrottlingError(B)) {
                    let D = !this.enabled ? this.measuredTxRate : Math.min(this.measuredTxRate, this.fillRate);
                    this.lastMaxRate = D, this.calculateTimeWindow(), this.lastThrottleTime = this.getCurrentTimeInSeconds(), Q = this.cubicThrottle(D), this.enableTokenBucket()
                } else this.calculateTimeWindow(), Q = this.cubicSuccess(this.getCurrentTimeInSeconds());
                let Z = Math.min(Q, 2 * this.measuredTxRate);
                this.updateTokenBucketRate(Z)
            }
            calculateTimeWindow() {
                this.timeWindow = this.getPrecise(Math.pow(this.lastMaxRate * (1 - this.beta) / this.scaleConstant, 0.3333333333333333))
            }
            cubicThrottle(B) {
                return this.getPrecise(B * this.beta)
            }
            cubicSuccess(B) {
                return this.getPrecise(this.scaleConstant * Math.pow(B - this.lastThrottleTime - this.timeWindow, 3) + this.lastMaxRate)
            }
            enableTokenBucket() {
                this.enabled = !0
            }
            updateTokenBucketRate(B) {
                this.refillTokenBucket(), this.fillRate = Math.max(B, this.minFillRate), this.maxCapacity = Math.max(B, this.minCapacity), this.currentCapacity = Math.min(this.currentCapacity, this.maxCapacity)
            }
            updateMeasuredRate() {
                let B = this.getCurrentTimeInSeconds(),
                    Q = Math.floor(B * 2) / 2;
                if (this.requestCount++, Q > this.lastTxRateBucket) {
                    let Z = this.requestCount / (Q - this.lastTxRateBucket);
                    this.measuredTxRate = this.getPrecise(Z * this.smooth + this.measuredTxRate * (1 - this.smooth)), this.requestCount = 0, this.lastTxRateBucket = Q
                }
            }
            getPrecise(B) {
                return parseFloat(B.toFixed(8))
            }
        },
        P91 = 100,
        Vs1 = 20000,
        B5A = 500,
        Xs1 = 500,
        Q5A = 5,
        Z5A = 10,
        D5A = 1,
        Me9 = "amz-sdk-invocation-id",
        Re9 = "amz-sdk-request",
        Oe9 = Kw(() => {
            let A = P91;
            return {
                computeNextBackoffDelay: Kw((Z) => {
                    return Math.floor(Math.min(Vs1, Math.random() * 2 ** Z * A))
                }, "computeNextBackoffDelay"),
                setDelayBase: Kw((Z) => {
                    A = Z
                }, "setDelayBase")
            }
        }, "getDefaultRetryBackoffStrategy"),
        o8A = Kw(({
            retryDelay: A,
            retryCount: B,
            retryCost: Q
        }) => {
            return {
                getRetryCount: Kw(() => B, "getRetryCount"),
                getRetryDelay: Kw(() => Math.min(Vs1, A), "getRetryDelay"),
                getRetryCost: Kw(() => Q, "getRetryCost")
            }
        }, "createDefaultRetryToken"),
        Ks1 = class {
            constructor(A) {
                this.maxAttempts = A, this.mode = "standard", this.capacity = Xs1, this.retryBackoffStrategy = Oe9(), this.maxAttemptsProvider = typeof A === "function" ? A : async () => A
            }
            static {
                Kw(this, "StandardRetryStrategy")
            }
            async acquireInitialRetryToken(A) {
                return o8A({
                    retryDelay: P91,
                    retryCount: 0
                })
            }
            async refreshRetryTokenForRetry(A, B) {
                let Q = await this.getMaxAttempts();
                if (this.shouldRetry(A, B, Q)) {
                    let Z = B.errorType;
                    this.retryBackoffStrategy.setDelayBase(Z === "THROTTLING" ? B5A : P91);
                    let D = this.retryBackoffStrategy.computeNextBackoffDelay(A.getRetryCount()),
                        G = B.retryAfterHint ? Math.max(B.retryAfterHint.getTime() - Date.now() || 0, D) : D,
                        F = this.getCapacityCost(Z);
                    return this.capacity -= F, o8A({
                        retryDelay: G,
                        retryCount: A.getRetryCount() + 1,
                        retryCost: F
                    })
                }
                throw new Error("No retry token available")
            }
            recordSuccess(A) {
                this.capacity = Math.max(Xs1, this.capacity + (A.getRetryCost() ?? D5A))
            }
            getCapacity() {
                return this.capacity
            }
            async getMaxAttempts() {
                try {
                    return await this.maxAttemptsProvider()
                } catch (A) {
                    return console.warn(`Max attempts provider could not resolve. Using default of ${Js1}`), Js1
                }
            }
            shouldRetry(A, B, Q) {
                return A.getRetryCount() + 1 < Q && this.capacity >= this.getCapacityCost(B.errorType) && this.isRetryableError(B.errorType)
            }
            getCapacityCost(A) {
                return A === "TRANSIENT" ? Z5A : Q5A
            }
            isRetryableError(A) {
                return A === "THROTTLING" || A === "TRANSIENT"
            }
        },
        Te9 = class {
            constructor(A, B) {
                this.maxAttemptsProvider = A, this.mode = "adaptive";
                let {
                    rateLimiter: Q
                } = B ?? {};
                this.rateLimiter = Q ?? new A5A, this.standardRetryStrategy = new Ks1(A)
            }
            static {
                Kw(this, "AdaptiveRetryStrategy")
            }
            async acquireInitialRetryToken(A) {
                return await this.rateLimiter.getSendToken(), this.standardRetryStrategy.acquireInitialRetryToken(A)
            }
            async refreshRetryTokenForRetry(A, B) {
                return this.rateLimiter.updateClientSendingRate(B), this.standardRetryStrategy.refreshRetryTokenForRetry(A, B)
            }
            recordSuccess(A) {
                this.rateLimiter.updateClientSendingRate({}), this.standardRetryStrategy.recordSuccess(A)
            }
        },
        Pe9 = class extends Ks1 {
            static {
                Kw(this, "ConfiguredRetryStrategy")
            }
            constructor(A, B = P91) {
                super(typeof A === "function" ? A : async () => A);
                if (typeof B === "number") this.computeNextBackoffDelay = () => B;
                else this.computeNextBackoffDelay = B
            }
            async refreshRetryTokenForRetry(A, B) {
                let Q = await super.refreshRetryTokenForRetry(A, B);
                return Q.getRetryDelay = () => this.computeNextBackoffDelay(Q.getRetryCount()), Q
            }
        }
});
var C5A = E((H05, $s1) => {
    var {
        defineProperty: ZH1,
        getOwnPropertyDescriptor: Se9,
        getOwnPropertyNames: je9
    } = Object, ye9 = Object.prototype.hasOwnProperty, $8 = (A, B) => ZH1(A, "name", {
        value: B,
        configurable: !0
    }), ke9 = (A, B) => {
        for (var Q in B) ZH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Hs1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of je9(B))
                if (!ye9.call(A, D) && D !== Q) ZH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Se9(B, D)) || Z.enumerable
                })
        }
        return A
    }, _e9 = (A, B, Q) => (Hs1(A, B, "default"), Q && Hs1(Q, B, "default")), xe9 = (A) => Hs1(ZH1({}, "__esModule", {
        value: !0
    }), A), Us1 = {};
    ke9(Us1, {
        Client: () => ve9,
        Command: () => Y5A,
        NoOpLogger: () => te9,
        SENSITIVE_STRING: () => fe9,
        ServiceException: () => ge9,
        _json: () => Es1,
        collectBody: () => Cs1.collectBody,
        convertMap: () => ee9,
        createAggregatedClient: () => he9,
        decorateServiceException: () => W5A,
        emitWarningIfUnsupportedVersion: () => ce9,
        extendedEncodeURIComponent: () => Cs1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => re9,
        getDefaultClientConfiguration: () => ae9,
        getDefaultExtensionConfiguration: () => X5A,
        getValueFromTextNode: () => V5A,
        isSerializableHeaderValue: () => oe9,
        loadConfigsForDefaultMode: () => de9,
        map: () => ws1,
        resolveDefaultRuntimeConfig: () => se9,
        resolvedPath: () => Cs1.resolvedPath,
        serializeDateTime: () => G1Q,
        serializeFloat: () => D1Q,
        take: () => A1Q,
        throwDefaultError: () => J5A,
        withBaseException: () => ue9
    });
    $s1.exports = xe9(Us1);
    var I5A = Jw(),
        ve9 = class {
            constructor(A) {
                this.config = A, this.middlewareStack = I5A.constructStack()
            }
            static {
                $8(this, "Client")
            }
            send(A, B, Q) {
                let Z = typeof B !== "function" ? B : void 0,
                    D = typeof B === "function" ? B : Q,
                    G = Z === void 0 && this.config.cacheMiddleware === !0,
                    F;
                if (G) {
                    if (!this.handlers) this.handlers = new WeakMap;
                    let I = this.handlers;
                    if (I.has(A.constructor)) F = I.get(A.constructor);
                    else F = A.resolveMiddleware(this.middlewareStack, this.config, Z), I.set(A.constructor, F)
                } else delete this.handlers, F = A.resolveMiddleware(this.middlewareStack, this.config, Z);
                if (D) F(A).then((I) => D(null, I.output), (I) => D(I)).catch(() => {});
                else return F(A).then((I) => I.output)
            }
            destroy() {
                this.config?.requestHandler?.destroy?.(), delete this.handlers
            }
        },
        Cs1 = T6(),
        zs1 = Bs1(),
        Y5A = class {
            constructor() {
                this.middlewareStack = I5A.constructStack()
            }
            static {
                $8(this, "Command")
            }
            static classBuilder() {
                return new be9
            }
            resolveMiddlewareWithContext(A, B, Q, {
                middlewareFn: Z,
                clientName: D,
                commandName: G,
                inputFilterSensitiveLog: F,
                outputFilterSensitiveLog: I,
                smithyContext: Y,
                additionalContext: W,
                CommandCtor: J
            }) {
                for (let H of Z.bind(this)(J, A, B, Q)) this.middlewareStack.use(H);
                let X = A.concat(this.middlewareStack),
                    {
                        logger: V
                    } = B,
                    K = {
                        logger: V,
                        clientName: D,
                        commandName: G,
                        inputFilterSensitiveLog: F,
                        outputFilterSensitiveLog: I,
                        [zs1.SMITHY_CONTEXT_KEY]: {
                            commandInstance: this,
                            ...Y
                        },
                        ...W
                    },
                    {
                        requestHandler: C
                    } = B;
                return X.resolve((H) => C.handle(H.request, Q || {}), K)
            }
        },
        be9 = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                $8(this, "ClassBuilder")
            }
            init(A) {
                this._init = A
            }
            ep(A) {
                return this._ep = A, this
            }
            m(A) {
                return this._middlewareFn = A, this
            }
            s(A, B, Q = {}) {
                return this._smithyContext = {
                    service: A,
                    operation: B,
                    ...Q
                }, this
            }
            c(A = {}) {
                return this._additionalContext = A, this
            }
            n(A, B) {
                return this._clientName = A, this._commandName = B, this
            }
            f(A = (Q) => Q, B = (Q) => Q) {
                return this._inputFilterSensitiveLog = A, this._outputFilterSensitiveLog = B, this
            }
            ser(A) {
                return this._serializer = A, this
            }
            de(A) {
                return this._deserializer = A, this
            }
            sc(A) {
                return this._operationSchema = A, this._smithyContext.operationSchema = A, this
            }
            build() {
                let A = this,
                    B;
                return B = class extends Y5A {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this), this.schema = A._operationSchema
                    }
                    static {
                        $8(this, "CommandRef")
                    }
                    static getEndpointParameterInstructions() {
                        return A._ep
                    }
                    resolveMiddleware(Q, Z, D) {
                        return this.resolveMiddlewareWithContext(Q, Z, D, {
                            CommandCtor: B,
                            middlewareFn: A._middlewareFn,
                            clientName: A._clientName,
                            commandName: A._commandName,
                            inputFilterSensitiveLog: A._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: A._outputFilterSensitiveLog,
                            smithyContext: A._smithyContext,
                            additionalContext: A._additionalContext
                        })
                    }
                }
            }
        },
        fe9 = "***SensitiveInformation***",
        he9 = $8((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = $8(async function(F, I, Y) {
                        let W = new Z(F);
                        if (typeof I === "function") this.send(W, I);
                        else if (typeof Y === "function") {
                            if (typeof I !== "object") throw new Error(`Expected http options but got ${typeof I}`);
                            this.send(W, I || {}, Y)
                        } else return this.send(W, I)
                    }, "methodImpl"),
                    G = (Q[0].toLowerCase() + Q.slice(1)).replace(/Command$/, "");
                B.prototype[G] = D
            }
        }, "createAggregatedClient"),
        ge9 = class A extends Error {
            static {
                $8(this, "ServiceException")
            }
            constructor(B) {
                super(B.message);
                Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = B.name, this.$fault = B.$fault, this.$metadata = B.$metadata
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
            }
            static[Symbol.hasInstance](B) {
                if (!B) return !1;
                let Q = B;
                if (this === A) return A.isInstance(B);
                if (A.isInstance(B)) {
                    if (Q.name && this.name) return this.prototype.isPrototypeOf(B) || Q.name === this.name;
                    return this.prototype.isPrototypeOf(B)
                }
                return !1
            }
        },
        W5A = $8((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        J5A = $8(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = me9(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw W5A(F, B)
        }, "throwDefaultError"),
        ue9 = $8((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                J5A({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        me9 = $8((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        de9 = $8((A) => {
            switch (A) {
                case "standard":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "in-region":
                    return {
                        retryMode: "standard", connectionTimeout: 1100
                    };
                case "cross-region":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "mobile":
                    return {
                        retryMode: "standard", connectionTimeout: 30000
                    };
                default:
                    return {}
            }
        }, "loadConfigsForDefaultMode"),
        F5A = !1,
        ce9 = $8((A) => {
            if (A && !F5A && parseInt(A.substring(1, A.indexOf("."))) < 16) F5A = !0
        }, "emitWarningIfUnsupportedVersion"),
        le9 = $8((A) => {
            let B = [];
            for (let Q in zs1.AlgorithmId) {
                let Z = zs1.AlgorithmId[Q];
                if (A[Z] === void 0) continue;
                B.push({
                    algorithmId: () => Z,
                    checksumConstructor: () => A[Z]
                })
            }
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        pe9 = $8((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        ie9 = $8((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        ne9 = $8((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        X5A = $8((A) => {
            return Object.assign(le9(A), ie9(A))
        }, "getDefaultExtensionConfiguration"),
        ae9 = X5A,
        se9 = $8((A) => {
            return Object.assign(pe9(A), ne9(A))
        }, "resolveDefaultRuntimeConfig"),
        re9 = $8((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        V5A = $8((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = V5A(A[Q]);
            return A
        }, "getValueFromTextNode"),
        oe9 = $8((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        te9 = class {
            static {
                $8(this, "NoOpLogger")
            }
            trace() {}
            debug() {}
            info() {}
            warn() {}
            error() {}
        };

    function ws1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, B1Q(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            K5A(Z, null, G, F)
        }
        return Z
    }
    $8(ws1, "map");
    var ee9 = $8((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        A1Q = $8((A, B) => {
            let Q = {};
            for (let Z in B) K5A(Q, A, B, Z);
            return Q
        }, "take"),
        B1Q = $8((A, B, Q) => {
            return ws1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        K5A = $8((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = Q1Q, Y = Z1Q, W = Z] = F;
                if (typeof I === "function" && I(B[W]) || typeof I !== "function" && !!I) A[Z] = Y(B[W]);
                return
            }
            let [D, G] = Q[Z];
            if (typeof G === "function") {
                let F, I = D === void 0 && (F = G()) != null,
                    Y = typeof D === "function" && !!D(void 0) || typeof D !== "function" && !!D;
                if (I) A[Z] = F;
                else if (Y) A[Z] = G()
            } else {
                let F = D === void 0 && G != null,
                    I = typeof D === "function" && !!D(G) || typeof D !== "function" && !!D;
                if (F || I) A[Z] = G
            }
        }, "applyInstruction"),
        Q1Q = $8((A) => A != null, "nonNullish"),
        Z1Q = $8((A) => A, "pass"),
        D1Q = $8((A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        }, "serializeFloat"),
        G1Q = $8((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        Es1 = $8((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(Es1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = Es1(A[Q])
                }
                return B
            }
            return A
        }, "_json");
    _e9(Us1, K6(), $s1.exports)
});
var E5A = E((H5A) => {
    Object.defineProperty(H5A, "__esModule", {
        value: !0
    });
    H5A.isStreamingPayload = void 0;
    var F1Q = W1("stream"),
        I1Q = (A) => (A === null || A === void 0 ? void 0 : A.body) instanceof F1Q.Readable || typeof ReadableStream !== "undefined" && (A === null || A === void 0 ? void 0 : A.body) instanceof ReadableStream;
    H5A.isStreamingPayload = I1Q
});
var h4 = E((N05, k5A) => {
    var {
        defineProperty: DH1,
        getOwnPropertyDescriptor: Y1Q,
        getOwnPropertyNames: W1Q
    } = Object, J1Q = Object.prototype.hasOwnProperty, gG = (A, B) => DH1(A, "name", {
        value: B,
        configurable: !0
    }), X1Q = (A, B) => {
        for (var Q in B) DH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, V1Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of W1Q(B))
                if (!J1Q.call(A, D) && D !== Q) DH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Y1Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, K1Q = (A) => V1Q(DH1({}, "__esModule", {
        value: !0
    }), A), w5A = {};
    X1Q(w5A, {
        AdaptiveRetryStrategy: () => z1Q,
        CONFIG_MAX_ATTEMPTS: () => Ns1,
        CONFIG_RETRY_MODE: () => O5A,
        ENV_MAX_ATTEMPTS: () => qs1,
        ENV_RETRY_MODE: () => R5A,
        NODE_MAX_ATTEMPT_CONFIG_OPTIONS: () => E1Q,
        NODE_RETRY_MODE_CONFIG_OPTIONS: () => w1Q,
        StandardRetryStrategy: () => M5A,
        defaultDelayDecider: () => q5A,
        defaultRetryDecider: () => N5A,
        getOmitRetryHeadersPlugin: () => $1Q,
        getRetryAfterHint: () => y5A,
        getRetryPlugin: () => O1Q,
        omitRetryHeadersMiddleware: () => T5A,
        omitRetryHeadersMiddlewareOptions: () => P5A,
        resolveRetryConfig: () => U1Q,
        retryMiddleware: () => S5A,
        retryMiddlewareOptions: () => j5A
    });
    k5A.exports = K1Q(w5A);
    var tp = e6A(),
        $5A = T91(),
        cZ = aD(),
        C1Q = gG((A, B) => {
            let Q = A,
                Z = B?.noRetryIncrement ?? cZ.NO_RETRY_INCREMENT,
                D = B?.retryCost ?? cZ.RETRY_COST,
                G = B?.timeoutRetryCost ?? cZ.TIMEOUT_RETRY_COST,
                F = A,
                I = gG((X) => X.name === "TimeoutError" ? G : D, "getCapacityAmount"),
                Y = gG((X) => I(X) <= F, "hasRetryTokens");
            return Object.freeze({
                hasRetryTokens: Y,
                retrieveRetryTokens: gG((X) => {
                    if (!Y(X)) throw new Error("No retry token available");
                    let V = I(X);
                    return F -= V, V
                }, "retrieveRetryTokens"),
                releaseRetryTokens: gG((X) => {
                    F += X ?? Z, F = Math.min(F, Q)
                }, "releaseRetryTokens")
            })
        }, "getDefaultRetryQuota"),
        q5A = gG((A, B) => Math.floor(Math.min(cZ.MAXIMUM_RETRY_DELAY, Math.random() * 2 ** B * A)), "defaultDelayDecider"),
        Py = Ws1(),
        N5A = gG((A) => {
            if (!A) return !1;
            return Py.isRetryableByTrait(A) || Py.isClockSkewError(A) || Py.isThrottlingError(A) || Py.isTransientError(A)
        }, "defaultRetryDecider"),
        L5A = gG((A) => {
            if (A instanceof Error) return A;
            if (A instanceof Object) return Object.assign(new Error, A);
            if (typeof A === "string") return new Error(A);
            return new Error(`AWS SDK error wrapper for ${A}`)
        }, "asSdkError"),
        M5A = class {
            constructor(A, B) {
                this.maxAttemptsProvider = A, this.mode = cZ.RETRY_MODES.STANDARD, this.retryDecider = B?.retryDecider ?? N5A, this.delayDecider = B?.delayDecider ?? q5A, this.retryQuota = B?.retryQuota ?? C1Q(cZ.INITIAL_RETRY_TOKENS)
            }
            static {
                gG(this, "StandardRetryStrategy")
            }
            shouldRetry(A, B, Q) {
                return B < Q && this.retryDecider(A) && this.retryQuota.hasRetryTokens(A)
            }
            async getMaxAttempts() {
                let A;
                try {
                    A = await this.maxAttemptsProvider()
                } catch (B) {
                    A = cZ.DEFAULT_MAX_ATTEMPTS
                }
                return A
            }
            async retry(A, B, Q) {
                let Z, D = 0,
                    G = 0,
                    F = await this.getMaxAttempts(),
                    {
                        request: I
                    } = B;
                if (tp.HttpRequest.isInstance(I)) I.headers[cZ.INVOCATION_ID_HEADER] = $5A.v4();
                while (!0) try {
                    if (tp.HttpRequest.isInstance(I)) I.headers[cZ.REQUEST_HEADER] = `attempt=${D+1}; max=${F}`;
                    if (Q?.beforeRequest) await Q.beforeRequest();
                    let {
                        response: Y,
                        output: W
                    } = await A(B);
                    if (Q?.afterRequest) Q.afterRequest(Y);
                    return this.retryQuota.releaseRetryTokens(Z), W.$metadata.attempts = D + 1, W.$metadata.totalRetryDelay = G, {
                        response: Y,
                        output: W
                    }
                } catch (Y) {
                    let W = L5A(Y);
                    if (D++, this.shouldRetry(W, D, F)) {
                        Z = this.retryQuota.retrieveRetryTokens(W);
                        let J = this.delayDecider(Py.isThrottlingError(W) ? cZ.THROTTLING_RETRY_DELAY_BASE : cZ.DEFAULT_RETRY_DELAY_BASE, D),
                            X = H1Q(W.$response),
                            V = Math.max(X || 0, J);
                        G += V, await new Promise((K) => setTimeout(K, V));
                        continue
                    }
                    if (!W.$metadata) W.$metadata = {};
                    throw W.$metadata.attempts = D, W.$metadata.totalRetryDelay = G, W
                }
            }
        },
        H1Q = gG((A) => {
            if (!tp.HttpResponse.isInstance(A)) return;
            let B = Object.keys(A.headers).find((G) => G.toLowerCase() === "retry-after");
            if (!B) return;
            let Q = A.headers[B],
                Z = Number(Q);
            if (!Number.isNaN(Z)) return Z * 1000;
            return new Date(Q).getTime() - Date.now()
        }, "getDelayFromRetryAfterHeader"),
        z1Q = class extends M5A {
            static {
                gG(this, "AdaptiveRetryStrategy")
            }
            constructor(A, B) {
                let {
                    rateLimiter: Q,
                    ...Z
                } = B ?? {};
                super(A, Z);
                this.rateLimiter = Q ?? new cZ.DefaultRateLimiter, this.mode = cZ.RETRY_MODES.ADAPTIVE
            }
            async retry(A, B) {
                return super.retry(A, B, {
                    beforeRequest: async () => {
                        return this.rateLimiter.getSendToken()
                    },
                    afterRequest: (Q) => {
                        this.rateLimiter.updateClientSendingRate(Q)
                    }
                })
            }
        },
        U5A = C5(),
        qs1 = "AWS_MAX_ATTEMPTS",
        Ns1 = "max_attempts",
        E1Q = {
            environmentVariableSelector: (A) => {
                let B = A[qs1];
                if (!B) return;
                let Q = parseInt(B);
                if (Number.isNaN(Q)) throw new Error(`Environment variable ${qs1} mast be a number, got "${B}"`);
                return Q
            },
            configFileSelector: (A) => {
                let B = A[Ns1];
                if (!B) return;
                let Q = parseInt(B);
                if (Number.isNaN(Q)) throw new Error(`Shared config file entry ${Ns1} mast be a number, got "${B}"`);
                return Q
            },
            default: cZ.DEFAULT_MAX_ATTEMPTS
        },
        U1Q = gG((A) => {
            let {
                retryStrategy: B,
                retryMode: Q,
                maxAttempts: Z
            } = A, D = U5A.normalizeProvider(Z ?? cZ.DEFAULT_MAX_ATTEMPTS);
            return Object.assign(A, {
                maxAttempts: D,
                retryStrategy: async () => {
                    if (B) return B;
                    if (await U5A.normalizeProvider(Q)() === cZ.RETRY_MODES.ADAPTIVE) return new cZ.AdaptiveRetryStrategy(D);
                    return new cZ.StandardRetryStrategy(D)
                }
            })
        }, "resolveRetryConfig"),
        R5A = "AWS_RETRY_MODE",
        O5A = "retry_mode",
        w1Q = {
            environmentVariableSelector: (A) => A[R5A],
            configFileSelector: (A) => A[O5A],
            default: cZ.DEFAULT_RETRY_MODE
        },
        T5A = gG(() => (A) => async (B) => {
            let {
                request: Q
            } = B;
            if (tp.HttpRequest.isInstance(Q)) delete Q.headers[cZ.INVOCATION_ID_HEADER], delete Q.headers[cZ.REQUEST_HEADER];
            return A(B)
        }, "omitRetryHeadersMiddleware"),
        P5A = {
            name: "omitRetryHeadersMiddleware",
            tags: ["RETRY", "HEADERS", "OMIT_RETRY_HEADERS"],
            relation: "before",
            toMiddleware: "awsAuthMiddleware",
            override: !0
        },
        $1Q = gG((A) => ({
            applyToStack: (B) => {
                B.addRelativeTo(T5A(), P5A)
            }
        }), "getOmitRetryHeadersPlugin"),
        q1Q = C5A(),
        N1Q = E5A(),
        S5A = gG((A) => (B, Q) => async (Z) => {
            let D = await A.retryStrategy(),
                G = await A.maxAttempts();
            if (L1Q(D)) {
                D = D;
                let F = await D.acquireInitialRetryToken(Q.partition_id),
                    I = new Error,
                    Y = 0,
                    W = 0,
                    {
                        request: J
                    } = Z,
                    X = tp.HttpRequest.isInstance(J);
                if (X) J.headers[cZ.INVOCATION_ID_HEADER] = $5A.v4();
                while (!0) try {
                    if (X) J.headers[cZ.REQUEST_HEADER] = `attempt=${Y+1}; max=${G}`;
                    let {
                        response: V,
                        output: K
                    } = await B(Z);
                    return D.recordSuccess(F), K.$metadata.attempts = Y + 1, K.$metadata.totalRetryDelay = W, {
                        response: V,
                        output: K
                    }
                } catch (V) {
                    let K = M1Q(V);
                    if (I = L5A(V), X && N1Q.isStreamingPayload(J)) throw (Q.logger instanceof q1Q.NoOpLogger ? console : Q.logger)?.warn("An error was encountered in a non-retryable streaming request."), I;
                    try {
                        F = await D.refreshRetryTokenForRetry(F, K)
                    } catch (H) {
                        if (!I.$metadata) I.$metadata = {};
                        throw I.$metadata.attempts = Y + 1, I.$metadata.totalRetryDelay = W, I
                    }
                    Y = F.getRetryCount();
                    let C = F.getRetryDelay();
                    W += C, await new Promise((H) => setTimeout(H, C))
                }
            } else {
                if (D = D, D?.mode) Q.userAgent = [...Q.userAgent || [],
                    ["cfg/retry-mode", D.mode]
                ];
                return D.retry(B, Z)
            }
        }, "retryMiddleware"),
        L1Q = gG((A) => typeof A.acquireInitialRetryToken !== "undefined" && typeof A.refreshRetryTokenForRetry !== "undefined" && typeof A.recordSuccess !== "undefined", "isRetryStrategyV2"),
        M1Q = gG((A) => {
            let B = {
                    error: A,
                    errorType: R1Q(A)
                },
                Q = y5A(A.$response);
            if (Q) B.retryAfterHint = Q;
            return B
        }, "getRetryErrorInfo"),
        R1Q = gG((A) => {
            if (Py.isThrottlingError(A)) return "THROTTLING";
            if (Py.isTransientError(A)) return "TRANSIENT";
            if (Py.isServerError(A)) return "SERVER_ERROR";
            return "CLIENT_ERROR"
        }, "getRetryErrorType"),
        j5A = {
            name: "retryMiddleware",
            tags: ["RETRY"],
            step: "finalizeRequest",
            priority: "high",
            override: !0
        },
        O1Q = gG((A) => ({
            applyToStack: (B) => {
                B.add(S5A(A), j5A)
            }
        }), "getRetryPlugin"),
        y5A = gG((A) => {
            if (!tp.HttpResponse.isInstance(A)) return;
            let B = Object.keys(A.headers).find((G) => G.toLowerCase() === "retry-after");
            if (!B) return;
            let Q = A.headers[B],
                Z = Number(Q);
            if (!Number.isNaN(Z)) return new Date(Z * 1000);
            return new Date(Q)
        }, "getRetryAfterHint")
});
var Rs1 = E((_5A) => {
    Object.defineProperty(_5A, "__esModule", {
        value: !0
    });
    _5A.resolveHttpAuthSchemeConfig = _5A.defaultBedrockHttpAuthSchemeProvider = _5A.defaultBedrockHttpAuthSchemeParametersProvider = void 0;
    var T1Q = YI(),
        Ls1 = CB(),
        Ms1 = C5(),
        P1Q = async (A, B, Q) => {
            return {
                operation: Ms1.getSmithyContext(B).operation,
                region: await Ms1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    _5A.defaultBedrockHttpAuthSchemeParametersProvider = P1Q;

    function S1Q(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "bedrock",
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

    function j1Q(A) {
        return {
            schemeId: "smithy.api#httpBearerAuth",
            propertiesExtractor: ({
                profile: B,
                filepath: Q,
                configFilepath: Z,
                ignoreCache: D
            }, G) => ({
                identityProperties: {
                    profile: B,
                    filepath: Q,
                    configFilepath: Z,
                    ignoreCache: D
                }
            })
        }
    }
    var y1Q = (A) => {
        let B = [];
        switch (A.operation) {
            default:
                B.push(S1Q(A)), B.push(j1Q(A))
        }
        return B
    };
    _5A.defaultBedrockHttpAuthSchemeProvider = y1Q;
    var k1Q = (A) => {
        let B = Ls1.memoizeIdentityProvider(A.token, Ls1.isIdentityExpired, Ls1.doesIdentityRequireRefresh),
            Q = T1Q.resolveAwsSdkSigV4Config(A);
        return Object.assign(Q, {
            authSchemePreference: Ms1.normalizeProvider(A.authSchemePreference ?? []),
            token: B
        })
    };
    _5A.resolveHttpAuthSchemeConfig = k1Q
});
var v5A = E((O05, v1Q) => {
    v1Q.exports = {
        name: "@aws-sdk/client-bedrock",
        description: "AWS SDK for JavaScript Bedrock Client for Node.js, Browser and React Native",
        version: "3.840.0",
        scripts: {
            build: "concurrently 'yarn:build:cjs' 'yarn:build:es' 'yarn:build:types'",
            "build:cjs": "node ../../scripts/compilation/inline client-bedrock",
            "build:es": "tsc -p tsconfig.es.json",
            "build:include:deps": "lerna run --scope $npm_package_name --include-dependencies build",
            "build:types": "tsc -p tsconfig.types.json",
            "build:types:downlevel": "downlevel-dts dist-types dist-types/ts3.4",
            clean: "rimraf ./dist-* && rimraf *.tsbuildinfo",
            "extract:docs": "api-extractor run --local",
            "generate:client": "node ../../scripts/generate-clients/single-service --solo bedrock"
        },
        main: "./dist-cjs/index.js",
        types: "./dist-types/index.d.ts",
        module: "./dist-es/index.js",
        sideEffects: !1,
        dependencies: {
            "@aws-crypto/sha256-browser": "5.2.0",
            "@aws-crypto/sha256-js": "5.2.0",
            "@aws-sdk/core": "3.840.0",
            "@aws-sdk/credential-provider-node": "3.840.0",
            "@aws-sdk/middleware-host-header": "3.840.0",
            "@aws-sdk/middleware-logger": "3.840.0",
            "@aws-sdk/middleware-recursion-detection": "3.840.0",
            "@aws-sdk/middleware-user-agent": "3.840.0",
            "@aws-sdk/region-config-resolver": "3.840.0",
            "@aws-sdk/token-providers": "3.840.0",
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
            "@types/uuid": "^9.0.1",
            tslib: "^2.6.2",
            uuid: "^9.0.1"
        },
        devDependencies: {
            "@tsconfig/node18": "18.2.4",
            "@types/node": "^18.19.69",
            concurrently: "7.0.0",
            "downlevel-dts": "0.10.1",
            rimraf: "3.0.2",
            typescript: "~5.8.3"
        },
        engines: {
            node: ">=18.0.0"
        },
        typesVersions: {
            "<4.0": {
                "dist-types/*": ["dist-types/ts3.4/*"]
            }
        },
        files: ["dist-*/**"],
        author: {
            name: "AWS SDK for JavaScript Team",
            url: "https://aws.amazon.com/javascript/"
        },
        license: "Apache-2.0",
        browser: {
            "./dist-es/runtimeConfig": "./dist-es/runtimeConfig.browser"
        },
        "react-native": {
            "./dist-es/runtimeConfig": "./dist-es/runtimeConfig.native"
        },
        homepage: "https://github.com/aws/aws-sdk-js-v3/tree/main/clients/client-bedrock",
        repository: {
            type: "git",
            url: "https://github.com/aws/aws-sdk-js-v3.git",
            directory: "clients/client-bedrock"
        }
    }
});
var Os1 = E((T05, c5A) => {
    var {
        defineProperty: GH1,
        getOwnPropertyDescriptor: b1Q,
        getOwnPropertyNames: f1Q
    } = Object, h1Q = Object.prototype.hasOwnProperty, g1Q = (A, B) => GH1(A, "name", {
        value: B,
        configurable: !0
    }), u1Q = (A, B) => {
        for (var Q in B) GH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, m1Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of f1Q(B))
                if (!h1Q.call(A, D) && D !== Q) GH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = b1Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, d1Q = (A) => m1Q(GH1({}, "__esModule", {
        value: !0
    }), A), b5A = {};
    u1Q(b5A, {
        ENV_ACCOUNT_ID: () => d5A,
        ENV_CREDENTIAL_SCOPE: () => m5A,
        ENV_EXPIRATION: () => u5A,
        ENV_KEY: () => f5A,
        ENV_SECRET: () => h5A,
        ENV_SESSION: () => g5A,
        fromEnv: () => p1Q
    });
    c5A.exports = d1Q(b5A);
    var c1Q = Ww(),
        l1Q = Z9(),
        f5A = "AWS_ACCESS_KEY_ID",
        h5A = "AWS_SECRET_ACCESS_KEY",
        g5A = "AWS_SESSION_TOKEN",
        u5A = "AWS_CREDENTIAL_EXPIRATION",
        m5A = "AWS_CREDENTIAL_SCOPE",
        d5A = "AWS_ACCOUNT_ID",
        p1Q = g1Q((A) => async () => {
            A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
            let B = process.env[f5A],
                Q = process.env[h5A],
                Z = process.env[g5A],
                D = process.env[u5A],
                G = process.env[m5A],
                F = process.env[d5A];
            if (B && Q) {
                let I = {
                    accessKeyId: B,
                    secretAccessKey: Q,
                    ...Z && {
                        sessionToken: Z
                    },
                    ...D && {
                        expiration: new Date(D)
                    },
                    ...G && {
                        credentialScope: G
                    },
                    ...F && {
                        accountId: F
                    }
                };
                return c1Q.setCredentialFeature(I, "CREDENTIALS_ENV_VARS", "g"), I
            }
            throw new l1Q.CredentialsProviderError("Unable to find environment variable credentials.", {
                logger: A?.logger
            })
        }, "fromEnv")
});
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
var G3A = E((Z3A) => {
    Object.defineProperty(Z3A, "__esModule", {
        value: !0
    });
    Z3A.checkUrl = void 0;
    var T0Q = Z9(),
        P0Q = "169.254.170.2",
        S0Q = "169.254.170.23",
        j0Q = "[fd00:ec2::23]",
        y0Q = (A, B) => {
            if (A.protocol === "https:") return;
            if (A.hostname === P0Q || A.hostname === S0Q || A.hostname === j0Q) return;
            if (A.hostname.includes("[")) {
                if (A.hostname === "[::1]" || A.hostname === "[0000:0000:0000:0000:0000:0000:0000:0001]") return
            } else {
                if (A.hostname === "localhost") return;
                let Q = A.hostname.split("."),
                    Z = (D) => {
                        let G = parseInt(D, 10);
                        return 0 <= G && G <= 255
                    };
                if (Q[0] === "127" && Z(Q[1]) && Z(Q[2]) && Z(Q[3]) && Q.length === 4) return
            }
            throw new T0Q.CredentialsProviderError(`URL not accepted. It must either be HTTPS or match one of the following:
  - loopback CIDR 127.0.0.0/8 or [::1/128]
  - ECS container host 169.254.170.2
  - EKS container host 169.254.170.23 or [fd00:ec2::23]`, {
                logger: B
            })
        };
    Z3A.checkUrl = y0Q
});
var I3A = E((F3A) => {
    Object.defineProperty(F3A, "__esModule", {
        value: !0
    });
    F3A.createGetRequest = v0Q;
    F3A.getCredentials = b0Q;
    var ks1 = Z9(),
        k0Q = VV(),
        _0Q = C6(),
        x0Q = wy();

    function v0Q(A) {
        return new k0Q.HttpRequest({
            protocol: A.protocol,
            hostname: A.hostname,
            port: Number(A.port),
            path: A.pathname,
            query: Array.from(A.searchParams.entries()).reduce((B, [Q, Z]) => {
                return B[Q] = Z, B
            }, {}),
            fragment: A.hash
        })
    }
    async function b0Q(A, B) {
        let Z = await x0Q.sdkStreamMixin(A.body).transformToString();
        if (A.statusCode === 200) {
            let D = JSON.parse(Z);
            if (typeof D.AccessKeyId !== "string" || typeof D.SecretAccessKey !== "string" || typeof D.Token !== "string" || typeof D.Expiration !== "string") throw new ks1.CredentialsProviderError("HTTP credential provider response not of the required format, an object matching: { AccessKeyId: string, SecretAccessKey: string, Token: string, Expiration: string(rfc3339) }", {
                logger: B
            });
            return {
                accessKeyId: D.AccessKeyId,
                secretAccessKey: D.SecretAccessKey,
                sessionToken: D.Token,
                expiration: _0Q.parseRfc3339DateTime(D.Expiration)
            }
        }
        if (A.statusCode >= 400 && A.statusCode < 500) {
            let D = {};
            try {
                D = JSON.parse(Z)
            } catch (G) {}
            throw Object.assign(new ks1.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
                logger: B
            }), {
                Code: D.Code,
                Message: D.Message
            })
        }
        throw new ks1.CredentialsProviderError(`Server responded with status: ${A.statusCode}`, {
            logger: B
        })
    }
});
var J3A = E((Y3A) => {
    Object.defineProperty(Y3A, "__esModule", {
        value: !0
    });
    Y3A.retryWrapper = void 0;
    var g0Q = (A, B, Q) => {
        return async () => {
            for (let Z = 0; Z < B; ++Z) try {
                return await A()
            } catch (D) {
                await new Promise((G) => setTimeout(G, Q))
            }
            return await A()
        }
    };
    Y3A.retryWrapper = g0Q
});
var H3A = E((K3A) => {
    Object.defineProperty(K3A, "__esModule", {
        value: !0
    });
    K3A.fromHttp = void 0;
    var u0Q = Eh(),
        m0Q = Ww(),
        d0Q = _3(),
        X3A = Z9(),
        c0Q = u0Q.__importDefault(W1("fs/promises")),
        l0Q = G3A(),
        V3A = I3A(),
        p0Q = J3A(),
        i0Q = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        n0Q = "http://169.254.170.2",
        a0Q = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        s0Q = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
        r0Q = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        o0Q = (A = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
            let B, Q = A.awsContainerCredentialsRelativeUri ?? process.env[i0Q],
                Z = A.awsContainerCredentialsFullUri ?? process.env[a0Q],
                D = A.awsContainerAuthorizationToken ?? process.env[r0Q],
                G = A.awsContainerAuthorizationTokenFile ?? process.env[s0Q],
                F = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console.warn : A.logger.warn;
            if (Q && Z) F("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), F("awsContainerCredentialsFullUri will take precedence.");
            if (D && G) F("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), F("awsContainerAuthorizationToken will take precedence.");
            if (Z) B = Z;
            else if (Q) B = `${n0Q}${Q}`;
            else throw new X3A.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
                logger: A.logger
            });
            let I = new URL(B);
            l0Q.checkUrl(I, A.logger);
            let Y = new d0Q.NodeHttpHandler({
                requestTimeout: A.timeout ?? 1000,
                connectionTimeout: A.timeout ?? 1000
            });
            return p0Q.retryWrapper(async () => {
                let W = V3A.createGetRequest(I);
                if (D) W.headers.Authorization = D;
                else if (G) W.headers.Authorization = (await c0Q.default.readFile(G)).toString();
                try {
                    let J = await Y.handle(W);
                    return V3A.getCredentials(J.response).then((X) => m0Q.setCredentialFeature(X, "CREDENTIALS_HTTP", "z"))
                } catch (J) {
                    throw new X3A.CredentialsProviderError(String(J), {
                        logger: A.logger
                    })
                }
            }, A.maxRetries ?? 3, A.timeout ?? 1000)
        };
    K3A.fromHttp = o0Q
});
var xs1 = E((_s1) => {
    Object.defineProperty(_s1, "__esModule", {
        value: !0
    });
    _s1.fromHttp = void 0;
    var t0Q = H3A();
    Object.defineProperty(_s1, "fromHttp", {
        enumerable: !0,
        get: function() {
            return t0Q.fromHttp
        }
    })
});
var bs1 = E((z3A) => {
    Object.defineProperty(z3A, "__esModule", {
        value: !0
    });
    z3A.resolveHttpAuthSchemeConfig = z3A.defaultSSOHttpAuthSchemeProvider = z3A.defaultSSOHttpAuthSchemeParametersProvider = void 0;
    var AAQ = YI(),
        vs1 = C5(),
        BAQ = async (A, B, Q) => {
            return {
                operation: vs1.getSmithyContext(B).operation,
                region: await vs1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    z3A.defaultSSOHttpAuthSchemeParametersProvider = BAQ;

    function QAQ(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "awsssoportal",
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

    function WH1(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var ZAQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "GetRoleCredentials": {
                B.push(WH1(A));
                break
            }
            case "ListAccountRoles": {
                B.push(WH1(A));
                break
            }
            case "ListAccounts": {
                B.push(WH1(A));
                break
            }
            case "Logout": {
                B.push(WH1(A));
                break
            }
            default:
                B.push(QAQ(A))
        }
        return B
    };
    z3A.defaultSSOHttpAuthSchemeProvider = ZAQ;
    var DAQ = (A) => {
        let B = AAQ.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: vs1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    z3A.resolveHttpAuthSchemeConfig = DAQ
});
var U3A = E((v05, IAQ) => {
    IAQ.exports = {
        name: "@aws-sdk/client-sso",
        description: "AWS SDK for JavaScript Sso Client for Node.js, Browser and React Native",
        version: "3.840.0",
        scripts: {
            build: "concurrently 'yarn:build:cjs' 'yarn:build:es' 'yarn:build:types'",
            "build:cjs": "node ../../scripts/compilation/inline client-sso",
            "build:es": "tsc -p tsconfig.es.json",
            "build:include:deps": "lerna run --scope $npm_package_name --include-dependencies build",
            "build:types": "tsc -p tsconfig.types.json",
            "build:types:downlevel": "downlevel-dts dist-types dist-types/ts3.4",
            clean: "rimraf ./dist-* && rimraf *.tsbuildinfo",
            "extract:docs": "api-extractor run --local",
            "generate:client": "node ../../scripts/generate-clients/single-service --solo sso"
        },
        main: "./dist-cjs/index.js",
        types: "./dist-types/index.d.ts",
        module: "./dist-es/index.js",
        sideEffects: !1,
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
            "@tsconfig/node18": "18.2.4",
            "@types/node": "^18.19.69",
            concurrently: "7.0.0",
            "downlevel-dts": "0.10.1",
            rimraf: "3.0.2",
            typescript: "~5.8.3"
        },
        engines: {
            node: ">=18.0.0"
        },
        typesVersions: {
            "<4.0": {
                "dist-types/*": ["dist-types/ts3.4/*"]
            }
        },
        files: ["dist-*/**"],
        author: {
            name: "AWS SDK for JavaScript Team",
            url: "https://aws.amazon.com/javascript/"
        },
        license: "Apache-2.0",
        browser: {
            "./dist-es/runtimeConfig": "./dist-es/runtimeConfig.browser"
        },
        "react-native": {
            "./dist-es/runtimeConfig": "./dist-es/runtimeConfig.native"
        },
        homepage: "https://github.com/aws/aws-sdk-js-v3/tree/main/clients/client-sso",
        repository: {
            type: "git",
            url: "https://github.com/aws/aws-sdk-js-v3.git",
            directory: "clients/client-sso"
        }
    }
});