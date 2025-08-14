var Ov0 = E((Rv0) => {
    Object.defineProperty(Rv0, "__esModule", {
        value: !0
    });

    function TQ9(A) {
        let B = [],
            Q = {};
        return {
            add(Z, D) {
                while (B.length >= A) {
                    let G = B.shift();
                    if (G !== void 0) delete Q[G]
                }
                if (Q[Z]) this.delete(Z);
                B.push(Z), Q[Z] = D
            },
            clear() {
                Q = {}, B = []
            },
            get(Z) {
                return Q[Z]
            },
            size() {
                return B.length
            },
            delete(Z) {
                if (!Q[Z]) return !1;
                delete Q[Z];
                for (let D = 0; D < B.length; D++)
                    if (B[D] === Z) {
                        B.splice(D, 1);
                        break
                    } return !0
            }
        }
    }
    Rv0.makeFifoCache = TQ9
});