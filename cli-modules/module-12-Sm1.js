var Sm1 = E((Fg8, wl) => {
    var Ek0 = W1("child_process"),
        Tm1 = Kk0(),
        Pm1 = zk0();

    function Uk0(A, B, Q) {
        let Z = Tm1(A, B, Q),
            D = Ek0.spawn(Z.command, Z.args, Z.options);
        return Pm1.hookChildProcess(D, Z), D
    }

    function PtB(A, B, Q) {
        let Z = Tm1(A, B, Q),
            D = Ek0.spawnSync(Z.command, Z.args, Z.options);
        return D.error = D.error || Pm1.verifyENOENTSync(D.status, Z), D
    }
    wl.exports = Uk0;
    wl.exports.spawn = Uk0;
    wl.exports.sync = PtB;
    wl.exports._parse = Tm1;
    wl.exports._enoent = Pm1
});