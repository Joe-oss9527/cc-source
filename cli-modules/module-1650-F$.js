var F$ = E((vm5, hr2) => {
    hr2.exports = YM;
    var br2 = Wm();
    ((YM.prototype = Object.create(br2.prototype)).constructor = YM).className = "Enum";
    var fr2 = Pt(),
        xP1 = qI();

    function YM(A, B, Q, Z, D, G) {
        if (br2.call(this, A, Q), B && typeof B !== "object") throw TypeError("values must be an object");
        if (this.valuesById = {}, this.values = Object.create(this.valuesById), this.comment = Z, this.comments = D || {}, this.valuesOptions = G, this.reserved = void 0, B) {
            for (var F = Object.keys(B), I = 0; I < F.length; ++I)
                if (typeof B[F[I]] === "number") this.valuesById[this.values[F[I]] = B[F[I]]] = F[I]
        }
    }
    YM.fromJSON = function A(B, Q) {
        var Z = new YM(B, Q.values, Q.options, Q.comment, Q.comments);
        return Z.reserved = Q.reserved, Z
    };
    YM.prototype.toJSON = function A(B) {
        var Q = B ? Boolean(B.keepComments) : !1;
        return xP1.toObject(["options", this.options, "valuesOptions", this.valuesOptions, "values", this.values, "reserved", this.reserved && this.reserved.length ? this.reserved : void 0, "comment", Q ? this.comment : void 0, "comments", Q ? this.comments : void 0])
    };
    YM.prototype.add = function A(B, Q, Z, D) {
        if (!xP1.isString(B)) throw TypeError("name must be a string");
        if (!xP1.isInteger(Q)) throw TypeError("id must be an integer");
        if (this.values[B] !== void 0) throw Error("duplicate name '" + B + "' in " + this);
        if (this.isReservedId(Q)) throw Error("id " + Q + " is reserved in " + this);
        if (this.isReservedName(B)) throw Error("name '" + B + "' is reserved in " + this);
        if (this.valuesById[Q] !== void 0) {
            if (!(this.options && this.options.allow_alias)) throw Error("duplicate id " + Q + " in " + this);
            this.values[B] = Q
        } else this.valuesById[this.values[B] = Q] = B;
        if (D) {
            if (this.valuesOptions === void 0) this.valuesOptions = {};
            this.valuesOptions[B] = D || null
        }
        return this.comments[B] = Z || null, this
    };
    YM.prototype.remove = function A(B) {
        if (!xP1.isString(B)) throw TypeError("name must be a string");
        var Q = this.values[B];
        if (Q == null) throw Error("name '" + B + "' does not exist in " + this);
        if (delete this.valuesById[Q], delete this.values[B], delete this.comments[B], this.valuesOptions) delete this.valuesOptions[B];
        return this
    };
    YM.prototype.isReservedId = function A(B) {
        return fr2.isReservedId(this.reserved, B)
    };
    YM.prototype.isReservedName = function A(B) {
        return fr2.isReservedName(this.reserved, B)
    }
});