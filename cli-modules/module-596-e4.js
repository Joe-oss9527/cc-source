var e4 = E((vQ5, YMA) => {
    var jQ1 = W1("node:assert"),
        {
            kDestroyed: aLA,
            kBodyUsed: Wn,
            kListeners: m10,
            kBody: nLA
        } = XZ(),
        {
            IncomingMessage: zLQ
        } = W1("node:http"),
        xE1 = W1("node:stream"),
        ELQ = W1("node:net"),
        {
            Blob: ULQ
        } = W1("node:buffer"),
        wLQ = W1("node:util"),
        {
            stringify: $LQ
        } = W1("node:querystring"),
        {
            EventEmitter: qLQ
        } = W1("node:events"),
        {
            InvalidArgumentError: JI
        } = E5(),
        {
            headerNameLowerCasedRecord: NLQ
        } = kE1(),
        {
            tree: sLA
        } = iLA(),
        [LLQ, MLQ] = process.versions.node.split(".").map((A) => Number(A));
    class d10 {
        constructor(A) {
            this[nLA] = A, this[Wn] = !1
        }
        async * [Symbol.asyncIterator]() {
            jQ1(!this[Wn], "disturbed"), this[Wn] = !0, yield* this[nLA]
        }
    }

    function RLQ(A) {
        if (vE1(A)) {
            if (AMA(A) === 0) A.on("data", function() {
                jQ1(!1)
            });
            if (typeof A.readableDidRead !== "boolean") A[Wn] = !1, qLQ.prototype.on.call(A, "data", function() {
                this[Wn] = !0
            });
            return A
        } else if (A && typeof A.pipeTo === "function") return new d10(A);
        else if (A && typeof A !== "string" && !ArrayBuffer.isView(A) && eLA(A)) return new d10(A);
        else return A
    }

    function OLQ() {}

    function vE1(A) {
        return A && typeof A === "object" && typeof A.pipe === "function" && typeof A.on === "function"
    }

    function rLA(A) {
        if (A === null) return !1;
        else if (A instanceof ULQ) return !0;
        else if (typeof A !== "object") return !1;
        else {
            let B = A[Symbol.toStringTag];
            return (B === "Blob" || B === "File") && (("stream" in A) && typeof A.stream === "function" || ("arrayBuffer" in A) && typeof A.arrayBuffer === "function")
        }
    }

    function TLQ(A, B) {
        if (A.includes("?") || A.includes("#")) throw new Error('Query params cannot be passed when url already contains "?" or "#".');
        let Q = $LQ(B);
        if (Q) A += "?" + Q;
        return A
    }

    function oLA(A) {
        let B = parseInt(A, 10);
        return B === Number(A) && B >= 0 && B <= 65535
    }

    function _E1(A) {
        return A != null && A[0] === "h" && A[1] === "t" && A[2] === "t" && A[3] === "p" && (A[4] === ":" || A[4] === "s" && A[5] === ":")
    }

    function tLA(A) {
        if (typeof A === "string") {
            if (A = new URL(A), !_E1(A.origin || A.protocol)) throw new JI("Invalid URL protocol: the URL must start with `http:` or `https:`.");
            return A
        }
        if (!A || typeof A !== "object") throw new JI("Invalid URL: The URL argument must be a non-null object.");
        if (!(A instanceof URL)) {
            if (A.port != null && A.port !== "" && oLA(A.port) === !1) throw new JI("Invalid URL: port must be a valid integer or a string representation of an integer.");
            if (A.path != null && typeof A.path !== "string") throw new JI("Invalid URL path: the path must be a string or null/undefined.");
            if (A.pathname != null && typeof A.pathname !== "string") throw new JI("Invalid URL pathname: the pathname must be a string or null/undefined.");
            if (A.hostname != null && typeof A.hostname !== "string") throw new JI("Invalid URL hostname: the hostname must be a string or null/undefined.");
            if (A.origin != null && typeof A.origin !== "string") throw new JI("Invalid URL origin: the origin must be a string or null/undefined.");
            if (!_E1(A.origin || A.protocol)) throw new JI("Invalid URL protocol: the URL must start with `http:` or `https:`.");
            let B = A.port != null ? A.port : A.protocol === "https:" ? 443 : 80,
                Q = A.origin != null ? A.origin : `${A.protocol||""}//${A.hostname||""}:${B}`,
                Z = A.path != null ? A.path : `${A.pathname||""}${A.search||""}`;
            if (Q[Q.length - 1] === "/") Q = Q.slice(0, Q.length - 1);
            if (Z && Z[0] !== "/") Z = `/${Z}`;
            return new URL(`${Q}${Z}`)
        }
        if (!_E1(A.origin || A.protocol)) throw new JI("Invalid URL protocol: the URL must start with `http:` or `https:`.");
        return A
    }

    function PLQ(A) {
        if (A = tLA(A), A.pathname !== "/" || A.search || A.hash) throw new JI("invalid url");
        return A
    }

    function SLQ(A) {
        if (A[0] === "[") {
            let Q = A.indexOf("]");
            return jQ1(Q !== -1), A.substring(1, Q)
        }
        let B = A.indexOf(":");
        if (B === -1) return A;
        return A.substring(0, B)
    }

    function jLQ(A) {
        if (!A) return null;
        jQ1(typeof A === "string");
        let B = SLQ(A);
        if (ELQ.isIP(B)) return "";
        return B
    }

    function yLQ(A) {
        return JSON.parse(JSON.stringify(A))
    }

    function kLQ(A) {
        return A != null && typeof A[Symbol.asyncIterator] === "function"
    }

    function eLA(A) {
        return A != null && (typeof A[Symbol.iterator] === "function" || typeof A[Symbol.asyncIterator] === "function")
    }

    function AMA(A) {
        if (A == null) return 0;
        else if (vE1(A)) {
            let B = A._readableState;
            return B && B.objectMode === !1 && B.ended === !0 && Number.isFinite(B.length) ? B.length : null
        } else if (rLA(A)) return A.size != null ? A.size : null;
        else if (ZMA(A)) return A.byteLength;
        return null
    }

    function BMA(A) {
        return A && !!(A.destroyed || A[aLA] || xE1.isDestroyed?.(A))
    }

    function _LQ(A, B) {
        if (A == null || !vE1(A) || BMA(A)) return;
        if (typeof A.destroy === "function") {
            if (Object.getPrototypeOf(A).constructor === zLQ) A.socket = null;
            A.destroy(B)
        } else if (B) queueMicrotask(() => {
            A.emit("error", B)
        });
        if (A.destroyed !== !0) A[aLA] = !0
    }
    var xLQ = /timeout=(\d+)/;

    function vLQ(A) {
        let B = A.toString().match(xLQ);
        return B ? parseInt(B[1], 10) * 1000 : null
    }

    function QMA(A) {
        return typeof A === "string" ? NLQ[A] ?? A.toLowerCase() : sLA.lookup(A) ?? A.toString("latin1").toLowerCase()
    }

    function bLQ(A) {
        return sLA.lookup(A) ?? A.toString("latin1").toLowerCase()
    }

    function fLQ(A, B) {
        if (B === void 0) B = {};
        for (let Q = 0; Q < A.length; Q += 2) {
            let Z = QMA(A[Q]),
                D = B[Z];
            if (D) {
                if (typeof D === "string") D = [D], B[Z] = D;
                D.push(A[Q + 1].toString("utf8"))
            } else {
                let G = A[Q + 1];
                if (typeof G === "string") B[Z] = G;
                else B[Z] = Array.isArray(G) ? G.map((F) => F.toString("utf8")) : G.toString("utf8")
            }
        }
        if ("content-length" in B && "content-disposition" in B) B["content-disposition"] = Buffer.from(B["content-disposition"]).toString("latin1");
        return B
    }

    function hLQ(A) {
        let B = A.length,
            Q = new Array(B),
            Z = !1,
            D = -1,
            G, F, I = 0;
        for (let Y = 0; Y < A.length; Y += 2) {
            if (G = A[Y], F = A[Y + 1], typeof G !== "string" && (G = G.toString()), typeof F !== "string" && (F = F.toString("utf8")), I = G.length, I === 14 && G[7] === "-" && (G === "content-length" || G.toLowerCase() === "content-length")) Z = !0;
            else if (I === 19 && G[7] === "-" && (G === "content-disposition" || G.toLowerCase() === "content-disposition")) D = Y + 1;
            Q[Y] = G, Q[Y + 1] = F
        }
        if (Z && D !== -1) Q[D] = Buffer.from(Q[D]).toString("latin1");
        return Q
    }

    function ZMA(A) {
        return A instanceof Uint8Array || Buffer.isBuffer(A)
    }

    function gLQ(A, B, Q) {
        if (!A || typeof A !== "object") throw new JI("handler must be an object");
        if (typeof A.onConnect !== "function") throw new JI("invalid onConnect method");
        if (typeof A.onError !== "function") throw new JI("invalid onError method");
        if (typeof A.onBodySent !== "function" && A.onBodySent !== void 0) throw new JI("invalid onBodySent method");
        if (Q || B === "CONNECT") {
            if (typeof A.onUpgrade !== "function") throw new JI("invalid onUpgrade method")
        } else {
            if (typeof A.onHeaders !== "function") throw new JI("invalid onHeaders method");
            if (typeof A.onData !== "function") throw new JI("invalid onData method");
            if (typeof A.onComplete !== "function") throw new JI("invalid onComplete method")
        }
    }

    function uLQ(A) {
        return !!(A && (xE1.isDisturbed(A) || A[Wn]))
    }

    function mLQ(A) {
        return !!(A && xE1.isErrored(A))
    }

    function dLQ(A) {
        return !!(A && xE1.isReadable(A))
    }

    function cLQ(A) {
        return {
            localAddress: A.localAddress,
            localPort: A.localPort,
            remoteAddress: A.remoteAddress,
            remotePort: A.remotePort,
            remoteFamily: A.remoteFamily,
            timeout: A.timeout,
            bytesWritten: A.bytesWritten,
            bytesRead: A.bytesRead
        }
    }

    function lLQ(A) {
        let B;
        return new ReadableStream({
            async start() {
                B = A[Symbol.asyncIterator]()
            },
            async pull(Q) {
                let {
                    done: Z,
                    value: D
                } = await B.next();
                if (Z) queueMicrotask(() => {
                    Q.close(), Q.byobRequest?.respond(0)
                });
                else {
                    let G = Buffer.isBuffer(D) ? D : Buffer.from(D);
                    if (G.byteLength) Q.enqueue(new Uint8Array(G))
                }
                return Q.desiredSize > 0
            },
            async cancel(Q) {
                await B.return()
            },
            type: "bytes"
        })
    }

    function pLQ(A) {
        return A && typeof A === "object" && typeof A.append === "function" && typeof A.delete === "function" && typeof A.get === "function" && typeof A.getAll === "function" && typeof A.has === "function" && typeof A.set === "function" && A[Symbol.toStringTag] === "FormData"
    }

    function iLQ(A, B) {
        if ("addEventListener" in A) return A.addEventListener("abort", B, {
            once: !0
        }), () => A.removeEventListener("abort", B);
        return A.addListener("abort", B), () => A.removeListener("abort", B)
    }
    var nLQ = typeof String.prototype.toWellFormed === "function",
        aLQ = typeof String.prototype.isWellFormed === "function";

    function DMA(A) {
        return nLQ ? `${A}`.toWellFormed() : wLQ.toUSVString(A)
    }

    function sLQ(A) {
        return aLQ ? `${A}`.isWellFormed() : DMA(A) === `${A}`
    }

    function GMA(A) {
        switch (A) {
            case 34:
            case 40:
            case 41:
            case 44:
            case 47:
            case 58:
            case 59:
            case 60:
            case 61:
            case 62:
            case 63:
            case 64:
            case 91:
            case 92:
            case 93:
            case 123:
            case 125:
                return !1;
            default:
                return A >= 33 && A <= 126
        }
    }

    function rLQ(A) {
        if (A.length === 0) return !1;
        for (let B = 0; B < A.length; ++B)
            if (!GMA(A.charCodeAt(B))) return !1;
        return !0
    }
    var oLQ = /[^\t\x20-\x7e\x80-\xff]/;

    function tLQ(A) {
        return !oLQ.test(A)
    }

    function eLQ(A) {
        if (A == null || A === "") return {
            start: 0,
            end: null,
            size: null
        };
        let B = A ? A.match(/^bytes (\d+)-(\d+)\/(\d+)?$/) : null;
        return B ? {
            start: parseInt(B[1]),
            end: B[2] ? parseInt(B[2]) : null,
            size: B[3] ? parseInt(B[3]) : null
        } : null
    }

    function AMQ(A, B, Q) {
        return (A[m10] ??= []).push([B, Q]), A.on(B, Q), A
    }

    function BMQ(A) {
        for (let [B, Q] of A[m10] ?? []) A.removeListener(B, Q);
        A[m10] = null
    }

    function QMQ(A, B, Q) {
        try {
            B.onError(Q), jQ1(B.aborted)
        } catch (Z) {
            A.emit("error", Z)
        }
    }
    var FMA = Object.create(null);
    FMA.enumerable = !0;
    var c10 = {
            delete: "DELETE",
            DELETE: "DELETE",
            get: "GET",
            GET: "GET",
            head: "HEAD",
            HEAD: "HEAD",
            options: "OPTIONS",
            OPTIONS: "OPTIONS",
            post: "POST",
            POST: "POST",
            put: "PUT",
            PUT: "PUT"
        },
        IMA = {
            ...c10,
            patch: "patch",
            PATCH: "PATCH"
        };
    Object.setPrototypeOf(c10, null);
    Object.setPrototypeOf(IMA, null);
    YMA.exports = {
        kEnumerableProperty: FMA,
        nop: OLQ,
        isDisturbed: uLQ,
        isErrored: mLQ,
        isReadable: dLQ,
        toUSVString: DMA,
        isUSVString: sLQ,
        isBlobLike: rLA,
        parseOrigin: PLQ,
        parseURL: tLA,
        getServerName: jLQ,
        isStream: vE1,
        isIterable: eLA,
        isAsyncIterable: kLQ,
        isDestroyed: BMA,
        headerNameToString: QMA,
        bufferToLowerCasedHeaderName: bLQ,
        addListener: AMQ,
        removeAllListeners: BMQ,
        errorRequest: QMQ,
        parseRawHeaders: hLQ,
        parseHeaders: fLQ,
        parseKeepAliveTimeout: vLQ,
        destroy: _LQ,
        bodyLength: AMA,
        deepClone: yLQ,
        ReadableStreamFrom: lLQ,
        isBuffer: ZMA,
        validateHandler: gLQ,
        getSocketInfo: cLQ,
        isFormDataLike: pLQ,
        buildURL: TLQ,
        addAbortListener: iLQ,
        isValidHTTPToken: rLQ,
        isValidHeaderValue: tLQ,
        isTokenCharCode: GMA,
        parseRangeHeader: eLQ,
        normalizedMethodRecordsBase: c10,
        normalizedMethodRecords: IMA,
        isValidPort: oLA,
        isHttpOrHttpsPrefixed: _E1,
        nodeMajor: LLQ,
        nodeMinor: MLQ,
        safeHTTPMethods: ["GET", "HEAD", "OPTIONS", "TRACE"],
        wrapRequestBody: RLQ
    }
});