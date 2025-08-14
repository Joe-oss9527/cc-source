var LQB = E((di5, NQB) => {
    var qQB = () => process.platform === "linux",
        Bj1 = null,
        HR6 = () => {
            if (!Bj1)
                if (qQB() && process.report) {
                    let A = process.report.excludeNetwork;
                    process.report.excludeNetwork = !0, Bj1 = process.report.getReport(), process.report.excludeNetwork = A
                } else Bj1 = {};
            return Bj1
        };
    NQB.exports = {
        isLinux: qQB,
        getReport: HR6
    }
});