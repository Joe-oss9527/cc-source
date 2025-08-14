var Fs2 = E((Ds2) => {
    Object.defineProperty(Ds2, "__esModule", {
        value: !0
    });
    Ds2.ClientDuplexStreamImpl = Ds2.ClientWritableStreamImpl = Ds2.ClientReadableStreamImpl = Ds2.ClientUnaryCallImpl = void 0;
    Ds2.callErrorFromStatus = pV6;
    var lV6 = W1("events"),
        XJ0 = W1("stream"),
        i31 = b6();

    function pV6(A, B) {
        let Q = `${A.code} ${i31.Status[A.code]}: ${A.details}`,
            D = `${new Error(Q).stack}
for call at
${B}`;
        return Object.assign(new Error(Q), A, {
            stack: D
        })
    }
    class As2 extends lV6.EventEmitter {
        constructor() {
            super()
        }
        cancel() {
            var A;
            (A = this.call) === null || A === void 0 || A.cancelWithStatus(i31.Status.CANCELLED, "Cancelled on client")
        }
        getPeer() {
            var A, B;
            return (B = (A = this.call) === null || A === void 0 ? void 0 : A.getPeer()) !== null && B !== void 0 ? B : "unknown"
        }
    }
    Ds2.ClientUnaryCallImpl = As2;
    class Bs2 extends XJ0.Readable {
        constructor(A) {
            super({
                objectMode: !0
            });
            this.deserialize = A
        }
        cancel() {
            var A;
            (A = this.call) === null || A === void 0 || A.cancelWithStatus(i31.Status.CANCELLED, "Cancelled on client")
        }
        getPeer() {
            var A, B;
            return (B = (A = this.call) === null || A === void 0 ? void 0 : A.getPeer()) !== null && B !== void 0 ? B : "unknown"
        }
        _read(A) {
            var B;
            (B = this.call) === null || B === void 0 || B.startRead()
        }
    }
    Ds2.ClientReadableStreamImpl = Bs2;
    class Qs2 extends XJ0.Writable {
        constructor(A) {
            super({
                objectMode: !0
            });
            this.serialize = A
        }
        cancel() {
            var A;
            (A = this.call) === null || A === void 0 || A.cancelWithStatus(i31.Status.CANCELLED, "Cancelled on client")
        }
        getPeer() {
            var A, B;
            return (B = (A = this.call) === null || A === void 0 ? void 0 : A.getPeer()) !== null && B !== void 0 ? B : "unknown"
        }
        _write(A, B, Q) {
            var Z;
            let D = {
                    callback: Q
                },
                G = Number(B);
            if (!Number.isNaN(G)) D.flags = G;
            (Z = this.call) === null || Z === void 0 || Z.sendMessageWithContext(D, A)
        }
        _final(A) {
            var B;
            (B = this.call) === null || B === void 0 || B.halfClose(), A()
        }
    }
    Ds2.ClientWritableStreamImpl = Qs2;
    class Zs2 extends XJ0.Duplex {
        constructor(A, B) {
            super({
                objectMode: !0
            });
            this.serialize = A, this.deserialize = B
        }
        cancel() {
            var A;
            (A = this.call) === null || A === void 0 || A.cancelWithStatus(i31.Status.CANCELLED, "Cancelled on client")
        }
        getPeer() {
            var A, B;
            return (B = (A = this.call) === null || A === void 0 ? void 0 : A.getPeer()) !== null && B !== void 0 ? B : "unknown"
        }
        _read(A) {
            var B;
            (B = this.call) === null || B === void 0 || B.startRead()
        }
        _write(A, B, Q) {
            var Z;
            let D = {
                    callback: Q
                },
                G = Number(B);
            if (!Number.isNaN(G)) D.flags = G;
            (Z = this.call) === null || Z === void 0 || Z.sendMessageWithContext(D, A)
        }
        _final(A) {
            var B;
            (B = this.call) === null || B === void 0 || B.halfClose(), A()
        }
    }
    Ds2.ClientDuplexStreamImpl = Zs2
});