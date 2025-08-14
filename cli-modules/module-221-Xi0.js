var Xi0 = E((Dp8, Ji0) => {
    var HT9 = W1("util"),
        Wi0 = W1("stream").Stream,
        Yi0 = Ii0();
    Ji0.exports = XD;

    function XD() {
        this.writable = !1, this.readable = !0, this.dataSize = 0, this.maxDataSize = 2097152, this.pauseStreams = !0, this._released = !1, this._streams = [], this._currentStream = null, this._insideLoop = !1, this._pendingNext = !1
    }
    HT9.inherits(XD, Wi0);
    XD.create = function(A) {
        var B = new this;
        A = A || {};
        for (var Q in A) B[Q] = A[Q];
        return B
    };
    XD.isStreamLike = function(A) {
        return typeof A !== "function" && typeof A !== "string" && typeof A !== "boolean" && typeof A !== "number" && !Buffer.isBuffer(A)
    };
    XD.prototype.append = function(A) {
        var B = XD.isStreamLike(A);
        if (B) {
            if (!(A instanceof Yi0)) {
                var Q = Yi0.create(A, {
                    maxDataSize: 1 / 0,
                    pauseStream: this.pauseStreams
                });
                A.on("data", this._checkDataSize.bind(this)), A = Q
            }
            if (this._handleErrors(A), this.pauseStreams) A.pause()
        }
        return this._streams.push(A), this
    };
    XD.prototype.pipe = function(A, B) {
        return Wi0.prototype.pipe.call(this, A, B), this.resume(), A
    };
    XD.prototype._getNext = function() {
        if (this._currentStream = null, this._insideLoop) {
            this._pendingNext = !0;
            return
        }
        this._insideLoop = !0;
        try {
            do this._pendingNext = !1, this._realGetNext(); while (this._pendingNext)
        } finally {
            this._insideLoop = !1
        }
    };
    XD.prototype._realGetNext = function() {
        var A = this._streams.shift();
        if (typeof A == "undefined") {
            this.end();
            return
        }
        if (typeof A !== "function") {
            this._pipeNext(A);
            return
        }
        var B = A;
        B(function(Q) {
            var Z = XD.isStreamLike(Q);
            if (Z) Q.on("data", this._checkDataSize.bind(this)), this._handleErrors(Q);
            this._pipeNext(Q)
        }.bind(this))
    };
    XD.prototype._pipeNext = function(A) {
        this._currentStream = A;
        var B = XD.isStreamLike(A);
        if (B) {
            A.on("end", this._getNext.bind(this)), A.pipe(this, {
                end: !1
            });
            return
        }
        var Q = A;
        this.write(Q), this._getNext()
    };
    XD.prototype._handleErrors = function(A) {
        var B = this;
        A.on("error", function(Q) {
            B._emitError(Q)
        })
    };
    XD.prototype.write = function(A) {
        this.emit("data", A)
    };
    XD.prototype.pause = function() {
        if (!this.pauseStreams) return;
        if (this.pauseStreams && this._currentStream && typeof this._currentStream.pause == "function") this._currentStream.pause();
        this.emit("pause")
    };
    XD.prototype.resume = function() {
        if (!this._released) this._released = !0, this.writable = !0, this._getNext();
        if (this.pauseStreams && this._currentStream && typeof this._currentStream.resume == "function") this._currentStream.resume();
        this.emit("resume")
    };
    XD.prototype.end = function() {
        this._reset(), this.emit("end")
    };
    XD.prototype.destroy = function() {
        this._reset(), this.emit("close")
    };
    XD.prototype._reset = function() {
        this.writable = !1, this._streams = [], this._currentStream = null
    };
    XD.prototype._checkDataSize = function() {
        if (this._updateDataSize(), this.dataSize <= this.maxDataSize) return;
        var A = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
        this._emitError(new Error(A))
    };
    XD.prototype._updateDataSize = function() {
        this.dataSize = 0;
        var A = this;
        if (this._streams.forEach(function(B) {
                if (!B.dataSize) return;
                A.dataSize += B.dataSize
            }), this._currentStream && this._currentStream.dataSize) this.dataSize += this._currentStream.dataSize
    };
    XD.prototype._emitError = function(A) {
        this._reset(), this.emit("error", A)
    }
});