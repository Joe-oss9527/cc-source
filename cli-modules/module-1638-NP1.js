var NP1 = E((Lm5, Hr2) => {
    Hr2.exports = LP;
    var jJ0 = Jx();
    ((LP.prototype = Object.create(jJ0.prototype)).constructor = LP).className = "MapField";
    var CC6 = Ym(),
        A71 = qI();

    function LP(A, B, Q, Z, D, G) {
        if (jJ0.call(this, A, B, Z, void 0, void 0, D, G), !A71.isString(Q)) throw TypeError("keyType must be a string");
        this.keyType = Q, this.resolvedKeyType = null, this.map = !0
    }
    LP.fromJSON = function A(B, Q) {
        return new LP(B, Q.id, Q.keyType, Q.type, Q.options, Q.comment)
    };
    LP.prototype.toJSON = function A(B) {
        var Q = B ? Boolean(B.keepComments) : !1;
        return A71.toObject(["keyType", this.keyType, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", Q ? this.comment : void 0])
    };
    LP.prototype.resolve = function A() {
        if (this.resolved) return this;
        if (CC6.mapKey[this.keyType] === void 0) throw Error("invalid key type: " + this.keyType);
        return jJ0.prototype.resolve.call(this)
    };
    LP.d = function A(B, Q, Z) {
        if (typeof Z === "function") Z = A71.decorateType(Z).name;
        else if (Z && typeof Z === "object") Z = A71.decorateEnum(Z).name;
        return function D(G, F) {
            A71.decorateType(G.constructor).add(new LP(F, B, Q, Z))
        }
    }
});