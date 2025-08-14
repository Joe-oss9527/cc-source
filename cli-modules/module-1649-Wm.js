var Wm = E((xm5, vr2) => {
    vr2.exports = fC;
    fC.className = "ReflectionObject";
    var kP1 = qI(),
        _P1;

    function fC(A, B) {
        if (!kP1.isString(A)) throw TypeError("name must be a string");
        if (B && !kP1.isObject(B)) throw TypeError("options must be an object");
        this.options = B, this.parsedOptions = null, this.name = A, this.parent = null, this.resolved = !1, this.comment = null, this.filename = null
    }
    Object.defineProperties(fC.prototype, {
        root: {
            get: function() {
                var A = this;
                while (A.parent !== null) A = A.parent;
                return A
            }
        },
        fullName: {
            get: function() {
                var A = [this.name],
                    B = this.parent;
                while (B) A.unshift(B.name), B = B.parent;
                return A.join(".")
            }
        }
    });
    fC.prototype.toJSON = function A() {
        throw Error()
    };
    fC.prototype.onAdd = function A(B) {
        if (this.parent && this.parent !== B) this.parent.remove(this);
        this.parent = B, this.resolved = !1;
        var Q = B.root;
        if (Q instanceof _P1) Q._handleAdd(this)
    };
    fC.prototype.onRemove = function A(B) {
        var Q = B.root;
        if (Q instanceof _P1) Q._handleRemove(this);
        this.parent = null, this.resolved = !1
    };
    fC.prototype.resolve = function A() {
        if (this.resolved) return this;
        if (this.root instanceof _P1) this.resolved = !0;
        return this
    };
    fC.prototype.getOption = function A(B) {
        if (this.options) return this.options[B];
        return
    };
    fC.prototype.setOption = function A(B, Q, Z) {
        if (!Z || !this.options || this.options[B] === void 0)(this.options || (this.options = {}))[B] = Q;
        return this
    };
    fC.prototype.setParsedOption = function A(B, Q, Z) {
        if (!this.parsedOptions) this.parsedOptions = [];
        var D = this.parsedOptions;
        if (Z) {
            var G = D.find(function(Y) {
                return Object.prototype.hasOwnProperty.call(Y, B)
            });
            if (G) {
                var F = G[B];
                kP1.setProperty(F, Z, Q)
            } else G = {}, G[B] = kP1.setProperty({}, Z, Q), D.push(G)
        } else {
            var I = {};
            I[B] = Q, D.push(I)
        }
        return this
    };
    fC.prototype.setOptions = function A(B, Q) {
        if (B)
            for (var Z = Object.keys(B), D = 0; D < Z.length; ++D) this.setOption(Z[D], B[Z[D]], Q);
        return this
    };
    fC.prototype.toString = function A() {
        var B = this.constructor.className,
            Q = this.fullName;
        if (Q.length) return B + " " + Q;
        return B
    };
    fC._configure = function(A) {
        _P1 = A
    }
});