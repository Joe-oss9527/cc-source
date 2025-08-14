var w1B = E((U1B) => {
    Object.defineProperty(U1B, "__esModule", {
        value: !0
    });
    U1B.setup = sw6;
    var aw6 = DM();
    class E1B {
        constructor(A, B, Q) {
            this.listener = B, this.hasReturnedResult = !1, this.endpoints = [];
            let Z;
            if (A.authority === "") Z = "/" + A.path;
            else Z = A.path;
            this.endpoints = [{
                addresses: [{
                    path: Z
                }]
            }]
        }
        updateResolution() {
            if (!this.hasReturnedResult) this.hasReturnedResult = !0, process.nextTick(this.listener.onSuccessfulResolution, this.endpoints, null, null, null, {})
        }
        destroy() {
            this.hasReturnedResult = !1
        }
        static getDefaultAuthority(A) {
            return "localhost"
        }
    }

    function sw6() {
        aw6.registerResolver("unix", E1B)
    }
});