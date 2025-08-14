var Ln = E((B45, eRA) => {
    var uQ1 = e4(),
        {
            ReadableStreamFrom: mOQ,
            isBlobLike: iRA,
            isReadableStreamLike: dOQ,
            readableStreamClose: cOQ,
            createDeferredPromise: lOQ,
            fullyReadBody: pOQ,
            extractMimeType: iOQ,
            utf8DecodeBytes: sRA
        } = tK(),
        {
            FormData: nRA
        } = gQ1(),
        {
            kState: Nn
        } = ay(),
        {
            webidl: nOQ
        } = LY(),
        {
            Blob: aOQ
        } = W1("node:buffer"),
        U00 = W1("node:assert"),
        {
            isErrored: rRA,
            isDisturbed: sOQ
        } = W1("node:stream"),
        {
            isArrayBuffer: rOQ
        } = W1("node:util/types"),
        {
            serializeAMimeType: oOQ
        } = qV(),
        {
            multipartFormDataParser: tOQ
        } = pRA(),
        w00;
    try {
        let A = W1("node:crypto");
        w00 = (B) => A.randomInt(0, B)
    } catch {
        w00 = (A) => Math.floor(Math.random(A))
    }
    var oE1 = new TextEncoder;

    function eOQ() {}
    var $00 = globalThis.FinalizationRegistry && process.version.indexOf("v18") !== 0,
        q00;
    if ($00) q00 = new FinalizationRegistry((A) => {
        let B = A.deref();
        if (B && !B.locked && !sOQ(B) && !rRA(B)) B.cancel("Response object has been garbage collected").catch(eOQ)
    });

    function oRA(A, B = !1) {
        let Q = null;
        if (A instanceof ReadableStream) Q = A;
        else if (iRA(A)) Q = A.stream();
        else Q = new ReadableStream({
            async pull(Y) {
                let W = typeof D === "string" ? oE1.encode(D) : D;
                if (W.byteLength) Y.enqueue(W);
                queueMicrotask(() => cOQ(Y))
            },
            start() {},
            type: "bytes"
        });
        U00(dOQ(Q));
        let Z = null,
            D = null,
            G = null,
            F = null;
        if (typeof A === "string") D = A, F = "text/plain;charset=UTF-8";
        else if (A instanceof URLSearchParams) D = A.toString(), F = "application/x-www-form-urlencoded;charset=UTF-8";
        else if (rOQ(A)) D = new Uint8Array(A.slice());
        else if (ArrayBuffer.isView(A)) D = new Uint8Array(A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength));
        else if (uQ1.isFormDataLike(A)) {
            let Y = `----formdata-undici-0${`${w00(100000000000)}`.padStart(11,"0")}`,
                W = `--${Y}\r
Content-Disposition: form-data`; /*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */
            let J = (z) => z.replace(/\n/g, "%0A").replace(/\r/g, "%0D").replace(/"/g, "%22"),
                X = (z) => z.replace(/\r?\n|\r/g, `\r
`),
                V = [],
                K = new Uint8Array([13, 10]);
            G = 0;
            let C = !1;
            for (let [z, $] of A)
                if (typeof $ === "string") {
                    let L = oE1.encode(W + `; name="${J(X(z))}"\r
\r
${X($)}\r
`);
                    V.push(L), G += L.byteLength
                } else {
                    let L = oE1.encode(`${W}; name="${J(X(z))}"` + ($.name ? `; filename="${J($.name)}"` : "") + `\r
Content-Type: ${$.type||"application/octet-stream"}\r
\r
`);
                    if (V.push(L, $, K), typeof $.size === "number") G += L.byteLength + $.size + K.byteLength;
                    else C = !0
                } let H = oE1.encode(`--${Y}--`);
            if (V.push(H), G += H.byteLength, C) G = null;
            D = A, Z = async function*() {
                for (let z of V)
                    if (z.stream) yield* z.stream();
                    else yield z
            }, F = `multipart/form-data; boundary=${Y}`
        } else if (iRA(A)) {
            if (D = A, G = A.size, A.type) F = A.type
        } else if (typeof A[Symbol.asyncIterator] === "function") {
            if (B) throw new TypeError("keepalive");
            if (uQ1.isDisturbed(A) || A.locked) throw new TypeError("Response body object should not be disturbed or locked");
            Q = A instanceof ReadableStream ? A : mOQ(A)
        }
        if (typeof D === "string" || uQ1.isBuffer(D)) G = Buffer.byteLength(D);
        if (Z != null) {
            let Y;
            Q = new ReadableStream({
                async start() {
                    Y = Z(A)[Symbol.asyncIterator]()
                },
                async pull(W) {
                    let {
                        value: J,
                        done: X
                    } = await Y.next();
                    if (X) queueMicrotask(() => {
                        W.close(), W.byobRequest?.respond(0)
                    });
                    else if (!rRA(Q)) {
                        let V = new Uint8Array(J);
                        if (V.byteLength) W.enqueue(V)
                    }
                    return W.desiredSize > 0
                },
                async cancel(W) {
                    await Y.return()
                },
                type: "bytes"
            })
        }
        return [{
            stream: Q,
            source: D,
            length: G
        }, F]
    }

    function ATQ(A, B = !1) {
        if (A instanceof ReadableStream) U00(!uQ1.isDisturbed(A), "The body has already been consumed."), U00(!A.locked, "The stream is locked.");
        return oRA(A, B)
    }

    function BTQ(A, B) {
        let [Q, Z] = B.stream.tee();
        if ($00) q00.register(A, new WeakRef(Q));
        return B.stream = Q, {
            stream: Z,
            length: B.length,
            source: B.source
        }
    }

    function QTQ(A) {
        if (A.aborted) throw new DOMException("The operation was aborted.", "AbortError")
    }

    function ZTQ(A) {
        return {
            blob() {
                return qn(this, (Q) => {
                    let Z = aRA(this);
                    if (Z === null) Z = "";
                    else if (Z) Z = oOQ(Z);
                    return new aOQ([Q], {
                        type: Z
                    })
                }, A)
            },
            arrayBuffer() {
                return qn(this, (Q) => {
                    return new Uint8Array(Q).buffer
                }, A)
            },
            text() {
                return qn(this, sRA, A)
            },
            json() {
                return qn(this, GTQ, A)
            },
            formData() {
                return qn(this, (Q) => {
                    let Z = aRA(this);
                    if (Z !== null) switch (Z.essence) {
                        case "multipart/form-data": {
                            let D = tOQ(Q, Z);
                            if (D === "failure") throw new TypeError("Failed to parse body as FormData.");
                            let G = new nRA;
                            return G[Nn] = D, G
                        }
                        case "application/x-www-form-urlencoded": {
                            let D = new URLSearchParams(Q.toString()),
                                G = new nRA;
                            for (let [F, I] of D) G.append(F, I);
                            return G
                        }
                    }
                    throw new TypeError('Content-Type was not one of "multipart/form-data" or "application/x-www-form-urlencoded".')
                }, A)
            },
            bytes() {
                return qn(this, (Q) => {
                    return new Uint8Array(Q)
                }, A)
            }
        }
    }

    function DTQ(A) {
        Object.assign(A.prototype, ZTQ(A))
    }
    async function qn(A, B, Q) {
        if (nOQ.brandCheck(A, Q), tRA(A)) throw new TypeError("Body is unusable: Body has already been read");
        QTQ(A[Nn]);
        let Z = lOQ(),
            D = (F) => Z.reject(F),
            G = (F) => {
                try {
                    Z.resolve(B(F))
                } catch (I) {
                    D(I)
                }
            };
        if (A[Nn].body == null) return G(Buffer.allocUnsafe(0)), Z.promise;
        return await pOQ(A[Nn].body, G, D), Z.promise
    }

    function tRA(A) {
        let B = A[Nn].body;
        return B != null && (B.stream.locked || uQ1.isDisturbed(B.stream))
    }

    function GTQ(A) {
        return JSON.parse(sRA(A))
    }

    function aRA(A) {
        let B = A[Nn].headersList,
            Q = iOQ(B);
        if (Q === "failure") return null;
        return Q
    }
    eRA.exports = {
        extractBody: oRA,
        safelyExtractBody: ATQ,
        cloneBody: BTQ,
        mixinBody: DTQ,
        streamRegistry: q00,
        hasFinalizationRegistry: $00,
        bodyUnusable: tRA
    }
});