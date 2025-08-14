var E91 = E((Q15, yQA) => {
    var {
        defineProperty: TC1,
        getOwnPropertyDescriptor: zn9,
        getOwnPropertyNames: En9
    } = Object, Un9 = Object.prototype.hasOwnProperty, PC1 = (A, B) => TC1(A, "name", {
        value: B,
        configurable: !0
    }), wn9 = (A, B) => {
        for (var Q in B) TC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, $n9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of En9(B))
                if (!Un9.call(A, D) && D !== Q) TC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = zn9(B, D)) || Z.enumerable
                })
        }
        return A
    }, qn9 = (A) => $n9(TC1({}, "__esModule", {
        value: !0
    }), A), TQA = {};
    wn9(TQA, {
        XmlNode: () => Nn9,
        XmlText: () => jQA
    });
    yQA.exports = qn9(TQA);

    function PQA(A) {
        return A.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
    }
    PC1(PQA, "escapeAttribute");

    function SQA(A) {
        return A.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#x0D;").replace(/\n/g, "&#x0A;").replace(/\u0085/g, "&#x85;").replace(/\u2028/, "&#x2028;")
    }
    PC1(SQA, "escapeElement");
    var jQA = class {
            constructor(A) {
                this.value = A
            }
            static {
                PC1(this, "XmlText")
            }
            toString() {
                return SQA("" + this.value)
            }
        },
        Nn9 = class A {
            constructor(B, Q = []) {
                this.name = B, this.children = Q
            }
            static {
                PC1(this, "XmlNode")
            }
            attributes = {};
            static of (B, Q, Z) {
                let D = new A(B);
                if (Q !== void 0) D.addChildNode(new jQA(Q));
                if (Z !== void 0) D.withName(Z);
                return D
            }
            withName(B) {
                return this.name = B, this
            }
            addAttribute(B, Q) {
                return this.attributes[B] = Q, this
            }
            addChildNode(B) {
                return this.children.push(B), this
            }
            removeAttribute(B) {
                return delete this.attributes[B], this
            }
            n(B) {
                return this.name = B, this
            }
            c(B) {
                return this.children.push(B), this
            }
            a(B, Q) {
                if (Q != null) this.attributes[B] = Q;
                return this
            }
            cc(B, Q, Z = Q) {
                if (B[Q] != null) {
                    let D = A.of(Q, B[Q]).withName(Z);
                    this.c(D)
                }
            }
            l(B, Q, Z, D) {
                if (B[Q] != null) D().map((F) => {
                    F.withName(Z), this.c(F)
                })
            }
            lc(B, Q, Z, D) {
                if (B[Q] != null) {
                    let G = D(),
                        F = new A(Z);
                    G.map((I) => {
                        F.c(I)
                    }), this.c(F)
                }
            }
            toString() {
                let B = Boolean(this.children.length),
                    Q = `<${this.name}`,
                    Z = this.attributes;
                for (let D of Object.keys(Z)) {
                    let G = Z[D];
                    if (G != null) Q += ` ${D}="${PQA(""+G)}"`
                }
                return Q += !B ? "/>" : `>${this.children.map((D)=>D.toString()).join("")}</${this.name}>`
            }
        }
});