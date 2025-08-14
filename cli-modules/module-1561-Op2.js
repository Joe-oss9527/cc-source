var Op2 = E((mg5, Rp2) => {
    Rp2.exports = x31;
    var NW0 = QM();
    (x31.prototype = Object.create(NW0.EventEmitter.prototype)).constructor = x31;

    function x31(A, B, Q) {
        if (typeof A !== "function") throw TypeError("rpcImpl must be a function");
        NW0.EventEmitter.call(this), this.rpcImpl = A, this.requestDelimited = Boolean(B), this.responseDelimited = Boolean(Q)
    }
    x31.prototype.rpcCall = function A(B, Q, Z, D, G) {
        if (!D) throw TypeError("request must be specified");
        var F = this;
        if (!G) return NW0.asPromise(A, F, B, Q, Z, D);
        if (!F.rpcImpl) {
            setTimeout(function() {
                G(Error("already ended"))
            }, 0);
            return
        }
        try {
            return F.rpcImpl(B, Q[F.requestDelimited ? "encodeDelimited" : "encode"](D).finish(), function I(Y, W) {
                if (Y) return F.emit("error", Y, B), G(Y);
                if (W === null) {
                    F.end(!0);
                    return
                }
                if (!(W instanceof Z)) try {
                    W = Z[F.responseDelimited ? "decodeDelimited" : "decode"](W)
                } catch (J) {
                    return F.emit("error", J, B), G(J)
                }
                return F.emit("data", W, B), G(null, W)
            })
        } catch (I) {
            F.emit("error", I, B), setTimeout(function() {
                G(I)
            }, 0);
            return
        }
    };
    x31.prototype.end = function A(B) {
        if (this.rpcImpl) {
            if (!B) this.rpcImpl(null, null, null);
            this.rpcImpl = null, this.emit("end").off()
        }
        return this
    }
});