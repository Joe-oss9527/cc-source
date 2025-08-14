var zk0 = E((Gg8, Hk0) => {
    var Rm1 = process.platform === "win32";

    function Om1(A, B) {
        return Object.assign(new Error(`${B} ${A.command} ENOENT`), {
            code: "ENOENT",
            errno: "ENOENT",
            syscall: `${B} ${A.command}`,
            path: A.command,
            spawnargs: A.args
        })
    }

    function OtB(A, B) {
        if (!Rm1) return;
        let Q = A.emit;
        A.emit = function(Z, D) {
            if (Z === "exit") {
                let G = Ck0(D, B);
                if (G) return Q.call(A, "error", G)
            }
            return Q.apply(A, arguments)
        }
    }

    function Ck0(A, B) {
        if (Rm1 && A === 1 && !B.file) return Om1(B.original, "spawn");
        return null
    }

    function TtB(A, B) {
        if (Rm1 && A === 1 && !B.file) return Om1(B.original, "spawnSync");
        return null
    }
    Hk0.exports = {
        hookChildProcess: OtB,
        verifyENOENT: Ck0,
        verifyENOENTSync: TtB,
        notFoundError: Om1
    }
});