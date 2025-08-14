var y1A = E((j1A) => {
    Object.defineProperty(j1A, "__esModule", {
        value: !0
    });
    j1A.createBufferedReadable = nf9;
    var pf9 = W1("node:stream"),
        S1A = Kn1(),
        SO = P1A(),
        if9 = Cy();

    function nf9(A, B, Q) {
        if (if9.isReadableStream(A)) return SO.createBufferedReadableStream(A, B, Q);
        let Z = new pf9.Readable({
                read() {}
            }),
            D = !1,
            G = 0,
            F = ["", new S1A.ByteArrayCollector((Y) => new Uint8Array(Y)), new S1A.ByteArrayCollector((Y) => Buffer.from(new Uint8Array(Y)))],
            I = -1;
        return A.on("data", (Y) => {
            let W = SO.modeOf(Y, !0);
            if (I !== W) {
                if (I >= 0) Z.push(SO.flush(F, I));
                I = W
            }
            if (I === -1) {
                Z.push(Y);
                return
            }
            let J = SO.sizeOf(Y);
            G += J;
            let X = SO.sizeOf(F[I]);
            if (J >= B && X === 0) Z.push(Y);
            else {
                let V = SO.merge(F, I, Y);
                if (!D && G > B * 2) D = !0, Q === null || Q === void 0 || Q.warn(`@smithy/util-stream - stream chunk size ${J} is below threshold of ${B}, automatically buffering.`);
                if (V >= B) Z.push(SO.flush(F, I))
            }
        }), A.on("end", () => {
            if (I !== -1) {
                let Y = SO.flush(F, I);
                if (SO.sizeOf(Y) > 0) Z.push(Y)
            }
            Z.push(null)
        }), Z
    }
});