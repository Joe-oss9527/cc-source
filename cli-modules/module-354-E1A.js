var E1A = E((H1A) => {
    Object.defineProperty(H1A, "__esModule", {
        value: !0
    });
    H1A.createChecksumStream = void 0;
    var jf9 = xp(),
        yf9 = Cy(),
        kf9 = C1A(),
        _f9 = ({
            expectedChecksum: A,
            checksum: B,
            source: Q,
            checksumSourceLocation: Z,
            base64Encoder: D
        }) => {
            var G, F;
            if (!yf9.isReadableStream(Q)) throw new Error(`@smithy/util-stream: unsupported source type ${(F=(G=Q===null||Q===void 0?void 0:Q.constructor)===null||G===void 0?void 0:G.name)!==null&&F!==void 0?F:Q} in ChecksumStream.`);
            let I = D !== null && D !== void 0 ? D : jf9.toBase64;
            if (typeof TransformStream !== "function") throw new Error("@smithy/util-stream: unable to instantiate ChecksumStream because API unavailable: ReadableStream/TransformStream.");
            let Y = new TransformStream({
                start() {},
                async transform(J, X) {
                    B.update(J), X.enqueue(J)
                },
                async flush(J) {
                    let X = await B.digest(),
                        V = I(X);
                    if (A !== V) {
                        let K = new Error(`Checksum mismatch: expected "${A}" but received "${V}" in response header "${Z}".`);
                        J.error(K)
                    } else J.terminate()
                }
            });
            Q.pipeThrough(Y);
            let W = Y.readable;
            return Object.setPrototypeOf(W, kf9.ChecksumStream.prototype), W
        };
    H1A.createChecksumStream = _f9
});