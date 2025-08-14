var Jx = E(($m5, Ir2) => {
    Ir2.exports = ME;
    var UP1 = Wm();
    ((ME.prototype = Object.create(UP1.prototype)).constructor = ME).className = "Field";
    var Gr2 = F$(),
        Fr2 = Ym(),
        QF = qI(),
        PJ0, VC6 = /^required|optional|repeated$/;
    ME.fromJSON = function A(B, Q) {
        return new ME(B, Q.id, Q.type, Q.rule, Q.extend, Q.options, Q.comment)
    };

    function ME(A, B, Q, Z, D, G, F) {
        if (QF.isObject(Z)) F = D, G = Z, Z = D = void 0;
        else if (QF.isObject(D)) F = G, G = D, D = void 0;
        if (UP1.call(this, A, G), !QF.isInteger(B) || B < 0) throw TypeError("id must be a non-negative integer");
        if (!QF.isString(Q)) throw TypeError("type must be a string");
        if (Z !== void 0 && !VC6.test(Z = Z.toString().toLowerCase())) throw TypeError("rule must be a string rule");
        if (D !== void 0 && !QF.isString(D)) throw TypeError("extend must be a string");
        if (Z === "proto3_optional") Z = "optional";
        this.rule = Z && Z !== "optional" ? Z : void 0, this.type = Q, this.id = B, this.extend = D || void 0, this.required = Z === "required", this.optional = !this.required, this.repeated = Z === "repeated", this.map = !1, this.message = null, this.partOf = null, this.typeDefault = null, this.defaultValue = null, this.long = QF.Long ? Fr2.long[Q] !== void 0 : !1, this.bytes = Q === "bytes", this.resolvedType = null, this.extensionField = null, this.declaringField = null, this._packed = null, this.comment = F
    }
    Object.defineProperty(ME.prototype, "packed", {
        get: function() {
            if (this._packed === null) this._packed = this.getOption("packed") !== !1;
            return this._packed
        }
    });
    ME.prototype.setOption = function A(B, Q, Z) {
        if (B === "packed") this._packed = null;
        return UP1.prototype.setOption.call(this, B, Q, Z)
    };
    ME.prototype.toJSON = function A(B) {
        var Q = B ? Boolean(B.keepComments) : !1;
        return QF.toObject(["rule", this.rule !== "optional" && this.rule || void 0, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", Q ? this.comment : void 0])
    };
    ME.prototype.resolve = function A() {
        if (this.resolved) return this;
        if ((this.typeDefault = Fr2.defaults[this.type]) === void 0)
            if (this.resolvedType = (this.declaringField ? this.declaringField.parent : this.parent).lookupTypeOrEnum(this.type), this.resolvedType instanceof PJ0) this.typeDefault = null;
            else this.typeDefault = this.resolvedType.values[Object.keys(this.resolvedType.values)[0]];
        else if (this.options && this.options.proto3_optional) this.typeDefault = null;
        if (this.options && this.options.default != null) {
            if (this.typeDefault = this.options.default, this.resolvedType instanceof Gr2 && typeof this.typeDefault === "string") this.typeDefault = this.resolvedType.values[this.typeDefault]
        }
        if (this.options) {
            if (this.options.packed === !0 || this.options.packed !== void 0 && this.resolvedType && !(this.resolvedType instanceof Gr2)) delete this.options.packed;
            if (!Object.keys(this.options).length) this.options = void 0
        }
        if (this.long) {
            if (this.typeDefault = QF.Long.fromNumber(this.typeDefault, this.type.charAt(0) === "u"), Object.freeze) Object.freeze(this.typeDefault)
        } else if (this.bytes && typeof this.typeDefault === "string") {
            var B;
            if (QF.base64.test(this.typeDefault)) QF.base64.decode(this.typeDefault, B = QF.newBuffer(QF.base64.length(this.typeDefault)), 0);
            else QF.utf8.write(this.typeDefault, B = QF.newBuffer(QF.utf8.length(this.typeDefault)), 0);
            this.typeDefault = B
        }
        if (this.map) this.defaultValue = QF.emptyObject;
        else if (this.repeated) this.defaultValue = QF.emptyArray;
        else this.defaultValue = this.typeDefault;
        if (this.parent instanceof PJ0) this.parent.ctor.prototype[this.name] = this.defaultValue;
        return UP1.prototype.resolve.call(this)
    };
    ME.d = function A(B, Q, Z, D) {
        if (typeof Q === "function") Q = QF.decorateType(Q).name;
        else if (Q && typeof Q === "object") Q = QF.decorateEnum(Q).name;
        return function G(F, I) {
            QF.decorateType(F.constructor).add(new ME(I, B, Q, Z, {
                default: D
            }))
        }
    };
    ME._configure = function A(B) {
        PJ0 = B
    }
});