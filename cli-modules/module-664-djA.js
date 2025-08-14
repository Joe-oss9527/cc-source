var djA = E((n45, mjA) => {
    var {
        kState: cn,
        kError: nA0,
        kResult: vjA,
        kAborted: U41,
        kLastProgressEventFired: aA0
    } = iA0(), {
        ProgressEvent: m_Q
    } = kjA(), {
        getEncoding: bjA
    } = xjA(), {
        serializeAMimeType: d_Q,
        parseMIMEType: fjA
    } = qV(), {
        types: c_Q
    } = W1("node:util"), {
        StringDecoder: hjA
    } = W1("string_decoder"), {
        btoa: gjA
    } = W1("node:buffer"), l_Q = {
        enumerable: !0,
        writable: !1,
        configurable: !1
    };

    function p_Q(A, B, Q, Z) {
        if (A[cn] === "loading") throw new DOMException("Invalid state", "InvalidStateError");
        A[cn] = "loading", A[vjA] = null, A[nA0] = null;
        let G = B.stream().getReader(),
            F = [],
            I = G.read(),
            Y = !0;
        (async () => {
            while (!A[U41]) try {
                let {
                    done: W,
                    value: J
                } = await I;
                if (Y && !A[U41]) queueMicrotask(() => {
                    Fk("loadstart", A)
                });
                if (Y = !1, !W && c_Q.isUint8Array(J)) {
                    if (F.push(J), (A[aA0] === void 0 || Date.now() - A[aA0] >= 50) && !A[U41]) A[aA0] = Date.now(), queueMicrotask(() => {
                        Fk("progress", A)
                    });
                    I = G.read()
                } else if (W) {
                    queueMicrotask(() => {
                        A[cn] = "done";
                        try {
                            let X = i_Q(F, Q, B.type, Z);
                            if (A[U41]) return;
                            A[vjA] = X, Fk("load", A)
                        } catch (X) {
                            A[nA0] = X, Fk("error", A)
                        }
                        if (A[cn] !== "loading") Fk("loadend", A)
                    });
                    break
                }
            } catch (W) {
                if (A[U41]) return;
                queueMicrotask(() => {
                    if (A[cn] = "done", A[nA0] = W, Fk("error", A), A[cn] !== "loading") Fk("loadend", A)
                });
                break
            }
        })()
    }

    function Fk(A, B) {
        let Q = new m_Q(A, {
            bubbles: !1,
            cancelable: !1
        });
        B.dispatchEvent(Q)
    }

    function i_Q(A, B, Q, Z) {
        switch (B) {
            case "DataURL": {
                let D = "data:",
                    G = fjA(Q || "application/octet-stream");
                if (G !== "failure") D += d_Q(G);
                D += ";base64,";
                let F = new hjA("latin1");
                for (let I of A) D += gjA(F.write(I));
                return D += gjA(F.end()), D
            }
            case "Text": {
                let D = "failure";
                if (Z) D = bjA(Z);
                if (D === "failure" && Q) {
                    let G = fjA(Q);
                    if (G !== "failure") D = bjA(G.parameters.get("charset"))
                }
                if (D === "failure") D = "UTF-8";
                return n_Q(A, D)
            }
            case "ArrayBuffer":
                return ujA(A).buffer;
            case "BinaryString": {
                let D = "",
                    G = new hjA("latin1");
                for (let F of A) D += G.write(F);
                return D += G.end(), D
            }
        }
    }

    function n_Q(A, B) {
        let Q = ujA(A),
            Z = a_Q(Q),
            D = 0;
        if (Z !== null) B = Z, D = Z === "UTF-8" ? 3 : 2;
        let G = Q.slice(D);
        return new TextDecoder(B).decode(G)
    }

    function a_Q(A) {
        let [B, Q, Z] = A;
        if (B === 239 && Q === 187 && Z === 191) return "UTF-8";
        else if (B === 254 && Q === 255) return "UTF-16BE";
        else if (B === 255 && Q === 254) return "UTF-16LE";
        return null
    }

    function ujA(A) {
        let B = A.reduce((Z, D) => {
                return Z + D.byteLength
            }, 0),
            Q = 0;
        return A.reduce((Z, D) => {
            return Z.set(D, Q), Q += D.byteLength, Z
        }, new Uint8Array(B))
    }
    mjA.exports = {
        staticPropertyDescriptors: l_Q,
        readOperation: p_Q,
        fireAProgressEvent: Fk
    }
});