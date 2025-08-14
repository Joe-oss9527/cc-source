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