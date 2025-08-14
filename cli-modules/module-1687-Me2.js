var Me2 = E((Ne2) => {
    Object.defineProperty(Ne2, "__esModule", {
        value: !0
    });
    Ne2.ServerDuplexStreamImpl = Ne2.ServerWritableStreamImpl = Ne2.ServerReadableStreamImpl = Ne2.ServerUnaryCallImpl = void 0;
    Ne2.serverErrorToStatus = hX0;
    var kU6 = W1("events"),
        bX0 = W1("stream"),
        fX0 = b6(),
        Ee2 = GJ();

    function hX0(A, B) {
        var Q;
        let Z = {
            code: fX0.Status.UNKNOWN,
            details: "message" in A ? A.message : "Unknown Error",
            metadata: (Q = B !== null && B !== void 0 ? B : A.metadata) !== null && Q !== void 0 ? Q : null
        };
        if ("code" in A && typeof A.code === "number" && Number.isInteger(A.code)) {
            if (Z.code = A.code, "details" in A && typeof A.details === "string") Z.details = A.details
        }
        return Z
    }
    class Ue2 extends kU6.EventEmitter {
        constructor(A, B, Q, Z) {
            super();
            this.path = A, this.call = B, this.metadata = Q, this.request = Z, this.cancelled = !1
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMetadata(A) {
            this.call.sendMetadata(A)
        }
        getDeadline() {
            return this.call.getDeadline()
        }
        getPath() {
            return this.path
        }
        getHost() {
            return this.call.getHost()
        }
    }
    Ne2.ServerUnaryCallImpl = Ue2;
    class we2 extends bX0.Readable {
        constructor(A, B, Q) {
            super({
                objectMode: !0
            });
            this.path = A, this.call = B, this.metadata = Q, this.cancelled = !1
        }
        _read(A) {
            this.call.startRead()
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMetadata(A) {
            this.call.sendMetadata(A)
        }
        getDeadline() {
            return this.call.getDeadline()
        }
        getPath() {
            return this.path
        }
        getHost() {
            return this.call.getHost()
        }
    }
    Ne2.ServerReadableStreamImpl = we2;
    class $e2 extends bX0.Writable {
        constructor(A, B, Q, Z) {
            super({
                objectMode: !0
            });
            this.path = A, this.call = B, this.metadata = Q, this.request = Z, this.pendingStatus = {
                code: fX0.Status.OK,
                details: "OK"
            }, this.cancelled = !1, this.trailingMetadata = new Ee2.Metadata, this.on("error", (D) => {
                this.pendingStatus = hX0(D), this.end()
            })
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMetadata(A) {
            this.call.sendMetadata(A)
        }
        getDeadline() {
            return this.call.getDeadline()
        }
        getPath() {
            return this.path
        }
        getHost() {
            return this.call.getHost()
        }
        _write(A, B, Q) {
            this.call.sendMessage(A, Q)
        }
        _final(A) {
            var B;
            A(null), this.call.sendStatus(Object.assign(Object.assign({}, this.pendingStatus), {
                metadata: (B = this.pendingStatus.metadata) !== null && B !== void 0 ? B : this.trailingMetadata
            }))
        }
        end(A) {
            if (A) this.trailingMetadata = A;
            return super.end()
        }
    }
    Ne2.ServerWritableStreamImpl = $e2;
    class qe2 extends bX0.Duplex {
        constructor(A, B, Q) {
            super({
                objectMode: !0
            });
            this.path = A, this.call = B, this.metadata = Q, this.pendingStatus = {
                code: fX0.Status.OK,
                details: "OK"
            }, this.cancelled = !1, this.trailingMetadata = new Ee2.Metadata, this.on("error", (Z) => {
                this.pendingStatus = hX0(Z), this.end()
            })
        }
        getPeer() {
            return this.call.getPeer()
        }
        sendMetadata(A) {
            this.call.sendMetadata(A)
        }
        getDeadline() {
            return this.call.getDeadline()
        }
        getPath() {
            return this.path
        }
        getHost() {
            return this.call.getHost()
        }
        _read(A) {
            this.call.startRead()
        }
        _write(A, B, Q) {
            this.call.sendMessage(A, Q)
        }
        _final(A) {
            var B;
            A(null), this.call.sendStatus(Object.assign(Object.assign({}, this.pendingStatus), {
                metadata: (B = this.pendingStatus.metadata) !== null && B !== void 0 ? B : this.trailingMetadata
            }))
        }
        end(A) {
            if (A) this.trailingMetadata = A;
            return super.end()
        }
    }
    Ne2.ServerDuplexStreamImpl = qe2
});