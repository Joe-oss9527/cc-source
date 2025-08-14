var Kc0 = E((Vc0) => {
    Object.defineProperty(Vc0, "__esModule", {
        value: !0
    });
    var uX1 = W1("fs"),
        dl1 = W1("path");

    function $w9(A) {
        let B = dl1.resolve(A);
        if (!uX1.existsSync(B)) throw new Error(`Cannot read contents of ${B}. Directory does not exist.`);
        if (!uX1.statSync(B).isDirectory()) throw new Error(`Cannot read contents of ${B}, because it is not a directory.`);
        let Q = (Z) => {
            return uX1.readdirSync(Z).reduce((D, G) => {
                let F = dl1.join(Z, G);
                if (uX1.statSync(F).isDirectory()) return D.concat(Q(F));
                return D.push(F), D
            }, [])
        };
        return Q(B).map((Z) => dl1.relative(B, Z))
    }
    Vc0.deepReadDirSync = $w9
});