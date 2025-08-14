var M41 = E((F65, OyA) => {
    var {
        kReadyState: N41,
        kController: xxQ,
        kResponse: vxQ,
        kBinaryType: bxQ,
        kWebSocketURL: fxQ
    } = q41(), {
        states: L41,
        opcodes: Wk
    } = Dg(), {
        ErrorEvent: hxQ,
        createFastMessageEvent: gxQ
    } = sn(), {
        isUtf8: uxQ
    } = W1("node:buffer"), {
        collectASequenceOfCodePointsFast: mxQ,
        removeHTTPWhitespace: UyA
    } = qV();

    function dxQ(A) {
        return A[N41] === L41.CONNECTING
    }

    function cxQ(A) {
        return A[N41] === L41.OPEN
    }

    function lxQ(A) {
        return A[N41] === L41.CLOSING
    }

    function pxQ(A) {
        return A[N41] === L41.CLOSED
    }

    function eA0(A, B, Q = (D, G) => new Event(D, G), Z = {}) {
        let D = Q(A, Z);
        B.dispatchEvent(D)
    }

    function ixQ(A, B, Q) {
        if (A[N41] !== L41.OPEN) return;
        let Z;
        if (B === Wk.TEXT) try {
            Z = RyA(Q)
        } catch {
            $yA(A, "Received invalid UTF-8 in text frame.");
            return
        } else if (B === Wk.BINARY)
            if (A[bxQ] === "blob") Z = new Blob([Q]);
            else Z = nxQ(Q);
        eA0("message", A, gxQ, {
            origin: A[fxQ].origin,
            data: Z
        })
    }

    function nxQ(A) {
        if (A.byteLength === A.buffer.byteLength) return A.buffer;
        return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength)
    }

    function axQ(A) {
        if (A.length === 0) return !1;
        for (let B = 0; B < A.length; ++B) {
            let Q = A.charCodeAt(B);
            if (Q < 33 || Q > 126 || Q === 34 || Q === 40 || Q === 41 || Q === 44 || Q === 47 || Q === 58 || Q === 59 || Q === 60 || Q === 61 || Q === 62 || Q === 63 || Q === 64 || Q === 91 || Q === 92 || Q === 93 || Q === 123 || Q === 125) return !1
        }
        return !0
    }

    function sxQ(A) {
        if (A >= 1000 && A < 1015) return A !== 1004 && A !== 1005 && A !== 1006;
        return A >= 3000 && A <= 4999
    }

    function $yA(A, B) {
        let {
            [xxQ]: Q, [vxQ]: Z
        } = A;
        if (Q.abort(), Z?.socket && !Z.socket.destroyed) Z.socket.destroy();
        if (B) eA0("error", A, (D, G) => new hxQ(D, G), {
            error: new Error(B),
            message: B
        })
    }

    function qyA(A) {
        return A === Wk.CLOSE || A === Wk.PING || A === Wk.PONG
    }

    function NyA(A) {
        return A === Wk.CONTINUATION
    }

    function LyA(A) {
        return A === Wk.TEXT || A === Wk.BINARY
    }

    function rxQ(A) {
        return LyA(A) || NyA(A) || qyA(A)
    }

    function oxQ(A) {
        let B = {
                position: 0
            },
            Q = new Map;
        while (B.position < A.length) {
            let Z = mxQ(";", A, B),
                [D, G = ""] = Z.split("=");
            Q.set(UyA(D, !0, !1), UyA(G, !1, !0)), B.position++
        }
        return Q
    }

    function txQ(A) {
        for (let B = 0; B < A.length; B++) {
            let Q = A.charCodeAt(B);
            if (Q < 48 || Q > 57) return !1
        }
        return !0
    }
    var MyA = typeof process.versions.icu === "string",
        wyA = MyA ? new TextDecoder("utf-8", {
            fatal: !0
        }) : void 0,
        RyA = MyA ? wyA.decode.bind(wyA) : function(A) {
            if (uxQ(A)) return A.toString("utf-8");
            throw new TypeError("Invalid utf-8 received.")
        };
    OyA.exports = {
        isConnecting: dxQ,
        isEstablished: cxQ,
        isClosing: lxQ,
        isClosed: pxQ,
        fireEvent: eA0,
        isValidSubprotocol: axQ,
        isValidStatusCode: sxQ,
        failWebsocketConnection: $yA,
        websocketMessageReceived: ixQ,
        utf8Decode: RyA,
        isControlFrame: qyA,
        isContinuationFrame: NyA,
        isTextBinaryFrame: LyA,
        isValidOpcode: rxQ,
        parseExtensions: oxQ,
        isValidClientWindowBits: txQ
    }
});