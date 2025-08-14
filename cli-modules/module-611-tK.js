var tK = E((rQ5, kRA) => {
    var {
        Transform: qRQ
    } = W1("node:stream"), zRA = W1("node:zlib"), {
        redirectStatusSet: NRQ,
        referrerPolicySet: LRQ,
        badPortsSet: MRQ
    } = xQ1(), {
        getGlobalOrigin: ERA
    } = J00(), {
        collectASequenceOfCodePoints: mh,
        collectAnHTTPQuotedString: RRQ,
        removeChars: ORQ,
        parseMIMEType: TRQ
    } = qV(), {
        performance: PRQ
    } = W1("node:perf_hooks"), {
        isBlobLike: SRQ,
        ReadableStreamFrom: jRQ,
        isValidHTTPToken: URA,
        normalizedMethodRecordsBase: yRQ
    } = e4(), dh = W1("node:assert"), {
        isUint8Array: kRQ
    } = W1("node:util/types"), {
        webidl: bQ1
    } = LY(), wRA = [], iE1;
    try {
        iE1 = W1("node:crypto");
        let A = ["sha256", "sha384", "sha512"];
        wRA = iE1.getHashes().filter((B) => A.includes(B))
    } catch {}

    function $RA(A) {
        let B = A.urlList,
            Q = B.length;
        return Q === 0 ? null : B[Q - 1].toString()
    }

    function _RQ(A, B) {
        if (!NRQ.has(A.status)) return null;
        let Q = A.headersList.get("location", !0);
        if (Q !== null && NRA(Q)) {
            if (!qRA(Q)) Q = xRQ(Q);
            Q = new URL(Q, $RA(A))
        }
        if (Q && !Q.hash) Q.hash = B;
        return Q
    }

    function qRA(A) {
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q > 126 || Q < 32) return !1
        }
        return !0
    }

    function xRQ(A) {
        return Buffer.from(A, "binary").toString("utf8")
    }

    function hQ1(A) {
        return A.urlList[A.urlList.length - 1]
    }

    function vRQ(A) {
        let B = hQ1(A);
        if (TRA(B) && MRQ.has(B.port)) return "blocked";
        return "allowed"
    }

    function bRQ(A) {
        return A instanceof Error || (A?.constructor?.name === "Error" || A?.constructor?.name === "DOMException")
    }

    function fRQ(A) {
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (!(Q === 9 || Q >= 32 && Q <= 126 || Q >= 128 && Q <= 255)) return !1
        }
        return !0
    }
    var hRQ = URA;

    function NRA(A) {
        return (A[0] === "\t" || A[0] === " " || A[A.length - 1] === "\t" || A[A.length - 1] === " " || A.includes(`
`) || A.includes("\r") || A.includes("\x00")) === !1
    }

    function gRQ(A, B) {
        let {
            headersList: Q
        } = B, Z = (Q.get("referrer-policy", !0) ?? "").split(","), D = "";
        if (Z.length > 0)
            for (let G = Z.length; G !== 0; G--) {
                let F = Z[G - 1].trim();
                if (LRQ.has(F)) {
                    D = F;
                    break
                }
            }
        if (D !== "") A.referrerPolicy = D
    }

    function uRQ() {
        return "allowed"
    }

    function mRQ() {
        return "success"
    }

    function dRQ() {
        return "success"
    }

    function cRQ(A) {
        let B = null;
        B = A.mode, A.headersList.set("sec-fetch-mode", B, !0)
    }

    function lRQ(A) {
        let B = A.origin;
        if (B === "client" || B === void 0) return;
        if (A.responseTainting === "cors" || A.mode === "websocket") A.headersList.append("origin", B, !0);
        else if (A.method !== "GET" && A.method !== "HEAD") {
            switch (A.referrerPolicy) {
                case "no-referrer":
                    B = null;
                    break;
                case "no-referrer-when-downgrade":
                case "strict-origin":
                case "strict-origin-when-cross-origin":
                    if (A.origin && C00(A.origin) && !C00(hQ1(A))) B = null;
                    break;
                case "same-origin":
                    if (!nE1(A, hQ1(A))) B = null;
                    break;
                default:
            }
            A.headersList.append("origin", B, !0)
        }
    }

    function Un(A, B) {
        return A
    }

    function pRQ(A, B, Q) {
        if (!A?.startTime || A.startTime < B) return {
            domainLookupStartTime: B,
            domainLookupEndTime: B,
            connectionStartTime: B,
            connectionEndTime: B,
            secureConnectionStartTime: B,
            ALPNNegotiatedProtocol: A?.ALPNNegotiatedProtocol
        };
        return {
            domainLookupStartTime: Un(A.domainLookupStartTime, Q),
            domainLookupEndTime: Un(A.domainLookupEndTime, Q),
            connectionStartTime: Un(A.connectionStartTime, Q),
            connectionEndTime: Un(A.connectionEndTime, Q),
            secureConnectionStartTime: Un(A.secureConnectionStartTime, Q),
            ALPNNegotiatedProtocol: A.ALPNNegotiatedProtocol
        }
    }

    function iRQ(A) {
        return Un(PRQ.now(), A)
    }

    function nRQ(A) {
        return {
            startTime: A.startTime ?? 0,
            redirectStartTime: 0,
            redirectEndTime: 0,
            postRedirectStartTime: A.startTime ?? 0,
            finalServiceWorkerStartTime: 0,
            finalNetworkResponseStartTime: 0,
            finalNetworkRequestStartTime: 0,
            endTime: 0,
            encodedBodySize: 0,
            decodedBodySize: 0,
            finalConnectionTimingInfo: null
        }
    }

    function LRA() {
        return {
            referrerPolicy: "strict-origin-when-cross-origin"
        }
    }

    function aRQ(A) {
        return {
            referrerPolicy: A.referrerPolicy
        }
    }

    function sRQ(A) {
        let B = A.referrerPolicy;
        dh(B);
        let Q = null;
        if (A.referrer === "client") {
            let I = ERA();
            if (!I || I.origin === "null") return "no-referrer";
            Q = new URL(I)
        } else if (A.referrer instanceof URL) Q = A.referrer;
        let Z = K00(Q),
            D = K00(Q, !0);
        if (Z.toString().length > 4096) Z = D;
        let G = nE1(A, Z),
            F = fQ1(Z) && !fQ1(A.url);
        switch (B) {
            case "origin":
                return D != null ? D : K00(Q, !0);
            case "unsafe-url":
                return Z;
            case "same-origin":
                return G ? D : "no-referrer";
            case "origin-when-cross-origin":
                return G ? Z : D;
            case "strict-origin-when-cross-origin": {
                let I = hQ1(A);
                if (nE1(Z, I)) return Z;
                if (fQ1(Z) && !fQ1(I)) return "no-referrer";
                return D
            }
            case "strict-origin":
            case "no-referrer-when-downgrade":
            default:
                return F ? "no-referrer" : D
        }
    }

    function K00(A, B) {
        if (dh(A instanceof URL), A = new URL(A), A.protocol === "file:" || A.protocol === "about:" || A.protocol === "blank:") return "no-referrer";
        if (A.username = "", A.password = "", A.hash = "", B) A.pathname = "", A.search = "";
        return A
    }

    function fQ1(A) {
        if (!(A instanceof URL)) return !1;
        if (A.href === "about:blank" || A.href === "about:srcdoc") return !0;
        if (A.protocol === "data:") return !0;
        if (A.protocol === "file:") return !0;
        return B(A.origin);

        function B(Q) {
            if (Q == null || Q === "null") return !1;
            let Z = new URL(Q);
            if (Z.protocol === "https:" || Z.protocol === "wss:") return !0;
            if (/^127(?:\.[0-9]+){0,2}\.[0-9]+$|^\[(?:0*:)*?:?0*1\]$/.test(Z.hostname) || (Z.hostname === "localhost" || Z.hostname.includes("localhost.")) || Z.hostname.endsWith(".localhost")) return !0;
            return !1
        }
    }

    function rRQ(A, B) {
        if (iE1 === void 0) return !0;
        let Q = MRA(B);
        if (Q === "no metadata") return !0;
        if (Q.length === 0) return !0;
        let Z = tRQ(Q),
            D = eRQ(Q, Z);
        for (let G of D) {
            let {
                algo: F,
                hash: I
            } = G, Y = iE1.createHash(F).update(A).digest("base64");
            if (Y[Y.length - 1] === "=")
                if (Y[Y.length - 2] === "=") Y = Y.slice(0, -2);
                else Y = Y.slice(0, -1);
            if (AOQ(Y, I)) return !0
        }
        return !1
    }
    var oRQ = /(?<algo>sha256|sha384|sha512)-((?<hash>[A-Za-z0-9+/]+|[A-Za-z0-9_-]+)={0,2}(?:\s|$)( +[!-~]*)?)?/i;

    function MRA(A) {
        let B = [],
            Q = !0;
        for (let Z of A.split(" ")) {
            Q = !1;
            let D = oRQ.exec(Z);
            if (D === null || D.groups === void 0 || D.groups.algo === void 0) continue;
            let G = D.groups.algo.toLowerCase();
            if (wRA.includes(G)) B.push(D.groups)
        }
        if (Q === !0) return "no metadata";
        return B
    }

    function tRQ(A) {
        let B = A[0].algo;
        if (B[3] === "5") return B;
        for (let Q = 1; Q < A.length; ++Q) {
            let Z = A[Q];
            if (Z.algo[3] === "5") {
                B = "sha512";
                break
            } else if (B[3] === "3") continue;
            else if (Z.algo[3] === "3") B = "sha384"
        }
        return B
    }

    function eRQ(A, B) {
        if (A.length === 1) return A;
        let Q = 0;
        for (let Z = 0; Z < A.length; ++Z)
            if (A[Z].algo === B) A[Q++] = A[Z];
        return A.length = Q, A
    }

    function AOQ(A, B) {
        if (A.length !== B.length) return !1;
        for (let Q = 0; Q < A.length; ++Q)
            if (A[Q] !== B[Q]) {
                if (A[Q] === "+" && B[Q] === "-" || A[Q] === "/" && B[Q] === "_") continue;
                return !1
            } return !0
    }

    function BOQ(A) {}

    function nE1(A, B) {
        if (A.origin === B.origin && A.origin === "null") return !0;
        if (A.protocol === B.protocol && A.hostname === B.hostname && A.port === B.port) return !0;
        return !1
    }

    function QOQ() {
        let A, B;
        return {
            promise: new Promise((Z, D) => {
                A = Z, B = D
            }),
            resolve: A,
            reject: B
        }
    }

    function ZOQ(A) {
        return A.controller.state === "aborted"
    }

    function DOQ(A) {
        return A.controller.state === "aborted" || A.controller.state === "terminated"
    }

    function GOQ(A) {
        return yRQ[A.toLowerCase()] ?? A
    }

    function FOQ(A) {
        let B = JSON.stringify(A);
        if (B === void 0) throw new TypeError("Value is not JSON serializable");
        return dh(typeof B === "string"), B
    }
    var IOQ = Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));

    function RRA(A, B, Q = 0, Z = 1) {
        class D {
            #A;
            #B;
            #Q;
            constructor(G, F) {
                this.#A = G, this.#B = F, this.#Q = 0
            }
            next() {
                if (typeof this !== "object" || this === null || !(#A in this)) throw new TypeError(`'next' called on an object that does not implement interface ${A} Iterator.`);
                let G = this.#Q,
                    F = this.#A[B],
                    I = F.length;
                if (G >= I) return {
                    value: void 0,
                    done: !0
                };
                let {
                    [Q]: Y, [Z]: W
                } = F[G];
                this.#Q = G + 1;
                let J;
                switch (this.#B) {
                    case "key":
                        J = Y;
                        break;
                    case "value":
                        J = W;
                        break;
                    case "key+value":
                        J = [Y, W];
                        break
                }
                return {
                    value: J,
                    done: !1
                }
            }
        }
        return delete D.prototype.constructor, Object.setPrototypeOf(D.prototype, IOQ), Object.defineProperties(D.prototype, {
                [Symbol.toStringTag]: {
                    writable: !1,
                    enumerable: !1,
                    configurable: !0,
                    value: `${A} Iterator`
                },
                next: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0
                }
            }),
            function(G, F) {
                return new D(G, F)
            }
    }

    function YOQ(A, B, Q, Z = 0, D = 1) {
        let G = RRA(A, Q, Z, D),
            F = {
                keys: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0,
                    value: function I() {
                        return bQ1.brandCheck(this, B), G(this, "key")
                    }
                },
                values: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0,
                    value: function I() {
                        return bQ1.brandCheck(this, B), G(this, "value")
                    }
                },
                entries: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0,
                    value: function I() {
                        return bQ1.brandCheck(this, B), G(this, "key+value")
                    }
                },
                forEach: {
                    writable: !0,
                    enumerable: !0,
                    configurable: !0,
                    value: function I(Y, W = globalThis) {
                        if (bQ1.brandCheck(this, B), bQ1.argumentLengthCheck(arguments, 1, `${A}.forEach`), typeof Y !== "function") throw new TypeError(`Failed to execute 'forEach' on '${A}': parameter 1 is not of type 'Function'.`);
                        for (let {
                                0: J,
                                1: X
                            }
                            of G(this, "key+value")) Y.call(W, X, J, this)
                    }
                }
            };
        return Object.defineProperties(B.prototype, {
            ...F,
            [Symbol.iterator]: {
                writable: !0,
                enumerable: !1,
                configurable: !0,
                value: F.entries.value
            }
        })
    }
    async function WOQ(A, B, Q) {
        let Z = B,
            D = Q,
            G;
        try {
            G = A.stream.getReader()
        } catch (F) {
            D(F);
            return
        }
        try {
            Z(await ORA(G))
        } catch (F) {
            D(F)
        }
    }

    function JOQ(A) {
        return A instanceof ReadableStream || A[Symbol.toStringTag] === "ReadableStream" && typeof A.tee === "function"
    }

    function XOQ(A) {
        try {
            A.close(), A.byobRequest?.respond(0)
        } catch (B) {
            if (!B.message.includes("Controller is already closed") && !B.message.includes("ReadableStream is already closed")) throw B
        }
    }
    var VOQ = /[^\x00-\xFF]/;

    function pE1(A) {
        return dh(!VOQ.test(A)), A
    }
    async function ORA(A) {
        let B = [],
            Q = 0;
        while (!0) {
            let {
                done: Z,
                value: D
            } = await A.read();
            if (Z) return Buffer.concat(B, Q);
            if (!kRQ(D)) throw new TypeError("Received non-Uint8Array chunk");
            B.push(D), Q += D.length
        }
    }

    function KOQ(A) {
        dh("protocol" in A);
        let B = A.protocol;
        return B === "about:" || B === "blob:" || B === "data:"
    }

    function C00(A) {
        return typeof A === "string" && A[5] === ":" && A[0] === "h" && A[1] === "t" && A[2] === "t" && A[3] === "p" && A[4] === "s" || A.protocol === "https:"
    }

    function TRA(A) {
        dh("protocol" in A);
        let B = A.protocol;
        return B === "http:" || B === "https:"
    }

    function COQ(A, B) {
        let Q = A;
        if (!Q.startsWith("bytes")) return "failure";
        let Z = {
            position: 5
        };
        if (B) mh((Y) => Y === "\t" || Y === " ", Q, Z);
        if (Q.charCodeAt(Z.position) !== 61) return "failure";
        if (Z.position++, B) mh((Y) => Y === "\t" || Y === " ", Q, Z);
        let D = mh((Y) => {
                let W = Y.charCodeAt(0);
                return W >= 48 && W <= 57
            }, Q, Z),
            G = D.length ? Number(D) : null;
        if (B) mh((Y) => Y === "\t" || Y === " ", Q, Z);
        if (Q.charCodeAt(Z.position) !== 45) return "failure";
        if (Z.position++, B) mh((Y) => Y === "\t" || Y === " ", Q, Z);
        let F = mh((Y) => {
                let W = Y.charCodeAt(0);
                return W >= 48 && W <= 57
            }, Q, Z),
            I = F.length ? Number(F) : null;
        if (Z.position < Q.length) return "failure";
        if (I === null && G === null) return "failure";
        if (G > I) return "failure";
        return {
            rangeStartValue: G,
            rangeEndValue: I
        }
    }

    function HOQ(A, B, Q) {
        let Z = "bytes ";
        return Z += pE1(`${A}`), Z += "-", Z += pE1(`${B}`), Z += "/", Z += pE1(`${Q}`), Z
    }
    class PRA extends qRQ {
        #A;
        constructor(A) {
            super();
            this.#A = A
        }
        _transform(A, B, Q) {
            if (!this._inflateStream) {
                if (A.length === 0) {
                    Q();
                    return
                }
                this._inflateStream = (A[0] & 15) === 8 ? zRA.createInflate(this.#A) : zRA.createInflateRaw(this.#A), this._inflateStream.on("data", this.push.bind(this)), this._inflateStream.on("end", () => this.push(null)), this._inflateStream.on("error", (Z) => this.destroy(Z))
            }
            this._inflateStream.write(A, B, Q)
        }
        _final(A) {
            if (this._inflateStream) this._inflateStream.end(), this._inflateStream = null;
            A()
        }
    }

    function zOQ(A) {
        return new PRA(A)
    }

    function EOQ(A) {
        let B = null,
            Q = null,
            Z = null,
            D = SRA("content-type", A);
        if (D === null) return "failure";
        for (let G of D) {
            let F = TRQ(G);
            if (F === "failure" || F.essence === "*/*") continue;
            if (Z = F, Z.essence !== Q) {
                if (B = null, Z.parameters.has("charset")) B = Z.parameters.get("charset");
                Q = Z.essence
            } else if (!Z.parameters.has("charset") && B !== null) Z.parameters.set("charset", B)
        }
        if (Z == null) return "failure";
        return Z
    }

    function UOQ(A) {
        let B = A,
            Q = {
                position: 0
            },
            Z = [],
            D = "";
        while (Q.position < B.length) {
            if (D += mh((G) => G !== '"' && G !== ",", B, Q), Q.position < B.length)
                if (B.charCodeAt(Q.position) === 34) {
                    if (D += RRQ(B, Q), Q.position < B.length) continue
                } else dh(B.charCodeAt(Q.position) === 44), Q.position++;
            D = ORQ(D, !0, !0, (G) => G === 9 || G === 32), Z.push(D), D = ""
        }
        return Z
    }

    function SRA(A, B) {
        let Q = B.get(A, !0);
        if (Q === null) return null;
        return UOQ(Q)
    }
    var wOQ = new TextDecoder;

    function $OQ(A) {
        if (A.length === 0) return "";
        if (A[0] === 239 && A[1] === 187 && A[2] === 191) A = A.subarray(3);
        return wOQ.decode(A)
    }
    class jRA {
        get baseUrl() {
            return ERA()
        }
        get origin() {
            return this.baseUrl?.origin
        }
        policyContainer = LRA()
    }
    class yRA {
        settingsObject = new jRA
    }
    var qOQ = new yRA;
    kRA.exports = {
        isAborted: ZOQ,
        isCancelled: DOQ,
        isValidEncodedURL: qRA,
        createDeferredPromise: QOQ,
        ReadableStreamFrom: jRQ,
        tryUpgradeRequestToAPotentiallyTrustworthyURL: BOQ,
        clampAndCoarsenConnectionTimingInfo: pRQ,
        coarsenedSharedCurrentTime: iRQ,
        determineRequestsReferrer: sRQ,
        makePolicyContainer: LRA,
        clonePolicyContainer: aRQ,
        appendFetchMetadata: cRQ,
        appendRequestOriginHeader: lRQ,
        TAOCheck: dRQ,
        corsCheck: mRQ,
        crossOriginResourcePolicyCheck: uRQ,
        createOpaqueTimingInfo: nRQ,
        setRequestReferrerPolicyOnRedirect: gRQ,
        isValidHTTPToken: URA,
        requestBadPort: vRQ,
        requestCurrentURL: hQ1,
        responseURL: $RA,
        responseLocationURL: _RQ,
        isBlobLike: SRQ,
        isURLPotentiallyTrustworthy: fQ1,
        isValidReasonPhrase: fRQ,
        sameOrigin: nE1,
        normalizeMethod: GOQ,
        serializeJavascriptValueToJSONString: FOQ,
        iteratorMixin: YOQ,
        createIterator: RRA,
        isValidHeaderName: hRQ,
        isValidHeaderValue: NRA,
        isErrorLike: bRQ,
        fullyReadBody: WOQ,
        bytesMatch: rRQ,
        isReadableStreamLike: JOQ,
        readableStreamClose: XOQ,
        isomorphicEncode: pE1,
        urlIsLocal: KOQ,
        urlHasHttpsScheme: C00,
        urlIsHttpHttpsScheme: TRA,
        readAllBytes: ORA,
        simpleRangeHeaderValue: COQ,
        buildContentRange: HOQ,
        parseMetadata: MRA,
        createInflate: zOQ,
        extractMimeType: EOQ,
        getDecodeSplit: SRA,
        utf8DecodeBytes: $OQ,
        environmentSettingsObject: qOQ
    }
});