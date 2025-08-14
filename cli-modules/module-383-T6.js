var T6 = E((Qe8, Y2A) => {
    var {
        defineProperty: nn1,
        getOwnPropertyDescriptor: nm9,
        getOwnPropertyNames: am9
    } = Object, sm9 = Object.prototype.hasOwnProperty, rm9 = (A, B) => {
        for (var Q in B) nn1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, om9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of am9(B))
                if (!sm9.call(A, D) && D !== Q) nn1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = nm9(B, D)) || Z.enumerable
                })
        }
        return A
    }, tm9 = (A) => om9(nn1({}, "__esModule", {
        value: !0
    }), A), Q2A = {};
    rm9(Q2A, {
        FromStringShapeDeserializer: () => F2A,
        HttpBindingProtocol: () => Bd9,
        HttpInterceptingShapeDeserializer: () => Yd9,
        HttpInterceptingShapeSerializer: () => Jd9,
        RequestBuilder: () => G2A,
        RpcProtocol: () => Zd9,
        ToStringShapeSerializer: () => I2A,
        collectBody: () => mp,
        determineTimestampFormat: () => an1,
        extendedEncodeURIComponent: () => V91,
        requestBuilder: () => Gd9,
        resolvedPath: () => D2A
    });
    Y2A.exports = tm9(Q2A);
    var ln1 = wy(),
        mp = async (A = new Uint8Array, B) => {
            if (A instanceof Uint8Array) return ln1.Uint8ArrayBlobAdapter.mutate(A);
            if (!A) return ln1.Uint8ArrayBlobAdapter.mutate(new Uint8Array);
            let Q = B.streamCollector(A);
            return ln1.Uint8ArrayBlobAdapter.mutate(await Q)
        };

    function V91(A) {
        return encodeURIComponent(A).replace(/[!'()*]/g, function(B) {
            return "%" + B.charCodeAt(0).toString(16).toUpperCase()
        })
    }
    var J91 = bQ(),
        em9 = Ch(),
        sK1 = bQ(),
        oAA = K6(),
        tAA = Ch(),
        Ad9 = wy(),
        Z2A = class {
            constructor(A) {
                this.options = A
            }
            getRequestType() {
                return tAA.HttpRequest
            }
            getResponseType() {
                return tAA.HttpResponse
            }
            setSerdeContext(A) {
                if (this.serdeContext = A, this.serializer.setSerdeContext(A), this.deserializer.setSerdeContext(A), this.getPayloadCodec()) this.getPayloadCodec().setSerdeContext(A)
            }
            updateServiceEndpoint(A, B) {
                if ("url" in B) {
                    A.protocol = B.url.protocol, A.hostname = B.url.hostname, A.port = B.url.port ? Number(B.url.port) : void 0, A.path = B.url.pathname, A.fragment = B.url.hash || void 0, A.username = B.url.username || void 0, A.password = B.url.password || void 0;
                    for (let [Q, Z] of B.url.searchParams.entries()) {
                        if (!A.query) A.query = {};
                        A.query[Q] = Z
                    }
                    return A
                } else return A.protocol = B.protocol, A.hostname = B.hostname, A.port = B.port ? Number(B.port) : void 0, A.path = B.path, A.query = {
                    ...B.query
                }, A
            }
            setHostPrefix(A, B, Q) {
                let Z = sK1.NormalizedSchema.of(B),
                    D = sK1.NormalizedSchema.of(B.input);
                if (Z.getMergedTraits().endpoint) {
                    let G = Z.getMergedTraits().endpoint?.[0];
                    if (typeof G === "string") {
                        let F = [...D.structIterator()].filter(([, I]) => I.getMergedTraits().hostLabel);
                        for (let [I] of F) {
                            let Y = Q[I];
                            if (typeof Y !== "string") throw new Error(`@smithy/core/schema - ${I} in input must be a string as hostLabel.`);
                            G = G.replace(`{${I}}`, Y)
                        }
                        A.hostname = G + A.hostname
                    }
                }
            }
            deserializeMetadata(A) {
                return {
                    httpStatusCode: A.statusCode,
                    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
                    extendedRequestId: A.headers["x-amz-id-2"],
                    cfId: A.headers["x-amz-cf-id"]
                }
            }
            async deserializeHttpMessage(A, B, Q, Z, D) {
                let G;
                if (Z instanceof Set) G = D;
                else G = Z;
                let F = this.deserializer,
                    I = sK1.NormalizedSchema.of(A),
                    Y = [];
                for (let [W, J] of I.structIterator()) {
                    let X = J.getMemberTraits();
                    if (X.httpPayload) {
                        if (J.isStreaming())
                            if (J.isStructSchema()) {
                                let C = this.serdeContext;
                                if (!C.eventStreamMarshaller) throw new Error("@smithy/core - HttpProtocol: eventStreamMarshaller missing in serdeContext.");
                                let H = J.getMemberSchemas();
                                G[W] = C.eventStreamMarshaller.deserialize(Q.body, async (z) => {
                                    let $ = Object.keys(z).find((L) => {
                                        return L !== "__type"
                                    }) ?? "";
                                    if ($ in H) {
                                        let L = H[$];
                                        return {
                                            [$]: await F.read(L, z[$].body)
                                        }
                                    } else return {
                                        $unknown: z
                                    }
                                })
                            } else G[W] = Ad9.sdkStreamMixin(Q.body);
                        else if (Q.body) {
                            let K = await mp(Q.body, B);
                            if (K.byteLength > 0) G[W] = await F.read(J, K)
                        }
                    } else if (X.httpHeader) {
                        let V = String(X.httpHeader).toLowerCase(),
                            K = Q.headers[V];
                        if (K != null)
                            if (J.isListSchema()) {
                                let C = J.getValueSchema(),
                                    H;
                                if (C.isTimestampSchema() && C.getSchema() === sK1.SCHEMA.TIMESTAMP_DEFAULT) H = oAA.splitEvery(K, ",", 2);
                                else H = oAA.splitHeader(K);
                                let z = [];
                                for (let $ of H) z.push(await F.read([C, {
                                    httpHeader: V
                                }], $.trim()));
                                G[W] = z
                            } else G[W] = await F.read(J, K)
                    } else if (X.httpPrefixHeaders !== void 0) {
                        G[W] = {};
                        for (let [V, K] of Object.entries(Q.headers))
                            if (V.startsWith(X.httpPrefixHeaders)) G[W][V.slice(X.httpPrefixHeaders.length)] = await F.read([J.getValueSchema(), {
                                httpHeader: V
                            }], K)
                    } else if (X.httpResponseCode) G[W] = Q.statusCode;
                    else Y.push(W)
                }
                return Y
            }
        },
        Bd9 = class extends Z2A {
            async serializeRequest(A, B, Q) {
                let Z = this.serializer,
                    D = {},
                    G = {},
                    F = await Q.endpoint(),
                    I = J91.NormalizedSchema.of(A?.input),
                    Y = I.getSchema(),
                    W = !1,
                    J, X = new em9.HttpRequest({
                        protocol: "",
                        hostname: "",
                        port: void 0,
                        path: "",
                        fragment: void 0,
                        query: D,
                        headers: G,
                        body: void 0
                    });
                if (F) {
                    this.updateServiceEndpoint(X, F), this.setHostPrefix(X, A, B);
                    let K = J91.NormalizedSchema.translateTraits(A.traits);
                    if (K.http) {
                        X.method = K.http[0];
                        let [C, H] = K.http[1].split("?");
                        if (X.path == "/") X.path = C;
                        else X.path += C;
                        let z = new URLSearchParams(H ?? "");
                        Object.assign(D, Object.fromEntries(z))
                    }
                }
                let V = {
                    ...B
                };
                for (let K of Object.keys(V)) {
                    let C = I.getMemberSchema(K);
                    if (C === void 0) continue;
                    let H = C.getMergedTraits(),
                        z = V[K];
                    if (H.httpPayload)
                        if (C.isStreaming())
                            if (C.isStructSchema()) throw new Error("serialization of event streams is not yet implemented");
                            else J = z;
                    else Z.write(C, z), J = Z.flush();
                    else if (H.httpLabel) {
                        Z.write(C, z);
                        let $ = Z.flush();
                        if (X.path.includes(`{${K}+}`)) X.path = X.path.replace(`{${K}+}`, $.split("/").map(V91).join("/"));
                        else if (X.path.includes(`{${K}}`)) X.path = X.path.replace(`{${K}}`, V91($));
                        delete V[K]
                    } else if (H.httpHeader) Z.write(C, z), G[H.httpHeader.toLowerCase()] = String(Z.flush()), delete V[K];
                    else if (typeof H.httpPrefixHeaders === "string") {
                        for (let [$, L] of Object.entries(z)) {
                            let N = H.httpPrefixHeaders + $;
                            Z.write([C.getValueSchema(), {
                                httpHeader: N
                            }], L), G[N.toLowerCase()] = Z.flush()
                        }
                        delete V[K]
                    } else if (H.httpQuery || H.httpQueryParams) this.serializeQuery(C, z, D), delete V[K];
                    else W = !0
                }
                if (W && B) Z.write(Y, V), J = Z.flush();
                return X.headers = G, X.query = D, X.body = J, X
            }
            serializeQuery(A, B, Q) {
                let Z = this.serializer,
                    D = A.getMergedTraits();
                if (D.httpQueryParams) {
                    for (let [G, F] of Object.entries(B))
                        if (!(G in Q)) this.serializeQuery(J91.NormalizedSchema.of([A.getValueSchema(), {
                            ...D,
                            httpQuery: G,
                            httpQueryParams: void 0
                        }]), F, Q);
                    return
                }
                if (A.isListSchema()) {
                    let G = !!A.getMergedTraits().sparse,
                        F = [];
                    for (let I of B) {
                        Z.write([A.getValueSchema(), D], I);
                        let Y = Z.flush();
                        if (G || Y !== void 0) F.push(Y)
                    }
                    Q[D.httpQuery] = F
                } else Z.write([A, D], B), Q[D.httpQuery] = Z.flush()
            }
            async deserializeResponse(A, B, Q) {
                let Z = this.deserializer,
                    D = J91.NormalizedSchema.of(A.output),
                    G = {};
                if (Q.statusCode >= 300) {
                    let Y = await mp(Q.body, B);
                    if (Y.byteLength > 0) Object.assign(G, await Z.read(J91.SCHEMA.DOCUMENT, Y));
                    throw await this.handleError(A, B, Q, G, this.deserializeMetadata(Q)), new Error("@smithy/core/protocols - HTTP Protocol error handler failed to throw.")
                }
                for (let Y in Q.headers) {
                    let W = Q.headers[Y];
                    delete Q.headers[Y], Q.headers[Y.toLowerCase()] = W
                }
                let F = await this.deserializeHttpMessage(D, B, Q, G);
                if (F.length) {
                    let Y = await mp(Q.body, B);
                    if (Y.byteLength > 0) {
                        let W = await Z.read(D, Y);
                        for (let J of F) G[J] = W[J]
                    }
                }
                return {
                    $metadata: this.deserializeMetadata(Q),
                    ...G
                }
            }
        },
        pn1 = bQ(),
        Qd9 = Ch(),
        Zd9 = class extends Z2A {
            async serializeRequest(A, B, Q) {
                let Z = this.serializer,
                    D = {},
                    G = {},
                    F = await Q.endpoint(),
                    Y = pn1.NormalizedSchema.of(A?.input).getSchema(),
                    W, J = new Qd9.HttpRequest({
                        protocol: "",
                        hostname: "",
                        port: void 0,
                        path: "/",
                        fragment: void 0,
                        query: D,
                        headers: G,
                        body: void 0
                    });
                if (F) this.updateServiceEndpoint(J, F), this.setHostPrefix(J, A, B);
                let X = {
                    ...B
                };
                if (B) Z.write(Y, X), W = Z.flush();
                return J.headers = G, J.query = D, J.body = W, J.method = "POST", J
            }
            async deserializeResponse(A, B, Q) {
                let Z = this.deserializer,
                    D = pn1.NormalizedSchema.of(A.output),
                    G = {};
                if (Q.statusCode >= 300) {
                    let Y = await mp(Q.body, B);
                    if (Y.byteLength > 0) Object.assign(G, await Z.read(pn1.SCHEMA.DOCUMENT, Y));
                    throw await this.handleError(A, B, Q, G, this.deserializeMetadata(Q)), new Error("@smithy/core/protocols - RPC Protocol error handler failed to throw.")
                }
                for (let Y in Q.headers) {
                    let W = Q.headers[Y];
                    delete Q.headers[Y], Q.headers[Y.toLowerCase()] = W
                }
                let F = await mp(Q.body, B);
                if (F.byteLength > 0) Object.assign(G, await Z.read(D, F));
                return {
                    $metadata: this.deserializeMetadata(Q),
                    ...G
                }
            }
        },
        Dd9 = Ch(),
        D2A = (A, B, Q, Z, D, G) => {
            if (B != null && B[Q] !== void 0) {
                let F = Z();
                if (F.length <= 0) throw new Error("Empty value provided for input HTTP label: " + Q + ".");
                A = A.replace(D, G ? F.split("/").map((I) => V91(I)).join("/") : V91(F))
            } else throw new Error("No value provided for input HTTP label: " + Q + ".");
            return A
        };

    function Gd9(A, B) {
        return new G2A(A, B)
    }
    var G2A = class {
            constructor(A, B) {
                this.input = A, this.context = B, this.query = {}, this.method = "", this.headers = {}, this.path = "", this.body = null, this.hostname = "", this.resolvePathStack = []
            }
            async build() {
                let {
                    hostname: A,
                    protocol: B = "https",
                    port: Q,
                    path: Z
                } = await this.context.endpoint();
                this.path = Z;
                for (let D of this.resolvePathStack) D(this.path);
                return new Dd9.HttpRequest({
                    protocol: B,
                    hostname: this.hostname || A,
                    port: Q,
                    method: this.method,
                    path: this.path,
                    query: this.query,
                    body: this.body,
                    headers: this.headers
                })
            }
            hn(A) {
                return this.hostname = A, this
            }
            bp(A) {
                return this.resolvePathStack.push((B) => {
                    this.path = `${B?.endsWith("/")?B.slice(0,-1):B||""}` + A
                }), this
            }
            p(A, B, Q, Z) {
                return this.resolvePathStack.push((D) => {
                    this.path = D2A(D, this.input, A, B, Q, Z)
                }), this
            }
            h(A) {
                return this.headers = A, this
            }
            q(A) {
                return this.query = A, this
            }
            b(A) {
                return this.body = A, this
            }
            m(A) {
                return this.method = A, this
            }
        },
        rK1 = bQ(),
        up = K6(),
        eAA = cn1(),
        Fd9 = nB(),
        X91 = bQ();

    function an1(A, B) {
        if (B.timestampFormat.useTrait) {
            if (A.isTimestampSchema() && (A.getSchema() === X91.SCHEMA.TIMESTAMP_DATE_TIME || A.getSchema() === X91.SCHEMA.TIMESTAMP_HTTP_DATE || A.getSchema() === X91.SCHEMA.TIMESTAMP_EPOCH_SECONDS)) return A.getSchema()
        }
        let {
            httpLabel: Q,
            httpPrefixHeaders: Z,
            httpHeader: D,
            httpQuery: G
        } = A.getMergedTraits();
        return (B.httpBindings ? typeof Z === "string" || Boolean(D) ? X91.SCHEMA.TIMESTAMP_HTTP_DATE : Boolean(G) || Boolean(Q) ? X91.SCHEMA.TIMESTAMP_DATE_TIME : void 0 : void 0) ?? B.timestampFormat.default
    }
    var F2A = class {
            constructor(A) {
                this.settings = A
            }
            setSerdeContext(A) {
                this.serdeContext = A
            }
            read(A, B) {
                let Q = rK1.NormalizedSchema.of(A);
                if (Q.isListSchema()) return up.splitHeader(B).map((Z) => this.read(Q.getValueSchema(), Z));
                if (Q.isBlobSchema()) return (this.serdeContext?.base64Decoder ?? eAA.fromBase64)(B);
                if (Q.isTimestampSchema()) switch (an1(Q, this.settings)) {
                    case rK1.SCHEMA.TIMESTAMP_DATE_TIME:
                        return up.parseRfc3339DateTimeWithOffset(B);
                    case rK1.SCHEMA.TIMESTAMP_HTTP_DATE:
                        return up.parseRfc7231DateTime(B);
                    case rK1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                        return up.parseEpochTimestamp(B);
                    default:
                        return console.warn("Missing timestamp format, parsing value with Date constructor:", B), new Date(B)
                }
                if (Q.isStringSchema()) {
                    let Z = Q.getMergedTraits().mediaType,
                        D = B;
                    if (Z) {
                        if (Q.getMergedTraits().httpHeader) D = this.base64ToUtf8(D);
                        if (Z === "application/json" || Z.endsWith("+json")) D = up.LazyJsonString.from(D);
                        return D
                    }
                }
                switch (!0) {
                    case Q.isNumericSchema():
                        return Number(B);
                    case Q.isBigIntegerSchema():
                        return BigInt(B);
                    case Q.isBigDecimalSchema():
                        return new up.NumericValue(B, "bigDecimal");
                    case Q.isBooleanSchema():
                        return String(B).toLowerCase() === "true"
                }
                return B
            }
            base64ToUtf8(A) {
                return (this.serdeContext?.utf8Encoder ?? Fd9.toUtf8)((this.serdeContext?.base64Decoder ?? eAA.fromBase64)(A))
            }
        },
        Id9 = bQ(),
        A2A = nB(),
        Yd9 = class {
            constructor(A, B) {
                this.codecDeserializer = A, this.stringDeserializer = new F2A(B)
            }
            setSerdeContext(A) {
                this.stringDeserializer.setSerdeContext(A), this.codecDeserializer.setSerdeContext(A), this.serdeContext = A
            }
            read(A, B) {
                let Q = Id9.NormalizedSchema.of(A),
                    Z = Q.getMergedTraits(),
                    D = this.serdeContext?.utf8Encoder ?? A2A.toUtf8;
                if (Z.httpHeader || Z.httpResponseCode) return this.stringDeserializer.read(Q, D(B));
                if (Z.httpPayload) {
                    if (Q.isBlobSchema()) {
                        let G = this.serdeContext?.utf8Decoder ?? A2A.fromUtf8;
                        if (typeof B === "string") return G(B);
                        return B
                    } else if (Q.isStringSchema()) {
                        if ("byteLength" in B) return D(B);
                        return B
                    }
                }
                return this.codecDeserializer.read(Q, B)
            }
        },
        Wd9 = bQ(),
        oK1 = bQ(),
        in1 = K6(),
        B2A = cn1(),
        I2A = class {
            constructor(A) {
                this.settings = A, this.stringBuffer = "", this.serdeContext = void 0
            }
            setSerdeContext(A) {
                this.serdeContext = A
            }
            write(A, B) {
                let Q = oK1.NormalizedSchema.of(A);
                switch (typeof B) {
                    case "object":
                        if (B === null) {
                            this.stringBuffer = "null";
                            return
                        }
                        if (Q.isTimestampSchema()) {
                            if (!(B instanceof Date)) throw new Error(`@smithy/core/protocols - received non-Date value ${B} when schema expected Date in ${Q.getName(!0)}`);
                            switch (an1(Q, this.settings)) {
                                case oK1.SCHEMA.TIMESTAMP_DATE_TIME:
                                    this.stringBuffer = B.toISOString().replace(".000Z", "Z");
                                    break;
                                case oK1.SCHEMA.TIMESTAMP_HTTP_DATE:
                                    this.stringBuffer = in1.dateToUtcString(B);
                                    break;
                                case oK1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                                    this.stringBuffer = String(B.getTime() / 1000);
                                    break;
                                default:
                                    console.warn("Missing timestamp format, using epoch seconds", B), this.stringBuffer = String(B.getTime() / 1000)
                            }
                            return
                        }
                        if (Q.isBlobSchema() && "byteLength" in B) {
                            this.stringBuffer = (this.serdeContext?.base64Encoder ?? B2A.toBase64)(B);
                            return
                        }
                        if (Q.isListSchema() && Array.isArray(B)) {
                            let G = "";
                            for (let F of B) {
                                this.write([Q.getValueSchema(), Q.getMergedTraits()], F);
                                let I = this.flush(),
                                    Y = Q.getValueSchema().isTimestampSchema() ? I : in1.quoteHeader(I);
                                if (G !== "") G += ", ";
                                G += Y
                            }
                            this.stringBuffer = G;
                            return
                        }
                        this.stringBuffer = JSON.stringify(B, null, 2);
                        break;
                    case "string":
                        let Z = Q.getMergedTraits().mediaType,
                            D = B;
                        if (Z) {
                            if (Z === "application/json" || Z.endsWith("+json")) D = in1.LazyJsonString.from(D);
                            if (Q.getMergedTraits().httpHeader) {
                                this.stringBuffer = (this.serdeContext?.base64Encoder ?? B2A.toBase64)(D.toString());
                                return
                            }
                        }
                        this.stringBuffer = B;
                        break;
                    default:
                        this.stringBuffer = String(B)
                }
            }
            flush() {
                let A = this.stringBuffer;
                return this.stringBuffer = "", A
            }
        },
        Jd9 = class {
            constructor(A, B, Q = new I2A(B)) {
                this.codecSerializer = A, this.stringSerializer = Q
            }
            setSerdeContext(A) {
                this.codecSerializer.setSerdeContext(A), this.stringSerializer.setSerdeContext(A)
            }
            write(A, B) {
                let Q = Wd9.NormalizedSchema.of(A),
                    Z = Q.getMergedTraits();
                if (Z.httpHeader || Z.httpLabel || Z.httpQuery) {
                    this.stringSerializer.write(Q, B), this.buffer = this.stringSerializer.flush();
                    return
                }
                return this.codecSerializer.write(Q, B)
            }
            flush() {
                if (this.buffer !== void 0) {
                    let A = this.buffer;
                    return this.buffer = void 0, A
                }
                return this.codecSerializer.flush()
            }
        }
});