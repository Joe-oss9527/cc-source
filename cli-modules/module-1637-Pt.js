var Pt = E((Nm5, Cr2) => {
    Cr2.exports = e8;
    var SJ0 = Wm();
    ((e8.prototype = Object.create(SJ0.prototype)).constructor = e8).className = "Namespace";
    var Xr2 = Jx(),
        qP1 = qI(),
        KC6 = Rt(),
        Ot, e31, Tt;
    e8.fromJSON = function A(B, Q) {
        return new e8(B, Q.options).addJSON(Q.nested)
    };

    function Vr2(A, B) {
        if (!(A && A.length)) return;
        var Q = {};
        for (var Z = 0; Z < A.length; ++Z) Q[A[Z].name] = A[Z].toJSON(B);
        return Q
    }
    e8.arrayToJSON = Vr2;
    e8.isReservedId = function A(B, Q) {
        if (B) {
            for (var Z = 0; Z < B.length; ++Z)
                if (typeof B[Z] !== "string" && B[Z][0] <= Q && B[Z][1] > Q) return !0
        }
        return !1
    };
    e8.isReservedName = function A(B, Q) {
        if (B) {
            for (var Z = 0; Z < B.length; ++Z)
                if (B[Z] === Q) return !0
        }
        return !1
    };

    function e8(A, B) {
        SJ0.call(this, A, B), this.nested = void 0, this._nestedArray = null
    }

    function Kr2(A) {
        return A._nestedArray = null, A
    }
    Object.defineProperty(e8.prototype, "nestedArray", {
        get: function() {
            return this._nestedArray || (this._nestedArray = qP1.toArray(this.nested))
        }
    });
    e8.prototype.toJSON = function A(B) {
        return qP1.toObject(["options", this.options, "nested", Vr2(this.nestedArray, B)])
    };
    e8.prototype.addJSON = function A(B) {
        var Q = this;
        if (B)
            for (var Z = Object.keys(B), D = 0, G; D < Z.length; ++D) G = B[Z[D]], Q.add((G.fields !== void 0 ? Ot.fromJSON : G.values !== void 0 ? Tt.fromJSON : G.methods !== void 0 ? e31.fromJSON : G.id !== void 0 ? Xr2.fromJSON : e8.fromJSON)(Z[D], G));
        return this
    };
    e8.prototype.get = function A(B) {
        return this.nested && this.nested[B] || null
    };
    e8.prototype.getEnum = function A(B) {
        if (this.nested && this.nested[B] instanceof Tt) return this.nested[B].values;
        throw Error("no such enum: " + B)
    };
    e8.prototype.add = function A(B) {
        if (!(B instanceof Xr2 && B.extend !== void 0 || B instanceof Ot || B instanceof KC6 || B instanceof Tt || B instanceof e31 || B instanceof e8)) throw TypeError("object must be a valid nested object");
        if (!this.nested) this.nested = {};
        else {
            var Q = this.get(B.name);
            if (Q)
                if (Q instanceof e8 && B instanceof e8 && !(Q instanceof Ot || Q instanceof e31)) {
                    var Z = Q.nestedArray;
                    for (var D = 0; D < Z.length; ++D) B.add(Z[D]);
                    if (this.remove(Q), !this.nested) this.nested = {};
                    B.setOptions(Q.options, !0)
                } else throw Error("duplicate name '" + B.name + "' in " + this)
        }
        return this.nested[B.name] = B, B.onAdd(this), Kr2(this)
    };
    e8.prototype.remove = function A(B) {
        if (!(B instanceof SJ0)) throw TypeError("object must be a ReflectionObject");
        if (B.parent !== this) throw Error(B + " is not a member of " + this);
        if (delete this.nested[B.name], !Object.keys(this.nested).length) this.nested = void 0;
        return B.onRemove(this), Kr2(this)
    };
    e8.prototype.define = function A(B, Q) {
        if (qP1.isString(B)) B = B.split(".");
        else if (!Array.isArray(B)) throw TypeError("illegal path");
        if (B && B.length && B[0] === "") throw Error("path must be relative");
        var Z = this;
        while (B.length > 0) {
            var D = B.shift();
            if (Z.nested && Z.nested[D]) {
                if (Z = Z.nested[D], !(Z instanceof e8)) throw Error("path conflicts with non-namespace objects")
            } else Z.add(Z = new e8(D))
        }
        if (Q) Z.addJSON(Q);
        return Z
    };
    e8.prototype.resolveAll = function A() {
        var B = this.nestedArray,
            Q = 0;
        while (Q < B.length)
            if (B[Q] instanceof e8) B[Q++].resolveAll();
            else B[Q++].resolve();
        return this.resolve()
    };
    e8.prototype.lookup = function A(B, Q, Z) {
        if (typeof Q === "boolean") Z = Q, Q = void 0;
        else if (Q && !Array.isArray(Q)) Q = [Q];
        if (qP1.isString(B) && B.length) {
            if (B === ".") return this.root;
            B = B.split(".")
        } else if (!B.length) return this;
        if (B[0] === "") return this.root.lookup(B.slice(1), Q);
        var D = this.get(B[0]);
        if (D) {
            if (B.length === 1) {
                if (!Q || Q.indexOf(D.constructor) > -1) return D
            } else if (D instanceof e8 && (D = D.lookup(B.slice(1), Q, !0))) return D
        } else
            for (var G = 0; G < this.nestedArray.length; ++G)
                if (this._nestedArray[G] instanceof e8 && (D = this._nestedArray[G].lookup(B, Q, !0))) return D;
        if (this.parent === null || Z) return null;
        return this.parent.lookup(B, Q)
    };
    e8.prototype.lookupType = function A(B) {
        var Q = this.lookup(B, [Ot]);
        if (!Q) throw Error("no such type: " + B);
        return Q
    };
    e8.prototype.lookupEnum = function A(B) {
        var Q = this.lookup(B, [Tt]);
        if (!Q) throw Error("no such Enum '" + B + "' in " + this);
        return Q
    };
    e8.prototype.lookupTypeOrEnum = function A(B) {
        var Q = this.lookup(B, [Ot, Tt]);
        if (!Q) throw Error("no such Type or Enum '" + B + "' in " + this);
        return Q
    };
    e8.prototype.lookupService = function A(B) {
        var Q = this.lookup(B, [e31]);
        if (!Q) throw Error("no such Service '" + B + "' in " + this);
        return Q
    };
    e8._configure = function(A, B, Q) {
        Ot = A, e31 = B, Tt = Q
    }
});