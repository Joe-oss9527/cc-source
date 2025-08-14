var Fh = E((Ss0) => {
    var Ei1, Ui1, wi1;
    Object.defineProperty(Ss0, "__esModule", {
        value: !0
    });
    Ss0._getInstance = Ss0._getStatsigGlobalFlag = Ss0._getStatsigGlobal = void 0;
    var Yy9 = hW(),
        Wy9 = () => {
            return __STATSIG__ ? __STATSIG__ : SV1
        };
    Ss0._getStatsigGlobal = Wy9;
    var Jy9 = (A) => {
        return Ss0._getStatsigGlobal()[A]
    };
    Ss0._getStatsigGlobalFlag = Jy9;
    var Xy9 = (A) => {
        let B = Ss0._getStatsigGlobal();
        if (!A) {
            if (B.instances && Object.keys(B.instances).length > 1) Yy9.Log.warn("Call made to Statsig global instance without an SDK key but there is more than one client instance. If you are using mulitple clients, please specify the SDK key.");
            return B.firstInstance
        }
        return B.instances && B.instances[A]
    };
    Ss0._getInstance = Xy9;
    var Ep = "__STATSIG__",
        Os0 = typeof window !== "undefined" ? window : {},
        Ts0 = typeof global !== "undefined" ? global : {},
        Ps0 = typeof globalThis !== "undefined" ? globalThis : {},
        SV1 = (wi1 = (Ui1 = (Ei1 = Os0[Ep]) !== null && Ei1 !== void 0 ? Ei1 : Ts0[Ep]) !== null && Ui1 !== void 0 ? Ui1 : Ps0[Ep]) !== null && wi1 !== void 0 ? wi1 : {
            instance: Ss0._getInstance
        };
    Os0[Ep] = SV1;
    Ts0[Ep] = SV1;
    Ps0[Ep] = SV1
});