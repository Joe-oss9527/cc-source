var RZB = E((Z03, MZB) => {
    var nH0 = YJ(),
        Dx6 = kE(),
        LZB = l71(),
        Gx6 = (A, B) => {
            A = new Dx6(A, B);
            let Q = new nH0("0.0.0");
            if (A.test(Q)) return Q;
            if (Q = new nH0("0.0.0-0"), A.test(Q)) return Q;
            Q = null;
            for (let Z = 0; Z < A.set.length; ++Z) {
                let D = A.set[Z],
                    G = null;
                if (D.forEach((F) => {
                        let I = new nH0(F.semver.version);
                        switch (F.operator) {
                            case ">":
                                if (I.prerelease.length === 0) I.patch++;
                                else I.prerelease.push(0);
                                I.raw = I.format();
                            case "":
                            case ">=":
                                if (!G || LZB(I, G)) G = I;
                                break;
                            case "<":
                            case "<=":
                                break;
                            default:
                                throw new Error(`Unexpected operation: ${F.operator}`)
                        }
                    }), G && (!Q || LZB(Q, G))) Q = G
            }
            if (Q && A.test(Q)) return Q;
            return null
        };
    MZB.exports = Gx6
});