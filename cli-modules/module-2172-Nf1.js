var Nf1 = E((LM3, r_B) => {
    var {
        parse: jK8
    } = p_B();
    r_B.exports = function(A) {
        let B = new s_B(A);
        return new Proxy(B, {
            get: function(Z, D) {
                return D in Z ? Z[D] : Z.getPropertyValue(i_B(D))
            },
            has: function(Z, D) {
                return !0
            },
            set: function(Z, D, G) {
                if (D in Z) Z[D] = G;
                else Z.setProperty(i_B(D), G ?? void 0);
                return !0
            }
        })
    };

    function i_B(A) {
        return A.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
    }

    function s_B(A) {
        this._element = A
    }
    var n_B = "!important";

    function a_B(A) {
        let B = {
            property: {},
            priority: {}
        };
        if (!A) return B;
        let Q = jK8(A);
        if (Q.length < 2) return B;
        for (let Z = 0; Z < Q.length; Z += 2) {
            let D = Q[Z],
                G = Q[Z + 1];
            if (G.endsWith(n_B)) B.priority[D] = "important", G = G.slice(0, -n_B.length).trim();
            B.property[D] = G
        }
        return B
    }
    var S01 = {};
    s_B.prototype = Object.create(Object.prototype, {
        _parsed: {
            get: function() {
                if (!this._parsedStyles || this.cssText !== this._lastParsedText) {
                    var A = this.cssText;
                    this._parsedStyles = a_B(A), this._lastParsedText = A, delete this._names
                }
                return this._parsedStyles
            }
        },
        _serialize: {
            value: function() {
                var A = this._parsed,
                    B = "";
                for (var Q in A.property) {
                    if (B) B += " ";
                    if (B += Q + ": " + A.property[Q], A.priority[Q]) B += " !" + A.priority[Q];
                    B += ";"
                }
                this.cssText = B, this._lastParsedText = B, delete this._names
            }
        },
        cssText: {
            get: function() {
                return this._element.getAttribute("style")
            },
            set: function(A) {
                this._element.setAttribute("style", A)
            }
        },
        length: {
            get: function() {
                if (!this._names) this._names = Object.getOwnPropertyNames(this._parsed.property);
                return this._names.length
            }
        },
        item: {
            value: function(A) {
                if (!this._names) this._names = Object.getOwnPropertyNames(this._parsed.property);
                return this._names[A]
            }
        },
        getPropertyValue: {
            value: function(A) {
                return A = A.toLowerCase(), this._parsed.property[A] || ""
            }
        },
        getPropertyPriority: {
            value: function(A) {
                return A = A.toLowerCase(), this._parsed.priority[A] || ""
            }
        },
        setProperty: {
            value: function(A, B, Q) {
                if (A = A.toLowerCase(), B === null || B === void 0) B = "";
                if (Q === null || Q === void 0) Q = "";
                if (B !== S01) B = "" + B;
                if (B = B.trim(), B === "") {
                    this.removeProperty(A);
                    return
                }
                if (Q !== "" && Q !== S01 && !/^important$/i.test(Q)) return;
                var Z = this._parsed;
                if (B === S01) {
                    if (!Z.property[A]) return;
                    if (Q !== "") Z.priority[A] = "important";
                    else delete Z.priority[A]
                } else {
                    if (B.indexOf(";") !== -1) return;
                    var D = a_B(A + ":" + B);
                    if (Object.getOwnPropertyNames(D.property).length === 0) return;
                    if (Object.getOwnPropertyNames(D.priority).length !== 0) return;
                    for (var G in D.property)
                        if (Z.property[G] = D.property[G], Q === S01) continue;
                        else if (Q !== "") Z.priority[G] = "important";
                    else if (Z.priority[G]) delete Z.priority[G]
                }
                this._serialize()
            }
        },
        setPropertyValue: {
            value: function(A, B) {
                return this.setProperty(A, B, S01)
            }
        },
        setPropertyPriority: {
            value: function(A, B) {
                return this.setProperty(A, S01, B)
            }
        },
        removeProperty: {
            value: function(A) {
                A = A.toLowerCase();
                var B = this._parsed;
                if (A in B.property) delete B.property[A], delete B.priority[A], this._serialize()
            }
        }
    })
});