var iLA = E((xQ5, pLA) => {
    var {
        wellknownHeaderNames: cLA,
        headerNameLowerCasedRecord: HLQ
    } = kE1();
    class Yn {
        value = null;
        left = null;
        middle = null;
        right = null;
        code;
        constructor(A, B, Q) {
            if (Q === void 0 || Q >= A.length) throw new TypeError("Unreachable");
            if ((this.code = A.charCodeAt(Q)) > 127) throw new TypeError("key must be ascii string");
            if (A.length !== ++Q) this.middle = new Yn(A, B, Q);
            else this.value = B
        }
        add(A, B) {
            let Q = A.length;
            if (Q === 0) throw new TypeError("Unreachable");
            let Z = 0,
                D = this;
            while (!0) {
                let G = A.charCodeAt(Z);
                if (G > 127) throw new TypeError("key must be ascii string");
                if (D.code === G)
                    if (Q === ++Z) {
                        D.value = B;
                        break
                    } else if (D.middle !== null) D = D.middle;
                else {
                    D.middle = new Yn(A, B, Z);
                    break
                } else if (D.code < G)
                    if (D.left !== null) D = D.left;
                    else {
                        D.left = new Yn(A, B, Z);
                        break
                    }
                else if (D.right !== null) D = D.right;
                else {
                    D.right = new Yn(A, B, Z);
                    break
                }
            }
        }
        search(A) {
            let B = A.length,
                Q = 0,
                Z = this;
            while (Z !== null && Q < B) {
                let D = A[Q];
                if (D <= 90 && D >= 65) D |= 32;
                while (Z !== null) {
                    if (D === Z.code) {
                        if (B === ++Q) return Z;
                        Z = Z.middle;
                        break
                    }
                    Z = Z.code < D ? Z.left : Z.right
                }
            }
            return null
        }
    }
    class u10 {
        node = null;
        insert(A, B) {
            if (this.node === null) this.node = new Yn(A, B, 0);
            else this.node.add(A, B)
        }
        lookup(A) {
            return this.node?.search(A)?.value ?? null
        }
    }
    var lLA = new u10;
    for (let A = 0; A < cLA.length; ++A) {
        let B = HLQ[cLA[A]];
        lLA.insert(B, B)
    }
    pLA.exports = {
        TernarySearchTree: u10,
        tree: lLA
    }
});