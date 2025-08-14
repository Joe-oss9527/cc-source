var MP1 = E((Rm5, Ur2) => {
    Ur2.exports = OE;
    var Xx = Pt();
    ((OE.prototype = Object.create(Xx.prototype)).constructor = OE).className = "Service";
    var kJ0 = LP1(),
        B71 = qI(),
        HC6 = LW0();

    function OE(A, B) {
        Xx.call(this, A, B), this.methods = {}, this._methodsArray = null
    }
    OE.fromJSON = function A(B, Q) {
        var Z = new OE(B, Q.options);
        if (Q.methods)
            for (var D = Object.keys(Q.methods), G = 0; G < D.length; ++G) Z.add(kJ0.fromJSON(D[G], Q.methods[D[G]]));
        if (Q.nested) Z.addJSON(Q.nested);
        return Z.comment = Q.comment, Z
    };
    OE.prototype.toJSON = function A(B) {
        var Q = Xx.prototype.toJSON.call(this, B),
            Z = B ? Boolean(B.keepComments) : !1;
        return B71.toObject(["options", Q && Q.options || void 0, "methods", Xx.arrayToJSON(this.methodsArray, B) || {}, "nested", Q && Q.nested || void 0, "comment", Z ? this.comment : void 0])
    };
    Object.defineProperty(OE.prototype, "methodsArray", {
        get: function() {
            return this._methodsArray || (this._methodsArray = B71.toArray(this.methods))
        }
    });

    function Er2(A) {
        return A._methodsArray = null, A
    }
    OE.prototype.get = function A(B) {
        return this.methods[B] || Xx.prototype.get.call(this, B)
    };
    OE.prototype.resolveAll = function A() {
        var B = this.methodsArray;
        for (var Q = 0; Q < B.length; ++Q) B[Q].resolve();
        return Xx.prototype.resolve.call(this)
    };
    OE.prototype.add = function A(B) {
        if (this.get(B.name)) throw Error("duplicate name '" + B.name + "' in " + this);
        if (B instanceof kJ0) return this.methods[B.name] = B, B.parent = this, Er2(this);
        return Xx.prototype.add.call(this, B)
    };
    OE.prototype.remove = function A(B) {
        if (B instanceof kJ0) {
            if (this.methods[B.name] !== B) throw Error(B + " is not a member of " + this);
            return delete this.methods[B.name], B.parent = null, Er2(this)
        }
        return Xx.prototype.remove.call(this, B)
    };
    OE.prototype.create = function A(B, Q, Z) {
        var D = new HC6.Service(B, Q, Z);
        for (var G = 0, F; G < this.methodsArray.length; ++G) {
            var I = B71.lcFirst((F = this._methodsArray[G]).resolve().name).replace(/[^$\w_]/g, "");
            D[I] = B71.codegen(["r", "c"], B71.isReserved(I) ? I + "_" : I)("return this.rpcCall(m,q,s,r,c)")({
                m: F,
                q: F.resolvedRequestType.ctor,
                s: F.resolvedResponseType.ctor
            })
        }
        return D
    }
});