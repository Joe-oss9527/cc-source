var m12 = E((KH5, u12) => {
    function fz(A, B) {
        if (typeof B === "boolean") B = {
            forever: B
        };
        if (this._originalTimeouts = JSON.parse(JSON.stringify(A)), this._timeouts = A, this._options = B || {}, this._maxRetryTime = B && B.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeoutCb = null, this._timeout = null, this._operationStart = null, this._options.forever) this._cachedTimeouts = this._timeouts.slice(0)
    }
    u12.exports = fz;
    fz.prototype.reset = function() {
        this._attempts = 1, this._timeouts = this._originalTimeouts
    };
    fz.prototype.stop = function() {
        if (this._timeout) clearTimeout(this._timeout);
        this._timeouts = [], this._cachedTimeouts = null
    };
    fz.prototype.retry = function(A) {
        if (this._timeout) clearTimeout(this._timeout);
        if (!A) return !1;
        var B = new Date().getTime();
        if (A && B - this._operationStart >= this._maxRetryTime) return this._errors.unshift(new Error("RetryOperation timeout occurred")), !1;
        this._errors.push(A);
        var Q = this._timeouts.shift();
        if (Q === void 0)
            if (this._cachedTimeouts) this._errors.splice(this._errors.length - 1, this._errors.length), this._timeouts = this._cachedTimeouts.slice(0), Q = this._timeouts.shift();
            else return !1;
        var Z = this,
            D = setTimeout(function() {
                if (Z._attempts++, Z._operationTimeoutCb) {
                    if (Z._timeout = setTimeout(function() {
                            Z._operationTimeoutCb(Z._attempts)
                        }, Z._operationTimeout), Z._options.unref) Z._timeout.unref()
                }
                Z._fn(Z._attempts)
            }, Q);
        if (this._options.unref) D.unref();
        return !0
    };
    fz.prototype.attempt = function(A, B) {
        if (this._fn = A, B) {
            if (B.timeout) this._operationTimeout = B.timeout;
            if (B.cb) this._operationTimeoutCb = B.cb
        }
        var Q = this;
        if (this._operationTimeoutCb) this._timeout = setTimeout(function() {
            Q._operationTimeoutCb()
        }, Q._operationTimeout);
        this._operationStart = new Date().getTime(), this._fn(this._attempts)
    };
    fz.prototype.try = function(A) {
        console.log("Using RetryOperation.try() is deprecated"), this.attempt(A)
    };
    fz.prototype.start = function(A) {
        console.log("Using RetryOperation.start() is deprecated"), this.attempt(A)
    };
    fz.prototype.start = fz.prototype.try;
    fz.prototype.errors = function() {
        return this._errors
    };
    fz.prototype.attempts = function() {
        return this._attempts
    };
    fz.prototype.mainError = function() {
        if (this._errors.length === 0) return null;
        var A = {},
            B = null,
            Q = 0;
        for (var Z = 0; Z < this._errors.length; Z++) {
            var D = this._errors[Z],
                G = D.message,
                F = (A[G] || 0) + 1;
            if (A[G] = F, F >= Q) B = D, Q = F
        }
        return B
    }
});