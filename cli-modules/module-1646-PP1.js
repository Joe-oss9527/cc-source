var PP1 = E((ym5, Tr2) => {
    Tr2.exports = F7;
    var I$ = Pt();
    ((F7.prototype = Object.create(I$.prototype)).constructor = F7).className = "Type";
    var RC6 = F$(),
        cJ0 = Rt(),
        OP1 = Jx(),
        OC6 = NP1(),
        TC6 = MP1(),
        mJ0 = RP1(),
        dJ0 = lT1(),
        PC6 = dT1(),
        FJ = qI(),
        SC6 = lJ0(),
        jC6 = _J0(),
        yC6 = bJ0(),
        Or2 = gJ0(),
        kC6 = uJ0();

    function F7(A, B) {
        I$.call(this, A, B), this.fields = {}, this.oneofs = void 0, this.extensions = void 0, this.reserved = void 0, this.group = void 0, this._fieldsById = null, this._fieldsArray = null, this._oneofsArray = null, this._ctor = null
    }
    Object.defineProperties(F7.prototype, {
        fieldsById: {
            get: function() {
                if (this._fieldsById) return this._fieldsById;
                this._fieldsById = {};
                for (var A = Object.keys(this.fields), B = 0; B < A.length; ++B) {
                    var Q = this.fields[A[B]],
                        Z = Q.id;
                    if (this._fieldsById[Z]) throw Error("duplicate id " + Z + " in " + this);
                    this._fieldsById[Z] = Q
                }
                return this._fieldsById
            }
        },
        fieldsArray: {
            get: function() {
                return this._fieldsArray || (this._fieldsArray = FJ.toArray(this.fields))
            }
        },
        oneofsArray: {
            get: function() {
                return this._oneofsArray || (this._oneofsArray = FJ.toArray(this.oneofs))
            }
        },
        ctor: {
            get: function() {
                return this._ctor || (this.ctor = F7.generateConstructor(this)())
            },
            set: function(A) {
                var B = A.prototype;
                if (!(B instanceof mJ0))(A.prototype = new mJ0).constructor = A, FJ.merge(A.prototype, B);
                A.$type = A.prototype.$type = this, FJ.merge(A, mJ0, !0), this._ctor = A;
                var Q = 0;
                for (; Q < this.fieldsArray.length; ++Q) this._fieldsArray[Q].resolve();
                var Z = {};
                for (Q = 0; Q < this.oneofsArray.length; ++Q) Z[this._oneofsArray[Q].resolve().name] = {
                    get: FJ.oneOfGetter(this._oneofsArray[Q].oneof),
                    set: FJ.oneOfSetter(this._oneofsArray[Q].oneof)
                };
                if (Q) Object.defineProperties(A.prototype, Z)
            }
        }
    });
    F7.generateConstructor = function A(B) {
        var Q = FJ.codegen(["p"], B.name);
        for (var Z = 0, D; Z < B.fieldsArray.length; ++Z)
            if ((D = B._fieldsArray[Z]).map) Q("this%s={}", FJ.safeProp(D.name));
            else if (D.repeated) Q("this%s=[]", FJ.safeProp(D.name));
        return Q("if(p)for(var ks=Object.keys(p),i=0;i<ks.length;++i)if(p[ks[i]]!=null)")("this[ks[i]]=p[ks[i]]")
    };

    function TP1(A) {
        return A._fieldsById = A._fieldsArray = A._oneofsArray = null, delete A.encode, delete A.decode, delete A.verify, A
    }
    F7.fromJSON = function A(B, Q) {
        var Z = new F7(B, Q.options);
        Z.extensions = Q.extensions, Z.reserved = Q.reserved;
        var D = Object.keys(Q.fields),
            G = 0;
        for (; G < D.length; ++G) Z.add((typeof Q.fields[D[G]].keyType !== "undefined" ? OC6.fromJSON : OP1.fromJSON)(D[G], Q.fields[D[G]]));
        if (Q.oneofs)
            for (D = Object.keys(Q.oneofs), G = 0; G < D.length; ++G) Z.add(cJ0.fromJSON(D[G], Q.oneofs[D[G]]));
        if (Q.nested)
            for (D = Object.keys(Q.nested), G = 0; G < D.length; ++G) {
                var F = Q.nested[D[G]];
                Z.add((F.id !== void 0 ? OP1.fromJSON : F.fields !== void 0 ? F7.fromJSON : F.values !== void 0 ? RC6.fromJSON : F.methods !== void 0 ? TC6.fromJSON : I$.fromJSON)(D[G], F))
            }
        if (Q.extensions && Q.extensions.length) Z.extensions = Q.extensions;
        if (Q.reserved && Q.reserved.length) Z.reserved = Q.reserved;
        if (Q.group) Z.group = !0;
        if (Q.comment) Z.comment = Q.comment;
        return Z
    };
    F7.prototype.toJSON = function A(B) {
        var Q = I$.prototype.toJSON.call(this, B),
            Z = B ? Boolean(B.keepComments) : !1;
        return FJ.toObject(["options", Q && Q.options || void 0, "oneofs", I$.arrayToJSON(this.oneofsArray, B), "fields", I$.arrayToJSON(this.fieldsArray.filter(function(D) {
            return !D.declaringField
        }), B) || {}, "extensions", this.extensions && this.extensions.length ? this.extensions : void 0, "reserved", this.reserved && this.reserved.length ? this.reserved : void 0, "group", this.group || void 0, "nested", Q && Q.nested || void 0, "comment", Z ? this.comment : void 0])
    };
    F7.prototype.resolveAll = function A() {
        var B = this.fieldsArray,
            Q = 0;
        while (Q < B.length) B[Q++].resolve();
        var Z = this.oneofsArray;
        Q = 0;
        while (Q < Z.length) Z[Q++].resolve();
        return I$.prototype.resolveAll.call(this)
    };
    F7.prototype.get = function A(B) {
        return this.fields[B] || this.oneofs && this.oneofs[B] || this.nested && this.nested[B] || null
    };
    F7.prototype.add = function A(B) {
        if (this.get(B.name)) throw Error("duplicate name '" + B.name + "' in " + this);
        if (B instanceof OP1 && B.extend === void 0) {
            if (this._fieldsById ? this._fieldsById[B.id] : this.fieldsById[B.id]) throw Error("duplicate id " + B.id + " in " + this);
            if (this.isReservedId(B.id)) throw Error("id " + B.id + " is reserved in " + this);
            if (this.isReservedName(B.name)) throw Error("name '" + B.name + "' is reserved in " + this);
            if (B.parent) B.parent.remove(B);
            return this.fields[B.name] = B, B.message = this, B.onAdd(this), TP1(this)
        }
        if (B instanceof cJ0) {
            if (!this.oneofs) this.oneofs = {};
            return this.oneofs[B.name] = B, B.onAdd(this), TP1(this)
        }
        return I$.prototype.add.call(this, B)
    };
    F7.prototype.remove = function A(B) {
        if (B instanceof OP1 && B.extend === void 0) {
            if (!this.fields || this.fields[B.name] !== B) throw Error(B + " is not a member of " + this);
            return delete this.fields[B.name], B.parent = null, B.onRemove(this), TP1(this)
        }
        if (B instanceof cJ0) {
            if (!this.oneofs || this.oneofs[B.name] !== B) throw Error(B + " is not a member of " + this);
            return delete this.oneofs[B.name], B.parent = null, B.onRemove(this), TP1(this)
        }
        return I$.prototype.remove.call(this, B)
    };
    F7.prototype.isReservedId = function A(B) {
        return I$.isReservedId(this.reserved, B)
    };
    F7.prototype.isReservedName = function A(B) {
        return I$.isReservedName(this.reserved, B)
    };
    F7.prototype.create = function A(B) {
        return new this.ctor(B)
    };
    F7.prototype.setup = function A() {
        var B = this.fullName,
            Q = [];
        for (var Z = 0; Z < this.fieldsArray.length; ++Z) Q.push(this._fieldsArray[Z].resolve().resolvedType);
        this.encode = SC6(this)({
            Writer: PC6,
            types: Q,
            util: FJ
        }), this.decode = jC6(this)({
            Reader: dJ0,
            types: Q,
            util: FJ
        }), this.verify = yC6(this)({
            types: Q,
            util: FJ
        }), this.fromObject = Or2.fromObject(this)({
            types: Q,
            util: FJ
        }), this.toObject = Or2.toObject(this)({
            types: Q,
            util: FJ
        });
        var D = kC6[B];
        if (D) {
            var G = Object.create(this);
            G.fromObject = this.fromObject, this.fromObject = D.fromObject.bind(G), G.toObject = this.toObject, this.toObject = D.toObject.bind(G)
        }
        return this
    };
    F7.prototype.encode = function A(B, Q) {
        return this.setup().encode(B, Q)
    };
    F7.prototype.encodeDelimited = function A(B, Q) {
        return this.encode(B, Q && Q.len ? Q.fork() : Q).ldelim()
    };
    F7.prototype.decode = function A(B, Q) {
        return this.setup().decode(B, Q)
    };
    F7.prototype.decodeDelimited = function A(B) {
        if (!(B instanceof dJ0)) B = dJ0.create(B);
        return this.decode(B, B.uint32())
    };
    F7.prototype.verify = function A(B) {
        return this.setup().verify(B)
    };
    F7.prototype.fromObject = function A(B) {
        return this.setup().fromObject(B)
    };
    F7.prototype.toObject = function A(B, Q) {
        return this.setup().toObject(B, Q)
    };
    F7.d = function A(B) {
        return function Q(Z) {
            FJ.decorateType(Z, B)
        }
    }
});