var LP1 = E((Mm5, zr2) => {
    zr2.exports = Jm;
    var yJ0 = Wm();
    ((Jm.prototype = Object.create(yJ0.prototype)).constructor = Jm).className = "Method";
    var St = qI();

    function Jm(A, B, Q, Z, D, G, F, I, Y) {
        if (St.isObject(D)) F = D, D = G = void 0;
        else if (St.isObject(G)) F = G, G = void 0;
        if (!(B === void 0 || St.isString(B))) throw TypeError("type must be a string");
        if (!St.isString(Q)) throw TypeError("requestType must be a string");
        if (!St.isString(Z)) throw TypeError("responseType must be a string");
        yJ0.call(this, A, F), this.type = B || "rpc", this.requestType = Q, this.requestStream = D ? !0 : void 0, this.responseType = Z, this.responseStream = G ? !0 : void 0, this.resolvedRequestType = null, this.resolvedResponseType = null, this.comment = I, this.parsedOptions = Y
    }
    Jm.fromJSON = function A(B, Q) {
        return new Jm(B, Q.type, Q.requestType, Q.responseType, Q.requestStream, Q.responseStream, Q.options, Q.comment, Q.parsedOptions)
    };
    Jm.prototype.toJSON = function A(B) {
        var Q = B ? Boolean(B.keepComments) : !1;
        return St.toObject(["type", this.type !== "rpc" && this.type || void 0, "requestType", this.requestType, "requestStream", this.requestStream, "responseType", this.responseType, "responseStream", this.responseStream, "options", this.options, "comment", Q ? this.comment : void 0, "parsedOptions", this.parsedOptions])
    };
    Jm.prototype.resolve = function A() {
        if (this.resolved) return this;
        return this.resolvedRequestType = this.parent.lookupType(this.requestType), this.resolvedResponseType = this.parent.lookupType(this.responseType), yJ0.prototype.resolve.call(this)
    }
});