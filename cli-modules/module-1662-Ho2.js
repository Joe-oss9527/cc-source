var Ho2 = E((Ko2) => {
    Object.defineProperty(Ko2, "__esModule", {
        value: !0
    });
    Ko2.addCommonProtos = Ko2.loadProtosWithOptionsSync = Ko2.loadProtosWithOptions = void 0;
    var Jo2 = W1("fs"),
        Xo2 = W1("path"),
        kt = vP1();

    function Vo2(A, B) {
        let Q = A.resolvePath;
        A.resolvePath = (Z, D) => {
            if (Xo2.isAbsolute(D)) return D;
            for (let G of B) {
                let F = Xo2.join(G, D);
                try {
                    return Jo2.accessSync(F, Jo2.constants.R_OK), F
                } catch (I) {
                    continue
                }
            }
            return process.emitWarning(`${D} not found in any of the include paths ${B}`), Q(Z, D)
        }
    }
    async function MH6(A, B) {
        let Q = new kt.Root;
        if (B = B || {}, B.includeDirs) {
            if (!Array.isArray(B.includeDirs)) return Promise.reject(new Error("The includeDirs option must be an array"));
            Vo2(Q, B.includeDirs)
        }
        let Z = await Q.load(A, B);
        return Z.resolveAll(), Z
    }
    Ko2.loadProtosWithOptions = MH6;

    function RH6(A, B) {
        let Q = new kt.Root;
        if (B = B || {}, B.includeDirs) {
            if (!Array.isArray(B.includeDirs)) throw new Error("The includeDirs option must be an array");
            Vo2(Q, B.includeDirs)
        }
        let Z = Q.loadSync(A, B);
        return Z.resolveAll(), Z
    }
    Ko2.loadProtosWithOptionsSync = RH6;

    function OH6() {
        let A = Io2(),
            B = BX0(),
            Q = Yo2(),
            Z = Wo2();
        kt.common("api", A.nested.google.nested.protobuf.nested), kt.common("descriptor", B.nested.google.nested.protobuf.nested), kt.common("source_context", Q.nested.google.nested.protobuf.nested), kt.common("type", Z.nested.google.nested.protobuf.nested)
    }
    Ko2.addCommonProtos = OH6
});