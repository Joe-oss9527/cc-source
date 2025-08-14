var k$B = E((QQ3, y$B) => {
    var M$B = w11().Buffer,
        L$B = qw0(),
        WB8 = Rw0(),
        JB8 = W1("stream"),
        R$B = Ow0(),
        XB8 = W1("util"),
        VB8 = /^[a-zA-Z0-9\-_]+?\.[a-zA-Z0-9\-_]+?\.([a-zA-Z0-9\-_]+)?$/;

    function KB8(A) {
        return Object.prototype.toString.call(A) === "[object Object]"
    }

    function CB8(A) {
        if (KB8(A)) return A;
        try {
            return JSON.parse(A)
        } catch (B) {
            return
        }
    }

    function O$B(A) {
        var B = A.split(".", 1)[0];
        return CB8(M$B.from(B, "base64").toString("binary"))
    }

    function HB8(A) {
        return A.split(".", 2).join(".")
    }

    function T$B(A) {
        return A.split(".")[2]
    }

    function zB8(A, B) {
        B = B || "utf8";
        var Q = A.split(".")[1];
        return M$B.from(Q, "base64").toString(B)
    }

    function P$B(A) {
        return VB8.test(A) && !!O$B(A)
    }

    function S$B(A, B, Q) {
        if (!B) {
            var Z = new Error("Missing algorithm parameter for jws.verify");
            throw Z.code = "MISSING_ALGORITHM", Z
        }
        A = R$B(A);
        var D = T$B(A),
            G = HB8(A),
            F = WB8(B);
        return F.verify(G, D, Q)
    }

    function j$B(A, B) {
        if (B = B || {}, A = R$B(A), !P$B(A)) return null;
        var Q = O$B(A);
        if (!Q) return null;
        var Z = zB8(A);
        if (Q.typ === "JWT" || B.json) Z = JSON.parse(Z, B.encoding);
        return {
            header: Q,
            payload: Z,
            signature: T$B(A)
        }
    }

    function L11(A) {
        A = A || {};
        var B = A.secret || A.publicKey || A.key,
            Q = new L$B(B);
        this.readable = !0, this.algorithm = A.algorithm, this.encoding = A.encoding, this.secret = this.publicKey = this.key = Q, this.signature = new L$B(A.signature), this.secret.once("close", function() {
            if (!this.signature.writable && this.readable) this.verify()
        }.bind(this)), this.signature.once("close", function() {
            if (!this.secret.writable && this.readable) this.verify()
        }.bind(this))
    }
    XB8.inherits(L11, JB8);
    L11.prototype.verify = function A() {
        try {
            var B = S$B(this.signature.buffer, this.algorithm, this.key.buffer),
                Q = j$B(this.signature.buffer, this.encoding);
            return this.emit("done", B, Q), this.emit("data", B), this.emit("end"), this.readable = !1, B
        } catch (Z) {
            this.readable = !1, this.emit("error", Z), this.emit("close")
        }
    };
    L11.decode = j$B;
    L11.isValid = P$B;
    L11.verify = S$B;
    y$B.exports = L11
});