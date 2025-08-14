var N$B = E((BQ3, q$B) => {
    var GB8 = w11().Buffer,
        E$B = qw0(),
        FB8 = Rw0(),
        IB8 = W1("stream"),
        U$B = Ow0(),
        Tw0 = W1("util");

    function w$B(A, B) {
        return GB8.from(A, B).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function YB8(A, B, Q) {
        Q = Q || "utf8";
        var Z = w$B(U$B(A), "binary"),
            D = w$B(U$B(B), Q);
        return Tw0.format("%s.%s", Z, D)
    }

    function $$B(A) {
        var {
            header: B,
            payload: Q
        } = A, Z = A.secret || A.privateKey, D = A.encoding, G = FB8(B.alg), F = YB8(B, Q, D), I = G.sign(F, Z);
        return Tw0.format("%s.%s", F, I)
    }

    function ux1(A) {
        var B = A.secret || A.privateKey || A.key,
            Q = new E$B(B);
        this.readable = !0, this.header = A.header, this.encoding = A.encoding, this.secret = this.privateKey = this.key = Q, this.payload = new E$B(A.payload), this.secret.once("close", function() {
            if (!this.payload.writable && this.readable) this.sign()
        }.bind(this)), this.payload.once("close", function() {
            if (!this.secret.writable && this.readable) this.sign()
        }.bind(this))
    }
    Tw0.inherits(ux1, IB8);
    ux1.prototype.sign = function A() {
        try {
            var B = $$B({
                header: this.header,
                payload: this.payload.buffer,
                secret: this.secret.buffer,
                encoding: this.encoding
            });
            return this.emit("done", B), this.emit("data", B), this.emit("end"), this.readable = !1, B
        } catch (Q) {
            this.readable = !1, this.emit("error", Q), this.emit("close")
        }
    };
    ux1.sign = $$B;
    q$B.exports = ux1
});