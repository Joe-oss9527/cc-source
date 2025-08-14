var Rt = E((qm5, Jr2) => {
    Jr2.exports = RE;
    var $P1 = Wm();
    ((RE.prototype = Object.create($P1.prototype)).constructor = RE).className = "OneOf";
    var Yr2 = Jx(),
        wP1 = qI();

    function RE(A, B, Q, Z) {
        if (!Array.isArray(B)) Q = B, B = void 0;
        if ($P1.call(this, A, Q), !(B === void 0 || Array.isArray(B))) throw TypeError("fieldNames must be an Array");
        this.oneof = B || [], this.fieldsArray = [], this.comment = Z
    }
    RE.fromJSON = function A(B, Q) {
        return new RE(B, Q.oneof, Q.options, Q.comment)
    };
    RE.prototype.toJSON = function A(B) {
        var Q = B ? Boolean(B.keepComments) : !1;
        return wP1.toObject(["options", this.options, "oneof", this.oneof, "comment", Q ? this.comment : void 0])
    };

    function Wr2(A) {
        if (A.parent) {
            for (var B = 0; B < A.fieldsArray.length; ++B)
                if (!A.fieldsArray[B].parent) A.parent.add(A.fieldsArray[B])
        }
    }
    RE.prototype.add = function A(B) {
        if (!(B instanceof Yr2)) throw TypeError("field must be a Field");
        if (B.parent && B.parent !== this.parent) B.parent.remove(B);
        return this.oneof.push(B.name), this.fieldsArray.push(B), B.partOf = this, Wr2(this), this
    };
    RE.prototype.remove = function A(B) {
        if (!(B instanceof Yr2)) throw TypeError("field must be a Field");
        var Q = this.fieldsArray.indexOf(B);
        if (Q < 0) throw Error(B + " is not a member of " + this);
        if (this.fieldsArray.splice(Q, 1), Q = this.oneof.indexOf(B.name), Q > -1) this.oneof.splice(Q, 1);
        return B.partOf = null, this
    };
    RE.prototype.onAdd = function A(B) {
        $P1.prototype.onAdd.call(this, B);
        var Q = this;
        for (var Z = 0; Z < this.oneof.length; ++Z) {
            var D = B.get(this.oneof[Z]);
            if (D && !D.partOf) D.partOf = Q, Q.fieldsArray.push(D)
        }
        Wr2(this)
    };
    RE.prototype.onRemove = function A(B) {
        for (var Q = 0, Z; Q < this.fieldsArray.length; ++Q)
            if ((Z = this.fieldsArray[Q]).parent) Z.parent.remove(Z);
        $P1.prototype.onRemove.call(this, B)
    };
    RE.d = function A() {
        var B = new Array(arguments.length),
            Q = 0;
        while (Q < arguments.length) B[Q] = arguments[Q++];
        return function Z(D, G) {
            wP1.decorateType(D.constructor).add(new RE(G, B)), Object.defineProperty(D, G, {
                get: wP1.oneOfGetter(B),
                set: wP1.oneOfSetter(B)
            })
        }
    }
});