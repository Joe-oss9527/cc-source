var Ii0 = E((Zp8, Fi0) => {
    var Gi0 = W1("stream").Stream,
        CT9 = W1("util");
    Fi0.exports = Gw;

    function Gw() {
        this.source = null, this.dataSize = 0, this.maxDataSize = 1048576, this.pauseStream = !0, this._maxDataSizeExceeded = !1, this._released = !1, this._bufferedEvents = []
    }
    CT9.inherits(Gw, Gi0);
    Gw.create = function(A, B) {
        var Q = new this;
        B = B || {};
        for (var Z in B) Q[Z] = B[Z];
        Q.source = A;
        var D = A.emit;
        if (A.emit = function() {
                return Q._handleEmit(arguments), D.apply(A, arguments)
            }, A.on("error", function() {}), Q.pauseStream) A.pause();
        return Q
    };
    Object.defineProperty(Gw.prototype, "readable", {
        configurable: !0,
        enumerable: !0,
        get: function() {
            return this.source.readable
        }
    });
    Gw.prototype.setEncoding = function() {
        return this.source.setEncoding.apply(this.source, arguments)
    };
    Gw.prototype.resume = function() {
        if (!this._released) this.release();
        this.source.resume()
    };
    Gw.prototype.pause = function() {
        this.source.pause()
    };
    Gw.prototype.release = function() {
        this._released = !0, this._bufferedEvents.forEach(function(A) {
            this.emit.apply(this, A)
        }.bind(this)), this._bufferedEvents = []
    };
    Gw.prototype.pipe = function() {
        var A = Gi0.prototype.pipe.apply(this, arguments);
        return this.resume(), A
    };
    Gw.prototype._handleEmit = function(A) {
        if (this._released) {
            this.emit.apply(this, A);
            return
        }
        if (A[0] === "data") this.dataSize += A[1].length, this._checkIfMaxDataSizeExceeded();
        this._bufferedEvents.push(A)
    };
    Gw.prototype._checkIfMaxDataSizeExceeded = function() {
        if (this._maxDataSizeExceeded) return;
        if (this.dataSize <= this.maxDataSize) return;
        this._maxDataSizeExceeded = !0;
        var A = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
        this.emit("error", new Error(A))
    }
});