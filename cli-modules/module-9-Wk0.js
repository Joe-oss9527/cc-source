var Wk0 = E((Zg8, Yk0) => {
    var Mm1 = W1("fs"),
        ztB = Ik0();

    function EtB(A) {
        let Q = Buffer.alloc(150),
            Z;
        try {
            Z = Mm1.openSync(A, "r"), Mm1.readSync(Z, Q, 0, 150, 0), Mm1.closeSync(Z)
        } catch (D) {}
        return ztB(Q.toString())
    }
    Yk0.exports = EtB
});