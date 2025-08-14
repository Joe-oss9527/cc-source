var lL0 = E((dV8) => {
    var _kB = RD();
    dV8.property = function(A) {
        if (Array.isArray(A.type)) {
            var B = Object.create(null);
            A.type.forEach(function(D) {
                B[D.value || D] = D.alias || D
            });
            var Q = A.missing;
            if (Q === void 0) Q = null;
            var Z = A.invalid;
            if (Z === void 0) Z = Q;
            return {
                get: function() {
                    var D = this._getattr(A.name);
                    if (D === null) return Q;
                    if (D = B[D.toLowerCase()], D !== void 0) return D;
                    if (Z !== null) return Z;
                    return D
                },
                set: function(D) {
                    this._setattr(A.name, D)
                }
            }
        } else if (A.type === Boolean) return {
            get: function() {
                return this.hasAttribute(A.name)
            },
            set: function(D) {
                if (D) this._setattr(A.name, "");
                else this.removeAttribute(A.name)
            }
        };
        else if (A.type === Number || A.type === "long" || A.type === "unsigned long" || A.type === "limited unsigned long with fallback") return mV8(A);
        else if (!A.type || A.type === String) return {
            get: function() {
                return this._getattr(A.name) || ""
            },
            set: function(D) {
                if (A.treatNullAsEmptyString && D === null) D = "";
                this._setattr(A.name, D)
            }
        };
        else if (typeof A.type === "function") return A.type(A.name, A);
        throw new Error("Invalid attribute definition")
    };

    function mV8(A) {
        var B;
        if (typeof A.default === "function") B = A.default;
        else if (typeof A.default === "number") B = function() {
            return A.default
        };
        else B = function() {
            _kB.assert(!1, typeof A.default)
        };
        var Q = A.type === "unsigned long",
            Z = A.type === "long",
            D = A.type === "limited unsigned long with fallback",
            G = A.min,
            F = A.max,
            I = A.setmin;
        if (G === void 0) {
            if (Q) G = 0;
            if (Z) G = -2147483648;
            if (D) G = 1
        }
        if (F === void 0) {
            if (Q || Z || D) F = 2147483647
        }
        return {
            get: function() {
                var Y = this._getattr(A.name),
                    W = A.float ? parseFloat(Y) : parseInt(Y, 10);
                if (Y === null || !isFinite(W) || G !== void 0 && W < G || F !== void 0 && W > F) return B.call(this);
                if (Q || Z || D) {
                    if (!/^[ \t\n\f\r]*[-+]?[0-9]/.test(Y)) return B.call(this);
                    W = W | 0
                }
                return W
            },
            set: function(Y) {
                if (!A.float) Y = Math.floor(Y);
                if (I !== void 0 && Y < I) _kB.IndexSizeError(A.name + " set to " + Y);
                if (Q) Y = Y < 0 || Y > 2147483647 ? B.call(this) : Y | 0;
                else if (D) Y = Y < 1 || Y > 2147483647 ? B.call(this) : Y | 0;
                else if (Z) Y = Y < -2147483648 || Y > 2147483647 ? B.call(this) : Y | 0;
                this._setattr(A.name, String(Y))
            }
        }
    }
    dV8.registerChangeHandler = function(A, B, Q) {
        var Z = A.prototype;
        if (!Object.prototype.hasOwnProperty.call(Z, "_attributeChangeHandlers")) Z._attributeChangeHandlers = Object.create(Z._attributeChangeHandlers || null);
        Z._attributeChangeHandlers[B] = Q
    }
});