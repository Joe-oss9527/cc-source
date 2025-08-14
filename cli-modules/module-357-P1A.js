var P1A = E((O1A) => {
    Object.defineProperty(O1A, "__esModule", {
        value: !0
    });
    O1A.createBufferedReadable = void 0;
    O1A.createBufferedReadableStream = L1A;
    O1A.merge = M1A;
    O1A.flush = jK1;
    O1A.sizeOf = vp;
    O1A.modeOf = R1A;
    var gf9 = Kn1();

    function L1A(A, B, Q) {
        let Z = A.getReader(),
            D = !1,
            G = 0,
            F = ["", new gf9.ByteArrayCollector((W) => new Uint8Array(W))],
            I = -1,
            Y = async (W) => {
                let {
                    value: J,
                    done: X
                } = await Z.read(), V = J;
                if (X) {
                    if (I !== -1) {
                        let K = jK1(F, I);
                        if (vp(K) > 0) W.enqueue(K)
                    }
                    W.close()
                } else {
                    let K = R1A(V, !1);
                    if (I !== K) {
                        if (I >= 0) W.enqueue(jK1(F, I));
                        I = K
                    }
                    if (I === -1) {
                        W.enqueue(V);
                        return
                    }
                    let C = vp(V);
                    G += C;
                    let H = vp(F[I]);
                    if (C >= B && H === 0) W.enqueue(V);
                    else {
                        let z = M1A(F, I, V);
                        if (!D && G > B * 2) D = !0, Q === null || Q === void 0 || Q.warn(`@smithy/util-stream - stream chunk size ${C} is below threshold of ${B}, automatically buffering.`);
                        if (z >= B) W.enqueue(jK1(F, I));
                        else await Y(W)
                    }
                }
            };
        return new ReadableStream({
            pull: Y
        })
    }
    O1A.createBufferedReadable = L1A;

    function M1A(A, B, Q) {
        switch (B) {
            case 0:
                return A[0] += Q, vp(A[0]);
            case 1:
            case 2:
                return A[B].push(Q), vp(A[B])
        }
    }

    function jK1(A, B) {
        switch (B) {
            case 0:
                let Q = A[0];
                return A[0] = "", Q;
            case 1:
            case 2:
                return A[B].flush()
        }
        throw new Error(`@smithy/util-stream - invalid index ${B} given to flush()`)
    }

    function vp(A) {
        var B, Q;
        return (Q = (B = A === null || A === void 0 ? void 0 : A.byteLength) !== null && B !== void 0 ? B : A === null || A === void 0 ? void 0 : A.length) !== null && Q !== void 0 ? Q : 0
    }

    function R1A(A, B = !0) {
        if (B && typeof Buffer !== "undefined" && A instanceof Buffer) return 2;
        if (A instanceof Uint8Array) return 1;
        if (typeof A === "string") return 0;
        return -1
    }
});