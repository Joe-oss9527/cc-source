var v12 = E((JH5, x12) => {
    var _12 = W1("stream").Stream;
    x12.exports = YF4;

    function YF4(A) {
        return {
            ReadStream: B,
            WriteStream: Q
        };

        function B(Z, D) {
            if (!(this instanceof B)) return new B(Z, D);
            _12.call(this);
            var G = this;
            this.path = Z, this.fd = null, this.readable = !0, this.paused = !1, this.flags = "r", this.mode = 438, this.bufferSize = 65536, D = D || {};
            var F = Object.keys(D);
            for (var I = 0, Y = F.length; I < Y; I++) {
                var W = F[I];
                this[W] = D[W]
            }
            if (this.encoding) this.setEncoding(this.encoding);
            if (this.start !== void 0) {
                if (typeof this.start !== "number") throw TypeError("start must be a Number");
                if (this.end === void 0) this.end = 1 / 0;
                else if (typeof this.end !== "number") throw TypeError("end must be a Number");
                if (this.start > this.end) throw new Error("start must be <= end");
                this.pos = this.start
            }
            if (this.fd !== null) {
                process.nextTick(function() {
                    G._read()
                });
                return
            }
            A.open(this.path, this.flags, this.mode, function(J, X) {
                if (J) {
                    G.emit("error", J), G.readable = !1;
                    return
                }
                G.fd = X, G.emit("open", X), G._read()
            })
        }

        function Q(Z, D) {
            if (!(this instanceof Q)) return new Q(Z, D);
            _12.call(this), this.path = Z, this.fd = null, this.writable = !0, this.flags = "w", this.encoding = "binary", this.mode = 438, this.bytesWritten = 0, D = D || {};
            var G = Object.keys(D);
            for (var F = 0, I = G.length; F < I; F++) {
                var Y = G[F];
                this[Y] = D[Y]
            }
            if (this.start !== void 0) {
                if (typeof this.start !== "number") throw TypeError("start must be a Number");
                if (this.start < 0) throw new Error("start must be >= zero");
                this.pos = this.start
            }
            if (this.busy = !1, this._queue = [], this.fd === null) this._open = A.open, this._queue.push([this._open, this.path, this.flags, this.mode, void 0]), this.flush()
        }
    }
});